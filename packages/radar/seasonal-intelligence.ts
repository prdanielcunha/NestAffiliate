// Seasonal research seeds, not evidence of demand or authorization to sell.
export type SeasonalEvent = { id: string; date: string; markets: readonly string[]; name: string; leadDays: number; concepts: readonly string[]; source: string };
const favorites = ["PT","ES","IT","GR","FR","IE","HR","PL","RO","CZ","MX"] as const;
const international = [...favorites,"US","GB","CA","AU","DE","NL"];
const mothers = "https://mothersdaycalendar.com/en/mothers-day/";
const spain = "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-21254";
export const seasonalEvents: readonly SeasonalEvent[] = [
 {id:"christmas-26",date:"2026-12-25",markets:international,name:"Natal",leadDays:60,concepts:["Jogos familiares","Organização da ceia"],source:spain},
 {id:"new-year-26",date:"2026-12-31",markets:international,name:"Passagem de ano",leadDays:30,concepts:["Jogos familiares","Planeadores"],source:"https://www.timeanddate.com/holidays/"},
 {id:"reyes-27",date:"2027-01-06",markets:["ES","MX"],name:"Dia de Reis",leadDays:30,concepts:["Caça ao tesouro","Atividades familiares"],source:spain},
 {id:"valentine-27",date:"2027-02-14",markets:international.filter(m=>m!=="RO"),name:"Dia dos Namorados",leadDays:45,concepts:["Jogos para casais","Papelaria original"],source:"https://www.timeanddate.com/holidays/"},
 {id:"mother-march-27",date:"2027-03-07",markets:["IE","GB"],name:"Dia da Mãe",leadDays:45,concepts:["Presentes digitais","Álbuns editáveis"],source:mothers},
 {id:"father-27",date:"2027-03-19",markets:["PT","ES","IT"],name:"Dia do Pai",leadDays:45,concepts:["Presentes personalizados"],source:"https://www.timeanddate.com/holidays/"},
 {id:"easter-west-27",date:"2027-03-28",markets:international.filter(m=>m!=="GR"&&m!=="RO"),name:"Páscoa ocidental",leadDays:45,concepts:["Moldes","Atividades familiares"],source:"https://eures.europa.eu/eures-services/chat-eures-advisers/public-holidays-calendar_en"},
 {id:"easter-east-27",date:"2027-05-02",markets:["GR","RO"],name:"Páscoa ortodoxa",leadDays:45,concepts:["Atividades","Papelaria"],source:"https://www.timeanddate.com/holidays/"},
 ...[["2027-05-02",["PT","ES","RO"]],["2027-05-09",["IT","GR","HR","CZ","US","CA","AU","DE","NL"]],["2027-05-10",["MX"]],["2027-05-26",["PL"]],["2027-05-30",["FR"]]].map(([date,markets])=>({id:"mother-"+date,date:date as string,markets:markets as string[],name:"Dia da Mãe",leadDays:45,concepts:["Presentes digitais","Papelaria"],source:mothers})),
 {id:"christmas-27",date:"2027-12-25",markets:international,name:"Natal",leadDays:90,concepts:["Kits de festas","Ferramentas para pequenos negócios"],source:"https://www.timeanddate.com/holidays/"}
];
export type SeasonalWindow = { event: SeasonalEvent; daysRemaining: number; researchStartInDays: number; stage: "PAST"|"TOO_LATE"|"RESEARCH_NOW"|"UPCOMING"; demand: "UNVERIFIED"; paidLaunchAllowed: false };
function day(value:string):number {
 if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error("Expected ISO calendar date");
 const ms=Date.parse(value+"T00:00:00Z");
 if (!Number.isFinite(ms)||new Date(ms).toISOString().slice(0,10)!==value) throw new Error("Invalid calendar date");
 return ms/86400000;
}
export function seasonalWindows(today:string, market:string, readinessDays:number, events:readonly SeasonalEvent[]=seasonalEvents):SeasonalWindow[]{
 if (!Number.isSafeInteger(readinessDays)||readinessDays<0) throw new Error("Invalid readiness days");
 const now=day(today);
 return events.filter(e=>e.markets.includes(market)).map((event):SeasonalWindow=>{
 const daysRemaining=day(event.date)-now;
 const stage=daysRemaining<0?"PAST":daysRemaining<readinessDays?"TOO_LATE":daysRemaining<=event.leadDays?"RESEARCH_NOW":"UPCOMING";
 return {event,daysRemaining,researchStartInDays:daysRemaining-event.leadDays,stage,demand:"UNVERIFIED",paidLaunchAllowed:false};
 }).sort((a,b)=>a.daysRemaining-b.daysRemaining);
}
