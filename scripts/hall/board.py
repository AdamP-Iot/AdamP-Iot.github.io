"""The ESP32 board on the workbench: python scripts/hall/board.py amber 1800 40 out/board.exr"""
import bpy, math, sys, os, random
import numpy as np
from mathutils import Vector
LIGHT,W,SPP,OUT=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]; random.seed(3)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; D=bpy.data
def mat(n,c,r=.5,m=0,emit=None,p=0,coat=0,noise=None,bump=0):
    k=D.materials.new(n); k.use_nodes=True; b=k.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m; b.inputs['Coat Weight'].default_value=coat
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=p
    if noise:
        nt=k.node_tree; t=nt.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=noise[0]; t.inputs['Detail'].default_value=6
        co=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(co.outputs['Object'],t.inputs['Vector'])
        q=nt.nodes.new('ShaderNodeMapRange'); q.inputs[1].default_value=.35; q.inputs[2].default_value=.65; q.inputs[3].default_value=noise[1]; q.inputs[4].default_value=noise[2]
        nt.links.new(t.outputs[0],q.inputs[0]); nt.links.new(q.outputs[0],b.inputs['Roughness'])
        if bump: g=nt.nodes.new('ShaderNodeBump'); g.inputs['Strength'].default_value=bump; g.inputs['Distance'].default_value=.02; nt.links.new(t.outputs[0],g.inputs['Height']); nt.links.new(g.outputs[0],b.inputs['Normal'])
    return k
root=D.objects.new('board',None); sc.collection.objects.link(root)
def add(o,par=True): sc.collection.objects.link(o); o.parent=root if par else None; return o
def box(x,y,z,sx,sy,sz,m,bev=.05,par=True,rz=0):
    me=D.meshes.new('b'); v=[(a*sx/2,b*sy/2,c*sz/2) for a in(-1,1) for b in(-1,1) for c in(-1,1)]
    me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]); me.materials.append(m)
    o=add(D.objects.new('b',me),par); o.location=(x,y,z); o.rotation_euler[2]=rz
    if bev: k=o.modifiers.new('k','BEVEL'); k.width=min(bev,min(sx,sy,sz)*.35); k.segments=3
    return o
def cyl(x,y,z,r,h,m,n=48,par=True):
    vs=[(math.cos(2*math.pi*j/n)*r,math.sin(2*math.pi*j/n)*r,k*h) for k in(0,1) for j in range(n)]
    fs=[(j,(j+1)%n,n+(j+1)%n,n+j) for j in range(n)]+[tuple(range(n,2*n)),tuple(range(n))[::-1]]
    me=D.meshes.new('c'); me.from_pydata(vs,[],fs); me.materials.append(m); o=add(D.objects.new('c',me),par); o.location=(x,y,z)
    k=o.modifiers.new('k','BEVEL'); k.width=min(.05,h*.2,r*.2); k.segments=3; k.angle_limit=.6; k.limit_method='ANGLE'; return o
f0=D.fonts.load(os.path.abspath('archivo.ttf'))
silk=mat('silk',(.82,.82,.8),.6); 
def text(b,x,y,z,s,m=silk,rz=0,al='CENTER',par=True):
    c=D.curves.new('t','FONT'); c.font=f0; c.body=b; c.size=s; c.extrude=.004; c.align_x=al; c.align_y='CENTER'; c.materials.append(m)
    o=add(D.objects.new('t',c),par); o.location=(x,y,z); o.rotation_euler[2]=rz; return o
# one unit is one millimetre
pcb=mat('pcb',(.012,.013,.015),.38,coat=.5,noise=(1.2,.3,.45)); gold=mat('gold',(.9,.62,.25),.25,1); tin=mat('tin',(.72,.73,.74),.3,1)
steel=mat('steel',(.62,.63,.64),.3,1); chip=mat('chip',(.012,.012,.013),.55); plast=mat('plast',(.014,.014,.015),.4); cap=mat('cap',(.42,.27,.16),.5); white=mat('w',(.8,.8,.78),.5)
bench=mat('bench',(.028,.029,.032),.4,noise=(.05,.16,.5),bump=.25); trace=mat('trace',(.02,.024,.028),.34,coat=.5)
box(0,0,0,28,51.5,1.6,pcb,.25)
Z=.8
for sx in(-1,1):
    box(sx*12.7,0,-2.2+0,2.5,38.2,2.5,plast,.1)
    for i in range(15):
        y=17.8-i*2.54; box(sx*12.7,y,-1.4,.64,.64,9,gold,.08); cyl(sx*12.7,y,Z,.95,.06,gold,24)
        c=add(D.objects.new('s',D.meshes.new('s'))); bm=D.meshes.new('d')
        cyl(sx*12.7,y,Z,.62,.42,tin,20)
