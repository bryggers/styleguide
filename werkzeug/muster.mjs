// Die lebenden Muster der Seite. Was aus einer App kommt, ist nicht nachgezeichnet: Stile, Werte und Zeichen werden aus Pleje gelesen, der
// Referenz, dazu die Farben und Bereiche der anderen vier. Jedes Muster steckt in einem Schattenbaum, sonst stritten sich die Stile der App
// mit denen des Dokuments, beide kennen `.liste` und `.kopf`.
import { APPS, GRUND, NAME, PAPIER, datei, regeln, symbol_svg, werte, zeichen56, zeichen_svg, zeichensatz } from './quellen.mjs';

const REF = 'pleje';
const Z = Object.fromEntries(APPS.map((a) => [a, zeichensatz(a)]));
const zeichen = (app, name, gefuellt = false, g = '1.5em') => zeichen56(Z[app][name], gefuellt, ` width="${g}" height="${g}" style="--g:${g}" aria-hidden="true"`);
const eigen = (svg, mehr) => svg.replace('<svg ', `<svg ${mehr} `);
let nr = 0;
/** Kennungen in eingebetteten Symbolen müssen je Seite einmalig sein, sonst zeigt eins die Maske des anderen. */
const einmalig = (svg) => { const n = `i${nr++}`; return svg.replace(/id="([a-z])"/g, `id="$1${n}"`).replace(/url\(#([a-z])\)/g, `url(#$1${n})`); };
export const kachel = (a, g) => einmalig(eigen(symbol_svg(a, true), `width="${g}" height="${g}" aria-hidden="true"`));
export const figur = (a, g) => einmalig(eigen(zeichen_svg(a), `width="${g}" height="${g}" aria-hidden="true"`));

/* ---- Stile der App für ein Muster ---- */

/** Trennt eine Wahl an den Kommas, die nicht in Klammern stehen. */
function einzeln(wahl) {
	const aus = []; let tief = 0, bis = 0;
	for (let i = 0; i <= wahl.length; i++) { if (wahl[i] === '(') tief++; else if (wahl[i] === ')') tief--; else if ((wahl[i] === ',' || i === wahl.length) && !tief) { aus.push(wahl.slice(bis, i).trim()); bis = i + 1; } }
	return aus;
}

/** Was von einer Bedingung am Telefon übrig bleibt: `null`, wenn sie nie gilt, '' wenn immer. „Kontrast erhöhen“ und weniger Bewegung bleiben. */
function am_telefon(u) {
	if (/@container|@supports|print|max-width: (385|340)px|color-scheme: light/.test(u)) return null;
	const teile = einzeln(u.replace(/^@media /, '')).filter((t) => !/min-width: (768|1100)px/.test(t));
	if (!teile.length) return null;
	return teile.some((t) => /max-width: 767|max-height: 499/.test(t)) ? '' : `@media ${teile.join(', ')}`;
}

/**
 * Macht aus den Stilen einer App welche für ein Muster: Es gilt immer die Fassung fürs Telefon, auch wenn das Fenster breit ist. `in_`
 * begrenzt Stile einer Komponente auf ihr Element. Dunkel gilt nach dem Gerät oder nach `data-licht` am Muster.
 */
function fuers_muster(css, in_ = '') {
	const aus = [];
	for (const { umgebung: alle, wahl, inhalt } of regeln(css)) {
		const umgebung = alle.map(am_telefon);
		if (umgebung.includes(null)) continue;
		if (/^(html|::view-transition|@property|@font-face)/.test(wahl)) continue;
		if (wahl.startsWith('@keyframes')) { aus.push(`${wahl}{${inhalt}}`); continue; }
		const dunkel = umgebung.some((u) => /color-scheme: dark/.test(u)), rest = umgebung.filter((u) => u && !/color-scheme/.test(u));
		const w = einzeln(wahl.replace(/:global\(((?:[^()]|\([^()]*\))*)\)/g, '$1')).filter((x) => !/^html/.test(x));
		if (!w.length) continue;
		const bau = (wirt) => w.map((x) => (x === ':root' ? wirt || ':host' : `${wirt ? `${wirt} ` : ''}${in_ ? `${in_} ` : ''}${x === 'body' ? '.schirm' : x}`)).join(',');
		const um = (s) => rest.reduceRight((t, u) => `${u}{${t}}`, s), t = inhalt.replace(/\s+/g, ' ');
		if (dunkel) aus.push(`@media (prefers-color-scheme: dark){${um(`${bau(":host(:not([data-licht='hell']))")}{${t}}`)}}`, um(`${bau(":host([data-licht='dunkel'])")}{${t}}`));
		else aus.push(um(`${bau('')}{${t}}`));
	}
	return aus.join('\n');
}
const stil = (pfad, in_) => fuers_muster(datei(REF, pfad).match(/<style>([\s\S]*?)<\/style>/)[1], in_);

/** Was sich je App unterscheidet: der Akzent. Der Rest ist überall gleich, das ist der Punkt. */
const akzente = APPS.map((a) => {
	const w = werte(a), nimm = (x) => ['--akzent', '--akzent-leise', '--akzent-voll', '--text-auf-akzent', '--text-auf-voll'].filter((k) => x[k]).map((k) => `${k}:${x[k]}`).join(';');
	return `:host([data-fuer='${a}']){${nimm(w.hell)}}@media (prefers-color-scheme: dark){:host([data-fuer='${a}']:not([data-licht='hell'])){${nimm(w.dunkel)}}}:host([data-fuer='${a}'][data-licht='dunkel']){${nimm(w.dunkel)}}@media (prefers-contrast: more){:host([data-fuer='${a}'][data-fuer]){${nimm(w.kontrast)}}:host([data-fuer='${a}'][data-licht='dunkel'][data-fuer]){${nimm(w['kontrast-dunkel'])}}}@media (prefers-contrast: more) and (prefers-color-scheme: dark){:host([data-fuer='${a}'][data-fuer]:not([data-licht='hell'])){${nimm(w['kontrast-dunkel'])}}}`;
}).join('\n');

const komponente = (n) => `app/src/lib/components/${n}.svelte`;
const APP_STIL = () => [
	fuers_muster(datei(REF, 'app/src/app.css')), akzente,
	stil(komponente('Schalter'), '.k-schalter'), stil(komponente('Hinweis'), '.k-hinweis'), stil(komponente('Aktionsblatt'), '.k-aktion'), stil(komponente('Leer'), '.k-leer'),
	stil(komponente('ArtSymbol'), '.k-zeile'), stil(komponente('AufgabeZeile'), '.k-zeile'), stil('app/src/routes/+layout.svelte', '.k-leiste')
].join('\n');

/* ---- Inhalt der Muster, je App mit ihren eigenen Worten ---- */

const winkel = `<span class="winkel">${zeichen(REF, 'winkel-rechts', false, '1em')}</span>`;
const art = (name, farbe) => `<span class="art" style="--farbe:${farbe};--g:29px" aria-hidden="true">${zeichen(REF, name, true, '18px')}</span>`;
const INHALT = {
	styr: { titel: 'Vorrat', kopf: ['Geht zur Neige', '2'], zeilen: [['Butter', 'Kühlschrank · noch eine Packung', 'heute', 'ueberfaellig'], ['Mehl', 'Regal', 'noch 200\u00a0g', 'woche']], knopf: ['Auf die Liste', 'Ändern'], segmente: ['Alle', 'Regal', 'Keller'], such: 'Vorrat durchsuchen', leer: ['Alles da', 'Für die nächsten sieben Tage fehlt nichts.'], hinweis: '„Butter“ gelöscht', schalter: ['Morgens', 'was es zu essen gibt'], frage: ['Butter und ihren Verlauf löschen?', 'Löschen'] },
	pleje: { titel: 'Fällig', kopf: ['Überfällig', '1'], zeilen: [['Filter tauschen', 'Lüftungsanlage · halbjährlich', 'seit 5\u00a0Tagen', 'ueberfaellig', 'art-luft', '#4a7fa8'], ['Abdrehen und entleeren', 'Außenwasserhahn · Frost ab Donnerstag', 'bis Mi', 'woche', 'art-wasserhahn', '#5f7391']], knopf: ['Erledigt', 'Später'], segmente: ['Fällig', 'Jahr', 'Verlauf'], such: 'Geräte durchsuchen', leer: ['Alles gepflegt', 'In den nächsten 30\u00a0Tagen ist nichts dran.'], hinweis: '„Filter tauschen“ erledigt.', schalter: ['Heute noch offen', 'abends, 19\u00a0Uhr'], frage: ['Gerät mit allen Aufgaben löschen?', 'Löschen'] },
	vink: { titel: 'Aktiv', kopf: ['Batterie schwach', '2'], zeilen: [['Fensterkontakt Bad', 'noch 6\u00a0%', 'seit 2\u00a0Std.', 'woche'], ['Rauchmelder Flur', 'meldet sich nicht', 'seit 9\u00a0Min.', 'ueberfaellig']], knopf: ['1\u00a0Std. stumm', 'Andere Dauer'], segmente: ['Alarme', 'Mitteilungen'], such: 'Regeln durchsuchen', leer: ['Alles ruhig', 'Ohne kritischen Alarm seit 12\u00a0Tagen.'], hinweis: '„Fensterkontakt Bad“ stumm bis 16:20', schalter: ['Nur kritische', 'auf diesem Gerät'], frage: ['Alle Alarme wieder laut stellen?', 'Alle aufheben'] },
	hus: { titel: 'Jetzt', kopf: ['Steht offen', '2'], zeilen: [['Garagentor', 'seit 14:05 Uhr', 'offen', 'woche'], ['Terrassentür', 'Wohnzimmer', 'offen', 'woche']], knopf: ['Schließen', 'Lassen'], segmente: ['Oben', 'Unten', 'Draußen'], such: 'Räume durchsuchen', leer: ['Alles zu', 'Kein Fenster offen, kein Licht an.'], hinweis: 'Alle Lichter aus', schalter: ['Spülmaschine ist fertig', 'Mitteilung auf dieses Gerät'], frage: ['Ablauf „Ins Bett gehen“ löschen?', 'Löschen'] },
	kvit: { titel: 'Offen', kopf: ['Diese Woche', '2'], zeilen: [['Schornsteinfeger Voß', 'Kehrung · 68,40\u00a0€', 'bis Fr', 'woche'], ['Musikschule', 'Sommerkonzert, anmelden', 'seit gestern', 'ueberfaellig']], knopf: ['Überwiesen', 'GiroCode'], segmente: ['Offen', 'Erledigt'], such: 'Absender, Betrag oder Text', leer: ['Nichts offen', 'Keine Rechnung zu überweisen, kein Brief zu beantworten.'], hinweis: 'Schornsteinfeger Voß: überwiesen', schalter: ['Alles melden', 'auch Bezahltes'], frage: ['Der Betrag ist noch nicht gesichert.', 'Änderungen verwerfen'] }
};
const BEREICHE = {
	styr: [['heute', 'Heute'], ['essen', 'Essen'], ['liste', 'Liste'], ['vorrat', 'Vorrat'], ['rezepte', 'Rezepte']], pleje: [['faellig', 'Fällig'], ['geraete', 'Geräte'], ['batterien', 'Batterien'], ['material', 'Material']],
	vink: [['aktiv', 'Aktiv'], ['verlauf', 'Verlauf'], ['stumm', 'Stumm'], ['regeln', 'Regeln']], hus: [['jetzt', 'Jetzt'], ['raeume', 'Räume'], ['tueren', 'Türen'], ['energie', 'Energie']], kvit: [['neu', 'Neu'], ['offen', 'Offen'], ['ablage', 'Ablage'], ['ausgaben', 'Ausgaben']]
};
const GEWAEHLT = { styr: 3, pleje: 0, vink: 0, hus: 0, kvit: 1 };

const je_app = (f) => APPS.map((a) => `<div class="je" data-app="${a}">${f(a, INHALT[a])}</div>`).join('');
/** Was in einem Muster nichts bewirkt, ist nur zum Ansehen: nicht im Tastaturlauf und für VoiceOver still. Gedrückt wird es trotzdem grau. */
const SCHAU = 'aria-hidden="true"', OHNE_TAB = 'type="button" tabindex="-1"';
const zeile = (z) => `<li><button ${OHNE_TAB} class="zeile">${z[4] ? art(z[4], z[5]) : ''}<span class="inhalt"><span class="haupt">${z[0]}</span><span class="neben">${z[1]}</span></span><span class="wann ${z[3]}"><span class="worte">${z[2]}</span></span>${winkel}</button></li>`;
const segmente = (s) => `<div class="segmente" role="group">${s.map((x, i) => `<button type="button" aria-pressed="${i === 0}">${x}</button>`).join('')}</div>`;
const leiste = (a) => `<div class="k-leiste"><nav class="navigation glas" style="--i:${GEWAEHLT[a]};--n:${BEREICHE[a].length}" aria-label="Bereiche von ${NAME[a]}"><div class="tabs"><span class="linse" aria-hidden="true"></span>${BEREICHE[a].map(([s, n], i) => `<a href="#bausteine" ${i === GEWAEHLT[a] ? 'class="gewaehlt" aria-current="true"' : ''} aria-label="${n}"><span class="symbol" aria-hidden="true">${zeichen(a, s, false, '1.5em')}${zeichen(a, s, true, '1.5em')}</span></a>`).join('')}</div></nav></div>`;

/** Unterschrift unter einem Baustein, in der Schrift des Dokuments. */
const name = (t) => `<p class="heisst">${t}</p>`;

function bausteine() {
	const css = `${APP_STIL()}
:host { display: block; font-size: 17px; font-family: var(--schrift); color: var(--text); --kapsel-unten: 0px; --rand-oben: 16px }
.je { display: none } ${APPS.map((a) => `:host([data-fuer='${a}']) .je[data-app='${a}']`).join(',')} { display: contents }
.schirm { min-height: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); gap: 26px 28px; align-items: start; padding: 28px; border-radius: 26px; background: var(--flaeche-tief); line-height: 1.4 }
.spalte { display: grid; gap: 26px; min-width: 0 } .spalte > * { margin: 0; min-width: 0 }
.gruppe, .segmente, .band, search.suchfeld { margin: 0 }
.heisst { margin: 0 0 8px; font: 600 13px/1.3 'Albert Sans', sans-serif; color: var(--akzent) }
.titelzeile { display: flex; align-items: center; justify-content: space-between } .titel { font-size: var(--gross-titel); font-weight: 700; line-height: 1.2; letter-spacing: .01em }
.plakette { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--akzent); color: var(--text-auf-akzent); font-size: 14px; font-weight: 600 }
.zeile { font: inherit; cursor: pointer } .zeile .inhalt > span { display: block } .gruppe > h2 { font-size: var(--kopfzeile) } .grau > h2 { color: var(--text-zweit) }
.knoepfe { display: grid; grid-template-columns: 1fr 1fr; gap: 10px } .voll, .ton { min-height: var(--zeile); border: 0; border-radius: 999px; font: 600 1em var(--schrift); cursor: pointer }
.voll { background: var(--akzent-voll); color: var(--text-auf-voll) } .ton { background: var(--akzent-leise); color: var(--akzent) } .ruht { grid-column: 1 / -1; background: var(--ruhend); color: var(--ruhend-inhalt) }
.k-schalter .liste > li + li .zeile { border-top: 0 }
.k-hinweis .platz { position: static; padding: 0; display: flex } .k-hinweis .hinweis { width: 100%; box-sizing: border-box }
.k-aktion { position: relative; padding: 16px; border-radius: 18px; background: rgb(0 0 0 / .35) } .k-aktion .stapel { position: static; max-height: none }
.k-leer { border-radius: 26px; background: var(--flaeche) } .k-leer .leer { padding: 28px 20px } .k-leer h2 { margin-top: 8px }
.k-leiste { position: relative; padding: 14px 16px; border-radius: 18px; background: linear-gradient(120deg, var(--akzent-leise), var(--flaeche-gedrueckt)) } .k-leiste .navigation { position: relative; width: 100%; max-width: 360px }
.k-leiste .tabs { grid-template-columns: repeat(var(--n), 1fr) } .k-leiste .linse { width: calc(100% / var(--n)); left: calc(var(--i) * 100% / var(--n)) } .k-leiste a:not([aria-current]) svg + svg, .k-leiste a[aria-current] svg:first-child { display: none }
.band p { margin: 0 } .band svg { flex: none; color: var(--schwere-warnung) } .suchfeld svg { flex: none }
@media (max-width: 640px) { .schirm { padding: 18px 16px; margin-inline: -4px } }`;
	const html = `<div class="schirm">
<div class="spalte">
	<div>${name('Titel und Profilbild')}${je_app((a, i) => `<div class="titelzeile"><span class="titel">${i.titel}</span><span class="plakette" aria-hidden="true">A</span></div>`)}</div>
	<div>${name('Umschalter')}${je_app((a, i) => segmente(i.segmente))}</div>
	<div class="k-zeile">${name('Überschrift und Liste')}${je_app((a, i) => `<section class="gruppe" ${SCHAU}><h2 class="kopf"><span>${i.kopf[0]}</span><span class="anzahl">${i.kopf[1]}</span></h2><ul class="liste">${i.zeilen.map(zeile).join('')}</ul></section>`)}</div>
	<div>${name('Hauptknopf, zweiter Weg, ruhend')}${je_app((a, i) => `<div class="knoepfe" ${SCHAU}><button ${OHNE_TAB} class="voll">${i.knopf[0]}</button><button ${OHNE_TAB} class="ton">${i.knopf[1]}</button><button ${OHNE_TAB} class="voll ruht">Sichern</button></div>`)}</div>
	<div>${name('Suchfeld')}${je_app((a, i) => `<search class="suchfeld" ${SCHAU}>${zeichen(REF, 'suche', false, '1.1em')}<input type="search" tabindex="-1" placeholder="${i.such}" aria-label="${i.such}"></search>`)}</div>
	<div>${name('Band')}<div class="band warnung">${zeichen('vink', 'warnung', true, '1.3em')}<p>Keine Verbindung. Was hier steht, kann alt sein.</p></div></div>
	<div>${name('Leiste mit Linse')}${je_app((a) => leiste(a))}</div>
</div>
<div class="spalte">
	<div class="k-schalter">${name('Schalter, graue Überschrift, Fußnote')}${je_app((a, i) => `<section class="gruppe grau"><h2 aria-level="4">Mitteilungen auf diesem Gerät</h2><ul class="liste"><li><label class="zeile"><span aria-hidden="true">${i.schalter[0]}<span class="neben">${i.schalter[1]}</span></span><input type="checkbox" role="switch" aria-label="${i.schalter[0]}, ${i.schalter[1]}" checked></label></li><li><label class="zeile"><span aria-hidden="true">Probe</span><input type="checkbox" role="switch" aria-label="Probe"></label></li></ul><p class="fuss">Gilt nur für dieses Gerät.</p></section>`)}</div>
	<div class="k-hinweis">${name('Hinweis mit Rückgängig')}${je_app((a, i) => `<div class="platz" ${SCHAU}><div class="hinweis"><span>${i.hinweis}</span><button ${OHNE_TAB}>Rückgängig</button></div></div>`)}</div>
	<div>${name('Leere Ansicht, hier eine gute Nachricht')}<div class="k-leer">${je_app((a, i) => `<div class="leer" ${SCHAU}><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><path d="M19 33.5l9 9 18-20"/></svg><h2>${i.leer[0]}</h2><p>${i.leer[1]}</p></div>`)}</div></div>
	<div>${name('Aktionsblatt')}<div class="k-aktion">${je_app((a, i) => `<div class="stapel" ${SCHAU}><div class="gruppe-knoepfe"><p class="nachricht">${i.frage[0]}</p><button ${OHNE_TAB} class="zerstoerend">${i.frage[1]}</button></div><div class="gruppe-knoepfe"><button ${OHNE_TAB} class="abbrechen">Abbrechen</button></div></div>`)}</div></div>
</div>
</div>`;
	return { css, html, app: REF };
}

/* ---- Die Familie: ein Haus mit fünf Zimmern, der Flur gehört allen ---- */
const TUER = '<svg class="tuer" viewBox="0 0 52 60" width="52" height="60" aria-hidden="true"><path class="bogen" d="M46 8A44 44 0 0 0 2 52"/><path class="blatt" d="M46 52V8"/></svg>';
const FAMILIE = [['styr', 'Steuerung', 'Einkauf, Vorrat, Essen'], ['pleje', 'Pflege', 'Wartung, Filter, Batterien'], ['vink', 'Wink', 'Alarme, Verlauf, Ruhe'], ['hus', 'Haus', 'Licht, Türen, Strom'], ['kvit', 'quitt', 'Post, Rechnungen, Fristen']];
const familie = (BODEN) => ({
	css: `:host { display: block }
.haus { --w: 9px; display: grid; gap: var(--w); grid-template: 'styr pleje vink' minmax(190px, auto) 'flur flur flur' 74px 'hus hus kvit' minmax(190px, auto) / 1fr 1fr 1fr; padding: var(--w); background: ${PAPIER}; color: ${PAPIER}; font-family: 'Albert Sans', sans-serif }
.zimmer { position: relative; isolation: isolate; display: flex; flex-direction: column; justify-content: space-between; gap: 18px; padding: 20px 22px; background: radial-gradient(100% 130% at 80% 0, color-mix(in oklab, var(--g), #fff 5%), transparent 72%), var(--g) }
.zimmer::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--b); opacity: .1 }
.zimmer p { margin: 0; line-height: 1.3 } .name { font-size: 20px } .name b { font-size: 30px; letter-spacing: -.03em; font-weight: 700; margin-right: 6px } .was { font-size: 16px }
.zimmer > svg:first-child { display: block; margin-left: -6px }
.flur { flex-direction: row; align-items: center; justify-content: flex-start; gap: 12px; padding: 0 22px } .flur .name b { font-size: 24px }
.tuer { position: absolute; right: 26px } .tuer path { fill: none; stroke: ${PAPIER} } .bogen { stroke-width: 1.5; opacity: .5 } .blatt { stroke-width: 3 }
.oben .tuer { bottom: 0 } .unten .tuer { top: 0; transform: scaleY(-1) }
/* Die Schwelle: Dort ist die Wand offen, und der Boden läuft in den Flur weiter. */
.oben::after, .unten::after { content: ''; position: absolute; right: 32px; width: 44px; height: var(--w); background: var(--g) } .oben::after { bottom: calc(-1 * var(--w)) } .unten::after { top: calc(-1 * var(--w)) }
@media (min-width: 641px) and (max-width: 950px) { .zimmer.oben { padding-bottom: 64px } }
@media (max-width: 640px) { .haus { grid-template: 'flur' 64px 'styr' auto 'pleje' auto 'vink' auto 'hus' auto 'kvit' auto / 1fr } .zimmer:not(.flur) { flex-direction: row; align-items: center; justify-content: flex-start; padding: 16px 18px } .tuer, .oben::after, .unten::after { display: none } .zimmer > svg:first-child { width: 52px; height: 52px; flex: none } .name b { font-size: 25px } .name { font-size: 18px } .was { font-size: 15px } }`,
	html: `<div class="haus">${FAMILIE.map(([a, heisst, was], i) => `<div class="zimmer ${i < 3 ? 'oben' : 'unten'}" style="grid-area:${a};--g:${GRUND[a]};--b:${BODEN[a].replaceAll('"', '&quot;')}">${figur(a, 64)}<div><p class="name"><b>${NAME[a]}</b>heißt ${heisst}</p><p class="was">${was}</p></div>${TUER}</div>`).join('')}<div class="zimmer flur" style="grid-area:flur;--g:${GRUND.bryggers};--b:${BODEN.bryggers.replaceAll('"', '&quot;')}">${figur('bryggers', 40)}<p class="name"><b>Bryggers</b>heißt Hauswirtschaftsraum</p></div></div>`
});

/* ---- Symbole in drei Größen, Wortmarke mit Luft ---- */
const zeichen_muster = (wortmarke, BODEN) => ({
	css: `:host { display: block; font-family: 'Albert Sans', sans-serif; color: var(--text) } p { margin: 0 } svg { display: block; flex: none }
.blatt { display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; padding: 28px; border-radius: 26px; background: var(--flaeche) }
.reihe { display: grid; grid-template-columns: 7.2em 1fr; align-items: center } .maß { font-size: 15px; color: var(--text-zweit) } .kacheln { display: flex; flex-wrap: wrap; gap: 16px 28px } .k44 { gap: 28px 72px } .k29 { gap: 28px 87px }
.marken { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); gap: 20px; margin-top: 10px }
.luft { position: relative; display: grid; place-items: center; padding: 30px 20px 44px; border-radius: 18px; background: var(--flaeche-tief) } .rahmen { padding: 16px; outline: 1.5px dashed var(--akzent); outline-offset: -1px } .rahmen svg { height: 64px; width: auto; max-width: 100% }
.luft p, .farbig + p { position: absolute; bottom: 12px; left: 0; right: 0; text-align: center; font-size: 14px; color: var(--text-zweit) }
.boden { display: flex; align-items: center; gap: 12px; padding: 0 24px; min-height: 138px; background: var(--b), var(--g); color: ${PAPIER}; font-size: 22px; position: relative; isolation: isolate } .boden::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--g); opacity: .88 }
@media (max-width: 640px) { .blatt { padding: 20px 18px } .rahmen { padding: 13px } .rahmen svg { height: 52px } .reihe { grid-template-columns: 1fr; gap: 10px } .kacheln { gap: 14px 16px } .k44 { gap: 10px } .k29 { gap: 10px 27px } .boden { font-size: 19px } }`,
	html: `<div class="blatt">${[88, 44, 29].map((g) => `<div class="reihe"><p class="maß">${g} Punkte</p><div class="kacheln k${g}">${['bryggers', ...APPS].map((a) => kachel(a, g)).join('')}</div></div>`).join('')}
<div class="marken"><div class="luft"><div class="rahmen">${wortmarke('bryggers')}</div><p>ringsum eine Viertelkachel Luft</p></div><div class="boden" style="--g:${GRUND.kvit};--b:${BODEN.kvit.replaceAll('"', '&quot;')}">${figur('kvit', 52)}<span><b>Kvit</b> heißt quitt</span></div></div></div>`
});

