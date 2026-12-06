# Splits the KAPPA (COPA 2031, ENSPY Niveau 1 MSP, semestre 1) into per-subject docs.
# Printed page p == PDF page p+5. Images: /tmp/kappa/webp/p-XXX.webp (PDF page numbers).
import json, os, shutil, sys
SRC='/tmp/kappa/webp'; OUT=sys.argv[1] if len(sys.argv)>1 else '/home/user/campus-repo/kappa'
U={'alg':'STI 1071','ana':'STI 1081','em':'STI 1031','chim':'STI 1051','info':'STI 1021','meca':'STI 1041','tp':'STI 1061','ang':'Communication I','ecm':'E.C.M.'}
S=[ # (subject, session key, first printed page, last printed page)
 ('alg','cc',2,22),('ana','cc',23,41),('ana','cc2',42,53),('ang','cc',54,56),('ecm','cc',57,58),('em','cc',59,79),('chim','cc',80,87),('info','cc',88,102),('meca','cc',103,116),('meca','rcc',117,132),
 ('alg','sn',134,150),('ana','sn',151,172),('ang','sn',173,176),('ecm','sn',177,178),('em','sn',179,187),('chim','sn',188,195),('info','sn',196,202),('meca','sn',203,215),('tp','sn',216,225),
 ('alg','rat',227,247),('ana','rat',248,265),('em','rat',266,268),('chim','rat',269,270),('info','rat',271,273)]
os.makedirs(OUT,exist_ok=True); docs={}
for sub,ses,a,b in S:
    did=sub+'-'+ses; d=os.path.join(OUT,did); os.makedirs(d,exist_ok=True); imgs=[]; size=0
    for k,p in enumerate(range(a,b+1)):
        f=os.path.join(SRC,'p-%03d.webp'%(p+5)); g=os.path.join(d,'%02d.webp'%(k+1)); shutil.copy(f,g); size+=os.path.getsize(g); imgs.append('kappa/%s/%02d.webp'%(did,k+1))
    docs.setdefault(U[sub],[]).append({'id':'kappa-'+did,'ses':ses,'n':len(imgs),'kb':round(size/1024),'imgs':imgs})
json.dump(docs,open(os.path.join(OUT,'index.json'),'w'),ensure_ascii=False)
print(sum(len(v) for v in docs.values()),'docs')
