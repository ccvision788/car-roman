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
<div class="topbar"><div class="wrap"><span class="tb-item">Luni - Joi: 9 - 17. Vineri: 9 - 15</span><span class="tb-right"><a class="tb-item tb-ic" href="tel:0268523335" aria-label="Telefon 0268 523 335"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg><span class="tb-t">0268 523 335</span></a><a class="tb-item hide-sm" href="tel:0728872859"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>0728 872 859</a><a class="tb-item hide-sm" href="mailto:car.roman.brasov@gmail.com"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>car.roman.brasov@gmail.com</a><a class="tb-item tb-ic" href="https://www.facebook.com/car.roman.brasov" aria-label="Facebook" rel="noopener"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4a22 22 0 0 0-2.5-.1c-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8z"/></svg><span class="tb-t">Facebook</span></a><a class="tb-item tb-ic tb-wa" href="https://wa.me/40728872859" aria-label="WhatsApp 0728 872 859"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.45-.72-1.68-.8s-.39-.12-.55.12-.63.8-.77.96-.28.19-.53.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.72-1.33a.45.45 0 0 0-.02-.43c-.06-.12-.55-1.33-.76-1.82s-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.7 2.7 0 0 0-.85 2 4.7 4.7 0 0 0 1 2.5 10.8 10.8 0 0 0 4.1 3.65c1.53.66 2.13.72 2.9.6a2.47 2.47 0 0 0 1.63-1.15 2 2 0 0 0 .14-1.15c-.06-.1-.22-.16-.47-.28z"/></svg></a></span></div></div>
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
</header>`);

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
      <nav aria-label="Legal"><a href="documente/Termeni-si-Conditii.pdf" download>Termeni și condiții</a><a href="documente/Procedura-Date-Personale-Extras.pdf" download>Protecția datelor (GDPR)</a><a href="https://www.anpc.ro" target="_blank" rel="noopener">ANPC</a></nav>
      <div class="anpc"><a href="https://reclamatiisal.anpc.ro" target="_blank" rel="noopener"><img src="img/anpc-sal.png" alt="ANPC – Soluționarea alternativă a litigiilor (SAL)" width="250" height="50"></a></div>
    </div>
    <div class="semn"><span>Concept &amp; realizare</span> <a href="https://ccdigital.studio" target="_blank" rel="noopener" aria-label="CC digital studio"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 696 100" width="104" height="15" aria-hidden="true" focusable="false"><path fill="currentColor" d="M39.4 77Q31.8 77 25.35 74.25Q18.9 71.5 14.1 66.55Q9.3 61.6 6.7 55.05Q4.1 48.5 4.1 41Q4.1 33.5 6.7 26.95Q9.3 20.4 14.1 15.5Q18.9 10.6 25.35 7.8Q31.8 5 39.4 5Q47.9 5 54.1 7.8Q60.3 10.6 65.1 15.4L57.3 23.2Q54.2 19.8 49.75 17.9Q45.3 16 39.4 16Q34.2 16 29.9 17.8Q25.6 19.6 22.45 22.95Q19.3 26.3 17.6 30.9Q15.9 35.5 15.9 41Q15.9 46.5 17.6 51.1Q19.3 55.7 22.45 59.05Q25.6 62.4 29.9 64.2Q34.2 66 39.4 66Q45.8 66 50.25 64.05Q54.7 62.1 57.8 58.7L65.6 66.5Q60.8 71.4 54.3 74.2Q47.8 77 39.4 77ZM105.7 77Q98.1 77 91.65 74.25Q85.2 71.5 80.4 66.55Q75.6 61.6 73 55.05Q70.4 48.5 70.4 41Q70.4 33.5 73 26.95Q75.6 20.4 80.4 15.5Q85.2 10.6 91.65 7.8Q98.1 5 105.7 5Q114.2 5 120.4 7.8Q126.6 10.6 131.4 15.4L123.6 23.2Q120.5 19.8 116.05 17.9Q111.6 16 105.7 16Q100.5 16 96.2 17.8Q91.9 19.6 88.75 22.95Q85.6 26.3 83.9 30.9Q82.2 35.5 82.2 41Q82.2 46.5 83.9 51.1Q85.6 55.7 88.75 59.05Q91.9 62.4 96.2 64.2Q100.5 66 105.7 66Q112.1 66 116.55 64.05Q121 62.1 124.1 58.7L131.9 66.5Q127.1 71.4 120.6 74.2Q114.1 77 105.7 77ZM176.8 77Q170.3 77 165.05 73.7Q159.8 70.4 156.75 64.75Q153.7 59.1 153.7 52.1Q153.7 45 156.75 39.35Q159.8 33.7 165.05 30.35Q170.3 27 176.8 27Q182.3 27 186.55 29.35Q190.8 31.7 193.3 35.8Q195.8 39.9 195.8 45.1V58.9Q195.8 64.1 193.35 68.2Q190.9 72.3 186.6 74.65Q182.3 77 176.8 77ZM178.6 66.6Q182.7 66.6 185.75 64.75Q188.8 62.9 190.5 59.6Q192.2 56.3 192.2 52Q192.2 47.7 190.5 44.4Q188.8 41.1 185.75 39.25Q182.7 37.4 178.7 37.4Q174.6 37.4 171.55 39.25Q168.5 41.1 166.75 44.4Q165 47.7 165 52Q165 56.3 166.75 59.6Q168.5 62.9 171.55 64.75Q174.6 66.6 178.6 66.6ZM202.5 76H191.5V63.1L193.4 51.4L191.5 39.8V4H202.5ZM212.8 76V28H223.8V76ZM218.3 19.2Q215.5 19.2 213.65 17.3Q211.8 15.4 211.8 12.6Q211.8 9.8 213.65 7.9Q215.5 6 218.3 6Q221.2 6 223 7.9Q224.8 9.8 224.8 12.6Q224.8 15.4 223 17.3Q221.2 19.2 218.3 19.2ZM254.1 97Q246.5 97 240.8 94.25Q235.1 91.5 231.6 86.5L238.8 79.3Q241.7 82.9 245.4 84.7Q249.1 86.5 254.3 86.5Q260.8 86.5 264.6 83.15Q268.4 79.8 268.4 74V62.2L270.3 51.6L268.4 40.9V28H279.4V74Q279.4 80.9 276.2 86.05Q273 91.2 267.3 94.1Q261.6 97 254.1 97ZM253.6 75Q247.2 75 242.05 71.85Q236.9 68.7 233.95 63.2Q231 57.7 231 50.9Q231 44.1 233.95 38.7Q236.9 33.3 242.05 30.15Q247.2 27 253.6 27Q259.3 27 263.6 29.3Q267.9 31.6 270.3 35.65Q272.7 39.7 272.7 45.1V56.9Q272.7 62.2 270.25 66.3Q267.8 70.4 263.5 72.7Q259.2 75 253.6 75ZM255.8 64.6Q259.8 64.6 262.8 62.9Q265.8 61.2 267.45 58.15Q269.1 55.1 269.1 51Q269.1 46.9 267.45 43.85Q265.8 40.8 262.8 39.1Q259.8 37.4 255.8 37.4Q251.8 37.4 248.75 39.1Q245.7 40.8 244 43.85Q242.3 46.9 242.3 51Q242.3 55 244 58.1Q245.7 61.2 248.75 62.9Q251.8 64.6 255.8 64.6ZM289.7 76V28H300.7V76ZM295.2 19.2Q292.4 19.2 290.55 17.3Q288.7 15.4 288.7 12.6Q288.7 9.8 290.55 7.9Q292.4 6 295.2 6Q298.1 6 299.9 7.9Q301.7 9.8 301.7 12.6Q301.7 15.4 299.9 17.3Q298.1 19.2 295.2 19.2ZM318.3 76V8H329.3V76ZM306.8 38V28H340.8V38ZM366.9 77Q360.4 77 355.15 73.7Q349.9 70.4 346.85 64.75Q343.8 59.1 343.8 52.1Q343.8 45 346.85 39.35Q349.9 33.7 355.15 30.35Q360.4 27 366.9 27Q372.4 27 376.65 29.35Q380.9 31.7 383.4 35.8Q385.9 39.9 385.9 45.1V58.9Q385.9 64.1 383.45 68.2Q381 72.3 376.7 74.65Q372.4 77 366.9 77ZM368.7 66.6Q374.8 66.6 378.55 62.5Q382.3 58.4 382.3 52Q382.3 47.7 380.6 44.4Q378.9 41.1 375.85 39.25Q372.8 37.4 368.7 37.4Q364.7 37.4 361.65 39.25Q358.6 41.1 356.85 44.4Q355.1 47.7 355.1 52Q355.1 56.3 356.85 59.6Q358.6 62.9 361.65 64.75Q364.7 66.6 368.7 66.6ZM381.6 76V63.1L383.5 51.4L381.6 39.8V28H392.6V76ZM402.8 76V4H413.8V76ZM457.7 77Q453.7 77 450 75.95Q446.3 74.9 443.2 72.95Q440.1 71 437.8 68.2L444.8 61.2Q447.3 64.1 450.55 65.55Q453.8 67 457.9 67Q461.6 67 463.5 65.9Q465.4 64.8 465.4 62.7Q465.4 60.5 463.6 59.3Q461.8 58.1 458.95 57.25Q456.1 56.4 452.95 55.5Q449.8 54.6 446.95 53.05Q444.1 51.5 442.3 48.8Q440.5 46.1 440.5 41.8Q440.5 37.2 442.65 33.9Q444.8 30.6 448.75 28.8Q452.7 27 458.2 27Q464 27 468.45 29.05Q472.9 31.1 475.9 35.2L468.9 42.2Q466.8 39.6 464.1 38.3Q461.4 37 457.9 37Q454.6 37 452.8 38Q451 39 451 40.9Q451 42.9 452.8 44Q454.6 45.1 457.45 45.9Q460.3 46.7 463.45 47.65Q466.6 48.6 469.45 50.25Q472.3 51.9 474.1 54.65Q475.9 57.4 475.9 61.8Q475.9 68.8 471 72.9Q466.1 77 457.7 77ZM490.3 76V8H501.3V76ZM478.8 38V28H512.8V38ZM538.5 77Q532.4 77 527.65 74.3Q522.9 71.6 520.25 66.85Q517.6 62.1 517.6 55.9V28H528.6V55.4Q528.6 58.9 529.75 61.35Q530.9 63.8 533.15 65.1Q535.4 66.4 538.5 66.4Q543.3 66.4 545.85 63.55Q548.4 60.7 548.4 55.4V28H559.4V55.9Q559.4 62.2 556.75 66.95Q554.1 71.7 549.4 74.35Q544.7 77 538.5 77ZM588.6 77Q582.1 77 576.85 73.7Q571.6 70.4 568.55 64.75Q565.5 59.1 565.5 52.1Q565.5 45 568.55 39.35Q571.6 33.7 576.85 30.35Q582.1 27 588.6 27Q594.1 27 598.35 29.35Q602.6 31.7 605.1 35.8Q607.6 39.9 607.6 45.1V58.9Q607.6 64.1 605.15 68.2Q602.7 72.3 598.4 74.65Q594.1 77 588.6 77ZM590.4 66.6Q594.5 66.6 597.55 64.75Q600.6 62.9 602.3 59.6Q604 56.3 604 52Q604 47.7 602.3 44.4Q600.6 41.1 597.55 39.25Q594.5 37.4 590.5 37.4Q586.4 37.4 583.35 39.25Q580.3 41.1 578.55 44.4Q576.8 47.7 576.8 52Q576.8 56.3 578.55 59.6Q580.3 62.9 583.35 64.75Q586.4 66.6 590.4 66.6ZM614.3 76H603.3V63.1L605.2 51.4L603.3 39.8V4H614.3ZM624.6 76V28H635.6V76ZM630.1 19.2Q627.3 19.2 625.45 17.3Q623.6 15.4 623.6 12.6Q623.6 9.8 625.45 7.9Q627.3 6 630.1 6Q633 6 634.8 7.9Q636.6 9.8 636.6 12.6Q636.6 15.4 634.8 17.3Q633 19.2 630.1 19.2ZM667.9 77Q660.9 77 655.2 73.65Q649.5 70.3 646.15 64.6Q642.8 58.9 642.8 51.9Q642.8 44.9 646.15 39.3Q649.5 33.7 655.2 30.35Q660.9 27 667.9 27Q675 27 680.7 30.3Q686.4 33.6 689.75 39.25Q693.1 44.9 693.1 51.9Q693.1 58.9 689.75 64.6Q686.4 70.3 680.7 73.65Q675 77 667.9 77ZM667.9 66.4Q672 66.4 675.15 64.55Q678.3 62.7 680.05 59.4Q681.8 56.1 681.8 51.9Q681.8 47.7 680 44.5Q678.2 41.3 675.1 39.45Q672 37.6 667.9 37.6Q663.9 37.6 660.75 39.45Q657.6 41.3 655.85 44.5Q654.1 47.7 654.1 51.9Q654.1 56.1 655.85 59.4Q657.6 62.7 660.75 64.55Q663.9 66.4 667.9 66.4Z"/></svg></a></div>
  </div>
</footer>`);