/* ---- Farben ---- */
function farben(BODEN) {
	const W = Object.fromEntries(APPS.map((a) => [a, werte(a)])), P = W[REF], gross = (h) => h.toUpperCase();
	const SYMBOL = { styr: 'Petrol', pleje: 'Pflaume', vink: 'Rot', hus: 'Schiefer', kvit: 'Stempeltinte', bryggers: 'Kobaltblau' };
	const app = (a) => `<div class="app"><div class="grund" style="--g:${a === 'vink' ? 'linear-gradient(#e0392b,#a3170f)' : GRUND[a]};--b:${BODEN[a].replaceAll('"', '&quot;')}">${figur(a, 40)}<p><b>${NAME[a]}</b><br>${SYMBOL[a]} ${a === 'vink' ? '<span>#E0392B</span> nach <span>#A3170F</span>' : `<span>${gross(GRUND[a])}</span>`}</p></div>${a === 'bryggers' ? `<div class="paar eins"><p style="background:${PAPIER};color:#27354b">Papier <span>${gross(PAPIER)}</span></p><p style="background:#27354b;color:${PAPIER}">Tinte <span>#27354B</span></p></div>` : `<div class="paar"><p style="background:#fff;color:${W[a].hell['--akzent']}">hell <span>${gross(W[a].hell['--akzent'])}</span></p><p style="background:#1c1c1e;color:${W[a].dunkel['--akzent']}">dunkel <span>${gross(W[a].dunkel['--akzent'])}</span></p></div>`}</div>`;
	const STUFEN = [['--flaeche-tief', 'Seite'], ['--flaeche', 'Karte'], ['--ruhend', 'ruht'], ['--flaeche-gedrueckt', 'gedrückt'], ['--linie', 'Linie'], ['--text-dritt', 'Winkel'], ['--text-zweit', 'zweite Zeile'], ['--text', 'Schrift']];
	const treppe = (w) => { const f = { ...P.hell, ...(w === 'dunkel' ? P.dunkel : {}) }; return `<div class="treppe ${w}">${STUFEN.map(([k, n]) => { const h = f[k], [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), hell = r * 0.299 + g * 0.587 + b * 0.114 > 140; return `<p style="background:${h};color:${hell ? '#1c1c1e' : '#fff'}">${n}<span>${gross(h)}</span></p>`; }).join('')}</div>`; };
	const SIGNAL = [['--schwere-kritisch', 'Rot', 'kritisch'], ['--schwere-warnung', 'Orange', 'warnung'], ['--schwere-behoben', 'Grün', 'behoben'], ['--schwere-info', 'Blau', 'info'], ['--stumm', 'Indigo', 'stumm']];
	const signale = (w) => { const f = { ...P.hell, ...(w === 'dunkel' ? P.dunkel : {}) }; return `<div class="signale" style="background:${f['--flaeche']}">${SIGNAL.map(([k, n, s]) => `<p style="${k === '--stumm' ? `background:${f[k]};color:#fff` : `color:${f[k]}`}">${zeichen('vink', s, true, '1.25em')}${n}<span>${gross(f[k])}</span></p>`).join('')}</div>`; };
	return {
		css: `:host { display: block; font-family: 'Albert Sans', sans-serif; color: var(--text) } p { margin: 0 } span { font: 500 13px ui-monospace, 'SF Mono', Menlo, monospace }
.apps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px } .app { display: flex; flex-direction: column; overflow: hidden; border-radius: 18px } .grund { flex: 1; display: flex; align-items: center; gap: 12px; min-height: 104px; padding: 14px 18px; background: var(--g); color: ${PAPIER}; line-height: 1.35; font-size: 15px } .grund b { font-size: 21px; letter-spacing: -.02em }
.paar { display: grid; grid-template-columns: 1fr 1fr } .paar p { padding: 11px 16px; font-size: 15px; font-weight: 600; line-height: 1.35 } .paar span { display: block }
.treppen { display: grid; gap: 10px; margin-top: 22px } .treppe { display: grid; grid-template-columns: repeat(8, 1fr); overflow: hidden; border-radius: 18px } .treppe.dunkel { box-shadow: inset 0 0 0 1px rgb(255 255 255 / .16) } .treppe p { padding: 12px 10px 12px 12px; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; font-size: 13.5px; font-weight: 600; line-height: 1.2 } .treppe span { font-size: 11.5px }
.zweimal { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 22px } .signale { display: grid; gap: 3px; padding: 16px 24px; border-radius: 18px } .signale p { display: grid; grid-template-columns: 1.5em 1fr auto; align-items: center; gap: 8px; margin: 0 -10px; padding: 4px 10px; border-radius: 8px; font-weight: 600; font-size: 16px } .signale svg { display: block }
@media (max-width: 760px) { .apps { grid-template-columns: 1fr 1fr; gap: 10px } .grund { flex-direction: column; align-items: flex-start; gap: 6px; padding: 14px } .paar { grid-template-columns: 1fr } .paar p { padding: 9px 14px } .treppe { grid-template-columns: repeat(4, 1fr) } .treppe p { min-height: 78px } .zweimal { grid-template-columns: 1fr } }`,
		html: `<div class="apps">${[...APPS, 'bryggers'].map(app).join('')}</div><div class="treppen">${treppe('hell')}${treppe('dunkel')}</div><div class="zweimal">${signale('hell')}${signale('dunkel')}</div>`
	};
}

