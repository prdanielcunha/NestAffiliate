/* Aventura em Casa V2.9 — PDF local, gerado a partir do conteúdo canônico.
 * Nenhum serviço externo, nenhum dado pessoal. As imagens aprovadas são recortadas
 * pelas mesmas coordenadas da UI. Cada página é rasterizada a 144 dpi. */
(() => {
"use strict";
const button=document.getElementById("download-guide"), status=document.getElementById("guide-status");
const W=595,H=842,M=42,B=782,scale=2;
const ink="#173e43",teal="#0b5563",gold="#b57735",paper="#faf6ed",light="#e7f0eb";
const clean=t=>String(t??"").replaceAll("{nome}","Explorador");
const enc=new TextEncoder();
function joinBytes(parts){const out=new Uint8Array(parts.reduce((n,p)=>n+p.length,0));let i=0;for(const p of parts){out.set(p,i);i+=p.length}return out}
function bytes(s){return enc.encode(s)}
function makePdf(pages){
 const chunks=[],offsets=[0];let length=0;function add(s){const b=typeof s==="string"?bytes(s):s;chunks.push(b);length+=b.length}
 function obj(id,arr){offsets[id]=length;add(id+" 0 obj\n");for(const x of arr)add(x);add("\nendobj\n")}
 add("%PDF-1.4\n% Aventura em Casa\n");
 obj(1,["<< /Type /Catalog /Pages 2 0 R >>"]);
 obj(2,["<< /Type /Pages /Count "+pages.length+" /Kids ["+pages.map((_,i)=>(3+3*i)+" 0 R").join(" ")+"] >>"]);
 for(let i=0;i<pages.length;i++){const p=3+i*3,img=p+1,stream=p+2;
 obj(p,["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 "+W+" "+H+"] /Resources << /XObject << /Im "+img+" 0 R >> >> /Contents "+stream+" 0 R >>"]);
 obj(img,["<< /Type /XObject /Subtype /Image /Width "+W*scale+" /Height "+H*scale+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+pages[i].length+" >>\nstream\n",pages[i],"\nendstream"]);
 const draw="q "+W+" 0 0 "+H+" 0 0 cm /Im Do Q\n";
 obj(stream,["<< /Length "+bytes(draw).length+" >>\nstream\n"+draw+"endstream"]);
 }const xref=length;add("xref\n0 "+offsets.length+"\n0000000000 65535 f \n");
 for(let i=1;i<offsets.length;i++)add(String(offsets[i]).padStart(10,"0")+" 00000 n \n");
 add("trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF\n");
 return new Blob(chunks,{type:"application/pdf"});
}
const images=new Map();
function image(src){if(!images.has(src))images.set(src,new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error("Ilustração não encontrada: "+src));im.src=src}));return images.get(src)}
function panel(entry){const [coords]=entry.split("|"),[sheet,r,c]=coords.split(":"),[dx,ys]=STEP_BOUNDS[sheet],xs=STEP_ROW_X[sheet]?.[+r]||dx;return {src:stepSource(sheet),x:xs[+c]+3,y:ys[+r]+3,w:xs[+c+1]-xs[+c]-6,h:ys[+r+1]-ys[+r]-6}}
function cover(m){if(ACTIVITY_VISUALS[m.id]?.cover)return panel(ACTIVITY_VISUALS[m.id].cover);if(EXACT_COVER[m.id]!==undefined)return panel(STEP_ART[m.id][EXACT_COVER[m.id]]);if(ART_TILES[m.id]){const [x,y]=ART_TILES[m.id];return {src:"assets/atividades-ilustradas.png",x:x*418,y:y*418,w:418,h:418}}return {src:artwork(m)}}
async function generate(){
 const canvas=document.createElement("canvas");canvas.width=W*scale;canvas.height=H*scale;
 const ctx=canvas.getContext("2d",{alpha:false});ctx.scale(scale,scale);const pages=[];let y=0,section="",opened=false,stepCount=0,activityCount=0;
 function font(size=13,bold=false){ctx.font=(bold?"bold ":"")+size+"px Arial, sans-serif";ctx.textBaseline="top";}
 function wrap(text,width,size=13,bold=false){font(size,bold);const lines=[];for(const para of clean(text).split(/\n/)){let line="";for(const word of para.split(/\s+/)){if(!word)continue;const next=line?line+" "+word:word;if(ctx.measureText(next).width>width&&line){lines.push(line);line=word}else line=next}lines.push(line)}return lines}
 function finish(){if(!opened)return;ctx.fillStyle=teal;ctx.fillRect(M,800,W-2*M,1);font(10);ctx.fillStyle=ink;ctx.fillText("Aventura em Casa • Guia dos Pais V3 • revisão em andamento",M,811);ctx.textAlign="right";ctx.fillText(String(pages.length+1),W-M,811);ctx.textAlign="left";const base=canvas.toDataURL("image/jpeg",.89).split(",")[1],raw=atob(base),arr=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)arr[i]=raw.charCodeAt(i);pages.push(arr)}
 function newPage(name=section){finish();section=name;opened=true;ctx.fillStyle=paper;ctx.fillRect(0,0,W,H);ctx.fillStyle=teal;ctx.fillRect(0,0,W,10);font(11,true);ctx.fillStyle=teal;ctx.fillText("AVENTURA EM CASA",M,28);font(10);ctx.textAlign="right";ctx.fillText(section.toUpperCase(),W-M,28);ctx.textAlign="left";y=59}
 function ensure(h){if(y+h>B)newPage()}
 function write(text,{size=13,bold=false,color=ink,width=W-2*M,x=M,gap=7}={}){const lines=wrap(text,width,size,bold),lh=size*1.43;for(const line of lines){ensure(lh);font(size,bold);ctx.fillStyle=color;ctx.fillText(line,x,y);y+=lh}y+=gap}
 function title(t){write(t,{size:27,bold:true,color:teal,gap:12})}
 function sub(t){ensure(44);write(t,{size:16,bold:true,color:teal,gap:5})}
 function label(l,t){if(t!==undefined&&t!==null&&clean(t)) {sub(l);write(t)}}
 function rule(){ensure(18);ctx.fillStyle="#d9d1bf";ctx.fillRect(M,y,W-2*M,1);y+=15}
 async function drawArt(spec,x,top,w,h){const im=await image(spec.src);const sx=spec.x??0,sy=spec.y??0,sw=spec.w??im.naturalWidth,sh=spec.h??im.naturalHeight;const ratio=Math.min(w/sw,h/sh),dw=sw*ratio,dh=sh*ratio;ctx.fillStyle="#e8dfce";ctx.fillRect(x,top,w,h);ctx.drawImage(im,sx,sy,sw,sh,x+(w-dw)/2,top+(h-dh)/2,dw,dh)}
 async function art(spec,h=190){ensure(h+12);await drawArt(spec,M,y,W-2*M,h);y+=h+14}
 async function illustratedStep(m,i){const e=STEP_ART[m.id]?.[i];if(!e)throw new Error("Etapa sem ilustração: "+m.id+" "+(i+1));const text=clean(m.passos[i]),left=M+145,width=W-M-left,lines=wrap(text,width,13),height=Math.max(132,lines.length*18.59+33);ensure(height+11);const top=y;await drawArt(panel(e),M,top,130,122);font(12,true);ctx.fillStyle=gold;ctx.fillText("ETAPA "+(i+1)+" DE "+m.passos.length,left,top+3);font(13);ctx.fillStyle=ink;lines.forEach((line,j)=>ctx.fillText(line,left,top+24+j*18.59));y=top+height+6;rule();stepCount++}
 function checklist(items){for(const item of items){const text=clean(item);ensure(30);ctx.strokeStyle=teal;ctx.strokeRect(M,y+2,10,10);write(text,{x:M+19,width:W-2*M-19,gap:3})}}
 async function cert(v){newPage("Certificado para imprimir");await art({src:v.img},185);title(v.certTitulo);write("Certificado de conquista",{size:18,bold:true,color:gold});write("Com alegria, celebramos:",{size:16});y+=28;ctx.strokeStyle=teal;ctx.beginPath();ctx.moveTo(M,y);ctx.lineTo(W-M,y);ctx.stroke();y+=20;write(v.certTexto,{size:16});y+=30;write("Data: _______________________");write("Guardião da aventura: _______________________");write("Preencha após a aventura concluída.",{size:11,color:gold})}
 newPage("Edição ilustrada");await art({src:"assets/casa.webp"},310);write("AVENTURA EM CASA",{size:14,bold:true,color:gold});title("Mais tempo juntos.\nMenos tempo nas telas.");write("Guia dos Pais • 6 a 10 anos",{size:20,bold:true});write("20 atividades, 100 etapas ilustradas, 7 histórias e 2 aventuras. Brincadeiras guiadas para fazer fora do celular.");write("Edição de trabalho V3 • 29/12/2026 • uso familiar");write("Supervisão de um adulto durante todas as atividades.",{bold:true});
 newPage("Como usar");title("Seu tempo com a criança");write("Escolha uma experiência conforme a idade, a disposição e o tempo disponível. Prepare os materiais antes e leia as falas, deixando a criança participar. A tela fica com o adulto; você também pode usar este guia sem celular.");sub("Antes de qualquer atividade");checklist(["Leia todas as etapas e a orientação de segurança.","Escolha um espaço livre de objetos frágeis, remédios, tomadas, fogão e produtos de limpeza.","O adulto manuseia tesoura, faca, ferramentas, elásticos e peças pequenas.","Adapte as propostas à habilidade da criança e pare se houver risco ou desconforto. Não force a participação.","Não é necessário imprimir o guia inteiro; selecione cartões, fichas ou passaporte."]);sub("O que você encontra");write("Duas aventuras com roteiro e pistas prontas; sete histórias ilustradas para ler; vinte fichas com materiais, dicas, etapas visuais e encerramento; passaporte e dois certificados.");write("As ilustrações apoiam a leitura. Siga sempre as instruções escritas e as condições de segurança.");
 newPage("Índice");title("Escolha sua próxima experiência");sub("Aventuras");for(const v of Object.values(AVS))write(v.dados.titulo,{gap:3});sub("Histórias");for(const h of HISTORIAS)write(h.titulo+" • "+h.min+" min",{gap:3});sub("Atividades");for(const m of TODAS)write(m.titulo+" • "+m.min+" min",{size:12,gap:2});sub("Kit de exploração");write("Cartões de pistas, mapas, passaporte e certificados.");
 for(const [id,v] of Object.entries(AVS)){status.textContent="Preparando aventuras…";newPage("Aventura");title(v.dados.titulo);await art({src:v.img},200);write(v.dados.abertura);label("Fala para começar",v.dados.falaInicial);
 sub("Preparo seguro");checklist(["Escolha locais ao alcance, sem subir, entrar em móveis ou passar por áreas perigosas.","Separe papéis dobrados e uma caixa ou sacola para o tesouro. Guarde o tesouro com o adulto.","Escolha no app 20, 45 ou 60 minutos (3, 6 ou 8 pistas); abaixo, roteiro de exemplo com 6 pistas. Sem papel, o adulto lê cada pista.","Para a rota abaixo, deixe o cartão 1 na mão do adulto e os cartões seguintes nos locais indicados nas respostas. Nos desafios com o adulto, entregue o cartão seguinte pessoalmente."]);
 const plan=makePlan(id,{age:8,minutes:45,hideouts:["Sofá","Livro","Mesa"],materials:[]});sub("Rota de exemplo");write(plan.rota);newPage("Roteiro do adulto");title("Respostas e dicas • somente adulto");for(let i=0;i<plan.pistas.length;i++){const p=plan.pistas[i];sub("Pista "+(i+1)+" — "+p.titulo);write(p.texto,{bold:true});write("Resposta: "+p.resposta);write("Dica: "+p.dicas.join(" "));write("Fala: "+p.fala,{color:teal});rule()}
 sub("Celebração");for(const c of v.dados.celebracao||[])write(c);if(v.dados.vale)label("Vale do tesouro",v.dados.vale);
 newPage("Cartões da criança");title("Pistas para recortar");for(let i=0;i<plan.pistas.length;i++){const p=plan.pistas[i],text=wrap(p.texto,W-2*M-32,14),h=67+20*text.length;ensure(h);ctx.strokeStyle=teal;ctx.setLineDash([5,4]);ctx.strokeRect(M,y,W-2*M,h-9);ctx.setLineDash([]);font(13,true);ctx.fillStyle=teal;ctx.fillText("PISTA "+(i+1),M+16,y+10);font(14);ctx.fillStyle=ink;text.forEach((l,j)=>ctx.fillText(l,M+16,y+32+j*20));y+=h}
 newPage("Mapa para desenhar");title("Meu mapa de explorador");write(v.dados.titulo);write("Desenhe os locais encontrados e marque onde recebeu o tesouro.");ctx.strokeStyle=teal;ctx.strokeRect(M,y,W-2*M,410);y+=425;write("O que mais gostei: ________________________________");await cert(v);
 }
 for(const h of HISTORIAS){status.textContent="Preparando história: "+h.titulo;if(STORY_VISUALS[h.id]){for(let i=0;i<h.partes.length;i++){const part=h.partes[i];if(typeof part!=="string")continue;newPage("Histórias");if(i===0){title(h.titulo);write(h.tema+" • "+h.min+" min • "+h.idade,{bold:true,color:gold});}else write(h.titulo,{size:15,bold:true,color:teal});const scene=storyScene(h.id,i);await art(scene,290);write(part,{size:15,gap:12});while(i+1<h.partes.length&&typeof h.partes[i+1]!=="string"){const pause=h.partes[++i].pausa;sub("Pausa para conversar");write(pause,{size:13,bold:true,color:teal,gap:10})}}}else{newPage("Histórias");title(h.titulo);write(h.tema+" • "+h.min+" min • "+h.idade,{bold:true,color:gold});await art({src:h.img},185);for(const part of h.partes){if(typeof part==="string")write(part,{size:14,gap:9});else{sub("Pausa para conversar");write(clean(part.pausa),{size:13,bold:true,color:teal,gap:10})}}}}
 for(const m of TODAS){activityCount++;status.textContent="Ilustrando atividade "+activityCount+" de "+TODAS.length+": "+m.titulo;newPage("Atividade "+activityCount+" de "+TODAS.length);title(m.titulo);const [materials,prep,skills,alternative,adult]=MISSION_DETAIL[m.id];write(m.idade+" • "+m.min+" min • "+prep+" min de preparo • "+m.clima,{color:gold,bold:true});await art(cover(m),176);label("Objetivo",m.objetivo);label("Segurança — leia antes de começar",m.seguranca);if(ACTIVITY_VISUALS[m.id]?.safety)await art(panel(ACTIVITY_VISUALS[m.id].safety),100);label("Habilidades exploradas",skills);label("Participação do adulto",adult==="preparo"?"Adulto prepara e supervisiona.":"Adulto participa e supervisiona.");sub("Separe os materiais");if(ACTIVITY_VISUALS[m.id]?.materials)await art(panel(ACTIVITY_VISUALS[m.id].materials),125);if(materials.length)checklist(materials);else write("Nenhum material obrigatório.");label("Se faltar algo",alternative);label("Fala pronta",m.fala);
 newPage("Passo a passo • "+activityCount);title(m.titulo);for(let i=0;i<m.passos.length;i++)await illustratedStep(m,i);
 if(m.extra){sub(m.extra.titulo||"Ideias extras");if(m.extra.tipo==="historia")write("Leia a história da Lume neste guia, na seção Histórias.");for(const l of m.extra.linhas||[])write(l.join(" — "));for(const p of m.extra.falas||[])write(p);for(const q of m.extra.itens||[])write(q)}
 label("Se a criança travar",m.dica);label("Variações por idade",m.variacao);label("Encerramento",m.fim);if(m.imprimivel){newPage("Folha da criança");title(m.titulo);write(m.imprimivel,{size:15,gap:12})}
 }
 newPage("Passaporte");title("Meu passaporte de explorador");write("Nome: _________________________   Idade: ______");write("Pinte, marque ou peça ao guardião para assinar cada conquista.");for(let i=0;i<CARIMBOS.length;i++){const c=CARIMBOS[i];ensure(31);ctx.strokeStyle=teal;ctx.strokeRect(M,y,15,15);write(c.nome,{x:M+25,width:W-2*M-25,size:13,gap:5});}label("Minha lembrança favorita","________________________________________________");
 finish();if(stepCount!==100||activityCount!==20||HISTORIAS.length!==7)throw new Error("Inventário divergente; PDF não disponibilizado.");
 status.textContent="Finalizando "+pages.length+" páginas…";
 const blob=makePdf(pages);const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="Aventura_em_Casa_Guia_dos_Pais_V3_revisao.pdf";document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),120000);
 status.textContent="PDF gerado: "+pages.length+" páginas, 20 atividades, 100 etapas ilustradas, 7 histórias e 2 aventuras. Se não abrir automaticamente, verifique os downloads.";
}
button.addEventListener("click",async()=>{button.disabled=true;status.textContent="Preparando a edição ilustrada…";try{await generate()}catch(e){console.error(e);status.textContent="Não foi possível gerar o PDF. "+e.message+". Tente novamente mantendo a conexão."}finally{button.disabled=false}});
})();