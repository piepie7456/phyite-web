"""Build the C919 exhibit in Blender 5.2. Coordinates are metres, +X forward, Z up.
Run blender -b --factory-startup --python scripts/build-c919.py from the repo root.
"""
import bpy, bmesh, os
from math import sin, cos, pi, sqrt, radians
from mathutils import Vector
from collections import defaultdict
from pathlib import Path

bpy.ops.wm.read_factory_settings(use_empty=True)
root = Path.cwd()
out = root / 'client/public/models'
out.mkdir(parents=True, exist_ok=True)
parts = defaultdict(lambda: [[],[]])
group = 'Fuselage'
def material(name, hex, metal=0, rough=.35):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    node = mat.node_tree.nodes.get("Principled BSDF")
    node.inputs['Base Color'].default_value = tuple((v/255)**2.2 for v in bytes.fromhex(hex))+(1,)
    node.inputs['Metallic'].default_value = metal
    node.inputs['Roughness'].default_value = rough
    return mat

white=material('Porcelain','f4f6fa',.09,.29)
pearl=material('Pearl grey','d7dce3',.16)
edge=material('Titanium','aeb8c4',.69,.26)
seam=material('Panel lines','81899a',.28)
al=material('Brushed alloy','d1d9e3',.56,.24)
steel=material('Steel','606b76',.63,.31)
fan=material('Fan blades','3e444b',.56)
black=material('Rubber','181b21',.03,.63)
inside=material('Intake','121820',.13)
window=material('Cabin glass','253447',.4,.18)
glass=material('Flight deck','182435',.29,.32)
blue=material('COMAC blue','103e86',.15)
green=material('COMAC green','83bd30')
red=material('C919 red','dc1c32')

def add(m, points, faces, smooth=False):
    vs,fs=parts[group,m,smooth]
    n=len(vs)
    vs.extend(points)
    fs.extend(tuple(n+i for i in f) for f in faces)
def loft(m, rings, cap=False, smooth=True):
    k=len(rings[0])
    faces=[(i+j,i+(j+1)%k,i+(j+1)%k+k,i+j+k) for i in range(0,(len(rings)-1)*k,k) for j in range(k)]
    add(m, [v for r in rings for v in r],faces,smooth)
    if cap:
        for r in [rings[0],rings[-1]]: add(m,r,[range(k)])
def lathe(m, rows, y=0, z=0, n=40, cap=False):
    loft(m,[[(x,y+r*cos(a*2*pi/n),z+h+r*sin(a*2*pi/n)) for a in range(n)] for x,r,h in rows],cap)
def rod(m, a,b,r,n=10):
    a,b=Vector(a),Vector(b)
    axis=(b-a).normalized()
    u=axis.orthogonal().normalized()*r
    v=axis.cross(u)
    loft(m,[[tuple(p+u*cos(t*2*pi/n)+v*sin(t*2*pi/n)) for t in range(n)] for p in (a,b)],True)
def panel(m,points,vec):
    loft(m, [points,[tuple(Vector(p)+Vector(vec)) for p in points]], True,False)
def oval(m, x,y,z,rx,ry,rz):
    loft(m,[[(x+rx*sin(b),y+ry*cos(b)*cos(a*pi/10),z+rz*cos(b)*sin(a*pi/10)) for a in range(20)] for b in [j*pi/12 for j in range(-6,7)]])
# Body stations (x, half width, centre height, half height).
body=[(-19.45,.13,4.62,.13),(-19,.26,4.6,.25),(-17,.58,4.54,.59),(-15,.92,4.46,.95),(-13,1.31,4.33,1.36),(-11,1.66,4.17,1.7),(-9,1.89,4.05,1.94),(-7,1.98,4,2.03),(-5,1.98,4,2.03),(12.5,1.98,4,2.03),(14,1.96,3.99,2.02),(15,1.87,3.965,1.985),(15.65,1.77,3.92,1.91),(16.25,1.63,3.84,1.78),(16.8,1.47,3.70,1.57),(17.35,1.28,3.56,1.35),(17.85,1.1,3.48,1.17),(18.4,.91,3.47,.98),(18.87,.7,3.48,.76),(19.2,.47,3.49,.52),(19.38,.26,3.5,.29),(19.45,.012,3.5,.012)]
loft(white,[[(x,r*cos(a*pi/36),h+rz*sin(a*pi/36)) for a in range(72)] for x,r,h,rz in body],True)
lathe(steel,[(-19.452,.119,4.62),(-19.47,.11,4.62)],cap=True)
def skin(x,z):
    for p,q in zip(body,body[1:]):
        if p[0]<=x<=q[0]:
            t=(x-p[0])/(q[0]-p[0])
            r,h,rz=[a+t*(b-a) for a,b in zip(p[1:],q[1:])]
            return r*sqrt(max(.0001,1-((z-h)/rz)**2))
    return 0
