// Trimite formularele prin serverul asociației (trimite.php), fără cont și fără cheie.
// De pe localhost și Vercel, trimiterea se face tot către domeniul asociației.
window.trimiteFormular = (form, stare, mesajOk) => {
  const acasa = /(^|\.)car-roman-brasov\.ro$/.test(location.hostname);
  const ADRESA = acasa ? 'trimite.php' : 'https://www.car-roman-brasov.ro/trimite.php';
  const arata = (text, ok) => {
    stare.textContent = text; stare.hidden = false; stare.style.color = ok ? 'var(--ok)' : '#B3261E'; stare.style.fontWeight = '700';
    stare.scrollIntoView({ block: 'center' });
  };
  return async () => {
    stare.hidden = true;
    const date = new FormData(form); date.set('_form', form.id);
    const opreste = new AbortController(), ceas = setTimeout(() => opreste.abort(), 60000);
    let raspuns = {};
    try { raspuns = await (await fetch(ADRESA, { method: 'POST', body: date, signal: opreste.signal })).json(); } catch (e) {}
    clearTimeout(ceas);
    if (raspuns.ok) {
      form.reset();
      const sterge = document.getElementById('sig-clear'); if (sterge) sterge.click();
      arata(mesajOk, true);
    } else {
      const motiv = raspuns.mesaj || 'Mesajul nu a putut fi trimis.';
      arata(motiv + ' Vă rugăm să încercați din nou sau să sunați la 0728\u00A0872\u00A0859.', false);
    }
    dispatchEvent(new Event('pageshow')); // reactivează butoanele
  };
};
