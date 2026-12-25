"""Formato de tesela: u32 largo de cabecera, JSON {nombre:[tipo,componentes,desplazamiento,cuenta]}, datos alineados a 4. Todo en gzip."""
import json, gzip, struct, numpy as np
TI={"int8":"i8","uint8":"u8","int16":"i16","uint16":"u16","int32":"i32","uint32":"u32","float32":"f32"}
def guardar(ruta, arr, extra=None):
    cab={}; trozos=[]; o=0
    for k,a in arr.items():
        a=np.ascontiguousarray(a); b=a.tobytes(); cab[k]=[TI[a.dtype.name],a.shape[1] if a.ndim>1 else 1,o,int(a.size)]; b+=b"\0"*(-len(b)%4); trozos.append(b); o+=len(b)
    if extra: cab["extra"]=extra
    c=json.dumps(cab,ensure_ascii=False,separators=(",",":")).encode(); c+=b" "*(-len(c)%4)
    ruta.write_bytes(gzip.compress(struct.pack("<I",len(c))+c+b"".join(trozos),6))
def leer(ruta):
    """Devuelve ({nombre: matriz}, extra)."""
    b=gzip.decompress(ruta.read_bytes()); m=struct.unpack("<I",b[:4])[0]; h=json.loads(b[4:4+m]); e=h.pop("extra",None); t={v:k for k,v in TI.items()}
    r={k:np.frombuffer(b,t[q],n,4+m+o) for k,(q,c,o,n) in h.items()}; return {k:a.reshape(-1,h[k][1]) if h[k][1]>1 else a for k,a in r.items()},e
TAM=256
def indice(x,z): return np.floor(np.asarray(x)/TAM).astype(int), np.floor(np.asarray(z)/TAM).astype(int)
