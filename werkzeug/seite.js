// Licht an, wo man gerade liest: das letzte Kapitel, dessen Überschrift schon oben angekommen ist.
const tueren = [...document.querySelectorAll('.plan a')], zimmer = tueren.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
let bild = 0;
function licht() {
	bild = 0;
	const unten = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
	const hier = unten ? zimmer.length - 1 : zimmer.findLastIndex((z) => z.getBoundingClientRect().top < innerHeight * 0.3);
	tueren.forEach((a, i) => (i === hier ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
}
addEventListener('scroll', () => (bild ||= requestAnimationFrame(licht)), { passive: true });
addEventListener('resize', licht);
licht();

// Ohne deklarative Schattenbäume (ältere Browser) stünde statt der Muster nur ihre Beschreibung da.
for (const t of document.querySelectorAll('template[shadowrootmode]')) { t.parentElement.attachShadow({ mode: 'open' }).append(t.content); t.remove(); }

// Die Muster in der Farbe einer anderen App, hell oder dunkel
document.addEventListener('click', async (e) => {
	const k = e.target.closest('[data-setze-app], [data-setze-licht], .farbe');
	if (!k) return;
	if (k.matches('.farbe')) {
		try { await navigator.clipboard.writeText(k.dataset.wert); k.textContent = 'kopiert'; } catch { k.textContent = 'ging nicht'; }
		return void setTimeout(() => (k.textContent = k.dataset.wert), 1200);
	}
	for (const x of k.parentElement.children) x.setAttribute('aria-pressed', String(x === k));
	const m = k.closest('section').querySelector('.muster[data-fuer]');
	if ('setzeApp' in k.dataset) { m.dataset.fuer = k.dataset.setzeApp; k.closest('section').querySelector('.noch-nicht').hidden = k.dataset.setzeApp !== 'styr'; }
	else if (k.dataset.setzeLicht) m.dataset.licht = k.dataset.setzeLicht;
	else delete m.dataset.licht;
});

// In den Mustern gleiten Umschalter und Linse wirklich, mehr tun die Knöpfe dort nicht.
for (const m of document.querySelectorAll('.muster[data-fuer]')) m.shadowRoot.addEventListener('click', (e) => {
	const feld = e.target.closest('.segmente > button'), tab = e.target.closest('.tabs a');
	if (feld) for (const x of feld.parentElement.children) x.setAttribute('aria-pressed', String(x === feld));
	if (tab) {
		e.preventDefault();
		const alle = [...tab.parentElement.querySelectorAll('a')];
		tab.closest('nav').style.setProperty('--i', alle.indexOf(tab));
		for (const x of alle) { x.classList.toggle('gewaehlt', x === tab); if (x === tab) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); }
	}
});