/* ---- Schrift ---- */
const schrift = () => ({
	css: `:host { display: block; color: var(--text) } p { margin: 0 }
.zwei { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; align-items: stretch } .feld { padding: 24px 26px 26px; border-radius: 26px } .heisst { font: 600 14px 'Albert Sans', sans-serif; color: var(--akzent); margin-bottom: 14px }
.app { background: #fff; color: #1c1c1e; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif } .app .heisst { color: #2b4fb0 }
.app div { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; padding: 7px 0; border-top: .5px solid #d1d1d6 } .app div:first-of-type { border-top: 0 } .app i { font: 400 13px/1 -apple-system, system-ui, sans-serif; color: #66666a; white-space: nowrap; font-variant-numeric: tabular-nums } .app span { line-height: 1.22; min-width: 0 } .grau { color: #66666a }
.aussen { background: var(--flaeche); font-family: 'Albert Sans', sans-serif; display: flex; flex-direction: column } .riesig { font-size: clamp(38px, 5.1vw, 60px); line-height: 1; font-weight: 700; letter-spacing: -.035em; text-wrap: balance } .text { margin-top: 18px; font-size: 17px; line-height: 1.55 } .klein { margin-top: 12px; font-size: 14px; font-weight: 600; color: var(--text-zweit) }
.ziffern { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 18px; margin-top: auto; padding-top: 26px } .ziffern p { font-size: 27px; line-height: 1.12; font-weight: 600 } .ziffern small { display: block; font: 400 14px/1.35 'Albert Sans', sans-serif; color: var(--text-zweit) } .sys { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; font-variant-numeric: tabular-nums }
@media (max-width: 760px) { .zwei { grid-template-columns: 1fr } .feld { padding: 20px } .ziffern { padding-top: 22px } }
@media (prefers-color-scheme: dark) { :host(:not([data-licht='hell'])) .app { background: #1c1c1e; color: #f2f2f7 } :host(:not([data-licht='hell'])) .app div { border-color: #38383a } :host(:not([data-licht='hell'])) :is(.app i, .grau) { color: #98989f } :host(:not([data-licht='hell'])) .app .heisst { color: #9db4f5 } }`,
	html: `<div class="zwei"><div class="feld app"><p class="heisst">In der App: die Schrift des Geräts</p>${[['Fällig', 34, 700], ['68,40\u00a0€', 28, 700], ['Alles gepflegt', 22, 700], ['Abbrechen', 20, 600], ['Überfällig', 17, 600], ['Filter tauschen', 17, 400], ['Fällig, Jahr, Verlauf', 16, 500], ['Lüftungsanlage, halbjährlich', 15, 400, 'grau'], ['Gilt nur für dieses Gerät.', 13, 400, 'grau']].map(([t, g, s, k = '']) => `<div><span class="${k}" style="font-size:${g}px;font-weight:${s}">${t}</span><i>${g}\u00a0Punkte, ${s}</i></div>`).join('')}</div>
<div class="feld aussen"><p class="heisst">Draußen: Albert Sans</p><p class="riesig">Unten brennt noch Licht.</p><p class="text">Und der Fernseher läuft auch noch. Also ein Tipp auf „Ins Bett gehen“, dann ist das Tor zu und die Tür abgeschlossen.</p><p class="klein">Aufgenommen im Spielhaus, nicht bei uns.</p>
<div class="ziffern"><p>1.171,10<br>4.848,40<small>Albert Sans: Die 1 ist halb so breit wie die 4, untereinander wackelt es.</small></p><p class="sys">1.171,10<br>4.848,40<small>Systemschrift mit Tabellenziffern: Komma steht unter Komma.</small></p></div></div></div>`
});

