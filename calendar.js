// Calendar în stilul site-ului pentru câmpurile de dată: luna și anul se aleg separat, iar data se poate și scrie.
(() => {
const LUNI = ['Ianuarie', 'Februarie', 'Martie', 'Aprilie', 'Mai', 'Iunie', 'Iulie', 'August', 'Septembrie', 'Octombrie', 'Noiembrie', 'Decembrie'];
const p2 = n => String(n).padStart(2, '0');
const citeste = s => {
  const m = /^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})$/.exec(s.trim()); if (!m) return null;
  const d = new Date(+m[3], +m[2] - 1, +m[1]); return d.getFullYear() === +m[3] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[1] ? d : null;
};
let deschis = null;

document.querySelectorAll('input[type="date"]').forEach(inp => {
  const nastere = inp.id === 'dn', azi = new Date(); azi.setHours(0, 0, 0, 0);
  const anMax = azi.getFullYear(), anMin = anMax - (nastere ? 100 : 60);
  const nume = inp.labels[0] ? inp.labels[0].textContent.replace('*', '').trim() : 'Data';
  inp.type = 'text'; inp.inputMode = 'numeric'; inp.placeholder = 'zz.ll.aaaa'; inp.maxLength = 10; inp.autocomplete = nastere ? 'bday' : 'off';
  const cut = document.createElement('div'); cut.className = 'cal'; inp.before(cut); cut.append(inp);
  const bt = document.createElement('button'); bt.type = 'button'; bt.className = 'cal-bt'; bt.setAttribute('aria-label', 'Deschide calendarul: ' + nume); bt.setAttribute('aria-expanded', 'false');
  bt.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>';
  const pan = document.createElement('div'); pan.className = 'cal-pan'; pan.hidden = true; pan.setAttribute('role', 'dialog'); pan.setAttribute('aria-label', 'Calendar: ' + nume);
  const gres = document.createElement('p'); gres.className = 'cal-err'; gres.id = inp.id + '-err'; gres.hidden = true; gres.textContent = 'Data nu este corectă. Exemplu: 05.03.1980';
  cut.append(bt, pan, gres); inp.setAttribute('aria-describedby', gres.id);

  let an, luna, mod;
  const verifica = () => { const d = citeste(inp.value), ok = !inp.value || (d && d <= azi && d.getFullYear() >= anMin); inp.setCustomValidity(ok ? '' : gres.textContent); return ok; };
  const inchide = inapoi => { if (pan.hidden) return; pan.hidden = true; bt.setAttribute('aria-expanded', 'false'); deschis = null; if (inapoi) bt.focus(); };
  const buton = (text, cls, f, extra) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; b.onclick = e => { e.stopPropagation(); f(); }; Object.assign(b, extra || {}); return b; };
  const muta = k => { const d = new Date(an, luna + k, 1); if (d > azi || d.getFullYear() < anMin) return; an = d.getFullYear(); luna = d.getMonth(); arata(k > 0 ? '.cal-inainte' : '.cal-inapoi'); };

  const incape = () => requestAnimationFrame(() => { // calendarul se vede întreg
    const r = pan.getBoundingClientRect(), jos = r.bottom - innerHeight + 16;
    if (jos > 0 && r.top - jos > 120) scrollBy({ top: jos, behavior: 'instant' });
  });
  function arata(focus) {
    const ales = citeste(inp.value); pan.textContent = '';
    const cap = document.createElement('div'); cap.className = 'cal-cap';
    const bi = buton('‹', 'cal-sag cal-inapoi', () => muta(-1)), bf = buton('›', 'cal-sag cal-inainte', () => muta(1));
    bi.setAttribute('aria-label', 'Luna anterioară'); bf.setAttribute('aria-label', 'Luna următoare');
    bi.disabled = an === anMin && luna === 0; bf.disabled = new Date(an, luna + 1, 1) > azi;
    const bl = buton(LUNI[luna], 'cal-alege cal-l', () => { mod = mod === 'luna' ? 'zi' : 'luna'; arata(mod === 'luna' ? '.cal-gr .ales' : '.cal-l'); });
    const ba = buton(an, 'cal-alege cal-a', () => { mod = mod === 'an' ? 'zi' : 'an'; arata(mod === 'an' ? '.cal-gr .ales' : '.cal-a'); });
    bl.setAttribute('aria-expanded', mod === 'luna'); ba.setAttribute('aria-expanded', mod === 'an'); bl.setAttribute('aria-label', 'Alege luna, acum ' + LUNI[luna]); ba.setAttribute('aria-label', 'Alege anul, acum ' + an);
    cap.append(bi, bl, ba, bf); pan.append(cap);
    const gr = document.createElement('div'); gr.className = 'cal-gr cal-' + mod;
    if (mod === 'an') for (let a = anMax; a >= anMin; a--) gr.append(buton(a, a === an ? 'ales' : '', () => { an = a; if (new Date(an, luna, 1) > azi) luna = azi.getMonth(); mod = nastere ? 'luna' : 'zi'; arata(nastere ? '.cal-gr .ales' : '.cal-a'); }));
    else if (mod === 'luna') LUNI.forEach((l, i) => gr.append(buton(l, i === luna ? 'ales' : '', () => { luna = i; mod = 'zi'; arata('.cal-gr button:not(:disabled)'); incape(); }, { disabled: new Date(an, i, 1) > azi })));
    else {
      ['L', 'Ma', 'Mi', 'J', 'V', 'S', 'D'].forEach(z => { const e = document.createElement('span'); e.textContent = z; e.setAttribute('aria-hidden', 'true'); gr.append(e); });
      const gol = (new Date(an, luna, 1).getDay() + 6) % 7, zile = new Date(an, luna + 1, 0).getDate();
      for (let z = 1; z <= zile; z++) {
        const d = new Date(an, luna, z), b = buton(z, (ales && +d === +ales ? 'ales' : '') + (+d === +azi ? ' azi' : ''), () => { inp.value = p2(z) + '.' + p2(luna + 1) + '.' + an; verifica(); gres.hidden = true; inp.dispatchEvent(new Event('input', { bubbles: true })); inchide(true); }, { disabled: d > azi });
        b.setAttribute('aria-label', z + ' ' + LUNI[luna].toLowerCase() + ' ' + an); if (z === 1) b.style.gridColumnStart = gol + 1; gr.append(b);
      }
    }
    pan.append(gr);
    const jos = document.createElement('div'); jos.className = 'cal-jos';
    jos.append(buton('Șterge', '', () => { inp.value = ''; verifica(); gres.hidden = true; inchide(true); }), buton('Închide', '', () => inchide(true))); pan.append(jos);
    const f = focus && pan.querySelector(focus); if (f) { f.focus({ preventScroll: true }); if (mod === 'an') gr.scrollTop = f.offsetTop - gr.offsetTop - gr.clientHeight / 2 + f.offsetHeight / 2; }
  }
  bt.onclick = () => {
    if (!pan.hidden) return inchide(true);
    if (deschis) deschis();
    const d = citeste(inp.value) && verifica() ? citeste(inp.value) : null;
    an = d ? d.getFullYear() : nastere ? anMax - 45 : anMax; luna = d ? d.getMonth() : nastere ? 0 : azi.getMonth(); mod = !d && nastere ? 'an' : 'zi';
    pan.hidden = false; bt.setAttribute('aria-expanded', 'true'); deschis = () => inchide(false);
    pan.classList.remove('cal-dr', 'cal-sus'); arata(mod === 'an' ? '.cal-gr .ales' : '.cal-l');
    const r = pan.getBoundingClientRect(); if (r.right > document.documentElement.clientWidth - 8) pan.classList.add('cal-dr');
    if (r.bottom > innerHeight - 8 && cut.getBoundingClientRect().top - r.height > 130) pan.classList.add('cal-sus');
    incape();
  };
  inp.addEventListener('input', e => {
    if (e.inputType && e.inputType.startsWith('insert')) { // pune singur punctele
      const c = inp.value.replace(/[\/-]/g, '.').replace(/\.{2,}/g, '.');
      if (/^\d{3,8}$/.test(c)) inp.value = [c.slice(0, 2), c.slice(2, 4), c.slice(4)].filter(Boolean).join('.');
      else if (/^\d{2}$/.test(c) || /^\d{1,2}\.\d{2}$/.test(c)) inp.value = c + '.'; else if (/^\d{1,2}\.\d{3,6}$/.test(c)) inp.value = c.replace(/\.(\d{2})/, '.$1.'); else inp.value = c;
    }
    if (verifica()) gres.hidden = true;
  });
  inp.addEventListener('blur', () => { const d = citeste(inp.value); if (d) inp.value = p2(d.getDate()) + '.' + p2(d.getMonth() + 1) + '.' + d.getFullYear(); gres.hidden = verifica(); });
  pan.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.stopPropagation(); return inchide(true); }
    const pas = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: mod === 'zi' ? -7 : -(mod === 'an' ? 4 : 3), ArrowDown: mod === 'zi' ? 7 : mod === 'an' ? 4 : 3 }[e.key], L = [...pan.querySelectorAll('.cal-gr button')], i = L.indexOf(document.activeElement);
    if (pas && i >= 0) { e.preventDefault(); const t = L[i + pas]; if (t && !t.disabled) t.focus(); }
  });
  cut.addEventListener('focusout', e => { if (!pan.hidden && e.relatedTarget && !cut.contains(e.relatedTarget)) inchide(false); });
  inp.form && inp.form.addEventListener('reset', () => { gres.hidden = true; inp.setCustomValidity(''); });
});
document.addEventListener('pointerdown', e => { if (deschis && !e.target.closest('.cal')) deschis(); });
})();
