import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readFile, rm, rmdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { chromium, _electron, expect } from '@playwright/test';

const desktopExecutable = process.argv[2];
const isDesktop = Boolean(desktopExecutable);
const profile = process.argv[3] || 'Matematica-Smoke';
const launchDesktop = () => _electron.launch({
  executablePath: path.resolve(desktopExecutable),
  args: ['--user-data-dir=' + path.resolve(profile), '--enable-unsafe-swiftshader'],
});
let application, browser, context, page, preview;
const errors = [];
const remote = [];
const screenshots = process.env.MATEMATICA_SCREENSHOTS === '1';

async function exportedProject() {
  const button = page.getByRole('button', { name: 'Esporta JSON' });
  if (!isDesktop) {
    const downloaded = page.waitForEvent('download');
    await button.click();
    return JSON.parse(await readFile(await (await downloaded).path(), 'utf8'));
  }
  const directory = await mkdtemp(path.join(tmpdir(), 'matematica-esporta-'));
  const file = path.join(directory, 'progetto.json');
  try {
    // Electron delegates Blob exports to its native download manager and Save As dialog.
    await application.evaluate(({ BrowserWindow }, destination) => {
      const nativeSession = BrowserWindow.getAllWindows()[0].webContents.session;
      globalThis.smokeExportState = 'attesa';
      nativeSession.once('will-download', (_event, item) => {
        globalThis.smokeExportState = 'avviato';
        item.once('done', (_event, state) => { globalThis.smokeExportState = state; });
        item.setSavePath(destination);
      });
    }, file);
    await button.click();
    await expect.poll(() => application.evaluate(() => globalThis.smokeExportState)).toBe('completed');
    return JSON.parse(await readFile(file, 'utf8'));
  } finally {
    await rm(file, { force: true });
    await rm(file + '.crdownload', { force: true });
    await rmdir(directory);
  }
}

