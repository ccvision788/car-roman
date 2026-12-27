// Antet, footer, „Deschis acum”, calculator, căutare FAQ — comune pentru toate paginile.
// În Faza 2 devin componente Astro; grila vine din src/data/grila.json.

const HEX = (w = 46) => `<svg width="${w}" height="${Math.round(w * .87)}" viewBox="0 0 200 174" aria-hidden="true"><polygon points="50,2 150,2 198,87 150,172 50,172 2,87" fill="#1B3566"/><polygon points="56,12 144,12 186,87 144,162 56,162 14,87" fill="none" stroke="#8EC3F5" stroke-width="3"/><g font-family="Georgia,'Times New Roman',serif" fill="#fff"><text x="30" y="136" font-size="118">C</text><text x="72" y="92" font-size="62">A</text><text x="98" y="136" font-size="74">R</text></g></svg>`;
const TRUCK = (c = '#1B3566', w = 34) => `<svg width="${w}" height="${w / 2}" viewBox="0 0 120 60" aria-hidden="true" style="color:${c}"><path d="M6 42V24h56v18z" fill="currentColor"/><path d="M66 42V14q0-6 6-6h18q5 0 7 5l6 13q8 1 10 6v10z" fill="currentColor"/><path d="M73 13h15l5 11H73z" fill="#fff"/><circle cx="24" cy="46" r="9" fill="currentColor"/><circle cx="96" cy="46" r="9" fill="currentColor"/><circle cx="24" cy="46" r="3.5" fill="#fff"/><circle cx="96" cy="46" r="3.5" fill="#fff"/></svg>`;
const LOGO = `<a class="logo" href="index.html" aria-label="C.A.R. ROMAN Brașov — pagina principală"><img class="logo-img" src="img/sigla-noua-400.png?v=2" alt="" width="96" height="96"></a>`;

const PAGES = [
  ['index.html', 'Acasă'], ['imprumuturi.html', 'Împrumuturi'], ['membri.html', 'Membri'],
  ['cum-functioneaza.html', 'Înscriere'], ['formulare.html', 'Formulare'], ['intrebari.html', 'Întrebări'],
  ['despre.html', 'Despre noi'], ['contact.html', 'Contact'],
];
const here = location.pathname.split('/').pop() || 'index.html';
const SUBS = {
  'imprumuturi.html': [['calculator','Calculator'],['cerere','Cerere online'],['grila','Dobânzi'],['tipuri','Tipuri'],['conditii','Condiții'],['plati','Plăți'],['facilitati','Facilități'],['restante','Întârzieri']],
  'membri.html': [['avantaje','Avantaje'],['fond-social','Fondul social'],['beneficiu','Beneficiul anual'],['deces','Fondul de deces'],['3-ani','Cotizația'],['drepturi','Drepturi și obligații'],['retragere','Retragere']],
  'cum-functioneaza.html': [['membru','Aderarea'],['sediu','Împrumut la agenție'],['online','Împrumut online'],['girant','Girantul'],['coplatitor','Girant sau coplătitor']],
  'formulare.html': [['imprumut','Împrumut'],['girant','Girant'],['membru','Înscriere'],['retragere','Retragere și deces'],['regulamente','Statut și regulamente']],
};
const navLinks = PAGES.map(([h, t]) => `<a href="${h}"${here === h ? ' aria-current="page"' : ''}>${t}</a>`).join('');
const CHEV = '<svg class="chev" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const navDesk = PAGES.map(([h, t]) => { const sub = SUBS[h]; const a = `<a href="${h}"${here === h ? ' aria-current="page"' : ''}>${t}${sub ? CHEV : ''}</a>`; return sub ? `<div class="nav-dd">${a}<div class="dd">${sub.map(([i, l]) => `<a href="${h}#${i}">${l}</a>`).join('')}</div></div>` : a; }).join('');
const navMob = PAGES.map(([h, t]) => { const sub = SUBS[h]; if (!sub) return `<a href="${h}"${here === h ? ' aria-current="page"' : ''}>${t}</a>`; return `<details class="m-dd"${here === h ? ' open' : ''}><summary><a class="m-pg" href="${h}">${t}</a><span class="m-tg" aria-label="Subpagini">${CHEV}</span></summary>${sub.map(([i, l]) => `<a href="${h}#${i}">${l}</a>`).join('')}</details>`; }).join('');