L=['EN','VP','VN','D34','D35','D32','D33','D25','D26','D27','D14','D12','D13','GND','VIN']; R=['D23','D22','TX0','RX0','D21','D19','D18','D5','TX2','RX2','D4','D2','D15','GND','3V3']
for i in range(15): text(L[i],-10.0,17.8-i*2.54,Z+.01,1.05); text(R[i],10.0,17.8-i*2.54,Z+.01,1.05)
# module with its shield and antenna
box(0,13.0,Z+.4,18,25.5,.8,pcb,.1); M=Z+.8
box(0,9.6,M+1.15,15.8,17.4,2.3,tin,.35)
for a,b in((-1,-1),(-1,1),(1,-1),(1,1)): box(a*8.0,9.6+b*6,M+.5,.25,3,1,tin,.05)
ink=mat('ink',(.16,.165,.17),.5,.4); text('ESP32',0,12.4,M+2.31,3.1,ink); text('WROOM-32',0,8.6,M+2.31,1.5,ink); text('Wi-Fi  +  Bluetooth',0,5.6,M+2.31,1.0,ink)
xs=[-7+i*2 for i in range(8)]
for i,x in enumerate(xs): box(x,21.8,M+.03,.55,5.2,.05,gold,0)
for i in range(7): box(xs[i]+1,24.15 if i%2 else 19.45,M+.03,2.5,.55,.05,gold,0)
for sx in(-1,1):
    for i in range(14): box(sx*9.0,2.0+i*1.27,Z+.42,.9,.75,.86,gold,.04)
# parts at the bottom
box(0,-23.4,Z+1.3,7.6,5.8,2.6,steel,.45); box(0,-26.32,Z+1.3,6.4,.1,1.7,chip,.1); box(0,-26.2,Z+1.25,5.2,.5,.7,plast,.05)
for x in(-9.6,9.6):
    box(x,-22.6,Z+.75,4.2,3.1,1.5,steel,.15); cyl(x,-22.6,Z+1.5,.85,.75,white,32); text('EN' if x<0 else 'BOOT',x,-19.9,Z+.01,1.1)
box(-2.6,-10.2,Z+.55,5,5,.9,chip,.12); text('CP2102',-2.6,-10.2,Z+1.01,.95,ink)
for i in range(7):
    for a in(-1,1): box(-2.6+a*2.6,-12.1+i*.64,Z+.12,.5,.3,.2,tin,0); box(-4.5+i*.64,-10.2+a*2.6,Z+.12,.3,.5,.2,tin,0)
box(5.2,-14.2,Z+.9,3.6,6.5,1.6,chip,.15,rz=0); box(8.0,-14.2,Z+.5,1.6,3.2,.25,tin,.05)
for i in(-1,0,1): box(2.9,-14.2+i*2.3,Z+.3,1.4,.75,.25,tin,.05)
for i in range(16):
    x=random.choice([-7.6,-6.2,1.6,3.2,4.8,6.6]); y=random.uniform(-18.5,-5.0)
    if abs(x-5)<2.6 and y<-9.8 or abs(x+2.6)<4 and -14<y<-6: continue
    box(x,y,Z+.35,.85,1.7,.7,cap if i%2 else chip,.06)
    for e in(-1,1): box(x,y+e*.75,Z+.35,.9,.36,.74,tin,.06)
for x,c in((-7.7,(1,.02,.02)),(7.6,(.05,.2,1))):
    box(x,-4.6 if x<0 else -5.4,Z+.35,1.0,1.9,.6,mat('led',c,.3,0,c,(26 if LIGHT!='day' else 6)),.08)
