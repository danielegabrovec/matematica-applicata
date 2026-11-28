import assert from 'node:assert/strict';
import {mkdtemp,rm,realpath} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve,dirname,basename} from 'node:path';
import {_electron,expect as baseExpect} from '@playwright/test';

const [before,after]=process.argv.slice(2);
if(!before||!after)throw Error('Indica il percorso dei due eseguibili Electron, prima la versione precedente.');
const profile=await mkdtemp(join(tmpdir(),'matematica-verifica-migrazione-'));
const expect=baseExpect.configure({timeout:20000});
async function run(binary,work){
  const app=await _electron.launch({executablePath:resolve(binary),args:['--user-data-dir='+profile,'--enable-unsafe-swiftshader']});
  try{
    const ctx=app.context();await ctx.setOffline(true);
    const page=await app.firstWindow();
    const route=hash=>page.evaluate(value=>{location.hash=value;},hash);
    await work(page,route);
  }finally{await app.close();}
}
try {
await run(before,async(page,route)=>{
  await route('#/capitolo/numeri-proporzioni');
  await page.getByRole('button',{name:'Aggiungi ai preferiti'}).click();
  await expect(page.getByRole('button',{name:'Rimuovi dai preferiti'})).toBeVisible();
  await route('#/laboratorio/graph/parabola');
  const formula=page.getByRole('textbox',{name:'Formula della curva 1'});await formula.fill('x^2+7');
  await expect(page.getByRole('cell',{name:'x^2+7'})).toBeVisible();
  await expect(page.getByText('Salvato in locale',{exact:true})).toBeVisible();
});
await run(after,async(page,route)=>{
  await route('#/preferiti');await expect(page.getByRole('link',{name:/numeri, frazioni e proporzioni/i})).toBeVisible();
  await route('#/laboratorio/graph/parabola');
  await expect(page.getByRole('textbox',{name:'Formula della curva 1'})).toHaveValue('x^2+7');
  await route('#/pratica?capitolo=equazioni-irrazionali');
  await expect(page.getByText('64 esercizi',{exact:true})).toBeVisible();
  assert.ok(new URL(page.url()).protocol==='matematica:');
});
console.log('Preferiti e progetto grafico della precedente versione riaperti offline nella nuova.');

} finally {
  const actual=await realpath(profile);
  if(dirname(actual)===await realpath(tmpdir()) && basename(actual).startsWith('matematica-verifica-migrazione-')) await rm(actual,{recursive:true,force:true,maxRetries:3,retryDelay:150});
}
