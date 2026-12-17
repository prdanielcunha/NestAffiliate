import {useState,type FormEvent} from 'react';
import {calculateConservativeMargin,type MarginScenario} from '../../../../packages/radar/conservative-margin';
const fields:readonly {key:keyof MarginScenario;label:string;percent?:boolean}[]=[
 {key:'priceMajor',label:'Preço total em moeda estrangeira'},
 {key:'fxBrlPerUnit',label:'Câmbio estimado (BRL por unidade)'},
 {key:'indirectTaxRate',label:'Imposto incluído no preço (%)',percent:true},
 {key:'paymentFeeRate',label:'Taxa variável de pagamento (%)',percent:true},
 {key:'paymentFixedBrl',label:'Taxa fixa de pagamento (R$)'},
 {key:'refundReserveRate',label:'Reserva para reembolsos (%)',percent:true},
 {key:'otherCostBrl',label:'Outros custos por pedido (R$)'},
 {key:'acquisitionBrl',label:'Aquisição por pedido (R$)'}
];
const brl=new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
export function ConservativeMarginPanel(){
 const [result,setResult]=useState<ReturnType<typeof calculateConservativeMargin>|null>(null);
 const [error,setError]=useState('');
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setResult(null);setError('');
  const data=new FormData(e.currentTarget);
  try{
   const values=Object.fromEntries(fields.map(f=>{
    const raw=String(data.get(f.key)??'').trim();
    if(!raw)throw new Error('Missing value');
    return [f.key,Number(raw)/(f.percent?100:1)];
   })) as MarginScenario;
   setResult(calculateConservativeMargin(values));
  }catch{setError('Informe todos os valores válidos, inclusive custos iguais a zero quando justificados.');}
 }
 return <section className="seasonal-detail"><h2>Margem conservadora em reais</h2><p>Simulação, não cotação, cálculo fiscal ou promessa de lucro. Informe custos verificados ou hipóteses conservadoras; o imposto informado é considerado incluído no preço. Não autoriza anúncios.</p>
 <form className="manual-research-form" onSubmit={submit} onChange={()=>setResult(null)}>
 {fields.map(f=><label key={f.key}>{f.label}<input name={f.key} type="number" required min={0} max={f.percent?100:undefined} step="any"/></label>)}
 {error&&<p role="alert">{error}</p>}<button type="submit">Simular contribuição</button>
 </form>
 {result&&<div className="seasonal-detail" aria-live="polite"><p>Receita bruta: {brl.format(result.gross)}</p><p>Imposto: {brl.format(result.tax)} · pagamento: {brl.format(result.payment)} · reserva: {brl.format(result.reserve)}</p><p>Contribuição antes de mídia: {brl.format(result.beforeAcquisition)}</p><p>CPA máximo de equilíbrio: {brl.format(result.maxBreakEvenCPA)}</p><h3>Contribuição hipotética: {brl.format(result.contribution)}</h3><p>{result.positive?'Cenário positivo, sujeito a validação.':'Cenário sem contribuição positiva; revisar a oferta.'}</p></div>}
 </section>;
}