/* ---- Maß und Form: gezeichnet mit Maßlinien ---- */
function form() {
	const mass = (x1, y1, x2, y2, t, wo = 'mitte') => { const quer = y1 === y2, s = 5; const strich = quer ? `M${x1} ${y1}H${x2}M${x1} ${y1 - s}v${2 * s}M${x2} ${y2 - s}v${2 * s}` : `M${x1} ${y1}V${y2}M${x1 - s} ${y1}h${2 * s}M${x2 - s} ${y2}h${2 * s}`; const [tx, ty, a] = quer ? [(x1 + x2) / 2, y1 - 9, 'middle'] : wo === 'rechts' ? [x1 + 11, (y1 + y2) / 2 + 5, 'start'] : [x1 - 11, (y1 + y2) / 2 + 5, 'end']; return `<path class="m" d="${strich}"/><text class="t" x="${tx}" y="${ty}" text-anchor="${a}">${t}</text>`; };
	const karte = `<svg viewBox="0 0 470 268" role="img" aria-label="Eine Karte mit zwei Zeilen: 52 und 60 hoch, Rand 16, Rundung 26, ein Knopf mit 34 Höhe und 44 Trefffläche."><rect class="f" x="60" y="44" width="361" height="172" rx="26"/>
<path class="l" d="M76 96H405M76 156H405"/><text class="a" x="76" y="76">Filter tauschen</text><text class="a" x="76" y="121">Abdrehen und entleeren</text><text class="b" x="76" y="141">Außenwasserhahn</text><text class="a" x="76" y="192">Entkalker</text>
<rect class="k" x="314" y="169" width="91" height="34" rx="17"/><text class="kt" x="359.500" y="191" text-anchor="middle">Bestellt</text><rect class="h" x="310" y="164" width="99" height="44" rx="4"/>
${mass(44, 44, 44, 96, '52')}${mass(44, 96, 44, 156, '60')}${mass(405, 30, 421, 30, '16')}${mass(431, 164, 431, 208, '44', 'rechts')}
<path class="m" d="M53 70A33 33 0 0 1 86 37"/><text class="t" x="62" y="24" text-anchor="start">Rundung 26</text><text class="t" x="359" y="236" text-anchor="middle">34 zu sehen, 44 zu treffen</text></svg>`;
	const ecke = `<svg viewBox="0 0 300 268" role="img" aria-label="Zwei konzentrische Ecken: außen 26, 8 Abstand, innen 18."><path class="f" d="M30 268V134A104 104 0 0 1 134 30H300V268Z"/><path class="i" d="M62 268V134A72 72 0 0 1 134 62H300V268Z"/>
<path class="m" d="M134 134L60.500 60.500M134 134H62"/><circle class="p" cx="134" cy="134" r="3.500"/><text class="t" x="50" y="46" text-anchor="end">26</text><text class="t" x="101" y="126" text-anchor="middle">18</text>${mass(226, 30, 226, 62, '8', 'rechts')}<text class="t" x="180" y="206" text-anchor="middle">26 − 8 = 18</text></svg>`;
	const fenster = `<svg viewBox="0 0 470 236" role="img" aria-label="Drei Fensterbreiten: schmal mit Leiste unten, ab 768 mit schmaler Seitenleiste, ab 1100 mit breiter."><g><rect class="s" x="8" y="22" width="92" height="180" rx="14"/><rect class="f" x="17" y="60" width="74" height="34" rx="8"/><rect class="f" x="17" y="102" width="74" height="50" rx="8"/><rect class="g" x="17" y="178" width="74" height="15" rx="7.500"/><rect class="z" x="19" y="180" width="19" height="11" rx="5.500"/></g>
<g><rect class="s" x="124" y="22" width="138" height="180" rx="10"/><path class="g" d="M124 32a10 10 0 0 1 10-10h11v180h-11a10 10 0 0 1-10-10Z"/><rect class="z" x="127" y="38" width="15" height="9" rx="4.500"/><rect class="f" x="156" y="50" width="96" height="40" rx="8"/><rect class="f" x="156" y="98" width="96" height="62" rx="8"/></g>
<g><rect class="s" x="286" y="22" width="178" height="180" rx="10"/><path class="g" d="M286 32a10 10 0 0 1 10-10h34v180h-34a10 10 0 0 1-10-10Z"/><rect class="z" x="291" y="38" width="34" height="11" rx="5.500"/><rect class="f" x="339" y="50" width="40" height="110" rx="7"/><rect class="f" x="386" y="50" width="70" height="110" rx="7"/></g>
<text class="t" x="54" y="224" text-anchor="middle">schmal</text><text class="t" x="193" y="224" text-anchor="middle">ab 768 × 500</text><text class="t" x="375" y="224" text-anchor="middle">ab 1100</text></svg>`;
	return {
		css: `:host { display: block } .drei { display: grid; grid-template-columns: 1.35fr .85fr; gap: 14px } .feld { display: grid; place-items: center; padding: 18px; border-radius: 26px; background: #f2f2f7; --f: #fff; --t: #1c1c1e; --z: #66666a; --l: #d1d1d6; --m: #2b4fb0; --i: #e4e9f6; --g: #e0e0e8 } .feld:last-child { grid-column: 1 / -1 } .feld:last-child svg { max-width: 640px } svg { display: block; width: 100%; height: auto; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif }
.f { fill: var(--f) } .s { fill: #f2f2f7; stroke: var(--l); stroke-width: 1 } .l { stroke: var(--l); fill: none } .a { font-size: 17px; fill: var(--t) } .b { font-size: 15px; fill: var(--z) } .k { fill: #f1e9f4 } .kt { font-size: 15px; font-weight: 600; fill: #6e3b7e } .h { fill: none; stroke: var(--m); stroke-dasharray: 4 4 } .m { fill: none; stroke: var(--m); stroke-width: 1.5 } .p { fill: var(--m) } .t { font: 600 15px 'Albert Sans', sans-serif; fill: var(--m) } .i { fill: var(--i) } .g { fill: var(--g) } .z { fill: #6e3b7e }
@media (max-width: 760px) { .drei { grid-template-columns: 1fr } .feld { padding: 12px } .feld:nth-child(2) svg { max-width: 230px } }
@media (prefers-color-scheme: dark) { :host(:not([data-licht='hell'])) .feld { background: #000; --f: #1c1c1e; --t: #f2f2f7; --z: #98989f; --l: #38383a; --m: #9db4f5; --i: #26355c; --g: #2c2c30 } :host(:not([data-licht='hell'])) .s { fill: #000; stroke: #48484a } :host(:not([data-licht='hell'])) .k { fill: #2c2c2e } :host(:not([data-licht='hell'])) :is(.kt) { fill: #c49ad6 } :host(:not([data-licht='hell'])) .z { fill: #7d4a8e } }`,
		html: `<div class="drei"><div class="feld">${karte}</div><div class="feld">${ecke}</div><div class="feld">${fenster}</div></div>`
	};
}