document.body.insertAdjacentHTML('afterbegin', `
<a class="skip btn btn-yellow" href="#continut">Salt la conținut</a>
<div class="topbar"><div class="wrap"><span class="tb-item">Luni - Joi: 9 - 17, Vineri: 9 - 15</span><span class="tb-right"><a class="tb-item tb-ic" href="tel:0268523335" aria-label="Telefon 0268 523 335"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg><span class="tb-t">0268 523 335</span></a><a class="tb-item hide-sm" href="tel:0728872859"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>0728 872 859</a><a class="tb-item hide-sm" href="mailto:car.roman.brasov@gmail.com"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>car.roman.brasov@gmail.com</a><a class="tb-item tb-ic" href="https://www.facebook.com/car.roman.brasov" aria-label="Facebook" rel="noopener"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4a22 22 0 0 0-2.5-.1c-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8z"/></svg><span class="tb-t">Facebook</span></a><a class="tb-item tb-ic tb-wa" href="https://wa.me/40728872859" aria-label="WhatsApp 0728 872 859"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.45-.72-1.68-.8s-.39-.12-.55.12-.63.8-.77.96-.28.19-.53.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.72-1.33a.45.45 0 0 0-.02-.43c-.06-.12-.55-1.33-.76-1.82s-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.7 2.7 0 0 0-.85 2 4.7 4.7 0 0 0 1 2.5 10.8 10.8 0 0 0 4.1 3.65c1.53.66 2.13.72 2.9.6a2.47 2.47 0 0 0 1.63-1.15 2 2 0 0 0 .14-1.15c-.06-.1-.22-.16-.47-.28z"/></svg></a></span></div></div>
<header class="header">
  <div class="wrap">
    ${LOGO}
    <nav class="nav" aria-label="Meniu principal">${navDesk}</nav>
    <div class="head-ic"><a href="tel:0728872859" aria-label="Telefon 0728 872 859"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg></a><a  href="https://www.facebook.com/car.roman.brasov" aria-label="Facebook" rel="noopener"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4a22 22 0 0 0-2.5-.1c-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8z"/></svg></a><a class="h-wa" href="https://wa.me/40728872859" aria-label="WhatsApp 0728 872 859"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.45-.72-1.68-.8s-.39-.12-.55.12-.63.8-.77.96-.28.19-.53.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.72-1.33a.45.45 0 0 0-.02-.43c-.06-.12-.55-1.33-.76-1.82s-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.7 2.7 0 0 0-.85 2 4.7 4.7 0 0 0 1 2.5 10.8 10.8 0 0 0 4.1 3.65c1.53.66 2.13.72 2.9.6a2.47 2.47 0 0 0 1.63-1.15 2 2 0 0 0 .14-1.15c-.06-.1-.22-.16-.47-.28z"/></svg></a></div><div class="head-cta">
      <a class="btn btn-yellow" href="https://uncaronline.ro/login" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 14a8 8 0 0 1-6.2-2.95C6.9 15.3 9.3 14.5 12 14.5s5.1.8 6.2 2.55A8 8 0 0 1 12 20z"/></svg>Contul meu</a>
      <button class="menu-btn" aria-expanded="false" aria-controls="mnav">Meniu</button>
    </div>
  </div>
  <nav class="mobile-nav" id="mnav" aria-label="Meniu">${navMob}<a class="m-acc" href="https://uncaronline.ro/login"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>Contul meu (UNCAR)</a></nav>
</header>${(()=>{const f=location.pathname.split("/").pop();return (!f||f==="index.html")?`
<div class="anunt-bar"><div class="wrap"><span class="ab-tag">Anunț</span><span class="ab-txt"><b>Împrumutul promoțional „Sărbătorile Iernii 2026”</b>, 16 noiembrie – 30 decembrie</span><a class="ab-btn" href="anunturi.html">Toate anunțurile</a></div></div>`:""})()}`);

