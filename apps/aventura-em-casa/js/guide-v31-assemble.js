/* Recompose the approved 251 pages without re-rendering or altering the source livretos. */
async function assembleGuide31(read,report=()=>{}){
 const {PDFDocument,PDFName,PDFNumber}=PDFLib;
 const output=await PDFDocument.create(), pages=new Array(PDF31.total);
 for(let index=0;index<PDF31.parts.length;index++){
  const part=PDF31.parts[index];report(index,PDF31.parts.length);
  const source=await PDFDocument.load(await read(part.src),{updateMetadata:false});
  const targets=part.pages||Array.from({length:part.count},(_,i)=>part.start+i);
  if(source.getPageCount()!==targets.length)throw Error('Número de páginas divergente: '+part.src);
  const copied=await output.copyPages(source,source.getPageIndices());
  targets.forEach((n,i)=>{if(pages[n-1])throw Error('Página duplicada '+n);pages[n-1]=copied[i]});
 }
 for(let i=0;i<pages.length;i++){if(!pages[i])throw Error('Página ausente: '+(i+1));output.addPage(pages[i])}
 const ctx=output.context, index=pages[2], height=index.getHeight();
 // The PDF source index was split from its destinations; restore the 32 exact link rectangles.
 index.node.set(PDFName.of('Annots'),ctx.obj(PDF31.links.map(l=>ctx.register(ctx.obj({
  Type:'Annot',Subtype:'Link',Rect:[l.rect[0],height-l.rect[3],l.rect[2],height-l.rect[1]],Border:[0,0,0],
  Dest:[pages[l.page-1].ref,PDFName.of('XYZ'),0,pages[l.page-1].getHeight(),null]
 })))));
 // Flat outline with the same titles and destinations as the original.
 const outline=ctx.obj({Type:'Outlines'}),outlineRef=ctx.register(outline);
 const refs=PDF31.toc.map(x=>ctx.register(ctx.obj({Title:PDFLib.PDFHexString.fromText(x[1]),Parent:outlineRef,Dest:[pages[x[2]-1].ref,PDFName.of('Fit')]})));
 refs.forEach((ref,i)=>{const o=ctx.lookup(ref);if(i)o.set(PDFName.of('Prev'),refs[i-1]);if(i+1<refs.length)o.set(PDFName.of('Next'),refs[i+1]);});
 outline.set(PDFName.of('First'),refs[0]);outline.set(PDFName.of('Last'),refs.at(-1));outline.set(PDFName.of('Count'),PDFNumber.of(refs.length));output.catalog.set(PDFName.of('Outlines'),outlineRef);
 output.setTitle('Aventura em Casa — Guia dos Pais V3.1 consolidado');output.setAuthor('Millionsnest');output.setSubject('7 histórias, 20 atividades, 100 etapas ilustradas e 2 aventuras');
 report(PDF31.parts.length,PDF31.parts.length);
 return output.save({useObjectStreams:true,objectsPerTick:40});
}