/* ---- Linien im Schaubild: dieselben Farben, Maße und Wörter wie auf der Org-Seite ---- */
const LINIE = { styr: 'var(--styr)', pleje: 'var(--pleje)', vink: 'var(--vink)', hus: 'var(--linie-hus)', kvit: 'var(--kvit)', andere: 'var(--linie-andere)' };
function linien() {
	const spitze = (x, y, r) => `M${x - r * 4.6} ${y - 4.1}L${x} ${y}L${x - r * 4.6} ${y + 4.1}`;
	const linie = (von, x1, x2, y, wort, wo) => { const r = Math.sign(x2 - x1); return `<path class="spur" d="M${x1} ${y}H${x2}${spitze(x2, y, r)}" stroke="${LINIE[von]}"/><text class="wort" x="${(x1 + x2) / 2}" y="${wo < 0 ? y - 8 : y + 17}" fill="${von === 'andere' ? 'var(--wort-andere)' : LINIE[von]}">${wort}</text>`; };
	const app = (a, x, y) => `<g transform="translate(${x - 28} ${y - 28})">${kachel(a, 56)}</g><text class="app" x="${x}" y="${y + 49}" fill="${LINIE[a]}">${NAME[a]}</text>`;
	const feld = (innen, was) => `<svg viewBox="0 0 290 118" role="img" aria-label="${was}">${innen}</svg>`;
	const fremd = (t, x, y) => `<rect class="fremd" x="${x - 66}" y="${y - 24}" width="132" height="48" rx="12"/><text class="app" x="${x}" y="${y + 5}" fill="var(--text)">${t}</text>`;
	return {
		css: `:host { display: block } .felder { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr)); gap: 8px 20px; padding: 24px 22px 14px; border-radius: 26px; background: var(--flaeche) } svg { display: block; width: 100%; max-width: 330px; height: auto; margin-inline: auto; overflow: visible } g svg { width: 56px; height: 56px } .spur { fill: none; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round }
.wort { font: 500 12px -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; text-anchor: middle } .app { font: 600 15px -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; text-anchor: middle } .fremd { fill: none; stroke: var(--linie) }`,
		html: `<div class="felder">${[
			feld(`${app('pleje', 34, 44)}${app('vink', 256, 44)}${linie('pleje', 72, 218, 38, 'Überfälliges, Batterien', -1)}${linie('vink', 218, 72, 50, 'Erledigtes, Fehlendes', 1)}`, 'Von Pleje zu Vink Überfälliges und Batterien, zurück Erledigtes und Fehlendes.'),
			feld(`${app('kvit', 34, 44)}${app('styr', 256, 44)}${linie('kvit', 72, 218, 44, 'Einkäufe vom Bon', -1)}`, 'Von Kvit zu Styr die Einkäufe vom Bon.'),
			feld(`${app('hus', 34, 44)}${fremd('Home Assistant', 223, 44)}${linie('hus', 72, 148, 38, 'Schalten', -1)}${linie('andere', 148, 72, 50, 'Geräte', 1)}`, 'Von Hus zu Home Assistant Schalten, zurück Geräte.')
		].join('')}</div>`
	};
}

/** Alle Muster. `wortmarke` und `BODEN` kommen aus bauen.mjs, dort werden sie auch als Dateien geschrieben. */
export const muster = ({ wortmarke, BODEN }) => ({ familie: familie(BODEN), zeichen: zeichen_muster(wortmarke, BODEN), farben: farben(BODEN), schrift: schrift(), form: form(), bausteine: bausteine(), linien: linien() });
