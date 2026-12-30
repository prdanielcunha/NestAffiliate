"""Re-extract WebApp art geometry, source order and supplementary pages from the approved PDF.
Usage: python tools/extract-v31.py /path/to/approved.pdf /path/to/merge-report.json /path/to/canonical.json
Requires PyMuPDF and Pillow; never changes the approved PDF."""
import sys,json,hashlib,re,pathlib,fitz
from PIL import Image
root=pathlib.Path(__file__).resolve().parents[1];assets=root/'assets'
d=fitz.open(sys.argv[1]);report=json.load(open(sys.argv[2]));canonical=json.load(open(sys.argv[3]))
assert len(d)==251 and hashlib.sha256(pathlib.Path(sys.argv[1]).read_bytes()).hexdigest()==report['sha256']
norm=lambda s:re.sub(r'[^\w]','',s.lower())
h=lambda b:hashlib.sha256(b).hexdigest()
lookup={}
for p in assets.rglob('*.png'):
 im=Image.open(p).convert('RGB');lookup[h(im.tobytes())]=str(p.relative_to(root))
def art(pg):
 p=d[pg-1]; infos=p.get_image_info(xrefs=True); assert len(infos)==1,(pg,len(infos))
 info=infos[0]; pix=fitz.Pixmap(d,info['xref']);src=lookup[h(pix.samples)]
 n=r'(-?\d+(?:\.\d+)?)'
 match=re.search(r'q '+n+' '+n+' '+n+' '+n+r' re W n '+n+' 0 0 '+n+' '+n+' '+n+r' cm /\w+ Do Q',p.read_contents().decode('latin1'))
 if match:x,y,w,h0,iw,ih,ix,iy=map(float,match.groups())
 else:
  assert re.search(r'q '+n+' 0 0 '+n+' '+n+' '+n+r' cm /\w+ Do Q',p.read_contents().decode('latin1')),pg
  return dict(src=src,x=0,y=0,w=pix.width,h=pix.height,fullW=pix.width,fullH=pix.height,page=pg)
 q=dict(src=src,x=round((x-ix)/iw*pix.width,2),y=round((iy+ih-y-h0)/ih*pix.height,2),w=round(w/iw*pix.width,2),h=round(h0/ih*pix.height,2),fullW=pix.width,fullH=pix.height,page=pg)
 assert -0.1<=q['x']<pix.width and -0.1<=q['y']<pix.height and q['x']+q['w']<=pix.width+.1 and q['y']+q['h']<=pix.height+.1
 return q
activity={};story={};used=set();parts=[];files=['Lume','Theo','Dona_Rosa','Miguel','Sofia','Davi','Luca'];jstory={x['id']:x for x in canonical['HISTORIAS']};jact={x['id']:x for x in canonical['TODAS']}
for sec in report['sections']:
 typ,id=sec['section'].split(':');start=sec['start'];count=sec['pages'];indices=list(range(start,start+count));used.update(indices)
 if typ=='hist':
  st=jstory[id];n=0;arr=[];q=art(start);prev=None
  for part in st['partes']:
   if isinstance(part,str):n+=1;prev=art(start+n)
   assert norm(part if isinstance(part,str) else part['pausa']) in norm(d[start+n-1].get_text())
   arr.append(prev)
  assert n==count-1
  story[id]={'cover':q,'parts':arr};path='assets/historias/'+files[len(story)-1]+'_V3_checkpoint.pdf'
 else:
  m=jact[id];q={'cover':art(start),'steps':[]};found=[]
  for pg in indices:
   s=d[pg-1].get_text()
   ma=re.search(r'Etapa (\d+)\s*[—–-]',s)
   if ma:
    ix=int(ma[1]);assert norm(m['passos'][ix-1]) in norm(s);found.append(ix);q['steps'].append(art(pg))
   elif pg!=start:
    if re.search(r'\nMateriais:',s):q['materials']=art(pg)
    elif re.search(r'\nSegurança:',s):q['safety']=art(pg)
  assert found==list(range(1,len(m['passos'])+1)),(id,found)
  activity[id]=q;path='assets/etapas/'+('Forte_Relampago' if id=='forte' else id)+'_V3_checkpoint.pdf'
 parts.append({'src':path,'start':start,'count':count,'id':id,'type':typ})
# complementary pages retain exact page artwork / text. Split sources into modest contiguous chunks for mobile.
remaining=[i for i in range(1,len(d)+1) if i not in used]
folder=assets/'guia-v31';folder.mkdir(exist_ok=True)
for old in folder.glob('complementos*.pdf'):old.unlink()
# separate front matter/remaining supplements; don't duplicate individual livretos.
for index,group in enumerate([remaining[:3],remaining[3:10],remaining[10:17],remaining[17:21],remaining[21:]]):
 if not group:continue
 out=fitz.open()
 for pg in group:out.insert_pdf(d,from_page=pg-1,to_page=pg-1,links=False)
 path=f'assets/guia-v31/complementos-{index+1}.pdf';out.save(root/path,garbage=4,deflate=True);out.close()
 parts.append({'src':path,'pages':group})
links=[{'rect':list(x['from']),'page':x['page']+1} for x in d[2].get_links()]
meta={'version':'3.1','total':len(d),'sha256':report['sha256'],'activities':activity,'stories':story,'parts':parts,'toc':d.get_toc(),'links':links}
(root/'js/guide-v31-data.js').write_text('/* Generated from the approved V3.1 PDF; do not edit by hand. */\nconst PDF31 = '+json.dumps(meta,ensure_ascii=False,separators=(',',':'))+';\n')
print('Extracted',len(activity),'activity covers,',sum(len(a['steps']) for a in activity.values()),'steps,',len(story),'story covers,',len(remaining),'supplementary pages.')
