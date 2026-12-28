// Baut alles, was aus den Apps kommt:   node werkzeug/bauen.mjs
//   bryggers.css   Werte, Dokument-Bausteine, Symbole und Schrift in einer Datei
//   symbole/       Symbole der fünf Apps und von Bryggers, dazu die Wortmarken
//   vorlage.html   jeder Baustein einmal, zum Abschreiben
//   styleguide.html  README.md als Seite, mit lebenden Mustern statt der Bilder. Die Bilder macht danach werkzeug/bilder.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { muster } from './muster.mjs';
import { APPS, HIER, NAME, PAPIER, WURZEL, als_url, symbol_svg, zeichen56, zeichen_svg, zeichensatz } from './quellen.mjs';
import { seite } from './seite.mjs';
import { VERSAL, WORTE } from './wortmarken.mjs';

const ALLE = ['bryggers', ...APPS];
const lies = (n) => readFileSync(`${HIER}/${n}`, 'utf8');
const schreib = (n, t) => { writeFileSync(`${WURZEL}/${n}`, t); console.log(n.padEnd(34), `${(Buffer.byteLength(t) / 1024).toFixed(1)} kB`); };

/* ---- Symbole ---- */
mkdirSync(`${WURZEL}/symbole`, { recursive: true });
for (const a of ALLE) {
	schreib(`symbole/${a}.svg`, `${symbol_svg(a)}\n`);
	schreib(`symbole/${a}-rund.svg`, `${symbol_svg(a, true)}\n`);
	schreib(`symbole/wortmarke-${a}.svg`, `${wortmarke(a)}\n`);
}

/**
 * Kachel und Name auf einer Linie, der Name in Albert Sans als Pfad: Er sieht überall gleich aus, auch wo die Schrift fehlt.
 * Der Abstand ist eine Viertelkachel, die Großbuchstaben sind halb so hoch wie die Kachel. Dunkel wird der Name von selbst hell.
 */
function wortmarke(a) {
	const kachel = 100, luft = 25, f = (kachel * 0.5) / VERSAL, { d, breite } = WORTE[NAME[a]], b = Math.ceil(kachel + luft + (breite * f)) + 1;
	const innen = symbol_svg(a, true, ` width="${kachel}" height="${kachel}"`).replace('xmlns="http://www.w3.org/2000/svg" ', '');
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b} ${kachel}" role="img" aria-label="${NAME[a]}"><style>path.n{fill:#27354b}@media(prefers-color-scheme:dark){path.n{fill:${PAPIER}}}</style>${innen}<path class="n" transform="translate(${kachel + luft} ${kachel * 0.75}) scale(${f.toFixed(4)})" d="${d}"/></svg>`;
}

/* ---- Böden: Fliesen, Schachbrett, Sechsecke, Dielen, Fischgrät und Platten, wie auf der Org-Seite ---- */
const R = 44, HW = Math.sqrt(3) * R, DIAG = 104 * Math.SQRT2, r2 = (x) => Math.round(x * 100) / 100;
const boden = (b, h, d, voll) => als_url(`<svg xmlns="http://www.w3.org/2000/svg" width="${r2(b)}" height="${r2(h)}"><path d="${d}" ${voll ? `fill="${PAPIER}" opacity=".5"` : `fill="none" stroke="${PAPIER}" stroke-width="2.2"`}/></svg>`);
const BODEN = {
	bryggers: boden(DIAG, DIAG, `M0 0L${r2(DIAG)} ${r2(DIAG)}M${r2(DIAG)} 0L0 ${r2(DIAG)}`),
	styr: boden(86, 86, 'M86 0V86H0'),
	pleje: boden(140, 140, 'M0 0H70V70H0ZM70 70H140V140H70Z', true),
	vink: boden(HW, 3 * R, `M${r2(HW / 2)} 0V${R / 2}L${r2(HW)} ${R}V${2 * R}L${r2(HW / 2)} ${2.5 * R}V${3 * R}M${r2(HW / 2)} ${R / 2}L0 ${R}V${2 * R}L${r2(HW / 2)} ${2.5 * R}`),
	hus: boden(520, 156, 'M0 52H520M0 104H520M0 156H520M170 0V52M430 52V104M60 104V156'),
	kvit: boden(172, 46, 'M0 0V46M86 0V46M0 46L86 0L172 46M0 0L86 -46L172 0M0 92L86 46L172 92')
};

