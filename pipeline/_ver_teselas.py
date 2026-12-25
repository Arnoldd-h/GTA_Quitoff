import gzip,json,struct,sys,numpy as np,pathlib
import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
TT={"i8":np.int8,"u8":np.uint8,"i16":np.int16,"u16":np.uint16,"i32":np.int32,"u32":np.uint32,"f32":np.float32}
def leer(f):
    b=gzip.decompress(open(f,"rb").read()); n=struct.unpack_from("<I",b)[0]; c=json.loads(b[4:4+n]); return {k:(np.frombuffer(b,TT[v[0]],v[3],4+n+v[2]).reshape(-1,v[1]) if v[1]>1 else np.frombuffer(b,TT[v[0]],v[3],4+n+v[2])) if k!="extra" else v for k,v in c.items()}
if __name__=="__main__":
    COL=np.array([[70,70,75],[105,105,110],[150,130,110],[200,200,200],[175,170,155],[90,160,70],[60,110,50],[215,195,160],[90,80,70],[60,150,120],[60,120,200],[255,255,150]])/255
    ts=[tuple(map(int,a.split(","))) for a in sys.argv[2:]]; F,ax=plt.subplots(2,len(ts),figsize=(5.2*len(ts),10.4))
    for i,(x,z) in enumerate(ts):
        d=leer(f"public/assets/ciudad/t/s_{x}_{z}.bin"); p=d["sp"]; t=d["si"].reshape(-1,3); a=ax[0,i]
        a.tripcolor(p[:,0]/100.,p[:,2]/100.,t.astype(int),facecolors=p[t[:,0],3].astype(float),cmap=matplotlib.colors.ListedColormap(COL),vmin=-.5,vmax=11.5)
        if "mp" in d:
            m=d["mp"]; from matplotlib.collections import PolyCollection; q=m.reshape(-1,4,4); a.add_collection(PolyCollection(q[:,:,[0,2]]/100.,facecolors=np.where(q[:,0,3:]==0,1.,[[1,.8,0]])))
        a.set_xlim(0,256);a.set_ylim(256,0);a.set_aspect("equal");a.set_title(f"{x},{z}"); ax[1,i].imshow(COL[d["cl"].reshape(256,256)])
    plt.tight_layout(); plt.savefig(sys.argv[1],dpi=62)
