import json, struct, base64, sys, numpy as np, glob, os
def glb(p):
    b=open(p,'rb').read(); l=struct.unpack('<I',b[12:16])[0]; j=json.loads(b[20:20+l]); o=20+l; bl=struct.unpack('<I',b[o:o+4])[0]; return j, b[o+8:o+8+bl]
def gltfjson(p):
    j=json.load(open(p)); bufs=[base64.b64decode(bb['uri'].split(',',1)[1]) for bb in j['buffers']]; return j, bufs
NC={5126:('f',4),5123:('H',2),5125:('I',4),5121:('B',1)}; NN={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def acc(j, bufs, i):
    a=j['accessors'][i]; bv=j['bufferViews'][a['bufferView']]; buf=bufs[bv.get('buffer',0)] if isinstance(bufs,list) else bufs
    t,sz=NC[a['componentType']]; n=NN[a['type']]; off=bv.get('byteOffset',0)+a.get('byteOffset',0)
    arr=np.frombuffer(buf, dtype='<'+t, count=a['count']*n, offset=off).astype(np.float64); return arr.reshape(a['count'], n)
# quaternion helpers (x,y,z,w)
def qmul(a,b):
    ax,ay,az,aw=a[...,0],a[...,1],a[...,2],a[...,3]; bx,by,bz,bw=b[...,0],b[...,1],b[...,2],b[...,3]
    return np.stack([aw*bx+ax*bw+ay*bz-az*by, aw*by-ax*bz+ay*bw+az*bx, aw*bz+ax*by-ay*bx+az*bw, aw*bw-ax*bx-ay*by-az*bz],-1)
def qinv(q): r=q.copy(); r[...,:3]*=-1; return r
def qrot(q,v):
    p=np.concatenate([v,np.zeros(v.shape[:-1]+(1,))],-1); return qmul(qmul(q,p),qinv(q))[...,:3]
def qfrom(u,v):
    u=u/np.linalg.norm(u); v=v/np.linalg.norm(v); c=np.dot(u,v)
    if c<-0.9999: ax=np.cross(u,[1,0,0]); ax=ax if np.linalg.norm(ax)>1e-3 else np.cross(u,[0,1,0]); ax/=np.linalg.norm(ax); return np.array([*ax,0.])
    ax=np.cross(u,v); q=np.array([*ax,1+c]); return q/np.linalg.norm(q)
def rest(j):
    N=j['nodes']; par={}
    for i,n in enumerate(N):
        for c in n.get('children',[]): par[c]=i
    T=[np.array(n.get('translation',[0,0,0]),float) for n in N]; R=[np.array(n.get('rotation',[0,0,0,1]),float) for n in N]; S=[np.array(n.get('scale',[1,1,1]),float) for n in N]
    return N,par,T,R,S
def fk(N,par,T,R,S):
    n=len(N); WR=[None]*n; WP=[None]*n; WS=[None]*n
    def go(i):
        if WR[i] is not None: return
        p=par.get(i)
        if p is None: WR[i]=R[i]; WP[i]=T[i]; WS[i]=S[i]; return
        go(p); WR[i]=qmul(WR[p],R[i]); WP[i]=WP[p]+qrot(WR[p],WS[p]*T[i]); WS[i]=WS[p]*S[i]
    for i in range(n): go(i)
    return WR,WP,WS
MAP={'Hips':'Hips','Spine':'Abdomen','Spine2':'Torso','Neck':'Neck','Head':'Head','LeftShoulder':'Shoulder.L','LeftArm':'UpperArm.L','LeftForeArm':'LowerArm.L','LeftHand':'Fist.L',
 'RightShoulder':'Shoulder.R','RightArm':'UpperArm.R','RightForeArm':'LowerArm.R','RightHand':'Fist.R','LeftUpLeg':'UpperLeg.L','LeftLeg':'LowerLeg.L','LeftFoot':'Foot.L','RightUpLeg':'UpperLeg.R','RightLeg':'LowerLeg.R','RightFoot':'Foot.R'}
CHILD_S={'Hips':'Spine','Spine':'Spine1','Spine2':'Neck','Neck':'Head','LeftShoulder':'LeftArm','LeftArm':'LeftForeArm','LeftForeArm':'LeftHand','LeftHand':'LeftHandMiddle1','RightShoulder':'RightArm','RightArm':'RightForeArm','RightForeArm':'RightHand','RightHand':'RightHandMiddle1','LeftUpLeg':'LeftLeg','LeftLeg':'LeftFoot','LeftFoot':'LeftToeBase','RightUpLeg':'RightLeg','RightLeg':'RightFoot','RightFoot':'RightToeBase'}
CHILD_T={'Hips':'Abdomen','Abdomen':'Torso','Torso':'Neck','Neck':'Head','Shoulder.L':'UpperArm.L','UpperArm.L':'LowerArm.L','LowerArm.L':'Fist.L','Shoulder.R':'UpperArm.R','UpperArm.R':'LowerArm.R','LowerArm.R':'Fist.R','UpperLeg.L':'LowerLeg.L','LowerLeg.L':'Foot.L','UpperLeg.R':'LowerLeg.R','LowerLeg.R':'Foot.R'}
tj,tb=gltfjson(sys.argv[1]); TN,Tpar,TT,TR,TS=rest(tj); tidx={n.get('name'):i for i,n in enumerate(TN) if n.get('name') and 'mesh' not in n}
# prefer joint nodes (skin joints) for names
joints=set(tj['skins'][0]['joints']); tidx={TN[i]['name']:i for i in joints}
TWR,TWP,TWS=fk(TN,Tpar,TT,TR,TS)
# bind pose (true T-pose) world transforms from inverse bind matrices
def m2q(M):
    R=M[:3,:3]/np.linalg.norm(M[:3,:3],axis=0); t=np.trace(R)
    if t>0: s=np.sqrt(t+1)*2; return np.array([(R[2,1]-R[1,2])/s,(R[0,2]-R[2,0])/s,(R[1,0]-R[0,1])/s,.25*s])
    i=np.argmax([R[0,0],R[1,1],R[2,2]]); 
    if i==0: s=np.sqrt(1+R[0,0]-R[1,1]-R[2,2])*2; return np.array([.25*s,(R[0,1]+R[1,0])/s,(R[0,2]+R[2,0])/s,(R[2,1]-R[1,2])/s])
    if i==1: s=np.sqrt(1+R[1,1]-R[0,0]-R[2,2])*2; return np.array([(R[0,1]+R[1,0])/s,.25*s,(R[1,2]+R[2,1])/s,(R[0,2]-R[2,0])/s])
    s=np.sqrt(1+R[2,2]-R[0,0]-R[1,1])*2; return np.array([(R[0,2]+R[2,0])/s,(R[1,2]+R[2,1])/s,.25*s,(R[1,0]-R[0,1])/s])
def q2m(q):
    x,y,z,w=q; return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
mi=[i for i,n in enumerate(TN) if 'skin' in n][0]
MW=np.eye(4); MW[:3,:3]=q2m(TWR[mi])*TWS[mi]; MW[:3,3]=TWP[mi]
IBM=acc(tj,tb,tj['skins'][0]['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
for k,ji in enumerate(tj['skins'][0]['joints']):
    B=MW@np.linalg.inv(IBM[k]); TWR[ji]=m2q(B); TWP[ji]=B[:3,3]
out={}
for f in sorted(glob.glob('gl/*.glb')):
    name=os.path.basename(f)[:-4]; sj,sb=glb(f); SN,Spar,ST,SR,SS=rest(sj); sidx={n['name'].replace('mixamorig:',''):i for i,n in enumerate(SN)}
    SWR,SWP,SWS=fk(SN,Spar,ST,SR,SS)
    an=sj['animations'][0]; times=None; ch={}
    for c in an['channels']:
        s=an['samplers'][c['sampler']]; tt=acc(sj,sb,s['input'])[:,0]; vv=acc(sj,sb,s['output']); ch[(c['target']['node'],c['target']['path'])]=(tt,vv)
        if times is None or len(tt)>len(times): times=tt
    if times is None or len(times)<2: times=np.array([0.,1/30])
    # correction A per mapped bone
    A={}
    for sk,tk in MAP.items():
        si,ti=sidx.get(sk),tidx.get(tk)
        if si is None or ti is None: continue
        sc,tc=CHILD_S.get(sk),CHILD_T.get(tk)
        if sc in sidx and tc in tidx:
            ds=SWP[sidx[sc]]-SWP[si]; dt=TWP[tidx[tc]]-TWP[ti]; A[sk]=qfrom(ds,dt)
        else: A[sk]=np.array([0,0,0,1.])
    hipS=SWP[sidx['Hips']][1]; hipT=TWP[tidx['Hips']][1]; ratio=hipT/hipS if hipS else 1
    tracks={tk:[] for tk in MAP.values()}; hpos=[]
    for t in times:
        R=list(SR); T=list(ST)
        for (ni,path),(tt,vv) in ch.items():
            k=np.searchsorted(tt,t); k=min(k,len(tt)-1)
            if path=='rotation': R[ni]=vv[k]/np.linalg.norm(vv[k])
            elif path=='translation': T[ni]=vv[k]
        WR,WP,_=fk(SN,Spar,T,R,SS)
        # desired target world rotations
        des={}
        for sk,tk in MAP.items():
            if sk not in A: continue
            si=sidx[sk]; ti=tidx[tk]; des[tk]=qmul(qmul(WR[si], qinv(qmul(A[sk],SWR[si]))), TWR[ti])
        # FK on target with new locals
        LR=list(TR); 
        order=sorted(des.keys(), key=lambda k: len([1 for _ in iter(lambda:0,1)]) if False else 0)
        # compute parents first: iterate by depth
        def depth(i):
            d=0
            while i in Tpar: i=Tpar[i]; d+=1
            return d
        for tk in sorted(des, key=lambda k: depth(tidx[k])):
            ti=tidx[tk]; p=Tpar.get(ti); WRt,_,_=fk(TN,Tpar,TT,LR,TS); pw=WRt[p] if p is not None else np.array([0,0,0,1.])
            LR[ti]=qmul(qinv(pw),des[tk]); LR[ti]/=np.linalg.norm(LR[ti])
        for tk in des: q=LR[tidx[tk]]; tracks[tk].append([round(float(x),5) for x in q])
        # hips translation: world delta scaled, into hips parent space
        d=(WP[sidx['Hips']]-SWP[sidx['Hips']])*ratio; d[0]*=1; 
        hp=Tpar.get(tidx['Hips']); WRt,WPt,WSt=fk(TN,Tpar,TT,TR,TS)
        local=qrot(qinv(WRt[hp]), d)/WSt[hp] if hp is not None else d
        hpos.append([round(float(x),5) for x in (TT[tidx['Hips']]+local)])
    out[name]={'t':[round(float(x),4) for x in times-times[0]],'q':{k:v for k,v in tracks.items() if v},'hp':hpos}
    print(name, len(times))
json.dump(out,open('mx_anims.json','w'),separators=(',',':'))
print(os.path.getsize('mx_anims.json')//1024,'KB')
