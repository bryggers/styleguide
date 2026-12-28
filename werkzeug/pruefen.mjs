// Hält sich noch alles an den Styleguide?   node werkzeug/pruefen.mjs
// Vergleicht die Werte und die gemeinsamen Dateien der Apps (origin/main) und rechnet jeden Kontrast nach, der hier versprochen wird.
// Ausgang 1 nur, wenn ein Kontrast nicht reicht. Abweichungen sind Auskunft: Was davon in Ordnung ist, steht in README.md.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { APPS, GRUND, HIER, NAME, PAPIER, datei, dateien, stand, werte } from './quellen.mjs';

const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const hell = (h) => { const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16))); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const kontrast = (a, b) => { const [x, y] = [hell(a), hell(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

/** Referenz ist Pleje: Von dort sind die gemeinsamen Bausteine in die anderen Apps gewandert. */
const REFERENZ = 'pleje';
/** Darf in jeder App anders sein: die eigene Farbe und was nur eine App kennt. */
const EIGEN = /^--(akzent|text-auf-akzent|schwere|stumm|signal|licht|auf-licht|leiste|offen|sonne|netz|einspeisung|rot|orange|gut|marker|zimmer|ab-)/;

/** Wie eine Farbe mit Grün- und mit Rotblindheit aussieht (Machado, Oliveira, Fernandes 2009, volle Stärke), auf linearem RGB. */
const BLIND = {
	Grünblind: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
	Rotblind: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]]
};
const oklab = ([r, g, b]) => {
	const [l, m, s] = [0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b, 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b, 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b].map(Math.cbrt);
	return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};
/** Abstand zweier Farben in OKLab, mal 100. Unter 4 hält man sie nebeneinander leicht für dieselbe. */
const abstand = (a, b, blind) => {
	const [x, y] = [a, b].map((h) => { const c = [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16))); return oklab(blind ? blind.map((z) => Math.min(1, Math.max(0, z[0] * c[0] + z[1] * c[1] + z[2] * c[2]))) : c); });
	return 100 * Math.hypot(...x.map((v, i) => v - y[i]));
};
/** Worauf beim Wischen weiße Schrift steht. */
const WISCHEN = ['--signal-gut-flaeche', '--stumm', '--akzent-voll', '--zerstoerend'];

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

	console.log('\nWeiß auf den Knöpfen beim Wischen. Was hier steht, ist bekannt und zählt nicht als Fehler');
	for (const a of APPS) {
		const benutzt = ['app/src/lib/components', ...dateien(a, 'app/src/routes').filter((x) => !x.includes('.')).map((x) => `app/src/routes/${x}`)].flatMap((o) => dateien(a, o).filter((n) => n.endsWith('.svelte')).map((n) => datei(a, `${o}/${n}`))).join('\n');
		for (const k of WISCHEN) for (const w of ['hell', 'dunkel']) {
			const v = w === 'dunkel' ? (W[a].dunkel[k] ?? W[a].hell[k]) : W[a].hell[k];
			if (benutzt.includes(`farbe: 'var(${k})'`) && /^#[0-9a-f]{6}$/i.test(v) && kontrast('#ffffff', v) < 4.5) console.log(`  ${NAME[a].padEnd(6)}${kontrast('#ffffff', v).toFixed(1)} (${k}, ${w})`);
		}
	}

	console.log('\nSymbole, die sich mit Rot-Grün-Schwäche ähneln (Abstand unter 4, daneben wie die meisten sie sehen)');
	const namen = Object.keys(GRUND);
	for (const [art, m] of Object.entries(BLIND)) {
		const nah = namen.flatMap((a, i) => namen.slice(i + 1).map((b) => [abstand(GRUND[a], GRUND[b], m), abstand(GRUND[a], GRUND[b]), `${NAME[a]} und ${NAME[b]}`])).filter(([x]) => x < 4).sort((p, q) => p[0] - q[0]);
		console.log(`  ${art.padEnd(10)}${nah.map(([x, y, n]) => `${n} ${x.toFixed(1)} (${y.toFixed(1)})`).join(', ')}`);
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
