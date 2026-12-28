// Halten die beiden HTML-Dateien überall?   node werkzeug/breiten.mjs
// Chromium und WebKit, 320 bis 1700 Punkte, normale und doppelte Schrift, alles aufgeklappt. Dauert rund zehn Sekunden.
// Meldet, was breiter ist als das Fenster, und jeden Fehler in der Konsole. Ausgang 1, wenn es etwas gibt.
import { WURZEL, playwright } from './quellen.mjs';

const BREITEN = [320, 390, 768, 1024, 1360, 1700];
/** Was selbst rollen darf, läuft nicht quer. */
const zu_breit = () => {
	const rand = document.documentElement.clientWidth;
	return [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && r.right > rand + 1 && !e.closest('.tabelle, .rolle, pre'); }).slice(0, 4).map((e) => `${e.tagName.toLowerCase()}${e.className && typeof e.className === 'string' ? `.${e.className.split(' ')[0]}` : ''} um ${Math.round(e.getBoundingClientRect().right - rand)}`);
};

const { chromium, webkit } = playwright(), funde = [];
await Promise.all([['Chromium', chromium], ['WebKit', webkit]].map(async ([name, art]) => {
	const b = await art.launch();
	const auftraege = ['vorlage.html', 'styleguide.html'].flatMap((d) => BREITEN.flatMap((w) => [1, 2].map((g) => [d, w, g])));
	try {
		await Promise.all([0, 1, 2].map(async () => {
			for (let a; (a = auftraege.shift()); ) {
				const [d, w, g] = a, s = await b.newPage({ viewport: { width: w, height: 900 } }), fehler = [];
				s.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
				s.on('pageerror', (e) => fehler.push(String(e)));
				await s.goto(`file://${WURZEL}/${d}`);
				if (g === 2) await s.addStyleTag({ content: ':root { font-size: 212.5% !important }' });
				await s.evaluate(() => document.querySelectorAll('details').forEach((x) => (x.open = true)));
				const quer = [...(await s.evaluate(zu_breit)), ...fehler];
				if (quer.length) funde.push(`${name}, ${d}, ${w} breit${g === 2 ? ', doppelte Schrift' : ''}: ${quer.join(' | ')}`);
				await s.close();
			}
		}));
	} finally { await b.close(); }
}));
console.log(funde.length ? funde.sort().join('\n') : `Nichts läuft quer, keine Fehler. ${BREITEN.length} Breiten, zwei Schriftgrößen, zwei Browser.`);
process.exitCode = funde.length ? 1 : 0;
