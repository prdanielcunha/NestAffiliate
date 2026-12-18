export const sources = [
 ['Reclame AQUI','reclameaqui.com.br','BR','BRL'],
 ['Portal da Queixa','portaldaqueixa.com','PT','EUR'],
 ['OCU','ocu.org','ES','EUR'],
 ['BBB','bbb.org','US','USD'],
 ['Signal-Arnaques','signal-arnaques.com','FR','EUR'],
 ['Trustpilot','trustpilot.com','GB','GBP']
];
export function searchLinks(index:number,term:string,filters:string[],days:number){
 const [,domain]=sources[index]??sources[0]!;
 const q=encodeURIComponent(term.trim());
 const native=[
 'https://www.reclameaqui.com.br/busca/?q='+q,
 'https://portaldaqueixa.com/',
 'https://www.ocu.org/',
 'https://www.bbb.org/search?find_text='+q,
 'https://www.signal-arnaques.com/',
 'https://www.trustpilot.com/search?query='+q
 ][index];
 const query=['site:'+domain,term.trim(),...filters.filter(Boolean).map(v=>'"'+v+'"')].join(' ');
 return {native,indexed:'https://www.google.com/search?q='+encodeURIComponent(query)+(days?'&tbs=qdr:'+(days===7?'w':days===30?'m':'y'):'')};
}
const clean=(s:string)=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
export function analyze(raw:string){
 const seen=new Set<string>();
 return raw.trim().split(/\n\s*\n/).filter(Boolean).slice(0,100).map(block=>{
  const links=block.match(/https?:\/\/[^\s]+/gi)??[];
  let url='',source=-1;
  try{
   const u=new URL(links[0]??'');
   if(links.length===1&&u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&u.pathname!=='/'){
    source=sources.findIndex(([,d])=>u.hostname===d||u.hostname.endsWith('.'+d));
    if(source>=0)url=u.origin+u.pathname.replace(/\/$/,'');
   }
  }catch{ /* Unlinked snippets require a public source. */ }
  const s=clean(block.replace(/https?:\/\/\S+/gi,''));
  const prices=[...s.matchAll(/(r\$|€|£|us\$|\$)\s*(\d{1,6}(?:[.,]\d{1,2})?)(?![\d.,]\d)|\b(\d{1,6}(?:[.,]\d{1,2})?)\s*(€|£)/g)]
   .map(m=>({currency:({'r$':'BRL','€':'EUR','£':'GBP','us$':'USD','$':'USD'} as Record<string,string>)[m[1]||m[4]!]!,minor:Math.round(Number((m[2]||m[3]!).replace(',','.'))*100)}));
  const unique=Array.from(new Map(prices.map(p=>[p.currency+p.minor,p])).values());
  const risk=/em vez de|no lugar de|em lugar de|nao (comprei|autorizei|reconheco|solicitei)|frete|instead of|did not order|unauthorized|no compre|je n.ai pas commande|[0-9]\s*x\s*(r\$|€)|parcelas/.test(s);
  const intent=/comprei|paguei|adquiri|compre\b|pague\b|bought|paid|purchased|achete|paye/.test(s);
  const issue=/incomplet|missing pages/.test(s)?'Material incompleto':/nao recebi|nao entreg|never received|no recibi|pas recu/.test(s)?'Entrega':/acesso|baixar|download|access|acceso|acces/.test(s)?'Acesso':/cobranca|reembolso|refund|remboursement/.test(s)?'Cobrança ou reembolso':/diferente|enganos|misleading/.test(s)?'Divergência da oferta':'Revisar conteúdo';
  const reason=!url?'Informe um link público de uma das seis fontes':seen.has(url)?'Duplicado':risk?'Possível compra involuntária ou parcelada':!intent?'Intenção incerta':unique.length!==1||!unique[0]?.minor?'Preço ausente ou ambíguo':'';
  if(url)seen.add(url);
  return {url,source,issue,reason,price:unique.length===1?unique[0]:undefined};
 });
}
