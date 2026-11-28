import {describe,expect,it} from 'vitest';
import {solveOde,presets} from './engine';
const base=presets.decadimento.model;
describe('Integrazione di un problema di Cauchy',()=>{
  it('segue una pendenza costante anche a ritroso',()=>{
    const s=solveOde({...base,rhs:'2',initial:'3',start:'1',end:'-1',reference:'2*t+1'});
    for(const series of s.trajectories) expect(series.values.at(-1)).toBeCloseTo(-1,12);
    expect(s.comparison?.at(-1)).toBe(-1);
  });
  it('distingue gli ordini uno, due e quattro',()=>{
    const e=(n:string)=>solveOde({...base,count:n}).trajectories.map(r=>Math.abs(r.values.at(-1)!-Math.exp(-2)));
    const a=e('32'),b=e('64');
    a.forEach((v,i)=>expect(Math.abs(v/b[i]/[2,4,16][i]-1)).toBeLessThan(.1));
    expect(b[2]).toBeLessThan(b[1]);
  });
  it('mostra il decadimento instabile di Eulero e la stabilità di RK4 nel preset',()=>{
    const s=solveOde(presets.stabilita.model);
    expect(Math.abs(s.trajectories[0].values.at(-1)!)).toBeGreaterThan(1);
    expect(Math.abs(s.trajectories[2].values.at(-1)!)).toBeLessThan(.1);
  });
  it('segnala singolarità, riferimenti incoerenti e input fuori intervallo',()=>{
    expect(solveOde({...base,rhs:'1/t',reference:'2'}).warnings).toHaveLength(4);
    expect(()=>solveOde({...base,count:'2,5'})).toThrow(/intero/);
    expect(()=>solveOde({...base,end:base.start})).toThrow(/distinti/);
  });
  it('mantiene finita la correzione di Heun quando la media delle pendenze è rappresentabile',()=>{
    const result=solveOde({...base,rhs:'1e308',reference:'',initial:'0',end:'0.1',count:'1'});
    expect(result.warnings).toEqual([]);
    for(const series of result.trajectories) expect(series.values.at(-1)!/1e307).toBeCloseTo(1,14);
  });
});
