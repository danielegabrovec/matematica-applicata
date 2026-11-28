import { readFile, readdir, mkdir, writeFile, copyFile } from 'node:fs/promises';
import path from 'node:path';

const lock = JSON.parse(await readFile('package-lock.json', 'utf8'));
const notices = ['Matematica Applicata — licenze delle dipendenze'];
for (const [directory, entry] of Object.entries(lock.packages).sort(([a], [b]) => a.localeCompare(b))) {
  if (!directory || entry.dev || !directory.startsWith('node_modules/')) continue;
  const filename = path.join(directory, 'package.json');
  const meta = JSON.parse(await readFile(filename, 'utf8').catch(() => '{}'));
  if (!meta.name) continue;
  const licenses = (await readdir(directory)).filter((name) => /^(licen[cs]es?|copying|notice)([._-].+)?$/i.test(name));
  const sources = await Promise.all(licenses.map(async (file) => {
    const item = path.join(directory, file);
    const data = await readFile(item, 'utf8').catch(() => '');
    return data ? file + '\n' + data.trim() : '';
  }));
  const repository = typeof meta.repository === 'string' ? meta.repository : meta.repository?.url;
  notices.push([
    meta.name + ' ' + meta.version, meta.license, repository || meta.homepage,
    ...sources.filter(Boolean),
  ].filter(Boolean).join('\n\n'));
}
await mkdir('public', { recursive: true });
await writeFile('public/third-party-notices.txt', notices.join('\n\n' + '─'.repeat(64) + '\n\n') + '\n', 'utf8');

await mkdir('public/licenze', { recursive: true });
for (const name of ['LICENSE', 'LICENSE-CONTENUTI.txt', 'NOTICE.md']) {
  await copyFile(name, path.join('public/licenze', name + (name === 'LICENSE' ? '.txt' : '')));
}
