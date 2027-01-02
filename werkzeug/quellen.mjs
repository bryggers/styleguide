// Liest, was die Apps wirklich benutzen: Werte, Symbole, Zeichen. Immer aus `origin/main`, nie aus dem Arbeitsordner,
// dort liegt vielleicht gerade Unfertiges. Die Repos stehen neben diesem, sonst sagt BRYGGERS_REPOS, wo.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const HIER = dirname(fileURLToPath(import.meta.url));
export const WURZEL = resolve(HIER, '..');
const REPOS = process.env.BRYGGERS_REPOS ?? resolve(WURZEL, '..');
/** Was noch nicht auf `origin/main` liegt, lässt sich vorher ansehen: `BRYGGERS_ZWEIG=mein-zweig`. Ein Repo ohne diesen Zweig liest weiter `origin/main`. */
const ZWEIG = process.env.BRYGGERS_ZWEIG;

export const APPS = ['styr', 'pleje', 'vink', 'hus', 'kvit'];
export const NAME = { bryggers: 'Bryggers', styr: 'Styr', pleje: 'Pleje', vink: 'Vink', hus: 'Hus', kvit: 'Kvit' };

const git = (repo, ...was) => execFileSync('git', ['-C', resolve(REPOS, repo), ...was], { encoding: 'utf8', maxBuffer: 1 << 26 });
const gemerkt = {};
const zweig = (repo) => (gemerkt[repo] ??= ZWEIG && git(repo, 'branch', '--list', ZWEIG).trim() ? ZWEIG : 'origin/main');
/** Eine Datei, wie sie auf `origin/main` steht. */
export const datei = (repo, pfad) => git(repo, 'show', `${zweig(repo)}:${pfad}`);
export const stand = (repo) => git(repo, 'log', '-1', '--format=%h %cs', zweig(repo)).trim();
export const dateien = (repo, ordner) => git(repo, 'ls-tree', '--name-only', `${zweig(repo)}:${ordner}`).trim().split('\n');

/** Playwright liegt schon in den Repos der Apps daneben, von dort wird es genommen. */
export function playwright() {
	const woher = APPS.map((a) => resolve(REPOS, a, 'app/package.json')).find((p) => existsSync(p) && existsSync(p.replace('package.json', 'node_modules/playwright')));
	if (!woher) throw new Error('Playwright fehlt: In einem der App-Repos daneben `npm ci` laufen lassen.');
	return createRequire(woher)('playwright');
}

/* ---- CSS: gerade genug, um Regeln mit ihrer Umgebung zu lesen ---- */

