"""Adds the glow of the lamps to each light layer and stores it for the page: python encode.py wide|tall|end"""
import numpy as np, sys, os
from PIL import Image, ImageFilter
from numpy.fft import rfft2, irfft2, rfftfreq, fftfreq
view=sys.argv[1]; out='public/media/hall/'; os.makedirs(out,exist_ok=True)
TOP={'night':1.0,'red':3.0,'amber':3.0,'green':3.0,'day':3.0}; NAME={'red':'planned','amber':'active','green':'done'}
def bloom(a,parts):
    h,w,_=a.shape; ph,pw=h//2,w//2; P=np.pad(a,((ph//2,ph//2),(pw//2,pw//2),(0,0)))
    fy=fftfreq(P.shape[0])[:,None]; fx=rfftfreq(P.shape[1])[None]; f=rfft2(P,axes=(0,1)); K=0
    for s,k in parts: K=K+k*np.exp(-2*(np.pi*s*h)**2*(fx**2+fy**2))
    return irfft2(f*K[...,None],s=P.shape[:2],axes=(0,1))[ph//2:ph//2+h,pw//2:pw//2+w]
L={}
for k in TOP:
    p=f'out/{view}_{k}.npy'
    if not os.path.exists(p): continue
    a=np.load(p).astype(np.float32)
    if k in NAME: g=np.minimum(a,2.2); a=a+bloom(g,[(.006,.12),(.022,.1),(.075,.1),(.2,.06)])
    else: a=a+bloom(np.minimum(a,3),[(.006,.06),(.03,.05)])*(.6 if k=='day' else 1)
    L[k]=np.maximum(a,0); e=np.clip(L[k]/TOP[k],0,1)**(1/2.2)
    e=e*255+(np.random.default_rng(1).random(e.shape[:2])[...,None]-.5)
    Image.fromarray(np.clip(e+.5,0,255).astype('uint8')).save(out+f'{view}-{NAME.get(k,k)}.webp',quality=91,method=6)
z=np.load(f'out/{view}_depth.npy').astype(np.float32)[...,0]; z=np.clip(1/np.maximum(z,2)*5.0,0,1)
Image.fromarray((z*255).astype('uint8')).convert('RGB').filter(ImageFilter.GaussianBlur(2)).resize((z.shape[1]//2,z.shape[0]//2)).save(out+f'{view}-depth.webp',quality=88)
def tm(x):
    # The same steps as the shader in src/components/Scene.tsx, so nothing jumps when the live picture takes over.
    film=lambda v:np.clip(v*(2.51*v+.03)/(v*(2.43*v+.59)+.14),0,1)
    l=np.maximum(x@np.array([.3,.5,.2],np.float32),1e-4)[...,None]; t=np.clip((l-.5)/2,0,1); t=t*t*(3-2*t)
    x=x*((l/.16)**.3*(1-t)+t); m=np.maximum(x.max(-1,keepdims=True),1e-4)
    return (np.clip(film(x)*.28+x/m*film(m)*.72,0,1)**(1/2.2)*255+.5).astype('uint8')
if 'night' in L and 'green' in L: Image.fromarray(tm(L['night']+L['green'])).save(out+f'{view}-still.webp',quality=86,method=6)
if 'day' in L and 'green' in L: Image.fromarray(tm(L['day']+L['green']*.45)).save(out+f'{view}-still-day.webp',quality=86,method=6)
