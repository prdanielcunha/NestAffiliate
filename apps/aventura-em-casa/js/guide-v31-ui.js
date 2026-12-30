(() => {
 const button=document.getElementById('download-guide'),status=document.getElementById('guide-status'),progress=document.getElementById('guide-progress');
 const lists=document.getElementById('guide-sections');
 const groups=[['Histórias',HISTORIAS,'historia','hist'],['Atividades',TODAS,'missao','atv']];
 const addLink=(parent,text,href,download=false)=>{const link=document.createElement('a');link.textContent=text;link.href=href;if(download)link.download='';parent.append(link);return link};
 for(const [title,items,route,type] of groups){
  const section=document.createElement('section'),h=document.createElement('h2');h.textContent=title;section.append(h);
  for(const item of items){const line=document.createElement('article');line.className='guide-item';const h3=document.createElement('h3');h3.textContent=item.titulo;line.append(h3);const part=PDF31.parts.find(p=>p.id===item.id&&p.type===type);addLink(line,'Abrir no WebApp','./#/'+route+'/'+item.id);addLink(line,'PDF do livreto',part.src,true);section.append(line)}
  lists.append(section);
 }
 const input=document.getElementById('guide-search'),result=document.getElementById('guide-search-status');
 const normalize=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 input.addEventListener('input',()=>{const term=normalize(input.value.trim());let count=0;for(const sec of lists.querySelectorAll('section')){let n=0;for(const el of sec.querySelectorAll('.guide-item')){const match=normalize(el.querySelector('h3').textContent).includes(term);el.hidden=!match;if(match)n++;}sec.hidden=!n;count+=n;}result.textContent=term?count+' resultado'+(count===1?'':'s'):'';});
 let worker;
 button.addEventListener('click',()=>{
  if(worker)return;
  button.disabled=true;progress.hidden=false;progress.value=0;status.textContent='Reunindo os 27 livretos e as páginas complementares. Mantenha esta página aberta.';
  const reset=()=>{worker?.terminate();worker=null;button.disabled=false;progress.hidden=true;};
  const fail=msg=>{status.textContent='Não foi possível montar o guia completo: '+msg+'. Tente novamente ou use os livretos abaixo.';reset()};
  try{worker=new Worker('js/guide-v31-worker.js?v=31');worker.onerror=e=>fail(e.message||'Falha no navegador');worker.onmessage=e=>{
   const data=e.data;
   if(data.error)return fail(data.error);
   if(data.bytes){const blob=new Blob([data.bytes],{type:'application/pdf'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Aventura_em_Casa_Guia_dos_Pais_V3.1_Consolidado.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),120000);status.textContent='Guia V3.1 pronto: 251 páginas, com índice e ilustrações originais.';reset();return}
   progress.max=data.total;progress.value=data.done;status.textContent=data.done===data.total?'Finalizando as 251 páginas e o índice…':'Reunindo arquivo '+(data.done+1)+' de '+data.total+'…';
  };worker.postMessage({start:true})}catch(e){fail(e.message)}
 });
})();
