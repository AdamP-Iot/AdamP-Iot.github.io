"""The production hall on the home page, drawn with Blender. One run draws one light, scripts/hall/encode.py puts them on the page.

    pip install bpy numpy pillow fonttools brotli
    python scripts/hall/font.py                                   # makes archivo.ttf from src/fonts
    for light in night red amber green day depth; do
      python scripts/hall/hall.py wide $light 1920 26 out/wide_$light.exr
    done                                                          # the same for "tall" (phones) and "end" (contact)
    python scripts/hall/encode.py wide

View "tower" draws only the signal tower, for the projects: light is off, red, amber or green.
"""
import bpy, math, random, sys, os
from mathutils import Vector
args = sys.argv[1:]
VIEW, LIGHT, W, SPP, OUT = args[0], args[1], int(args[2]), int(args[3]), args[4]
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
D = bpy.data

def mat(name, color=(.1,.1,.1), rough=.5, metal=0, emit=None, power=0, coat=0, spec=.5):
    m = D.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    b.inputs['Coat Weight'].default_value = coat
    b.inputs['Specular IOR Level'].default_value = spec
    if emit: b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = power
    return m
def tex(m, scale, lo, hi, target='Roughness', detail=8, bump=0, stretch=(1,1,1)):
    n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    c = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = stretch
    t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = scale; t.inputs['Detail'].default_value = detail
    l.new(c.outputs['Object'], mp.inputs['Vector']); l.new(mp.outputs['Vector'], t.inputs['Vector'])
    r = n.new('ShaderNodeMapRange'); r.inputs['From Min'].default_value=.35; r.inputs['From Max'].default_value=.65
    r.inputs['To Min'].default_value=lo; r.inputs['To Max'].default_value=hi
    l.new(t.outputs['Fac'], r.inputs['Value']); l.new(r.outputs['Result'], b.inputs[target])
    if bump:
        bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value=.01
        l.new(t.outputs['Fac'], bp.inputs['Height']); l.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m