try {
  if (isDesktop) {
    application = await launchDesktop();
    context = application.context();
    await context.route(/^https?:\/\//, (route) => { remote.push(route.request().url()); return route.abort(); });
    await context.setOffline(true);
    page = await application.firstWindow();
  } else {
    const { preview: startPreview } = await import('vite');
    preview = await startPreview({ preview: { host: '127.0.0.1', port: 0 } });
    const local = 'http://127.0.0.1:' + preview.httpServer.address().port + '/';
    browser = await chromium.launch({ channel: 'msedge', args: ['--enable-unsafe-swiftshader'] });
    context = await browser.newContext({ viewport: { width: 1440, height: 930 } });
    page = await context.newPage();
    await page.goto(local, { waitUntil: 'networkidle' });
  }
  page.on('pageerror', (error) => errors.push(error.message));
  const route = (hash) => page.evaluate((value) => { location.hash = value; }, hash);
  await route('#/');
  await expect(page.getByRole('heading', { name: 'La matematica, da esplorare.' })).toBeVisible();
  if (screenshots) {
    await mkdir('preview', { recursive: true });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: 'preview/Matematica-Applicata.png', fullPage: false });
  }
  await page.getByRole('button',{name:'Robotica',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Dalle coordinate al controllo'})).toBeVisible();
  await page.getByRole('link', { name: /inizia dalle basi|riprendi lo studio/i }).click();
  await expect(page.getByRole('heading', { name: 'Numeri, frazioni e proporzioni' })).toBeVisible();
  const firstSolution = page.getByText('Mostra la soluzione', { exact: true }).first();
  await expect(firstSolution).toBeVisible();
  await firstSolution.click();
  await expect(page.locator('.exercise details[open]').first()).toBeVisible();
  await expect(page.locator('.katex math').first()).toBeAttached();
  const figure=page.getByRole('button',{name:/Ingrandisci figura: Venticinque/});
  // The illustration loads lazily after opening the solution. Stabilize its layout before activating it.
  await figure.scrollIntoViewIfNeeded();
  await figure.locator('img').evaluate(image => image.decode());
  if (isDesktop) {
    await figure.focus();
    await figure.press('Enter');
  } else {
    await figure.click();
  }
  const enlarged=page.getByRole('dialog',{name:/Venticinque/});
  await expect(enlarged).toBeVisible();
  assert.ok(await enlarged.locator('img').evaluate(img=>img.complete && img.naturalWidth>0));
  if (screenshots) await page.screenshot({ path: 'preview/Soluzione-illustrata.png' });
  await page.keyboard.press('Escape');
  const reviewButton=page.getByRole('button',{name:/segna come ripassato|^ripassato$/i}).first();
  if(await reviewButton.getAttribute('aria-pressed')==='false') await reviewButton.click();
  const bookmark = page.getByRole('button', { name: /aggiungi ai preferiti|rimuovi dai preferiti/i });
  if (await bookmark.getAttribute('aria-pressed') === 'false') await bookmark.click();
  await expect(page.getByRole('button', { name: 'Rimuovi dai preferiti' })).toBeVisible();
  const completion = page.getByRole('button', { name: /^(segna come completato|capitolo completato)$/i });
  if (await completion.innerText() === 'Segna come completato') await completion.click();
  await expect(page.getByRole('button', { name: 'Capitolo completato' })).toBeVisible();

  await route('#/esercizi');
  await page.getByRole('combobox',{name:'Avanzamento',exact:true}).selectOption('ripassati');
  await page.getByLabel('Soluzione illustrata').check();
  await expect(page.getByRole('link',{name:/Somma e confronto/i})).toBeVisible();
  await page.getByRole('link',{name:/Somma e confronto/i}).click();
  await expect(page.locator('.exercise').first().locator('.worked-solution')).not.toHaveAttribute('open','');
  await page.keyboard.press('Control+k');
  const query = page.getByRole('combobox', { name: /cerca argomenti/i });
  await query.fill('∇');
  await expect(page.getByRole('listbox', { name: 'Risultati' }).getByRole('option').first()).toBeAttached();
  await page.getByLabel('Tipo di risultato').selectOption('Formula');
  await expect(page.getByRole('listbox', { name: 'Risultati' }).getByRole('option').first()).toContainText('Formula');
  await query.press('Enter');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(page).toHaveURL(/#\/capitolo\/[^/]+\/.+/);

  await route('#/laboratorio/graph/asintoto');
  const formula = page.getByRole('textbox', { name: 'Formula della curva 1' });
  await expect(formula).toHaveValue('1/x');
  await expect(page.getByRole('img', { name: 'Grafico delle funzioni nel piano cartesiano' })).toBeVisible();
  await formula.fill('1/x+x');
  await expect(page.getByRole('cell', { name: '1/x+x' })).toBeVisible();
  const model = await exportedProject();
  assert.equal(model.schemaVersion, 1);
  assert.equal(model.model.curves[0].formula, '1/x+x');

  await page.locator('input[type=file]').setInputFiles({
    name: 'errato.json', mimeType: 'application/json', buffer: Buffer.from('{'),
  });
  await expect(page.getByText('Il file JSON contiene un errore di sintassi.')).toBeVisible();
  await expect(formula).toHaveValue('1/x+x');
  await page.locator('input[type=file]').setInputFiles({
    name: 'campione.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(model)),
  });
  await expect(page).toHaveURL(/progetto=/);
  await expect(page.getByRole('textbox', { name: 'Nome del progetto' })).toHaveValue('campione (copia)');
  if (isDesktop) {
    const hash = new URL(page.url()).hash;
    await application.close();
    application = await launchDesktop();
    context = application.context();
    await context.route(/^https?:\/\//, (route) => { remote.push(route.request().url()); return route.abort(); });
    await context.setOffline(true);
    page = await application.firstWindow();
    page.on('pageerror', (error) => errors.push(error.message));
    await route(hash);
  } else {
    await page.reload({ waitUntil: 'networkidle' });
  }
  await expect(page.getByRole('textbox', { name: 'Formula della curva 1' })).toHaveValue('1/x+x');

  await route('#/laboratorio/graph/superficie');
  await expect(page.getByRole('heading', { name: 'Vista tridimensionale' })).toBeVisible();
  await expect(page.getByRole('img', { name: 'Curve di livello della prima superficie' })).toBeVisible();
  await expect(page.getByRole('row', { name: /x\^2\+y\^2\+a/ })).toContainText('2');
  if (screenshots) {
    await expect(page.locator('.graph-three-view canvas')).toBeVisible();
    await page.screenshot({ path: 'preview/Laboratorio-3D.png', fullPage: false });
  }

  await route('#/laboratorio/graph/parabola');
  await page.getByLabel('Mostra la secante sulla prima curva').check();
  await expect(page.locator('.secant-reading')).toContainText('pendenza media');
  await route('#/informazioni');
  await page.getByRole('button',{name:'Software · MIT'}).click();
  await expect(page.locator('.legal-text pre')).toContainText('2026 Daniele Gabrvoec');
  await route('#/laboratorio/geometry/triangolo');
  await expect(page.getByRole('heading', { name: 'Costruisci' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Piano cartesiano' })).toBeVisible();
  await route('#/laboratorio/circuit/completo');
  await expect(page.getByRole('heading', { name: 'Circuiti digitali' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Esporta JSON' })).toBeEnabled();
  await route('#/laboratorio/robot/planare');
  await expect(page.getByRole('heading', { name: 'Robotica 3D' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Esporta JSON' })).toBeEnabled();
  await route('#/laboratorio/calculator/regressione');
  await expect(page.getByRole('heading', { name: 'Calcolo e dati' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Risultati' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Esporta JSON', exact: true }).first()).toBeEnabled();
  await route('#/preferiti');
  await expect(page.getByRole('link', { name: /numeri, frazioni e proporzioni/i })).toBeVisible();

  if (!isDesktop) {
    await page.setViewportSize({ width: 412, height: 880 });
    await route('#/');
    await page.getByRole('button', { name: 'Apri menu' }).click();
    await expect(page.getByRole('link', { name: 'Indice completo', exact: true })).toBeVisible();
    await page.getByRole('link', { name: 'Indice completo', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Indice completo' })).toBeVisible();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 412);
  }
  assert.deepEqual(errors, [], 'Eccezioni del renderer');
  assert.deepEqual(remote, [], 'Richieste a risorse esterne con rete disattivata');
  console.log('Verifica completata — ' + (isDesktop ? 'Electron offline con riavvio' : 'Edge desktop e mobile'));
} finally {
  if (application) await application.close();
  if (browser) await browser.close();
  if (preview) await preview.close();
}