def rounded(x,z,w,h,r):
    return [(x+i*(w/2-r)+r*cos(a*pi/8),z+j*(h/2-r)+r*sin(a*pi/8)) for i,j,k in [(1,1,0),(-1,1,4),(-1,-1,8),(1,-1,12)] for a in range(k,k+5)]
def patch(m,coords,proj,step=.17):
    # Subdivide decal triangles to follow curved panels.
    bm=bmesh.new()
    bm.faces.new([bm.verts.new((x,z,0)) for x,z in coords])
    bmesh.ops.triangulate(bm,faces=list(bm.faces))
    for _ in range(5):
        edges=[e for e in bm.edges if e.calc_length()>step]
        if not edges: break
        bmesh.ops.subdivide_edges(bm,edges=edges,cuts=1,use_grid_fill=True)
    bm.verts.index_update()
    add(m,[proj(v.co.x,v.co.y) for v in bm.verts],[[v.index for v in f.verts] for f in bm.faces],True)
    bm.free()
def line(m,coords,proj,r=.012):
    for a,b in zip(coords,coords[1:]):
        n=max(1,int((Vector(a)-Vector(b)).length/.14))
        p=[proj(*Vector(a).lerp(Vector(b),i/n)) for i in range(n+1)]
        for u,v in zip(p,p[1:]): rod(m,u,v,r,5)
