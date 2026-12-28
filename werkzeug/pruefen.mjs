// Hält sich noch alles an den Styleguide?   node werkzeug/pruefen.mjs
// Vergleicht die Werte und die gemeinsamen Dateien der Apps (origin/main) und rechnet jeden Kontrast nach, der hier versprochen wird.
// Ausgang 1 nur, wenn ein Kontrast nicht reicht. Abweichungen sind Auskunft: Was davon in Ordnung ist, steht in README.md.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { APPS, HIER, NAME, PAPIER, datei, dateien, stand, werte } from './quellen.mjs';

const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const hell = (h) => { const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16))); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const kontrast = (a, b) => { const [x, y] = [hell(a), hell(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

/** Referenz ist Pleje: Von dort sind die gemeinsamen Bausteine in die anderen Apps gewandert. */
const REFERENZ = 'pleje';
/** Darf in jeder App anders sein: die eigene Farbe und was nur eine App kennt. */
const EIGEN = /^--(akzent|text-auf-akzent|schwere|stumm|signal|licht|auf-licht|leiste|offen|sonne|netz|einspeisung|rot|orange|gut|marker|zimmer|kaestchen|ab-)/;

if (process.argv[1]?.endsWith('pruefen.mjs')) {
	const W = Object.fromEntries(APPS.map((a) => [a, werte(a)]));
	let schlecht = 0;

	console.log(`Stand: ${APPS.map((a) => `${NAME[a]} ${stand(a)}`).join(', ')}\n`);

	console.log(`Werte, verglichen mit ${NAME[REFERENZ]}`);
	for (const a of APPS.filter((x) => x !== REFERENZ)) {
		const anders = [];
		for (const w of ['hell', 'dunkel', 'kontrast', 'kontrast-dunkel']) for (const [k, v] of Object.entries(W[REFERENZ][w])) {
			if (EIGEN.test(k)) continue;
			const hier = W[a][w][k];
			if (hier !== v) anders.push(`${k}${w === 'hell' ? '' : ` (${w})`}: ${hier ?? 'fehlt'} statt ${v}`);
		}
		console.log(`  ${NAME[a].padEnd(6)}${anders.length ? `${anders.length} anders\n${anders.map((x) => `         ${x}`).join('\n')}` : 'gleich'}`);
	}

	console.log('\nKontrast in den Apps (verlangt: 4,5)');
	const VOLL = { hell: '#ffffff', dunkel: '#ffffff' };
	for (const a of APPS) {
		const aus = [];
		for (const w of ['hell', 'dunkel']) {
			const f = { ...W[a].hell, ...(w === 'dunkel' ? W[a].dunkel : {}) }, voll = f['--akzent-voll'];
			for (const [was, x, y] of [
				['Text zweit auf der Seite', f['--text-zweit'], f['--flaeche-tief']], ['Text zweit auf der Karte', f['--text-zweit'], f['--flaeche']], ['Text zweit auf Ruhendem', f['--text-zweit'], f['--ruhend']],
				['Akzent auf der Seite', f['--akzent'], f['--flaeche-tief']], ['Akzent auf der Karte', f['--akzent'], f['--flaeche']], ['Akzent auf leisem Akzent', f['--akzent'], f['--akzent-leise']],
				['Schrift auf Akzent', f['--text-auf-akzent'], f['--akzent']], ['Schrift auf vollem Akzent', VOLL[w], voll]
			]) aus.push([kontrast(x, y), `${was}, ${w}`]);
		}
		aus.sort((p, q) => p[0] - q[0]);
		if (aus[0][0] < 4.5) schlecht++;
		console.log(`  ${NAME[a].padEnd(6)}am engsten ${aus[0][0].toFixed(1)} (${aus[0][1]})`);
	}

	console.log('\nKontrast in Dokumenten (verlangt: 4,5)');
	const css = readFileSync(`${HIER}/dokument.css`, 'utf8'), wert = (t) => Object.fromEntries([...t.matchAll(/(--[a-z0-9-]+): (#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
	const h = wert(css.slice(css.indexOf(':root {'), css.indexOf('@supports'))), d = { ...h, ...wert(css.slice(css.indexOf('@dunkel {'), css.indexOf('@media (prefers-contrast'))) };
	for (const [w, f] of [['hell', h], ['dunkel', d]]) {
		const aus = [];
		for (const g of ['--flaeche-tief', '--flaeche']) for (const s of ['--text', '--text-zweit', '--bryggers', ...APPS.map((a) => `--${a}`)]) aus.push([kontrast(f[s], f[g]), `${s} auf ${g}`]);
		for (const z of ['gruen', 'orange', 'rot', 'grau']) aus.push([kontrast(f[`--${z}`], f[`--${z}-leise`]), `--${z} auf --${z}-leise`]);
		for (const a of ['bryggers', ...APPS]) aus.push([kontrast(PAPIER, f[`--grund-${a}`]), `Papier auf --grund-${a}`]);
		aus.sort((p, q) => p[0] - q[0]);
		if (aus[0][0] < 4.5) schlecht++;
		console.log(`  ${w.padEnd(7)}am engsten ${aus[0][0].toFixed(1)} (${aus[0][1]}), ${aus.length} Paare`);
	}

	console.log('\nGemeinsame Dateien in app/src/lib, der Name der App zählt nicht mit');
	const alle = {};
	for (const a of APPS) for (const o of ['app/src/lib', 'app/src/lib/components']) for (const n of dateien(a, o)) if (/\.(ts|svelte)$/.test(n)) (alle[n] ??= {})[a] = `${o}/${n}`;
	const gleich = [], ungleich = [];
	for (const [n, wo] of Object.entries(alle).sort(([x], [y]) => x.localeCompare(y))) {
		const apps = Object.keys(wo); if (apps.length < 4) continue;
		const summe = Object.fromEntries(apps.map((a) => [a, createHash('md5').update(datei(a, wo[a]).replace(/\b(styr|pleje|vink|hus|kvit)\b/gi, 'APP')).digest('hex')]));
		const gruppen = Object.values(Object.groupBy(apps, (a) => summe[a])).sort((p, q) => q.length - p.length);
		if (gruppen.length === 1) gleich.push(`${n}${apps.length === 5 ? '' : ` (ohne ${APPS.filter((a) => !apps.includes(a)).map((a) => NAME[a])})`}`);
		else if (gruppen[0].length >= 3) ungleich.push(`${n}: anders in ${gruppen.slice(1).flat().map((a) => NAME[a]).join(', ')}`);
	}
	console.log(`  gleich (${gleich.length}): ${gleich.join(', ')}`);
	console.log(`  fast gleich (${ungleich.length}):\n${ungleich.map((x) => `    ${x}`).join('\n')}`);

	console.log(schlecht ? `\n${schlecht} Kontraste reichen nicht.` : '\nAlle Kontraste reichen.');
	process.exitCode = schlecht ? 1 : 0;
}
