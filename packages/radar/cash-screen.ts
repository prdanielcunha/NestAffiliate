// Conservative research policy, not a Meta benchmark or a conversion model.
type Signal={observedAt:string;start?:string|null;reach?:number|null};
export function cashScreen(a:Signal,now:number){
 const at=Date.parse(a.observedAt);
 const start=Date.parse(a.start??'');
 const days=Number.isFinite(start)&&start<=at?Math.floor((at-start)/86400000):null;
 const recent=at<=now&&now-at<=7*86400000;
 const reach=Number.isSafeInteger(a.reach)&&Number(a.reach)>=0?a.reach:null;
 const blockers=[
  !recent&&'atualize a consulta (máximo de 7 dias)',
  days===null?'início ausente ou inconsistente':days<15?'menos de 15 dias desde o início':false,
  reach==null?'alcance desconhecido':reach<1000?'alcance inferior a 1.000 pessoas':false
 ].filter((x):x is string=>!!x);
 const pass=blockers.length===0;
 return {days,blockers,pass,stage:pass?(days!>=20?2:1):0};
}