def lettering(m,word,cx,cz,w,h,proj,italic=False,tilt=0):
    cr=bpy.data.curves.new('Livery','FONT')
    cr.body=word
    if os.name=='nt': cr.font=bpy.data.fonts.load('C:/Windows/Fonts/arialbd.ttf',check_existing=True)
    cr.shear=.2 if italic else 0
    cr.resolution_u=5
    obj=bpy.data.objects.new('Label',cr)
    bpy.context.collection.objects.link(obj)
    bpy.context.view_layer.update()
    mesh=bpy.data.meshes.new_from_object(obj.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    xs=[v.co.x for v in mesh.vertices]; zs=[v.co.y for v in mesh.vertices]
    pts=[]
    for a,b in zip(xs,zs):
        x=w*((a-min(xs))/(max(xs)-min(xs))-.5)
        z=h*((b-min(zs))/(max(zs)-min(zs))-.5)
        pts.append(proj(cx+x*cos(tilt)-z*sin(tilt),cz+z*cos(tilt)+x*sin(tilt)))
    add(m,pts,[f.vertices[:] for f in mesh.polygons])
    bpy.data.objects.remove(obj,do_unlink=True)
    bpy.data.meshes.remove(mesh)
for s in [-1,1]:
    group='Port markings' if s==1 else 'Starboard markings'
    def side(x,z,d=.012): return x,s*(skin(x,z)+d),z
    # Flush oval windows, aluminium rims and door outlines.
    for x in [11.92-i*.508 for i in range(42)]:
        if abs(x-2.22)<.59: continue
        for m,w,h,d in [(edge,.305,.444,.008),(window,.25,.381,.016)]:
            ring=rounded(x,4.48,w,h,w*.46)
            add(m,[side(x,4.48,d)]+[side(a,b,d) for a,b in ring],[(0,i+1,(i+1)%len(ring)+1) for i in range(len(ring))],True)
    for x,z,w,h in [(13.46,4.49,.97,2.01),(-10.37,4.59,.94,1.94),(2.22,4.43,.77,1.4)]:
        pts=rounded(x,z,w,h,.16)
        line(seam,pts+[pts[0]],side,.017)
        patch(window,rounded(x,4.55,.145,.207,.07),side)
        patch(red,rounded(x+.14,4.29,.107,.045,.015),side)
        line(steel,[(x-.12,4.24),(x+.14,4.24)],side,.018)
        for i in [-1,1]: line(edge,[(x-w*.45,z+i*h*.32),(x-w*.57,z+i*h*.32)],side,.032)
    # Raked four-pane windscreen. Map by polar angle about the fuselage axis.
    def cockpit(x,a,d=.02):
        p,q=next((p,q) for p,q in zip(body,body[1:]) if p[0]<=x<=q[0])
        t=(x-p[0])/(q[0]-p[0])
        r,h,rz=[u+t*(v-u) for u,v in zip(p[1:],q[1:])]
        return x,s*(r+d)*sin(a),h+(rz+d)*cos(a)
    for coords in [[(17.55,.033),(16.83,.03),(16.39,.697),(17.08,.81)],[(16.29,.74),(15.55,.86),(15.39,1.1),(15.52,1.155),(16.98,.868)]]:
        patch(glass,coords,cockpit,.07)
        line(steel,coords+[coords[0]],cockpit,.022)
    for z in (3.72,3.83): rod(steel,side(16.66,z),side(16.91,z-.06,.12),.018)
    line(pearl,[(17.94,0),(17.94,pi)],cockpit,.015)
    def logo(x,z): return side(8.17-s*x,z,.03)
    lettering(blue,'COMAC',-.58,5.21,2.85,.412,logo,True)
    lettering(red,'C919',2.43,5.21,2.16,.412,logo,True)
    line(blue,[(1.05,4.97),(1.16,5.44)],logo,.016)
    for col,dx,dz in [(blue,0,0),(green,.28,.105)]:
        patch(col,[(-3.55+dx,5.38+dz),(-3.32+dx,5.38+dz),(-2.94+dx,5.10+dz),(-2.53+dx,5.31+dz),(-2.42+dx,5.24+dz),(-2.96+dx,4.96+dz)],logo)

group='Vertical stabilizer'
fin=[(5.04,-8.52,-17.06,.36),(5.99,-10.94,-17.22,.347),(6.47,-11.86,-17.32,.31),(7.15,-12.55,-17.48,.288),(11.78,-16.03,-18.52,.14),(12.02,-16.36,-18.57,.12),(12.03,-16.51,-18.57,.10)]
def thickness(t): return .35+.65*sin(pi*t)**.6
def finproj(x,z):
    p,q=next((p,q) for p,q in zip(fin,fin[1:]) if p[0]<=z<=q[0])
    u=(z-p[0])/(q[0]-p[0])
    a,b,r=[i+u*(j-i) for i,j in zip(p[1:],q[1:])]
    return r*thickness(max(0,min(1,(x-a)/(b-a))))
loft(blue,[[(x+(b-x)*t/14,s*r*thickness(t/14),z) for s in [-1,1] for t in (range(15) if s==1 else range(14,-1,-1))] for z,x,b,r in fin],True)
for s in [-1,1]:
    def tail(x,z): return x,s*(finproj(x,z)+.02),z
    # Sweep the green and white cheatlines across the fin.
    for m,start,end in [(white,0,.43),(green,.43,.79),(white,.79,1)]:
        strips=[]
        for i in range(41):
            u=i/40
            bot=5.08
            top=5.86+2.96*u**1.47
            row=[]
            for j in range(7):
                z=bot+(top-bot)*(start+(end-start)*j/6)
                p,q=next((p,q) for p,q in zip(fin,fin[1:]) if p[0]<=z<=q[0])
                k=(z-p[0])/(q[0]-p[0])
                x=(p[1]*(1-u)+p[2]*u)*(1-k)+(q[1]*(1-u)+q[2]*u)*k
                row.append(tail(x,z))
            strips.extend(row)
        add(m,strips,[(i,i+1,i+8,i+7) for i in range(280) if i%7!=6],True)
    lettering(white,'C919',0,9.42,3.09,.86,lambda x,z:tail(-15.88-s*x,z),False,s*.49)
group='Fairings'
oval(pearl,.48,0,2.55,6.5,2.32,.916)
for x,z in [(9,6.01),(-3,6.02),(-8,5.94)]:
    panel(white,[(x,-.035,z),(x-.16,-.035,z+.35),(x-.22,-.035,z+.35),(x-.38,-.035,z)],(0,.07,0))
for z in [1.62,6.04]: oval(red,1,0,z,.126,.112,.069)

# Airfoils use a cosine-spaced chord, rounded leading edge, tapered trailing edge.
def air(st,t,sign):
    y,lead,back,h,r=st
    return (lead+(back-lead)*t,s*y,h+.13*r*(1-2*t)+r*(.14*sin(t*pi)+sign*(.2969*sqrt(t)-.126*t-.3516*t*t+.2843*t**3-.1015*t**4)*10))
def wing(stations):
    ts=[(1-cos(i*pi/22))/2 for i in range(23)]
    loft(pearl,[[air(row,t,sign) for sign in [1,-1] for t in (ts if sign==1 else ts[-1:0:-1])] for row in stations],True)
    for a,b in zip(stations,stations[1:]):
        for t in [.15,.717,.91]:
            rod(seam,air(a,t,1),air(b,t,1),.012,5)
        for k in [1,-1]:
            for t,u in zip(ts[:4],ts[1:5]):
                add(al,[(x,y,z+k*.009) for x,y,z in [air(a,t,k),air(a,u,k),air(b,u,k),air(b,t,k)]],[(0,1,2,3)],True)
    for st in stations[1:-1]:
        for t,u in [(0,.05),(.05,.15),(.715,.85),(.85,1)]:
            rod(seam,air(st,t,1),air(st,u,1),.009,5)
for s in [-1,1]:
    group='Wing '+str(s)
    wing([(1.05,6.59,-2.92,2.75,.61),(2.3,5.8,-2.85,2.79,.51),(5.8,4,-2.49,3.07,.357),(8.5,2.58,-2.45,3.29,.275),(12,.75,-3.14,3.58,.198),(15.25,-.98,-3.76,3.84,.141),(16.95,-1.9,-4.05,4,.098),(17.2,-2.15,-4.1,4.15,.089),(17.84,-3.44,-4.68,5.33,.06),(17.9,-3.66,-4.74,5.43,.04)])
    oval(red if s==1 else green,-2.03,17.04*s,4.09,.127,.066,.05)
    for y,x,h in [(4.61,-2.5,2.46),(8.4,-2.52,2.98),(11.7,-3.13,3.35),(14.25,-3.62,3.63)]:
        lathe(pearl,[(x-1.29,.012,.06),(x-.83,.13,0),(x,.197,0),(x+1.33,.133,.06),(x+1.78,.01,.13)],s*y,h,16)
    group='Horizontal tail '+str(s)
    wing([(.3,-12.82,-17.44,4.52,.28),(1.12,-13.39,-17.58,4.65,.219),(6.04,-16.88,-18.39,5.29,.073)])
    group='Turbofan '+str(s)
    y=s*6.3
    h=1.87
    def shell(m,points):
        lathe(m,[(a,b,0) for a,b in points],y,h,64)
    shell(white,[(2.54,1.02),(2.98,1.148),(3.75,1.24),(4.7,1.299),(5.65,1.3),(6.17,1.253),(6.48,1.195)])
    shell(al,[(6.48,1.195),(6.6,1.157),(6.65,1.093),(6.64,1.054),(6.59,1.016),(6.47,1.001)])
    shell(steel,[(6.47,1.001),(6.33,.988),(6.18,.986)])
    shell(inside,[(6.18,.986),(5.83,1.003),(5.81,.001)])
    shell(steel,[(2.55,1.02),(2.5,.998),(2.51,.947),(2.89,.941)])
    shell(inside,[(2.86,.96),(2.78,.58)])
    shell(fan,[(2.8,.69),(2.27,.6),(1.97,.48),(1.96,.22)])
    shell(steel,[(2,.31),(1.74,.23),(1.27,.012)])
    shell(fan,[(6.32,.004),(6.28,.106),(6.1,.217),(5.83,.262)])
    for i in range(18):
        a=i*pi/9
        blade=[]
        for r,t in [(.21,.04),(.44,.18),(.72,.24),(.94,.2),(.998,.15)]:
            for j in range(4):
                b=a+t+j*.124
                blade.append((6.01+.039*r-j*.047,y+r*cos(b),h+r*sin(b)))
        add(fan,blade,[(k,k+1,k+5,k+4) for k in range(16) if k%4<3],True)
        for k in range(0,16,4): rod(steel,blade[k],blade[k+4],.009,5)
    for x,r in [(3.76,1.242),(5.65,1.302)]:
        shell(edge,[(x,r),(x+.025,r)])
    panel(pearl,[(x,y-.169,z) for x,z in [(1.28,2.71),(3.57,3.47),(5.71,3.31),(6,3.05),(3.01,2.58)]],(0,.338,0))
    oval(white,4.84,y,3.17,1.12,.215,.201)

group='Landing gear'
for x,y,r,w,span in [(14.17,0,.382,.187,.16),(.7,3.81,.59,.38,.425),(.7,-3.81,.59,.38,.425)]:
    rod(steel,(x,y-span-w/2,r),(x,y+span+w/2,r),.12)
    rod(al,(x,y,r),(x-.22,y,2.64),.115 if y else .081)
    rod(steel,(x-.09,y,r+.6),(x-.2,y,2.54),.169 if y else .112)
    rod(edge,(x-.08,y,r+.34),(x-1.15 if not y else x+.72,y*.64,2.3),.072)
    for s in [-1,1]:
        panel(pearl,[(x+dx,y+s*.155,z) for dx,z in [(-.49,1.39),(.22,1.32),(.4,2.47),(-.66,2.47)]],(0,s*.042,0))
        cy=y+s*span
        loft(black,[[(x+r*b*cos(i*pi/20),cy+a*w,r+r*b*sin(i*pi/20)) for i in range(40)] for a,b in [(-.48,.52),(-.53,.69),(-.47,.86),(-.36,.98),(-.2,1),(.2,1),(.36,.98),(.47,.86),(.53,.69),(.48,.52)]])
        for m,r1,t in [(edge,.54,.501),(steel,.421,.52),(al,.31,.539),(seam,.146,.565)]:
            rod(m,(x,cy-t*w,r),(x,cy+t*w,r),r*r1,24)
        for i in range(8):
            a=i*pi/4
            rod(al,(x+.38*r*cos(a),cy+s*w*.52,r+.38*r*sin(a)),(x+.38*r*cos(a),cy+s*w*.541,r+.38*r*sin(a)),r*.049,6)

assemblies={}
for (name,m,smooth),(vs,fs) in parts.items():
    if name not in assemblies:
        assemblies[name]=bpy.data.collections.new(name)
        bpy.context.scene.collection.children.link(assemblies[name])
    mesh=bpy.data.meshes.new(m.name)
    if name.startswith('Turbofan'):
        vs=[(x+.82,y,z+.08) for x,y,z in vs]
    if name.startswith('Wing'):
        vs=[(x+.49,y,z) for x,y,z in vs]
    mesh.from_pydata(vs,[],fs)
    mesh.validate()
    mesh.materials.append(m)
    bm=bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces))
    bm.to_mesh(mesh)
    bm.free()
    for face in mesh.polygons: face.use_smooth=smooth
    obj=bpy.data.objects.new(name+' | '+m.name,mesh)
    assemblies[name].objects.link(obj)
