import sys,numpy as np
from PIL import Image
W,H=int(sys.argv[1]),int(sys.argv[2]);B=sum(np.fromfile(f,np.float32).reshape(H,W,10) for f in sys.argv[5:])/len(sys.argv[5:]);it=int(sys.argv[3])
c=B[...,:3];
m_=np.sort(np.stack([np.roll(c.max(2),(a,b),(0,1)) for a in(-1,0,1) for b in(-1,0,1)]),0);lim=m_[6]*1.6+.03;c=c*np.minimum(1,lim/np.maximum(c.max(2),1e-6))[...,None];c0=c.copy()
al=np.maximum(B[...,3:6],.02);n=B[...,6:9];z=B[...,9];ir=c/al
# soft glow off the lights, then a film curve
from PIL import ImageFilter
def bl(x,r):
    r=max(1,int(round(r)))
    for _ in range(3):
        for a in(0,1):
            q=np.pad(x,[(r+1,r) if k==a else (0,0) for k in range(3)],mode='edge').cumsum(a,dtype=np.float64);n=x.shape[a];x=((np.take(q,range(2*r+1,2*r+1+n),a)-np.take(q,range(0,n),a))/(2*r+1)).astype(np.float32)
    return x
k=[1/16,1/4,3/8,1/4,1/16]
for i in range(it):
    st=2**i;o=np.zeros_like(ir);w=np.zeros(z.shape)
    lm=np.log1p(ir.mean(2))
    for a in range(-2,3):
        for b in range(-2,3):
            r=lambda q:np.roll(q,(a*st,b*st),(0,1))
            ww=k[a+2]*k[b+2]*np.exp(-np.maximum(0,1-(r(n)*n).sum(2))*28-np.abs(r(z)-z)/(.03*st+.02*z*.3)-((r(al)-al)**2).sum(2)*110-np.abs(r(lm)-lm)/(.42/(1+i*.5)))
            o+=r(ir)*ww[...,None];w+=ww
    ir=o/w[...,None]
c=ir*al;sk=(z>20)[...,None].astype(np.float32);r_=max(1,W//400);c1=bl(np.minimum(c0,2.5)*sk,r_)/np.maximum(bl(np.repeat(sk,3,2),r_),1e-3);c=np.where(z[...,None]>29,c1,c)
hi=np.maximum(c-1.0,0);c=c+.05*bl(hi,W/170)+.035*bl(hi,W/45)
c*=1.32;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=np.clip(c,0,1)**(1/2.2)
Image.fromarray((c*255).astype(np.uint8)).save(sys.argv[4])
