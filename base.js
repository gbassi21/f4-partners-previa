// Base comum da Rodada 1 — F4 Partners
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('is-in')));

const toggle = document.querySelector('.menu-toggle');
if (toggle) {
  const close = () => { toggle.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-open'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    document.body.classList.toggle('menu-open', !open);
  });
  document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

// Prévia: o envio real (Web3Forms) será conectado na entrega.
document.querySelectorAll('form.agendar').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    form.querySelector('.form-status').textContent = 'Prévia do site: o envio do formulário será conectado na versão final.';
  });
});

document.querySelector('[data-previa-wa]')?.addEventListener('click', (e) => {
  e.preventDefault();
  document.querySelector('.form-status').textContent = 'Prévia do site: o WhatsApp será conectado na versão final.';
});