for font in list(bpy.data.fonts):
    if font.name.startswith('Arial'): bpy.data.fonts.remove(font,do_unlink=True)
bpy.ops.export_scene.gltf(filepath=str(out/'c919.glb'),export_format='GLB',export_texcoords=False,export_yup=True,export_animations=False)
source=root/'artwork'
source.mkdir(exist_ok=True)
scene=bpy.context.scene
scene.render.film_transparent=True
scene.world=bpy.data.worlds.new('Studio')
scene.world.color=(.57,.61,.68)
for pos,power,size in [((1,0,24),6600,17),((18,-24,11),3000,14),((-12,12,15),4900,12)]:
    bpy.ops.object.light_add(type='AREA',location=pos)
    lamp=bpy.context.object
    lamp.data.energy=power
    lamp.data.shape='DISK'
    lamp.data.size=size
    lamp.rotation_euler=(Vector((0,0,3))-lamp.location).to_track_quat('-Z','Y').to_euler()
# Studio is separate from the GLB, where the website supplies lighting and shadows.
scene.render.engine='CYCLES'
scene.cycles.samples=32
scene.cycles.use_denoising=True
scene.render.resolution_x=2400
scene.render.resolution_y=1200
bpy.ops.mesh.primitive_plane_add(size=46)
floor=bpy.context.object
floor.name='Studio | feathered floor'
surface=material('Shadow receiver','dadce3',0,.82)
floor.data.materials.append(surface)
nodes=surface.node_tree.nodes
link=surface.node_tree.links.new
position=nodes.new('ShaderNodeNewGeometry')
length=nodes.new('ShaderNodeVectorMath')
length.operation='LENGTH'
falloff=nodes.new('ShaderNodeMapRange')
falloff.interpolation_type='SMOOTHERSTEP'
falloff.inputs[1].default_value=8
falloff.inputs[2].default_value=22.45
mix=nodes.new('ShaderNodeMixShader')
transparent=nodes.new('ShaderNodeBsdfTransparent')
link(position.outputs['Position'],length.inputs[0])
link(length.outputs['Value'],falloff.inputs[0])
link(falloff.outputs[0],mix.inputs[0])
link(nodes.get('Principled BSDF').outputs[0],mix.inputs[1])
link(transparent.outputs[0],mix.inputs[2])
link(mix.outputs[0],nodes.get('Material Output').inputs[0])
floor.display_type='WIRE'
bpy.ops.object.camera_add(location=(145*sin(.48),-145*cos(.48),11.4))
scene.camera=bpy.context.object
scene.camera.rotation_euler=(Vector((0,0,7.77))-scene.camera.location).to_track_quat('-Z','Y').to_euler()
scene.camera.data.lens=113
scene.camera.data.clip_end=300

