#!/usr/bin/env node
// Revisa el HTML compilado: ids sin repetir, referencias por id con destino y
// enlaces internos (con o sin #sección) que llegan a una página y a un id que existen.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const HOST = 'https://cerrajero24.mx';
const archivos = fs.readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith('.html'));
const paginas = new Map();
const fallos = [];
for (const f of archivos) {
  const html = fs.readFileSync(path.join(DIST, f), 'utf8').replace(/<script\b[\s\S]*?<\/script>/gi, '');
  const ruta = `/${f.replace(/\.html$/, '').replace(/(^|\/)index$/, '')}`;
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const vistos = new Set(ids);
  if (vistos.size !== ids.length) fallos.push(`${ruta}: ids repetidos: ${[...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))].join(', ')}`);
  for (const m of html.matchAll(/\s(?:aria-labelledby|aria-controls|aria-describedby|for)="([^"]+)"/g))
    for (const id of m[1].split(/\s+/)) if (!vistos.has(id)) fallos.push(`${ruta}: referencia a un id que no existe: ${id}`);
  paginas.set(ruta, { ids: vistos, enlaces: [...html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)].map((m) => m[1].replace(/&amp;|&#38;/g, '&')) });
}
for (const [ruta, p] of paginas) for (const href of new Set(p.enlaces)) {
  if (/^(mailto:|tel:)/.test(href)) continue;
  const u = new URL(href, HOST + ruta);
  if (u.origin !== HOST) continue;
  const destino = decodeURIComponent(u.pathname).replace(/(.)\/$/, '$1');
  const pg = paginas.get(destino);
  if (!pg) { if (!fs.existsSync(path.join(DIST, destino))) fallos.push(`${ruta}: enlace roto a ${destino}`); continue; }
  const id = decodeURIComponent(u.hash.slice(1));
  if (id && !pg.ids.has(id)) fallos.push(`${ruta}: la sección #${id} no existe en ${destino}`);
}
for (const x of fallos.slice(0, 60)) console.error(`check-ids: ${x}`);
console.log(`check-ids: ${paginas.size} páginas, ${fallos.length} fallos`);
process.exitCode = fallos.length ? 1 : 0;
