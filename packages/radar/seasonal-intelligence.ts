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
 {id:"extra-0",date:"2027-01-01",markets:international,name:"Ano Novo",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-1",date:"2027-02-09",markets:["PT","ES","IT","FR","HR","DE"],name:"Carnaval",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-2",date:"2027-03-17",markets:["IE","GB","US","CA","AU"],name:"São Patrício",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-3",date:"2027-04-25",markets:["PT","IT"],name:"Liberdade / Libertação",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-4",date:"2027-04-30",markets:["MX"],name:"Dia da Criança",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-5",date:"2027-05-01",markets:["PT","ES","IT","GR","FR","HR","PL","RO","CZ","MX","DE","NL"],name:"Dia do Trabalhador",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-6",date:"2027-06-01",markets:["PL","RO","CZ"],name:"Dia da Criança",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-7",date:"2027-06-02",markets:["IT"],name:"República Italiana",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-8",date:"2027-06-10",markets:["PT"],name:"Dia de Portugal",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-9",date:"2027-06-13",markets:["PT"],name:"Santo António (Lisboa)",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-10",date:"2027-06-20",markets:["IE","GB","US","CA","MX","FR","NL"],name:"Dia do Pai",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-11",date:"2027-06-24",markets:["PT"],name:"São João (Porto)",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-12",date:"2027-07-04",markets:["US"],name:"Independência dos EUA",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-13",date:"2027-07-05",markets:["CZ"],name:"Cirilo e Metódio",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-14",date:"2027-07-14",markets:["FR"],name:"Festa nacional francesa",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-15",date:"2027-08-02",markets:["IE"],name:"Feriado de agosto",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-16",date:"2027-08-05",markets:["HR"],name:"Dia da Vitória",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-17",date:"2027-08-15",markets:["PT","ES","IT","GR","FR","HR","PL","RO"],name:"Assunção / Ferragosto",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-18",date:"2027-09-05",markets:["AU"],name:"Dia do Pai",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-19",date:"2027-09-16",markets:["MX"],name:"Independência do México",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-20",date:"2027-09-28",markets:["CZ"],name:"Dia da Tchéquia",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-21",date:"2027-10-03",markets:["DE"],name:"Unidade Alemã",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-22",date:"2027-10-05",markets:["PT"],name:"República Portuguesa",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-23",date:"2027-10-12",markets:["ES"],name:"Festa Nacional de Espanha",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-24",date:"2027-10-28",markets:["GR","CZ"],name:"Dia do Oxi / Independência checa",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-25",date:"2027-10-31",markets:international,name:"Halloween",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-26",date:"2027-11-01",markets:["PT","ES","IT","FR","HR","PL"],name:"Todos os Santos",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-27",date:"2027-11-02",markets:["MX"],name:"Día de Muertos",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-28",date:"2027-11-11",markets:international,name:"Singles Day (data comercial)",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-29",date:"2027-11-11",markets:["PL"],name:"Independência da Polônia",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-30",date:"2027-11-25",markets:["US"],name:"Thanksgiving",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-31",date:"2027-11-26",markets:international,name:"Black Friday",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-32",date:"2027-11-29",markets:international,name:"Cyber Monday",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-33",date:"2027-12-01",markets:["PT","RO"],name:"Restauração / Dia Nacional",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-34",date:"2027-12-06",markets:["PL","NL","DE"],name:"São Nicolau",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-35",date:"2027-12-08",markets:["PT","ES","IT"],name:"Imaculada Conceição",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-36",date:"2027-12-24",markets:international,name:"Véspera de Natal",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-37",date:"2027-12-26",markets:["GB","IE","CA","AU"],name:"Boxing Day",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
 {id:"extra-38",date:"2027-12-31",markets:international,name:"Passagem de ano",leadDays:45,concepts:["Investigar necessidades locais e formatos digitais"],source:"https://www.timeanddate.com/holidays/"},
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
