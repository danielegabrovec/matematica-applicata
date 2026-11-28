import { compileExpression } from '../../lib/expression';

export const methods = ['Eulero','Heun','RK4'] as const;
export type Method = typeof methods[number];
export type OdeProject = {rhs:string; reference:string; initial:string; start:string; end:string; count:string};
export const presets: Record<string,{title:string;model:OdeProject}> = {
  decadimento:{title:'Decadimento esponenziale',model:{rhs:'-y',reference:'exp(-t)',initial:'1',start:'0',end:'2',count:'4'}},
  stabilita:{title:'Stabilità del passo',model:{rhs:'-10*y',reference:'exp(-10*t)',initial:'1',start:'0',end:'2',count:'8'}},
  crescita:{title:'Crescita logistica',model:{rhs:'y*(1-y)',reference:'1/(1+4*exp(-t))',initial:'0.2',start:'0',end:'6',count:'12'}},
};
export function isDraft(value:unknown):value is OdeProject {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string,unknown>;
  return Object.keys(presets.decadimento.model).every(k=>typeof row[k]==='string' && (row[k] as string).length<=600);
}
function scalar(raw:string,label:string) {
  const text=raw.trim().replace(',','.').replace('−','-');
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(text) || !Number.isFinite(Number(text))) throw Error('Inserisci un numero finito per '+label+'.');
  return Number(text);
}
export function solveOde(model:OdeProject) {
  const f = compileExpression(model.rhs,['t','y']);
  const reference = model.reference.trim() ? compileExpression(model.reference,['t']) : null;
  const start=scalar(model.start,'il tempo iniziale'), end=scalar(model.end,'il tempo finale');
  const y0=scalar(model.initial,'il valore iniziale'), n=scalar(model.count,'il numero di passi');
  if (!Number.isInteger(n)||n<1||n>500) throw Error('Scegli un numero intero di passi tra 1 e 500.');
  const h=(end-start)/n;
  if (!Number.isFinite(h) || !h || start+h===start) throw Error('Scegli tempi distinti con un passo rappresentabile.');
  const times=Array.from({length:n+1},(_,i)=>i===n?end:start+h*i);
  const warnings:string[]=[];
  const trajectories = methods.map(method=>{
    const values=[y0];
    for(let i=0;i<n;i++) {
      const t=times[i], nextTime=times[i+1], y=values[i], dt=nextTime-t;
      if (!dt) throw Error('La precisione disponibile non distingue due tempi consecutivi.');
      const slope=f({t,y});
      let next=y+dt*slope;
      if(method==='Heun') next=y+dt*(slope/2+f({t:nextTime,y:next})/2);
      if(method==='RK4') {
        const k2=f({t:t+dt/2,y:y+dt*slope/2}), k3=f({t:t+dt/2,y:y+dt*k2/2});
        const k4=f({t:nextTime,y:y+dt*k3});
        next=y+dt*(slope/6+k2/3+k3/3+k4/6);
      }
      if(!Number.isFinite(next)){warnings.push(method+' interrotto al passo '+(i+1)+': il calcolo ha prodotto un valore non finito.');break;}
      values.push(next);
    }
    return {name:method as string,values};
  });
  const comparison=reference?times.map(t=>{const v=reference({t});return Number.isFinite(v)?v:null;}):null;
  if(comparison?.some(v=>v===null)) warnings.push('La curva di confronto è indefinita in alcuni nodi.');
  if(comparison && comparison[0]!==null && Math.abs(comparison[0]-y0)>1e-10*Math.max(1,Math.abs(y0))) warnings.push('La curva di confronto al tempo iniziale non coincide con il dato assegnato.');
  return {times,h,trajectories,comparison,warnings};
}