/* ---- Zeichen für Zustände, aus denselben Sätzen wie in den Apps ---- */
const [vink, kvit] = [zeichensatz('vink'), zeichensatz('kvit')], schwarz = (svg) => svg.replaceAll('currentColor', '#000');
const Z = {
	laeuft: zeichen56(vink.behoben, true), wartet: zeichen56(vink.person, true), fertig: zeichen56(vink.haken), offen: zeichen56(kvit.kreis),
	kaputt: zeichen56(vink.kritisch, true), winkel: zeichen56(vink['winkel-rechts'])
};

/* ---- bryggers.css ---- */
/** Die ganzen Texte, nicht nur ein Verweis: Ein Bericht reist ohne LIZENZEN.md. */
const lizenzen = [lies('schrift/OFL.txt'), readFileSync(`${WURZEL}/LIZENZEN.md`, 'utf8').split('## Framework7 Icons')[1].replace(/^/, 'Framework7 Icons')].map((t) => t.trim()).join('\n\n\n');
if (!/SIL OPEN FONT LICENSE/.test(lizenzen) || !/Vladimir Kharlampidi[\s\S]*WARRANTY/.test(lizenzen) || lizenzen.includes('*/')) throw new Error('Die Lizenztexte fehlen oder beenden den Kommentar.');
/** `@dunkel { … }` gilt nach dem Gerät und auf Wunsch fest (`<html data-licht="dunkel">`). Gedruckt wird immer hell. */
const dunkel = (css) => css.replace(/@dunkel \{([\s\S]*?)\n\}/, (_, w) => `/* Dunkel nach dem Gerät. Fest hell oder dunkel: <html data-licht="hell"> oder "dunkel". Gedruckt wird immer hell. */
@media screen and (prefers-color-scheme: dark) {
	:root:not([data-licht='hell']) {${w.replaceAll('\n\t', '\n\t\t')}
	}
}

@media screen {
	:root[data-licht='dunkel'] {
		color-scheme: dark;${w.replaceAll('\n\t', '\n\t\t')}
	}
}

:root[data-licht='hell'] {
	color-scheme: light;
}`);
const bilder = `:root {
${Object.entries(Z).map(([n, s]) => `\t--z-${n}: ${als_url(schwarz(s))};`).join('\n')}
	--boden: ${BODEN.bryggers};
}

${ALLE.map((a) => `.kachel[data-app='${a}'] {\n\t--bild: ${als_url(symbol_svg(a, true))};\n}\n.zeichen[data-app='${a}'] {\n\t--bild: ${als_url(zeichen_svg(a))};\n}\n.kopf[data-app='${a}'] {\n\t--boden: ${BODEN[a]};\n}`).join('\n')}`;
const css = `/*
 * Bryggers für Dokumente: Berichte, Anleitungen, Übersichten.
 * ERZEUGT von werkzeug/bauen.mjs. Geändert wird werkzeug/dokument.css, nicht diese Datei.
 *
 * Unverändert in ein <style> legen, es lädt nichts nach. Der Text kommt in <main class="dokument">, wie das geht, zeigt vorlage.html.
 * Die Regeln dazu stehen in README.md, Kapitel „Dokumente“.
 *
 * Schrift: Albert Sans, © 2021 The Albert Sans Project Authors, SIL Open Font License 1.1 (https://openfontlicense.org), hier nur die lateinischen Zeichen.
 * Zeichen: Framework7 Icons, © 2016 Vladimir Kharlampidi, MIT. Alles andere AGPL-3.0-or-later.
 * Beide Lizenztexte stehen ganz unten und bleiben dort, auch in einem fertigen Dokument.
 */

${dunkel(lies('dokument.css')).trim()}

/* ==========================================================================
   Symbole, Böden und Zeichen als Bilddaten
   ========================================================================== */

${bilder}

/* Die Schrift, Stärken 400 bis 700. Eine lange Zeile, dafür kommt nichts aus dem Netz. */
@font-face {
	font-family: 'Albert Sans';
	font-weight: 400 700;
	font-display: block;
	src: url(data:font/woff2;base64,${readFileSync(`${HIER}/schrift/AlbertSans.woff2`).toString('base64')}) format('woff2');
}

/* ==========================================================================
   Lizenzen von Schrift und Zeichen
   Wer diese Datei weitergibt, auch in einem Dokument, gibt die Texte mit.

${lizenzen}
   ========================================================================== */
`;
schreib('bryggers.css', css);

/* ---- vorlage.html ---- */
schreib('vorlage.html', lies('vorlage.html').replace('/* bryggers.css */', () => css));

/* ---- styleguide.html ---- */
schreib('styleguide.html', seite(css, muster({ wortmarke, BODEN })));
