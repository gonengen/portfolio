import numpy as np,json,math,os,re
from pathlib import Path
D=Path(__file__).parent
paths=['M80 0 C102.091 0 120 17.909 120 40 C142.646 40 160 58.254 160 80 C160 101.746 142.646 120 120 120 C120 142.091 102.091 160 80 160 C57.909 160 40 142.091 40 120 C17.354 120 0 101.746 0 80 C0 58.254 17.354 40 40 40 C40 17.909 57.909 0 80 0Z','M80 0 C91.046 0 100 8.954 100 20 L100 31.715 L108.283 23.432 C116.094 15.621 128.758 15.621 136.568 23.432 C144.379 31.242 144.379 43.906 136.568 51.716 L128.284 60 L140 60 C151.046 60 160 68.954 160 80 C160 91.046 151.046 100 140 100 L128.284 100 L136.568 108.284 C144.379 116.095 144.379 128.758 136.568 136.568 C128.758 144.379 116.094 144.379 108.284 136.568 L100 128.284 L100 140 C100 151.046 91.046 160 80 160 C68.954 160 60 151.046 60 140 L60 128.284 L51.716 136.568 C43.906 144.379 31.242 144.379 23.432 136.568 C15.621 128.758 15.621 116.095 23.432 108.284 L31.715 100 L20 100 C8.954 100 0 91.046 0 80 C0 68.954 8.954 60 20 60 L31.716 60 L23.432 51.716 C15.621 43.905 15.621 31.242 23.432 23.432 C31.242 15.621 43.905 15.621 51.716 23.432 L60 31.715 L60 20 C60 8.954 68.954 0 80 0Z','M116 0 C140.301 0 160 19.699 160 44 L160 116 C160 140.301 140.301 160 116 160 C101.117 160 87.963 152.609 80 141.3 C72.037 152.609 58.883 160 44 160 C19.699 160 0 140.301 0 116 L0 44 C0 19.699 19.699 0 44 0 C58.883 0 72.037 7.39 80 18.7 C87.963 7.39 101.117 0 116 0Z']
def sample(s):
 pts=[]
 for cmd,nums in re.findall(r'([MCLZ])([^MCLZ]*)',s):
  a=np.array([float(x) for x in nums.split()]).reshape(-1,2)
  if cmd=='M': p=a[0];pts.append(p)
  elif cmd=='L': p=a[0];pts.append(p)
  elif cmd=='C':
   for t in np.linspace(0,1,40)[1:]:pts.append((1-t)**3*p+3*(1-t)**2*t*a[0]+3*(1-t)*t*t*a[1]+t**3*a[2])
   p=a[2]
  else:pts.append(pts[0])
 pts=np.array(pts);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(pts,axis=0),axis=1))];q=np.linspace(0,d[-1],128,endpoint=False);v=np.stack([np.interp(q,d,pts[:,i]) for i in range(2)],1);v=(v-80)/80;return np.roll(v,-np.argmin(np.arctan2(v[:,0],-v[:,1])**2),axis=0)
P=list(map(sample,paths));fps=30
def project(p,a,b,z):
 x,y=p.T;X=x*np.cos(a)+z*np.sin(a);Z=-x*np.sin(a)+z*np.cos(a);return np.stack([X,y*np.cos(b)-Z*np.sin(b)],1)*110+175
def solid(p,a,b,d):
 f=project(p,a,b,d/2);g=project(p,a,b,-d/2);return [f,g]+[np.stack([f[i],g[i]]) for i in range(0,128,8)]
def frames(kind,t):
 if kind==0:
  u=t/5;return solid(P[0],.65+2*np.pi*(u-.68*np.sin(2*np.pi*u)/(2*np.pi)),.52,.30)
 if kind==1:
  u=t/2.8;return [project(P[1],np.pi*(u+c*np.sin(np.pi*u)**2/np.pi),.12,0) for c in np.linspace(-.9,.9,5)]
 u=t/3.5;k=int(u);v=u-k;seq=[2,0,1];m=np.clip((v-.45)/.1,0,1);m=m*m*(3-2*m);p=P[seq[k%3]]*(1-m)+P[seq[(k+1)%3]]*m;return solid(p,np.pi*(k+v-.28*np.sin(2*np.pi*v)/(2*np.pi)),0,.24)
def prop(v):return {'a':0,'k':v}
def shape(p,closed):
 v=np.round(p,3).tolist();return {'v':v,'i':[[0,0]]*len(v),'o':[[0,0]]*len(v),'c':closed}
for kind,name,dur in [(0,'3d-rotation',5),(1,'unfold',5.6),(2,'shape-morph',21)]:
 N=round(dur*fps);F=[frames(kind,k/fps) for k in range(N+1)];items=[]
 for j in range(len(F[0])):
  keys=[{'t':k,'s':[shape(F[k][j],len(F[k][j])>2)],'i':{'x':.667,'y':.667},'o':{'x':.333,'y':.333}} for k in range(N+1)]
  items.append({'ty':'sh','nm':f'Outline {j+1}','ks':{'a':1,'k':keys}})
 items.append({'ty':'st','c':prop([206/255,246/255,51/255,1]),'o':prop(100),'w':prop(1.35),'lc':2,'lj':2,'nm':'Lime stroke'})
 ks={'o':prop(100),'r':prop(0),'p':prop([0,0,0]),'a':prop([0,0,0]),'s':prop([100,100,100])}
 data={'v':'5.9.0','fr':fps,'ip':0,'op':N,'w':350,'h':350,'nm':name,'ddd':0,'assets':[],'layers':[{'ddd':0,'ind':1,'ty':4,'nm':'Projected outlines','sr':1,'ks':ks,'ao':0,'shapes':items,'ip':0,'op':N,'st':0,'bm':0},{'ddd':0,'ind':2,'ty':1,'nm':'Midnight navy','sw':350,'sh':350,'sc':'#0D0C21','ks':ks,'ip':0,'op':N,'st':0,'bm':0}]}
 (D/(name+'.json')).write_text(json.dumps(data,separators=(',',':')))
 print(name,N,len(items))