const mb = document.querySelector('.menu-btn'), mn = document.getElementById('mnav');
mb.onclick = () => { const o = mn.classList.toggle('open-menu'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Închide' : 'Meniu'; };
mn.addEventListener('click', e => { if (e.target.closest('a') && mn.classList.contains('open-menu')) mb.click(); });

// ---------- Deschis acum (ora României + sărbători legale) ----------
// Sărbătorile legale (art. 139 din Codul muncii), calculate automat pentru orice an: [zi, denumire, câte zile].
// Paștele și Rusaliile ortodoxe se mută de la an la an (formula e valabilă 1900–2099).
const sarbatori = an => {
  const d = (19 * (an % 19) + 15) % 30, e = (2 * (an % 4) + 4 * (an % 7) - d + 34) % 7, k = d + e + 114;
  const fix = (l, z) => new Date(Date.UTC(an, l - 1, z)), paste = n => fix(Math.floor(k / 31), k % 31 + 14 + n);
  return [[fix(1, 1), 'Anul Nou', 2], [fix(1, 6), 'Boboteaza', 1], [fix(1, 7), 'Sfântul Ioan Botezătorul', 1], [fix(1, 24), 'Ziua Unirii Principatelor Române', 1],
    [paste(-2), 'Vinerea Mare', 1], [paste(0), 'Paștele', 2], [fix(5, 1), 'Ziua Muncii', 1], [fix(6, 1), 'Ziua Copilului', 1], [paste(49), 'Rusaliile', 2],
    [fix(8, 15), 'Adormirea Maicii Domnului', 1], [fix(11, 30), 'Sfântul Andrei', 1], [fix(12, 1), 'Ziua Națională a României', 1], [fix(12, 25), 'Crăciunul', 2]].sort((p, q) => p[0] - q[0]);
};
const zileLibere = an => sarbatori(an).flatMap(([d, , n]) => Array.from({ length: n }, (_, i) => new Date(+d + i * 864e5).toISOString().slice(0, 10)));
(() => { // lista din pagina Anunțuri; după Crăciun arată anul următor
  const loc = document.getElementById('sarbatori-lista'); if (!loc) return;
  const azi = new Date(), an = azi.getFullYear() + (azi.getMonth() === 11 && azi.getDate() > 26 ? 1 : 0);
  const f = (d, o) => new Intl.DateTimeFormat('ro-RO', { timeZone: 'UTC', ...o }).format(d);
  loc.innerHTML = sarbatori(an).map(([d, nume, n]) => {
    const z = new Date(+d + 864e5), zi = { weekday: 'long' };
    return `<li><b>${n > 1 ? d.getUTCDate() + ' și ' : ''}${f(n > 1 ? z : d, { day: 'numeric', month: 'long' })}</b><span>${nume}<small>${f(d, zi)}${n > 1 ? ' și ' + f(z, zi) : ''}</small></span></li>`;
  }).join('');
  document.getElementById('sarbatori-an').textContent = ' ' + an;
})();
(() => {
  const el = document.getElementById('open-now'); if (!el) return;
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bucharest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const close = { Mon: 17, Tue: 17, Wed: 17, Thu: 17, Fri: 15 }[p.weekday];
  const m = (+p.hour % 24) * 60 + +p.minute;
  const open = close && !zileLibere(+p.year).includes(`${p.year}-${p.month}-${p.day}`) && m >= 540 && m < close * 60;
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
      <div class="tile"><span>DAE</span><b id="o-pct"></b></div>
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
    // DAE după formula din calculatoarele vechiului site: dobânda totală / împrumut × 12 / rate (sub 12 rate, raportul simplu)
    const dae = n < 12 ? dob * 100 / S : dob * 1200 / (S * n);
    $('#c-note').textContent = `Dobândă fixă de ${String(r).replace('.', ',')}% pe an, calculată la soldul rămas.`;
    $('#o-suma').textContent = lei(S); $('#o-rate').textContent = n + ' luni';
    $('#o-rata').textContent = lei(rata); $('#o-dob').textContent = lei(dob); $('#o-tot').textContent = lei(total); $('#o-pct').textContent = dae.toFixed(2).replace('.', ',') + '%'; $('#o-bar').style.width = (S / total * 100).toFixed(1) + '%';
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