for i in range(22):
    x0=random.uniform(-9,9); y0=random.uniform(-18,-1); box(x0,y0,Z+.012,.22,random.uniform(2,9),.03,trace,0); box(x0+1,y0,Z+.012,random.uniform(2,7),.22,.03,trace,0)
for i in range(26): cyl(random.uniform(-9,9),random.uniform(-19,-1),Z,.24,.03,gold,16)
# wires to the light sensor
def wire(pts,m,r=.62):
    c=D.curves.new('w','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=6; c.resolution_u=24; s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for q,pt in zip(s.bezier_points,pts): q.co=pt; q.handle_left_type=q.handle_right_type='AUTO'
    c.materials.append(m); return add(D.objects.new('w',c),False)
root.rotation_euler=(0,0,math.radians(-28)); root.location=(6,0,6.2)
from mathutils import Matrix
Rm=Matrix.Rotation(math.radians(-28),3,'Z')
def at(x,y,z): return tuple(Rm@Vector((x,y,z))+Vector((6,0,6.2)))
for i,(sx,k,col,end) in enumerate(((-1,1,(.55,.02,.02),(-70,22,1)),(-1,3,(.7,.32,.01),(-72,8,1)),(-1,5,(.02,.35,.08),(-74,-6,1)),(1,9,(.03,.09,.5),(80,-30,1)))):
    y=17.8-k*2.54; a=at(sx*12.7,y,-7); b=at(sx*18,y,-6.0); w=mat('wire',col,.35,coat=.2); wire([a,b,(end[0]*.55,end[1]*1.2,1.2),end,(end[0]*2.4,end[1]*1.6,.9)],w)
box(0,0,-1,900,900,2,bench,0,par=False)
# light
w=D.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=w.node_tree.nodes['Background']; bg.inputs[0].default_value=(.35,.5,.8,1); bg.inputs[1].default_value=.012
def area(p,at_,sx,sy,c,e):
    l=D.lights.new('a','AREA'); l.shape='RECTANGLE'; l.size=sx; l.size_y=sy; l.color=c; l.energy=e*1000
    o=add(D.objects.new('a',l),False); o.location=p; o.rotation_euler=(Vector(at_)-Vector(p)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False
if LIGHT=='day':
    bg.inputs[0].default_value=(.95,.97,1,1); bg.inputs[1].default_value=.35; area((-60,90,140),(0,0,0),120,60,(1,.97,.93),420); area((120,-40,60),(0,0,0),50,60,(.9,.95,1),90)
else:
    area((-90,110,70),(0,0,4),120,26,(.55,.7,1),150)
    area((95,46,26),(0,0,4),16,34,{'red':(1,.022,.028),'amber':(1,.36,.012),'green':(.03,1,.16)}[LIGHT],330)
    area((20,-120,90),(0,0,4),30,20,(.8,.88,1),46)
    area((30,120,95),(6,5,8),90,46,(.62,.74,1),95)
cam=D.cameras.new('c'); co=add(D.objects.new('c',cam),False); sc.camera=co; pos=Vector((-20,-74,62)); tgt=Vector((1,-1,5)); co.location=pos; co.rotation_euler=(tgt-pos).to_track_quat('-Z','Y').to_euler()
cam.lens=52; cam.clip_end=5000; cam.dof.use_dof=True; cam.dof.focus_distance=(at(0,6,3)-np.array(pos)).__abs__().sum() if False else (Vector(at(0,4,4))-pos).length; cam.dof.aperture_fstop=.0075*1; 
cam.dof.aperture_fstop=float(os.environ.get('F','.02'))
H=round(W*10/16/2)*2; sc.render.engine='CYCLES'; cy=sc.cycles; cy.samples=SPP; cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'; cy.max_bounces=6; cy.sample_clamp_indirect=6
sc.render.resolution_x=W; sc.render.resolution_y=H; sc.view_settings.view_transform='Raw'; sc.render.image_settings.file_format='OPEN_EXR'
sc.render.filepath=os.path.abspath(OUT); bpy.ops.render.render(write_still=True); im=D.images.load(sc.render.filepath); a=np.empty(W*H*4,np.float32); im.pixels.foreach_get(a); np.save(OUT.replace('.exr','.npy'),a.reshape(H,W,4)[::-1,:,:3].astype(np.float16)); print('DONE',float(a.mean()))
