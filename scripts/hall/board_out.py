"""Tone maps the board for the hobby section: python scripts/hall/board_out.py"""
import numpy as np
from PIL import Image
a=np.load('out/board.npy').astype(np.float32); print(a.shape,a.max())
f=lambda x:np.clip(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0,1); a=a*.92; m=np.maximum(a.max(-1,keepdims=True),1e-4); c=f(a)*.45+a/m*f(m)*.55
Image.fromarray((np.clip(c,0,1)**(1/2.2)*255+.5).astype('uint8')).save('public/media/esp32.webp',quality=84,method=6)