document.body.insertAdjacentHTML('beforeend', `
<footer class="footer">
  <div class="wrap">
    <div class="cols">
      <div>
        ${LOGO}
        <p class="tag">Casă de ajutor reciproc fondată în 1949<br>la uzina „Steagul Roșu” din Brașov</p>
        <p class="muted small">Asociație non-profit, Legea 122/1996, CUI 9429082<br>Registrul BNR nr. RE-PJR-08-021440/16.11.2006<br>Membră UTJCAR Brașov și UNCARSR</p>
        <div class="foot-cta"><a class="btn btn-navy" href="tel:0728872859"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg> 0728 872 859</a><a class="btn btn-wa" href="https://wa.me/40728872859"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.45-.72-1.68-.8s-.39-.12-.55.12-.63.8-.77.96-.28.19-.53.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.72-1.33a.45.45 0 0 0-.02-.43c-.06-.12-.55-1.33-.76-1.82s-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.7 2.7 0 0 0-.85 2 4.7 4.7 0 0 0 1 2.5 10.8 10.8 0 0 0 4.1 3.65c1.53.66 2.13.72 2.9.6a2.47 2.47 0 0 0 1.63-1.15 2 2 0 0 0 .14-1.15c-.06-.1-.22-.16-.47-.28z"/></svg> WhatsApp</a></div>
      </div>
      <div>
        <h4>Agenții</h4>
        <div class="agency-mini"><b>Sediul central</b>Bd. Calea București nr. 96, <br class="br-m">bl. 206, <br class="br-d">sc. C, ap. 2, Brașov<br><a href="tel:0268523335"><svg class="ic-tel" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>0268 523 335</a><br><a href="mailto:car.roman.brasov@gmail.com"><svg class="ic-tel" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>car.roman.brasov@gmail.com</a></div>
        <div class="agency-mini"><b>Agenția Noua</b>Str. Vișinului nr. 1A, bl. 7P, Brașov<br><a href="tel:0368423353"><svg class="ic-tel" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>0368 423 353</a></div>
        <p class="small online-line"><b class="online-title">Împrumut online</b><a href="tel:0728872859"><svg class="ic-tel" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>0728 872 859</a><a href="mailto:imprumut.online@car-roman-brasov.ro"><svg class="ic-tel" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>imprumut.online@car-roman-brasov.ro</a></p>
      </div>
      <div>
        <h4>Servicii</h4>
        <ul>
          <li><a href="imprumuturi.html">Împrumuturi și calculator</a></li>
          <li><a href="cum-functioneaza.html#online">Împrumut online</a></li>
          <li><a href="membri.html#fond-social">Fondul social</a></li>
          <li><a href="membri.html#beneficiu">Beneficiul anual</a></li>
          <li><a href="membri.html#deces">Fondul de deces</a></li>
          <li><a href="cum-functioneaza.html#membru">Înscriere membri</a></li>
          <li><a href="https://uncaronline.ro/login">Contul meu (UNCAR) </a></li>
          <li><a href="anunturi.html">Anunțuri</a></li>
        </ul>
      </div>
      <div>
        <h4>Program</h4>
        <p>Luni - Joi: 9 - 17<br>Vineri: 9 - 15<br><span class="muted small">Închis de sărbători legale.</span></p>
        <div class="social"><a class="btn btn-navy" href="https://www.facebook.com/car.roman.brasov" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4a22 22 0 0 0-2.5-.1c-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8z"/></svg> Facebook</a><a class="btn btn-navy" href="https://www.instagram.com/carromanbv" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg> Instagram</a></div>
      </div>
    </div>
    <div class="bottom">
      <div class="copy"><span>© C.A.R. „ROMAN” Brașov. Toate drepturile rezervate.</span><p class="legal-note">Conținutul acestui site (texte, imagini, documente, elemente grafice și programe) este proprietatea C.A.R. „ROMAN” Brașov și este protejat de legislația privind drepturile de autor. Reproducerea, copierea sau folosirea lui, integral ori parțial, fără acordul scris al asociației este interzisă.</p></div>
      <nav aria-label="Legal"><a href="documente/Termeni-si-Conditii.pdf" download>Termeni și condiții</a><a href="documente/Procedura-Date-Personale-Extras.pdf" download>Protecția datelor (GDPR)</a></nav>
      <div class="anpc"><a href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener"><img src="img/anpc-sal.png" alt="ANPC – Soluționarea alternativă a litigiilor (SAL)" width="230" height="58"></a><a href="https://ec.europa.eu/consumers/odr/main/index.cfm?event=main.home.chooseLanguage" target="_blank" rel="noopener"><img src="img/anpc-sol.png" alt="Soluționarea online a litigiilor (SOL)" width="230" height="58"></a></div>
    </div>
    <div class="semn"><span>Concept &amp; realizare</span> <a href="https://ccdigital.studio" target="_blank" rel="noopener">CC digital studio</a></div>
  </div>
</footer>`);

