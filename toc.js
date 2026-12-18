// Marca no índice a seção que está na tela
const links = [...document.querySelectorAll('.toc a[href^="#"]')];
const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => { a.classList.remove('is-current'); a.removeAttribute('aria-current'); });
    const a = map.get(e.target.id);
    if (a) { a.classList.add('is-current'); a.setAttribute('aria-current', 'true'); }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