# Soft-edged cone on a camera-facing, camera-only scrim behind the plane.
# The light rig above illuminates the model, independently of this visible haze.
bpy.ops.mesh.primitive_plane_add(size=2)
haze=bpy.context.object
haze.name='Studio | overhead light haze'
haze.parent=scene.camera
haze.location=(0,0,-180)
haze.scale=(180*18/113,180*9/113,1)
haze.display_type='WIRE'
haze.visible_shadow=haze.visible_diffuse=haze.visible_glossy=False
mat=material('Soft overhead glow','ffffff')
haze.data.materials.append(mat)
nodes=mat.node_tree.nodes
link=mat.node_tree.links.new
uv=nodes.new('ShaderNodeTexCoord')
split=nodes.new('ShaderNodeSeparateXYZ')
link(uv.outputs['UV'],split.inputs[0])
def calc(op,a,b=0):
    node=nodes.new('ShaderNodeMath')
    node.operation=op
    for i,item in enumerate((a,b)):
        if isinstance(item,(float,int)): node.inputs[i].default_value=item
        else: link(item,node.inputs[i])
    return node.outputs[0]
def smooth(signal,lo,hi):
    node=nodes.new('ShaderNodeMapRange')
    node.interpolation_type='SMOOTHERSTEP'
    link(signal,node.inputs[0])
    node.inputs[1].default_value=lo
    node.inputs[2].default_value=hi
    return node.outputs[0]