def link(o): sc.collection.objects.link(o); return o
def box(x,y,z,sx,sy,sz,m,bev=.02,rot=0):
    me = D.meshes.new('b'); v=[(a*sx/2,b*sy/2,c*sz/2) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
    me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.materials.append(m)
    o = link(D.objects.new('b',me)); o.location=(x,y,z); o.rotation_euler[2]=rot
    if bev: k=o.modifiers.new('k','BEVEL'); k.width=min(bev,min(sx,sy,sz)*.3); k.segments=3
    return o
def lathe(profile,x,y,z,m,n=96,ribs=0,amp=0,smooth=True,s=1):
    vs=[];fs=[]
    for i,(r,h) in enumerate(profile):
        for j in range(n):
            a=2*math.pi*j/n; rr=r+(amp*math.cos(a*ribs) if ribs else 0)
            vs.append((math.cos(a)*rr*s,math.sin(a)*rr*s,h*s))
    for i in range(len(profile)-1):
        for j in range(n): fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    me=D.meshes.new('l'); me.from_pydata(vs,[],fs); me.materials.append(m)
    if smooth: me.shade_smooth()
    o=link(D.objects.new('l',me)); o.location=(x,y,z); return o

floor = tex(mat('floor',(.07,.072,.076),.3,spec=.6),.55,.09,.5,bump=.06)
wall = tex(mat('wall',(.1,.11,.12),.7),3,.55,.85)
steel = tex(mat('steel',(.14,.15,.16),.45,.7),4,.35,.6)
green_paint = tex(mat('paint',(.07,.11,.12),.4),6,.3,.55)
cab = tex(mat('cab',(.32,.33,.33),.42),5,.32,.55)
dark = mat('dark',(.02,.021,.023),.32,coat=.3)
rubber = mat('rubber',(.03,.03,.03),.6)
yellow = tex(mat('yellow',(.62,.38,.02),.5),2,.35,.75)
letter = tex(mat('letter',(.86,.86,.84),.34),2.2,.24,.44,bump=.02)
chrome = mat('chrome',(.55,.56,.57),.22,1)

NIGHT, DAY = LIGHT=='night', LIGHT=='day'
LAMPS = {'red':((1,.022,.028),1.0),'amber':((1,.36,.012),.62),'green':((.03,1,.16),.72)}
lens = {}
for k,(c,p) in LAMPS.items():
    on = LIGHT==k
    dim = tuple(v*.16+.004 for v in c)
    m = lens[k] = mat('lens_'+k, dim, .22, coat=.6, emit=c, power=0)
    if on:
        n,l=m.node_tree.nodes,m.node_tree.links; b=n['Principled BSDF']
        lw=n.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value=.5
        inv=n.new('ShaderNodeMath'); inv.operation='SUBTRACT'; inv.inputs[0].default_value=1; l.new(lw.outputs['Facing'],inv.inputs[1])
        pw=n.new('ShaderNodeMath'); pw.operation='POWER'; pw.inputs[1].default_value=2.6; l.new(inv.outputs[0],pw.inputs[0])
        mr=n.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=.3; mr.inputs['To Max'].default_value=1.75; l.new(pw.outputs[0],mr.inputs['Value'])
        l.new(mr.outputs['Result'],b.inputs['Emission Strength'])
        rp=n.new('ShaderNodeMix'); rp.data_type='RGBA'; rp.inputs[6].default_value=(*c,1); rp.inputs[7].default_value=(*[v+(1-v)*.16 for v in c],1); l.new(pw.outputs[0],rp.inputs[0]); l.new(rp.outputs[2],b.inputs['Emission Color'])

box(0,20,-.05,60,90,.1,floor,0)
for x in (-1,1):
    box(x*5.6,20,.002,.14,90,.004,yellow,0)
# hall
box(0,48,5,40,.3,12,wall,0); box(-13,20,5,.3,80,12,wall,0); box(13,20,5,.3,80,12,wall,0); box(0,20,9.6,40,90,.2,wall,0)
for i in range(44): box(-19+i*.9,47.8,5,.1,.12,12,wall,.02)
for y in range(1,46,6):
    for x in (-7.6,7.6):
        box(x,y,4.6,.36,.04,9.2,steel,.01); box(x,y-.17,4.6,.36,.03,9.2,steel,.01); box(x,y+.17,4.6,.36,.03,9.2,steel,.01)
        box(x,y,.5,.5,.46,1.0,yellow,.02)
    box(0,y,8.3,26,.22,.18,steel,.01); box(0,y,7.2,26,.18,.14,steel,.01)
    for i in range(-12,13,2):
        o=box(i+.5,y,7.75,.07,.07,1.45,steel,0); o.rotation_euler[1]=.7*(1 if (i//2)%2 else -1)
for x in (-9,-4.5,0,4.5,9): box(x,20,8.55,.16,80,.12,steel,0)
for x,r in ((-3.2,.16),(3.6,.22),(4.2,.09)):
    o=lathe([(r,-40),(r,40)],x,20,6.75,steel,24); o.rotation_euler[0]=math.pi/2
# big door at the far end with light leaking under it
box(0,47.6,2.6,6.5,.2,5.2,cab,.02)
for i in range(16): box(0,47.45,.3+i*.32,6.4,.06,.05,steel,0)

towers=[]
def tower(x,y,z,s=1,pole=1.2,n=96):
    """0.14 m thick lamps, like a real one, scaled by s. z is the foot of the pole."""
    r=.072*s; h=.135*s; Z=z+pole
    lathe([(.017*s,0),(.017*s,pole)],x,y,z,chrome,32)
    lathe([(0,0),(.055*s,0),(.055*s,.012*s),(.02*s,.02*s)],x,y,z,dark,48)
    lathe([(0,-.075*s),(.03*s,-.075*s),(.062*s,-.062*s),(.0755*s,-.042*s),(.0755*s,0),(0,0)],x,y,Z,dark,n)
    for i,k in enumerate(('green','amber','red')):
        z0=Z+i*(h+.007*s)
        lathe([(r,.0),(r,h)],x,y,z0,lens[k],n*5 if s>1.5 else n,60,.0014*s).visible_shadow=False
        lathe([(r,h),(.0762*s,h),(.0762*s,h+.007*s),(r,h+.007*s)],x,y,z0,dark,n)
        towers.append((k,x,y,z0+h/2,s))
    t=Z+3*(h+.007*s)
    lathe([(.0755*s,0),(.0755*s,.014*s),(.068*s,.03*s),(.05*s,.038*s),(0,.038*s)],x,y,t,dark,n)

def machine(x,y,side,seed):
    r=random.Random(seed); w=2.1; d=3.6; hgt=r.uniform(1.8,2.35)
    box(x,y,hgt/2,w,d,hgt,cab if seed%2 else green_paint,.04)
    box(x-side*w/2,y-.5,hgt*.56,.04,1.7,hgt*.5,dark,.02)
    box(x-side*(w/2+.03),y+1.15,hgt*.6,.1,.5,.36,dark,.02)
    box(x-side*(w/2+.09),y+1.15,hgt*.6,.01,.42,.28,mat('scr',(.01,.01,.01),.2,emit=(.35,.6,.8),power=1.1 if NIGHT else 0),0)
    for i in range(6): box(x-side*w/2,y-1.6+i*.05,.3,.03,.02,.35,dark,0)
    box(x+side*.3,y,hgt+.2,.8,1.2,.4,steel,.03)
    lathe([(.16,0),(.16,8-hgt)],x+side*.5,y+1.2,hgt,steel,24)
    # conveyor along the aisle
    for i in range(24): 
        o=lathe([(.045,-.36),(.045,.36)],x-side*1.75,y-1.75+i*.15,.82,chrome,16); o.rotation_euler[1]=math.pi/2
    for e in(-.39,.39): box(x-side*1.75+e,y,.84,.05,3.7,.14,yellow if seed%3==0 else steel,.01)
    for e in(-1.6,0,1.6):
        for q in(-.36,.36): box(x-side*1.75+q,y+e,.4,.05,.05,.8,steel,0)
    tower(x-side*.75,y-1.45,hgt,1.25,.55,48)
for i in range(6):
    machine(-10.4,5.2+i*6.0,-1,i); machine(10.4,8.2+i*6.0,1,i+11)
for i in range(5): box(-4.2+random.uniform(-.3,.3),13+i*6.3,.42,1.15,.85,.84,cab,.03,random.uniform(-.2,.2))

# the name
font = D.fonts.load(os.path.abspath('archivo.ttf'))
def text(body,x,y,z,size):
    c=D.curves.new(body,'FONT'); c.font=font; c.body=body; c.size=size; c.extrude=.17*size/1.9; c.bevel_depth=.014; c.bevel_resolution=3
    c.space_character=.965; c.align_x='LEFT'; c.materials.append(letter); c.resolution_u=24
    o=link(D.objects.new(body,c)); o.rotation_euler[0]=math.pi/2; o.location=(x,y,z); return o

cam=D.cameras.new('c'); co=link(D.objects.new('c',cam)); sc.camera=co
def aim(pos,at,lens_mm,shift=(0,0)):
    co.location=pos; co.rotation_euler=(Vector(at)-Vector(pos)).to_track_quat('-Z','Y').to_euler(); cam.lens=lens_mm; cam.shift_x,cam.shift_y=shift
BIG=None
if VIEW=='wide':
    text('Adam Picka',-6.62,3.2,.0,2.0)
    BIG=(2.62,-3.5,0,4.1,1.0); aim((0,-9.6,1.7),(0,3,1.7),31,(0,-.062)); W_,H_=W,round(W*10/16/2)*2
elif VIEW=='tall':
    text('Adam',-2.95,3.2,1.6,1.84); text('Picka',-2.95,3.2,.0,1.84); box(-.7,3.4,1.57,4.6,.4,.05,steel,.01)
    BIG=(1.07,-4.2,0,3.4,1.0); aim((0,-9.6,2.0),(0,3,2.0),37,(0,-.12)); W_,H_=W,round(W*18/10/2)*2
else:
    BIG=(2.5,-2.6,0,4.3,1.15); aim((0,-9.4,.42),(0,4,1.35),27,(0,-.02)); W_,H_=W,round(W*10/16/2)*2
if VIEW=='tower':
    keep=set(D.objects); towers.clear(); tower(0,0,0,3,1.05)
    for o in list(keep): D.objects.remove(o)
    co=link(D.objects.new('c2',cam)); sc.camera=co; aim((0,-12,1.62),(0,0,1.3),150); W_,H_=W,round(W*10/3/2)*2
else: tower(*BIG)

def area(x,y,z,sx,sy,c,p,rot=(0,0,0)):
    l=D.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.color=c; l.energy=p
    o=link(D.objects.new('a',l)); o.location=(x,y,z); o.rotation_euler=rot; return o
w=D.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']
bg.inputs[0].default_value=(.4,.55,.8,1); bg.inputs[1].default_value=.0
if NIGHT:
    bg.inputs[1].default_value=.004
    for i in range(7): area(-12.7,3+i*6,6.6,3.8,1.5,(.45,.62,1),130,(0,-math.pi/2-.35,0))
    em=mat('win',(0,0,0),1,emit=(.35,.5,.85),power=.55)
    for i in range(7): box(-12.8,3+i*6,6.6,.02,4.2,1.7,em,0)
    slit=mat('slit',(0,0,0),1,emit=(1,.72,.42),power=22); box(0,47.3,.05,6.3,.05,.07,slit,0)
    area(0,46.8,.4,6,.7,(1,.72,.42),160,(math.pi/2,0,0))
    area(-5.5,-7,6.2,4,3,(.55,.68,1),95,(math.radians(48),0,math.radians(-32)))
elif DAY:
    bg.inputs[0].default_value=(.9,.95,1,1); bg.inputs[1].default_value=.12
    tube=mat('tube',(0,0,0),1,emit=(1,.98,.94),power=11)
    for y in range(-6,46,4):
        for x in (-6.2,0,6.2): box(x,y,7.0,.32,2.6,.06,tube,0)
    for i in range(4): area(0,-4+i*11,6.9,12,3,(1,.97,.92),420)
    area(-5.5,-6.5,6.4,3,2,(1,.96,.9),820,(math.radians(52),0,math.radians(-22)))
    em=mat('win',(0,0,0),1,emit=(.85,.93,1),power=5)
    for i in range(7): box(-12.8,3+i*6,6.6,.02,4.2,1.7,em,0)
else:
    # the lens itself glows; a sphere light inside carries the light into the hall
    c,p=LAMPS.get(LIGHT,((1,1,1),0))
    for k,x,y,z,s in towers:
        if k!=LIGHT: continue
        l=D.lights.new('p','POINT'); l.color=c; l.shadow_soft_size=.045*s; l.energy=(330 if s>2 else 44)*p*(s/3.9 if s>2 else 1)
        o=link(D.objects.new('p',l)); o.location=(x,y,z)
        if s>2:
            l2=D.lights.new('q','POINT'); l2.color=c; l2.shadow_soft_size=.06*s; l2.energy=(1500 if VIEW=='wide' else 900)*p; q=link(D.objects.new('q',l2)); q.location=(4.3,-.6,z) if VIEW=='wide' else (2.7,-.6,z) if VIEW=='tall' else (4.5,3,z)

if VIEW=='tower':
    area(-3.2,-4,3.6,1.1,3.4,(1,.97,.94),120,(math.radians(62),0,math.radians(-38)))
    area(3.4,-1.6,2.2,.35,3.4,(.8,.88,1),110,(math.radians(82),0,math.radians(66)))
    area(-2.4,2.2,2.4,.3,3,(.8,.88,1),90,(math.radians(-80),0,math.radians(40)))
    sc.render.film_transparent=True
elif LIGHT!='depth':
    v=D.materials.new('fog'); v.use_nodes=True; nt=v.node_tree; nt.nodes.clear()
    o=nt.nodes.new('ShaderNodeOutputMaterial'); s=nt.nodes.new('ShaderNodeVolumeScatter'); s.inputs['Density'].default_value=.004 if DAY else .013; s.inputs['Anisotropy'].default_value=.35
    nt.links.new(s.outputs[0],o.inputs['Volume'])
    f=box(0,19,4.7,25.5,57,9.6,v,0); f.name='fog'

if LIGHT=='depth':
    m=D.materials.new('z'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
    o=nt.nodes.new('ShaderNodeOutputMaterial'); e=nt.nodes.new('ShaderNodeEmission'); c=nt.nodes.new('ShaderNodeCameraData')
    nt.links.new(c.outputs['View Z Depth'],e.inputs['Strength']); nt.links.new(e.outputs[0],o.inputs['Surface']); sc.view_layers[0].material_override=m
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.02
cy.use_denoising=LIGHT!='depth'; cy.denoiser='OPENIMAGEDENOISE'; cy.max_bounces=6; cy.diffuse_bounces=3; cy.glossy_bounces=4; cy.volume_bounces=0; cy.sample_clamp_indirect=4; cy.sample_clamp_direct=0
cy.volume_step_rate=4; cy.caustics_reflective=False; cy.caustics_refractive=False; cy.use_light_tree=True
sc.render.resolution_x=W_; sc.render.resolution_y=H_; sc.render.resolution_percentage=100
sc.view_settings.view_transform='Raw'
sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_depth='16'
if os.environ.get('DEPTH'): 
    sc.view_layers[0].use_pass_z=True
sc.render.filepath=os.path.abspath(OUT); bpy.ops.render.render(write_still=True)
im=D.images.load(sc.render.filepath); import numpy as np
a=np.empty(W_*H_*4,np.float32); im.pixels.foreach_get(a); np.save(OUT.replace('.exr','.npy'),a.reshape(H_,W_,4)[::-1,:,:3].astype(np.float16)); print('DONE',OUT)