/** Alle Regeln einer Datei als `{ umgebung: ['@media …'], wahl: '.zeile', inhalt: 'display: flex; …' }`, in ihrer Reihenfolge. */
export function regeln(css) {
	const text = css.replace(/\/\*[\s\S]*?\*\//g, '');
	const aus = [];
	const lies = (von, umgebung) => {
		let i = von, anfang = von;
		while (i < text.length) {
			if (text[i] === '}') return i;
			if (text[i] === '{') {
				const wahl = text.slice(anfang, i).trim().replace(/\s+/g, ' ');
				if (/^@(media|supports|container|layer)/.test(wahl)) i = lies(i + 1, [...umgebung, wahl]);
				else {
					let tief = 1, j = i + 1;
					while (tief) { if (text[j] === '{') tief++; else if (text[j] === '}') tief--; j++; }
					aus.push({ umgebung, wahl, inhalt: text.slice(i + 1, j - 1).trim() });
					i = j - 1;
				}
				anfang = i + 1;
			} else if (text[i] === ';') anfang = i + 1;
			i++;
		}
		return i;
	};
	lies(0, []);
	return aus;
}

const teile = (inhalt) => {
	const aus = []; let tief = 0, bis = 0;
	for (let i = 0; i <= inhalt.length; i++) {
		if (inhalt[i] === '(') tief++; else if (inhalt[i] === ')') tief--;
		else if ((inhalt[i] === ';' || i === inhalt.length) && !tief) { const t = inhalt.slice(bis, i).trim(); if (t) aus.push(t); bis = i + 1; }
	}
	return aus.map((t) => { const p = t.indexOf(':'); return [t.slice(0, p).trim(), t.slice(p + 1).trim().replace(/\s+/g, ' ')]; });
};

const DUNKEL = /prefers-color-scheme: dark/, KONTRAST = /prefers-contrast: more/;
/** Die Variablen einer App, getrennt nach hell, dunkel und erhöhtem Kontrast. */
export function werte(app) {
	const w = { hell: {}, dunkel: {}, kontrast: {}, 'kontrast-dunkel': {} };
	for (const { umgebung, wahl, inhalt } of regeln(datei(app, 'app/src/app.css'))) {
		if (wahl !== ':root') continue;
		const u = umgebung.join(' '), kontrast = KONTRAST.test(u) && !/transparency/.test(u);
		if (umgebung.some((x) => !DUNKEL.test(x) && !KONTRAST.test(x)) || /transparency/.test(u)) continue;
		const wohin = kontrast ? (DUNKEL.test(u) ? 'kontrast-dunkel' : 'kontrast') : DUNKEL.test(u) ? 'dunkel' : 'hell';
		for (const [k, v] of teile(inhalt)) if (k.startsWith('--')) w[wohin][k] = v;
	}
	return w;
}

/* ---- Symbole der Apps und die Zeichen darin ---- */

export const PAPIER = '#f6eedf';
export const GRUND = { bryggers: '#2b4fb0', styr: '#0b6274', pleje: '#6e3b7e', vink: '#b9291c', hus: '#45546a', kvit: '#4a42b0' };

const sauber = (svg) => svg.replace(/<!--[\s\S]*?-->/g, '').replace(/<\?xml[^>]*>/, '').trim();
/** Inneres und Raster eines App-Symbols, ohne Kommentare. */
export function symbol(app) {
	const roh = sauber(app === 'bryggers' ? datei('bryggers-github', 'profile/grafik/symbol-bryggers.svg').replace(' rx="22.5"', '') : datei(app, 'app/static/symbol.svg'));
	const seite = Number(roh.match(/viewBox="0 0 (\d+) \1"/)[1]);
	return { seite, innen: roh.replace(/^[\s\S]*?<svg[^>]*>|<\/svg>\s*$/g, '').replace(/>\s+</g, '><').trim() };
}

/** Das Symbol als Datei, randlos oder mit runden Ecken (22,5 von 100, wie die Maske von iOS). */
export function symbol_svg(app, rund = false, mehr = '') {
	const { seite, innen } = symbol(app);
	const ecke = seite * 0.225, kopf = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${seite} ${seite}"${mehr}>`;
	return rund ? `${kopf}<clipPath id="r"><rect width="${seite}" height="${seite}" rx="${ecke}"/></clipPath><g clip-path="url(#r)">${innen}</g></svg>` : `${kopf}${innen}</svg>`;
}

/** Kännchen und Glocke füllen ihre Kachel weniger als die anderen. Nebeneinander sollen alle gleich groß wirken. */
const NAEHER = { pleje: 1.32, vink: 1.2 };
/** Nur die Figur in Papier. Was im Symbol ausgespart ist, ist hier wirklich ein Loch. */
export function zeichen_svg(app, farbe = PAPIER) {
	const { seite, innen } = symbol(app);
	const f = NAEHER[app] ?? 1, rand = (seite * (1 - 1 / f)) / 2, rund = (x) => Math.round(x * 100) / 100;
	const ohne_grund = innen.replace(/<defs>[\s\S]*?<\/defs>/, '').replace(new RegExp(`<rect width="${seite}" height="${seite}"[^>]*/>`), '');
	const gelb = ohne_grund.match(/<rect[^>]*fill="#E9C46A"[^>]*\/>/i)?.[0] ?? '';
	const maske = ohne_grund.replace(/#(fff|ffffff|f3ead8|f3ede0)\b/gi, 'WEISS').replace(/#[0-9a-f]{6}\b/gi, '#000').replaceAll('WEISS', '#fff');
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${[rand, rand, seite / f, seite / f].map(rund).join(' ')}"><mask id="m"><g>${maske}</g></mask><rect width="${seite}" height="${seite}" fill="${farbe}" mask="url(#m)"/>${gelb}</svg>`;
}

/** Die Zeichen einer App aus Framework7 Icons: Name → { strich, gefuellt }. */
export function zeichensatz(app) {
	const t = datei(app, 'app/src/lib/symbole.ts');
	const s = t.slice(t.indexOf('= {', t.indexOf('export const SYMBOLE')) + 2);
	return Function(`return ${s.slice(0, s.search(/\n\} (satisfies|as const)/) + 2)}`)();
}
/** Ein Zeichen als SVG im Raster 56 × 56, so wie Symbol.svelte es zeichnet. In Hus besteht es manchmal aus mehreren Teilen. */
export function zeichen56(eintrag, gefuellt = false, attribute = '') {
	const teile = [(gefuellt && eintrag.gefuellt) || eintrag.strich].flat().map((t) => (typeof t === 'string' ? { d: t } : t));
	const pfad = (p) => `<path d="${p.d}"${p.umriss ? ` fill="none" stroke="currentColor" stroke-width="${p.umriss}" stroke-linejoin="round" stroke-linecap="round"` : ' fill="currentColor"'}${p.gerade ? ' fill-rule="evenodd"' : ''}${p.versatz ? ` transform="translate(${p.versatz.join(' ')})"` : ''}/>`;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"${attribute}>${teile.map(pfad).join('')}</svg>`;
}

export const als_url = (svg) => `url("data:image/svg+xml,${svg.replaceAll('"', "'").replaceAll('%', '%25').replaceAll('#', '%23').replaceAll('<', '%3C').replaceAll('>', '%3E')}")`;