y=split.outputs[1]
distance=calc('ABSOLUTE',calc('SUBTRACT',split.outputs[0],.5))
width=calc('SUBTRACT',.368,calc('MULTIPLY',.36,y))
edge_fade=smooth(calc('SUBTRACT',width,distance),-.055,.03)
level=calc('MULTIPLY',smooth(y,.12,.98),calc('SUBTRACT',1,smooth(y,.86,.996)))
opacity=calc('MULTIPLY',level,edge_fade)
glow=nodes.new('ShaderNodeEmission')
glow.inputs[0].default_value=(.89,.93,1,1)
glow.inputs[1].default_value=1.5
mix=nodes.new('ShaderNodeMixShader')
link(opacity,mix.inputs[0])
link(nodes.new('ShaderNodeBsdfTransparent').outputs[0],mix.inputs[1])
link(glow.outputs[0],mix.inputs[2])
link(mix.outputs[0],nodes.get('Material Output').inputs[0])
for i,node in enumerate(nodes):
    node.location=(200*(i//4),280*(i%4))
bpy.ops.object.select_all(action='DESELECT')
for a in bpy.context.screen.areas:
    if a.type=='VIEW_3D':
        a.spaces.active.region_3d.view_distance=52
        a.spaces.active.region_3d.view_rotation=scene.camera.rotation_euler.to_quaternion()
        a.spaces.active.overlay.show_overlays=False
        a.spaces.active.shading.color_type='MATERIAL'
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(source/'C919.blend'),compress=True)
