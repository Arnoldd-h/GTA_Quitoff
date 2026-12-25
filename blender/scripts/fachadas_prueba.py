"""Calle de prueba: edificios de cajas con las capas aplicadas como lo hara el juego (planta baja + pisos + cubierta), vista 3/4.
Uso: python blender/bl.py blender/scripts/fachadas_prueba.py dia|noche   -> TMP/prueba_<modo>.jpg"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fachadas_base import *
SAL=os.path.join(RAIZ,'public','assets','fachadas'); modo=sys.argv[-1]; noche=modo=='noche'; escena(); sc=bpy.context.scene; mats={}
def material(n, color):
    k=(n,color)
    if k in mats: return mats[k]
    m=bpy.data.materials.new(f'{n}'); m.use_nodes=True; nt=m.node_tree; N=nt.nodes.new; L=nt.links.new; b=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED')
    def tx(x,datos): t=N('ShaderNodeTexImage'); t.image=bpy.data.images.load(os.path.join(SAL,f'f{n}_{x}'),check_existing=True); t.image.colorspace_settings.name='Non-Color' if datos else 'sRGB'; return t
    c,no,ma=tx('color.jpg',0),tx('normal.jpg',1),tx('mascara.png',1); se=N('ShaderNodeSeparateColor'); L(ma.outputs[0],se.inputs[0]); mx=N('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='MULTIPLY'
    L(se.outputs[0],mx.inputs[0]); L(c.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=(*[x**2.2 for x in color],1); L(mx.outputs[2],b.inputs['Base Color']); nm=N('ShaderNodeNormalMap'); L(no.outputs[0],nm.inputs['Color']); L(nm.outputs[0],b.inputs['Normal']); L(se.outputs[2],b.inputs['Roughness'])
    if noche: mu=N('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=2.2; L(se.outputs[1],mu.inputs[0]); L(mu.outputs[0],b.inputs['Emission Strength']); L(c.outputs[0],b.inputs['Emission Color'])
    mats[k]=m; return m
def caras(nombre, qs):
    v=[];f=[];uv=[];ms=[]
    for p,t,m in qs: n=len(v); v+=p; f.append(tuple(range(n,n+4))); uv+=t; ms.append(m)
    me=bpy.data.meshes.new(nombre); me.from_pydata(v,[],f); u=me.uv_layers.new(name='UVMap'); [setattr(u.data[i],'uv',q) for i,q in enumerate(uv)]; lm=list(dict.fromkeys(ms)); [me.materials.append(m) for m in lm]
    for i,m in enumerate(ms): me.polygons[i].material_index=lm.index(m)
    o=bpy.data.objects.new(nombre,me); sc.collection.objects.link(o)
def edificio(x,y,w,d,pisos,baja,fila,alta,techo,color):
    mb,ma,mt=material(baja,color),material(alta,color),material(techo,(1,1,1)); h=3.2*(pisos+1); q=[]
    for (ax,ay),(bx,by) in (((x,y),(x+w,y)),((x+w,y),(x+w,y+d)),((x,y+d),(x,y))):
        l=math.hypot(bx-ax,by-ay); u=l/14; medianera=(ax,ay)!=(x,y); a2=material('16',color) if medianera and l>8 and int(alta)<12 else ma
        q.append(([(ax,ay,0),(bx,by,0),(bx,by,3.2),(ax,ay,3.2)],[(0,fila*.25),(u,fila*.25),(u,fila*.25+.25),(0,fila*.25+.25)],mb if a2 is ma else a2)); q.append(([(ax,ay,3.2),(bx,by,3.2),(bx,by,h),(ax,ay,h)],[(0,0),(u,0),(u,pisos/4),(0,pisos/4)],a2))
    if techo=='22': q.append(([(x-.4,y-.6,h-.1),(x+w+.4,y-.6,h-.1),(x+w+.4,y+d/2,h+2.2),(x-.4,y+d/2,h+2.2)],[(0,0),((w+.8)/6,0),((w+.8)/6,(d/2+.6)/6),(0,(d/2+.6)/6)],mt)); q.append(([(x+w+.4,y+d,h),(x-.4,y+d,h),(x-.4,y+d/2,h+2.2),(x+w+.4,y+d/2,h+2.2)],[(0,0),(w/6,0),(w/6,1),(0,1)],mt))
    else: q.append(([(x,y,h),(x+w,y,h),(x+w,y+d,h),(x,y+d,h)],[(0,0),(w/6,0),(w/6,d/6),(0,d/6)],mt))
    caras(f'ed{x}',q)
x=0
for w,p,b,f,a,t,c in ((14,2,'17',0,'00','22',(.98,.97,.94)),(10.5,2,'17',2,'01','22',(.96,.90,.72)),(14,2,'18',0,'02','23',(.80,.62,.50)),(7,3,'18',1,'04','24',(.6,.8,.7)),(10.5,3,'20',1,'05','23',(.62,.78,.86)),(10.5,4,'19',0,'08','23',(.93,.86,.70)),(14,6,'21',1,'10','25',(.90,.82,.70)),(17.5,9,'21',2,'12','25',(1,1,1))): edificio(x,0,w,12,p,b,f,a,t,c); x+=w
g=bpy.data.materials.new('suelo'); g.use_nodes=True; next(n for n in g.node_tree.nodes if n.type=='BSDF_PRINCIPLED').inputs['Base Color'].default_value=(.09,.09,.09,1); caras('suelo',[([(-60,-60,0),(160,-60,0),(160,60,0),(-60,60,0)],[(0,0)]*4,g)])
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; bg=next(n for n in w.node_tree.nodes if n.type=='BACKGROUND'); bg.inputs[0].default_value=(.02,.03,.06,1) if noche else (.42,.58,.85,1); bg.inputs[1].default_value=.6 if noche else .8
s=bpy.data.lights.new('sol','SUN'); s.energy=.15 if noche else 3.2; s.angle=.01; s.color=(1,.95,.86); so=bpy.data.objects.new('sol',s); so.rotation_euler=(math.radians(48),0,math.radians(-38)); sc.collection.objects.link(so)
ca=bpy.data.cameras.new('c'); ca.lens=26; co=bpy.data.objects.new('c',ca); co.location=(4,-19,5.2); co.rotation_euler=(math.radians(92),0,math.radians(-48)); sc.collection.objects.link(co); sc.camera=co
r=sc.render; r.engine='CYCLES'; r.resolution_x=1024; r.resolution_y=640; c=sc.cycles; c.samples=40; c.max_bounces=2; c.use_denoising=False; c.device='CPU'; sc.view_settings.view_transform='Standard'
r.image_settings.file_format='JPEG'; r.image_settings.quality=92; r.filepath=os.path.join(TMP,f'prueba_{modo}.jpg'); bpy.ops.render.render(write_still=True)