const mb = document.querySelector('.menu-btn'), mn = document.getElementById('mnav');
mb.onclick = () => { const o = mn.classList.toggle('open-menu'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Închide' : 'Meniu'; };
mn.addEventListener('click', e => { if (e.target.closest('a') && mn.classList.contains('open-menu')) mb.click(); });

// ---------- Deschis acum (ora României + sărbători legale) ----------
const HOLIDAYS = ['2026-01-01','2026-01-02','2026-01-06','2026-01-07','2026-01-24','2026-04-10','2026-04-12','2026-04-13','2026-05-01','2026-05-31','2026-06-01','2026-08-15','2026-11-30','2026-12-01','2026-12-25','2026-12-26','2027-01-01','2027-01-02','2027-01-06','2027-01-07','2027-01-24','2027-04-30','2027-05-01','2027-05-02','2027-05-03','2027-06-01','2027-06-20','2027-06-21','2027-08-15','2027-11-30','2027-12-01','2027-12-25','2027-12-26'];
(() => {
  const el = document.getElementById('open-now'); if (!el) return;
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const close = { Mon: 17, Tue: 17, Wed: 17, Thu: 17, Fri: 15 }[p.weekday];
  const m = (+p.hour % 24) * 60 + +p.minute;
  const open = close && !HOLIDAYS.includes(`${p.year}-${p.month}-${p.day}`) && m >= 540 && m < close * 60;
  el.textContent = open ? `Deschis acum, până la ${close}:00` : 'Închis acum';
  if (!open) el.classList.add('closed');
})();

// ---------- Calculator ----------
// Grila de pe site-ul actual (după 01.12.2026). Limitele de rate: din calculatoarele vechi → Q09/Q10.
const GRILA = [ // [sumă min, sumă max, dobândă %, rate min, rate max] — limitele de rate sunt cele din calculatoarele site-ului actual
  { id: 'traditional', nume: 'Tradițional (până la 5 × fondul social)', praguri: [[600, 10000, 15, 2, 36], [11000, 25000, 13, 12, 60], [26000, 50000, 11, 24, 60]] },
  { id: 'ocazional', nume: 'Ocazional', praguri: [[600, 10000, 17, 2, 36], [11000, 25000, 15, 12, 60], [26000, 50000, 13, 24, 60]] },
  { id: 'tineri', nume: 'Pentru tineri (până la 35 de ani)', praguri: [[5000, 40000, 9, 12, 60]] },
  { id: 'investitii', nume: 'Investiții', praguri: [[51000, 70000, 9.5, 36, 60], [75000, 100000, 8, 36, 60]] },
  { id: 'social', nume: 'Social (venit de până la 2.000 lei)', praguri: [[600, 5000, 10, 2, 24]] },
  { id: 'promo', nume: 'Promoțional „Sărbătorile Iernii 2026”', praguri: [[5000, 7000, 13, 12, 12]], pas: 1000 },
];
const lei = (n, d = 2) => new Intl.NumberFormat('ro-RO', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n) + ' lei';
const lei0 = n => lei(n, 0);

function mountCalc(el) {
  const qt = new URLSearchParams(location.search).get('tip'); const preset = (qt && GRILA.some(g => g.id === qt)) ? qt : (el.dataset.calc || 'traditional');
  el.innerHTML = `
  <div class="tabs" role="tablist">
    <button role="tab" aria-selected="true" data-t="c">Calculator împrumut</button>
    <button role="tab" aria-selected="false" data-t="m">Deveniți membru</button>
  </div>
  <div data-pane="c" class="calc-grid"><div class="calc-in">
    <label class="small muted" for="c-tip" style="display:block;font-weight:700;color:var(--ink);margin-bottom:.35rem">Tipul împrumutului</label>
    <select class="calc-type" id="c-tip">${GRILA.map(g => `<option value="${g.id}">${g.nume}</option>`).join('')}</select>
    <p class="calc-note" id="c-note"></p>
    <div class="slider"><div class="top"><label for="c-suma">Suma împrumutată</label><output id="o-suma"></output></div>
      <input type="range" id="c-suma"><div class="ends"><span id="e-min"></span><span id="e-max"></span></div></div>
    <div class="slider"><div class="top"><label for="c-rate">Număr de rate lunare</label><output id="o-rate"></output></div>
      <input type="range" id="c-rate"><div class="ends"><span id="r-min"></span><span id="r-max"></span></div></div>
    <div class="min-fond"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/></svg><p>Cu doar <b>600 lei</b> puteți accesa un împrumut. <span>Suma se poate completa chiar la aprobare.</span></p></div>
    </div><div class="calc-out">
    <div class="rate-box" aria-live="polite"><span class="g-rata">Rată lunară</span><b id="o-rata"></b></div>
    <div class="calc-bar" aria-hidden="true"><i id="o-bar"></i></div>
    <div class="tiles">
      <div class="tile"><span>Dobândă totală</span><b id="o-dob"></b></div>
      <div class="tile"><span>Total de plată</span><b id="o-tot"></b></div>
      <div class="tile"><span>Dobândă anuală</span><b id="o-pct"></b></div>
    </div>
    <p class="plain" id="o-plain"></p>
    <p class="small muted" style="margin:.4rem 0 0">Fără comisioane. Calcul orientativ; suma exactă rezultă din graficul de rambursare.</p>
    <a class="btn btn-navy calc-cta" href="documente/Cerere-de-Imprumut.pdf" download>Cerere de împrumut</a>
  </div></div>
  <div data-pane="m" hidden>
    <p class="calc-note">Taxa de înscriere este de 20 lei. Cotizația lunară la fondul social este între 10 și 200 lei, plus 2 lei la fondul de deces.</p>
    <ul class="check" style="margin-bottom:1.2rem"><li>Vârsta între 18 și 70 de ani</li><li>Domiciliul în județul Brașov</li><li>Venituri de natură salarială</li></ul>
    <div class="min-fond" style="margin:0 0 1.2rem"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/></svg><p>Cu doar <b>600 lei</b> puteți accesa un împrumut. <span>Suma se poate completa chiar la aprobare.</span></p></div>
    <a class="btn btn-navy" href="cum-functioneaza.html#membru" style="width:100%">Cum deveniți membru</a>
  </div>
  <div class="panel-foot"><span>Sunteți deja membru?</span><a class="btn btn-yellow" href="https://uncaronline.ro/login"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm0 14a8 8 0 0 1-6.2-2.95C6.9 15.3 9.3 14.5 12 14.5s5.1.8 6.2 2.55A8 8 0 0 1 12 20z"/></svg>Contul meu</a></div>`;

  const $ = s => el.querySelector(s);
  const tip = $('#c-tip'), suma = $('#c-suma'), rate = $('#c-rate');
  tip.value = preset;
  el.querySelectorAll('[role=tab]').forEach(b => b.onclick = () => {
    el.querySelectorAll('[role=tab]').forEach(x => x.setAttribute('aria-selected', x === b));
    el.querySelectorAll('[data-pane]').forEach(p => p.hidden = p.dataset.pane !== b.dataset.t);
  });
  function setType(keep) {
    const g = GRILA.find(x => x.id === tip.value);
    const min = g.praguri[0][0], max = g.praguri.at(-1)[1];
    const want = keep ? +suma.value : Math.min(max, Math.max(min, 10000));
    suma.max = max; suma.min = min; suma.step = g.pas || 100; suma.value = Math.min(max, Math.max(min, want));
    $('#e-min').textContent = lei0(min); $('#e-max').textContent = lei0(max);
    if (!keep) { rate.min = 1; rate.max = 120; rate.value = 24; }
    calc();
  }
  function calc() {
    const g = GRILA.find(x => x.id === tip.value);
    const S = +suma.value;
    const prag = g.praguri.find(([a, b]) => S >= a && S <= b) || g.praguri.find(([a]) => S < a) || g.praguri.at(-1);
    const [, , r, nmin, nmax] = prag, i = r / 1200;
    const want = +rate.value; rate.min = nmin; rate.max = nmax; rate.value = Math.min(nmax, Math.max(nmin, want)); rate.disabled = nmin === nmax;
    $('#r-min').textContent = nmin + ' luni'; $('#r-max').textContent = nmax + ' luni';
    const n = +rate.value;
    const rata = Math.round(S * i / (1 - Math.pow(1 + i, -n)) * 100) / 100;
    const total = Math.round(rata * n * 100) / 100, dob = total - S;
    $('#c-note').textContent = `Dobândă fixă de ${String(r).replace('.', ',')}% pe an, calculată la soldul rămas.`;
    $('#o-suma').textContent = lei(S); $('#o-rate').textContent = n + ' luni';
    $('#o-rata').textContent = lei(rata); $('#o-dob').textContent = lei(dob); $('#o-tot').textContent = lei(total); $('#o-pct').textContent = String(r).replace('.', ',') + '%'; $('#o-bar').style.width = (S / total * 100).toFixed(1) + '%';
    $('#o-plain').innerHTML = `Pentru <b>${lei0(S)}</b> împrumutați, restituiți în total <b>${lei0(total)}</b>.`;
  }
  tip.onchange = () => setType(false);
  suma.oninput = rate.oninput = calc;
  setType(false);
}
document.querySelectorAll('[data-calc]').forEach(mountCalc);

// ---------- Căutare în întrebări ----------
const fs = document.querySelector('.faq-search');
if (fs) {
  const qs = [...document.querySelectorAll('details.q')], cats = [...document.querySelectorAll('.faq-cats button')];
  let cat = 'toate';
  const apply = () => {
    const t = fs.value.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    let shown = 0;
    qs.forEach(q => { const txt = q.textContent.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
      const ok = (cat === 'toate' || q.dataset.cat === cat) && (!t || txt.includes(t)); q.hidden = !ok; shown += ok; });
    document.getElementById('faq-empty').hidden = shown > 0;
  };
  fs.oninput = apply;
  cats.forEach(b => b.onclick = () => { cat = b.dataset.cat; cats.forEach(x => x.setAttribute('aria-pressed', x === b)); apply(); });
}

const hdr=document.querySelector('.header');addEventListener('scroll',()=>{hdr.classList.toggle('scrolled',scrollY>8);document.querySelector('.topbar')?.classList.toggle('scrolled',scrollY>8)},{passive:true});
;(function(){const w=document.querySelector('.topbar .wrap'),a=document.querySelector('.header .nav a');if(!w||!a)return;
function f(){const ls=document.querySelectorAll('.header .nav > a, .header .nav > .nav-dd > a'),tx=e=>{const g=document.createRange();g.selectNodeContents(e);return g.getBoundingClientRect()},r=tx(ls[0]),z=tx(ls[ls.length-1]),on=r.width&&innerWidth>=1180;w.style.paddingLeft=on?(r.left)+'px':'';w.style.paddingRight=on?(document.documentElement.clientWidth-z.right)+'px':''}
addEventListener('resize',f);addEventListener('load',f);f();})();
;(()=>{const f=location.pathname.split('/').pop();if(f&&!['index.html','despre.html','contact.html','intrebari.html','anunturi.html'].includes(f))document.body.classList.add('inner')})();
;(()=>{const mn=document.getElementById('mnav'),mb=document.querySelector('.menu-btn');if(!mn||!mb)return;
document.documentElement.appendChild(mn);const x=document.createElement("button");x.type='button';x.className='m-close';x.textContent='Închide ✕';mn.prepend(x);
const close=()=>{mn.classList.remove('open-menu');mb.setAttribute('aria-expanded','false');mb.textContent='Meniu';document.body.classList.remove('menu-lock')};
x.onclick=close;
new MutationObserver(()=>document.body.classList.toggle('menu-lock',mn.classList.contains('open-menu'))).observe(mn,{attributes:true,attributeFilter:['class']});
document.addEventListener('click',e=>{if(mn.classList.contains('open-menu')&&!mn.contains(e.target)&&!mb.contains(e.target))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});})();
;document.querySelectorAll('.m-dd .m-pg').forEach(a=>a.addEventListener('click',e=>{e.stopPropagation()}));
document.querySelectorAll('.m-dd summary').forEach(s=>s.addEventListener('click',e=>{if(e.target.closest('.m-pg')){e.preventDefault();location.href=e.target.closest('.m-pg').href}}));
;(()=>{const f=location.pathname.split('/').pop()||'index.html';document.querySelectorAll('.mobile-nav a').forEach(a=>{const h=a.getAttribute('href')||'';if(h===f||(h==='index.html'&&f==='')){a.classList.add('m-on');a.setAttribute('aria-current','page')}});
document.querySelectorAll('.mobile-nav .m-pg').forEach(e=>{const h=e.getAttribute('href')||e.dataset.href||'';if(h.split('#')[0]===f)e.classList.add('m-on')})})();
