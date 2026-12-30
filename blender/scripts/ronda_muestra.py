"""Muestrario de las piezas de La Ronda.  python blender/bl.py blender/scripts/ronda_muestra.py [filtro ...]
Las cuelga en una pared como se ven desde la calle, guarda blender/out/ronda_piezas.blend y saca una lamina por tanda."""
import sys, pathlib; sys.path.insert(0,str(pathlib.Path(__file__).parent)); from ronda_base import *
a=sys.argv[sys.argv.index("--")+1:]; limpia(); P=lee_piezas((0,1)); sc=bpy.context.scene
TINTE={"balcon_rojo":"#b5402c","repisa_roja":"#b5402c","puerta_tablas":"#22406b","ventana_azul":"#22406b","porton":"#a8743a","puerta_montante":"#8a5128","portada_dintel":"#8f867e","rejilla":"#5b5855","puerta_celosia":"#3c3a3a","puerta":"#5b2a1c","ventana":"#5f3420","puertaventana":"#7a4526","tienda":"#6a3a22","balcon_can":"#efe7b8"}
def tinte(n): return next((v for k,v in sorted(TINTE.items(),key=lambda t:-len(t[0])) if n.startswith(k)),"#f1eee6")
L=sorted(n for n,l in P if l==0); print("piezas",len(L)); print("  ".join(f"{n} {tris(P[(n,0)].data)}/{tris(P[(n,1)].data)}" for n in L)); print("total lod0",sum(tris(P[(n,0)].data) for n in L),"lod1",sum(tris(P[(n,1)].data) for n in L))
x=0; y=0; sitio={}
for n in L:
    o=P[(n,0)]; sc.collection.objects.link(o); o.color=(*c(tinte(n)),1); b=[Vector(v) for v in o.bound_box]; x0=min(v.x for v in b); x1=max(v.x for v in b); z0=min(v.z for v in b); z1=max(v.z for v in b); w=x1-x0
    q=P[(n,1)]; sc.collection.objects.link(q); q.color=o.color; q.hide_render=True; q.hide_set(True); sitio[n]=(w,z0,z1,x0)
def lamina(noms,sal,ancho=1700,az=24,el=-12,porfila=6):
    """Varias filas en una pared; la camara, algo por debajo, como desde la calle."""
    for n in L: P[(n,0)].hide_render=n not in noms
    F=[noms[i:i+porfila] for i in range(0,len(noms),porfila)]; W=max(sum(sitio[n][0]+.35 for n in f) for f in F); Z=0
    for f in F[::-1]:
        X=0; al=max(sitio[n][2]-sitio[n][1] for n in f); e=(W-sum(sitio[n][0]+.35 for n in f))/max(1,len(f))
        for n in f: w,z0,z1,x0=sitio[n]; P[(n,0)].location=(X-x0+e/2,0,Z-z0); X+=w+.35+e
        Z+=al+.35
    m=bpy.data.meshes.new("pared"); m.from_pydata([(-3,.1,-2),(W+3,.1,-2),(W+3,.1,Z+2),(-3,.1,Z+2)],[],[(0,1,2,3)]); po=bpy.data.objects.new("pared",m); mt=bpy.data.materials.new("pared"); mt.use_nodes=True; mt.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value=(.42,.40,.36,1); m.materials.append(mt); sc.collection.objects.link(po)
    h=int(ancho*min(1.,max(.3,Z/W*1.02))); d=Vector((math.sin(math.radians(az))*math.cos(math.radians(el)),-math.cos(math.radians(az))*math.cos(math.radians(el)),math.sin(math.radians(el))))*max(W/.66,Z/.66*ancho/h); k=camara(sc,Vector((W/2-.17,0,Z/2-.17))+d,(W/2-.17,0,Z/2-.17),50); prepara(sc,ancho,h,24,expo=-.35); sc.render.filepath=str(TRA/"p"/f"{sal}.png"); bpy.ops.render.render(write_still=True); bpy.data.objects.remove(k); bpy.data.objects.remove(po)
sol(sc,3.,-30,48,f=.6); (TRA/"p").mkdir(exist_ok=True,parents=True)
G=dict(m_balcones=[n for n in L if n.startswith(("balcon","baranda"))],m_puertas=[n for n in L if n.startswith(("puerta_","porton","tienda"))],m_ventanas=[n for n in L if n.startswith(("ventana","puertaventana","reja","rejilla"))],m_piedra=[n for n in L if n.startswith(("portada","repisa","umbral","grada"))],m_varios=[n for n in L if n.startswith(("farol","foco","bolardo","sumidero","mastil","medidor","maceta","jardinera","bandera"))])
for k,v in G.items():
    if v and (not a or k in a): lamina(v,k)
for n in L: P[(n,0)].hide_render=False
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/"ronda_piezas.blend"),compress=True)
