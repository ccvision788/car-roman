// Trimite formularele pe e-mail prin FormSubmit (fără cont, fără cheie).
// Adresa de întoarcere se ia din pagina curentă: merge pe localhost, Vercel și domeniu.
window.trimiteFormular = (form, stare, mesajOk) => {
  const EMAIL = 'car.roman.brasov@gmail.com';
  const ascuns = (n, v) => { let i = form.querySelector(`input[name="${n}"]`); if (!i) { i = document.createElement('input'); i.type = 'hidden'; i.name = n; form.append(i); } i.value = v; };
  form.action = 'https://formsubmit.co/' + EMAIL; form.method = 'post'; form.enctype = 'multipart/form-data';
  if (new URLSearchParams(location.search).get('trimis') === form.id) {
    stare.textContent = mesajOk; stare.hidden = false; stare.style.color = 'var(--ok)'; stare.style.fontWeight = '700';
    history.replaceState(null, '', location.pathname + location.hash);
    addEventListener('load', () => setTimeout(() => stare.scrollIntoView({ block: 'center' }), 200));
  }
  return subiect => {
    const inapoi = new URL(location.pathname, location.origin); inapoi.searchParams.set('trimis', form.id); inapoi.hash = location.hash;
    ascuns('_subject', subiect); ascuns('_next', inapoi.href); ascuns('_url', location.origin + location.pathname);
    ascuns('_template', 'table'); ascuns('_captcha', 'false');
    form.querySelectorAll('input[type=file]').forEach(f => { f.disabled = !f.files.length; });
    HTMLFormElement.prototype.submit.call(form);
  };
};
