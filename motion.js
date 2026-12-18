// V6a4 · Movimento: entrada do corpo + cenas BRL → USD e Números que assentam
// 1) Entrada do corpo (Essencial): cada bloco entra uma vez, com peso. Só classes CSS.
// 2) Uma cena GSAP, escolhida na barra de variantes (grupo "cena").
// Com movimento reduzido nada disso roda e o conteúdo fica como está.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  const root = document.documentElement;

  // ---------- 1. Entrada do corpo ----------
  root.classList.add('motion');
  const items = document.querySelectorAll('.sec__body > *, .big li, .sec__label');
  items.forEach((el) => {
    el.classList.add('rv');
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('rv'));
    el.style.setProperty('--rv-i', Math.min(sibs.indexOf(el), 5));
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -12% 0px' });
  items.forEach((el) => io.observe(el));
  // Rolagem rápida ou salto pelo índice: tudo o que já passou pela tela aparece também (nada pode ficar sumido).
  let ticking = false;
  const catchUp = () => { ticking = false; const lim = innerHeight * 0.88; document.querySelectorAll('.rv:not(.on)').forEach((el) => { if (el.getBoundingClientRect().top < lim) { el.classList.add('on'); io.unobserve(el); } }); };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(catchUp); } }, { passive: true });
  addEventListener('hashchange', catchUp);

  // ---------- 2. Cenas GSAP ----------
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  const scenes = [
    // 0 · Horizonte que se abre: ao rolar, a foto assenta, o texto sobe devagar e o céu escurece até o corpo.
    () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 } });
      tl.fromTo('.hero__img', { scale: 1.08, yPercent: 0 }, { scale: 1, yPercent: 6, ease: 'none' }, 0)
        .to('.hero__in', { y: -90, opacity: 0.15, ease: 'none' }, 0)
        .to('.hero__fact', { opacity: 0, ease: 'none' }, 0)
        .to('.hero__img', { filter: 'brightness(0.55)', ease: 'none' }, 0);
      gsap.set('.hero__img', { transformOrigin: '50% 70%' });
    },
    // 1 · BRL → USD: a linha entre as duas moedas se desenha com a rolagem e as linhas da ficha acendem em sequência.
    () => {
      const path = document.querySelector('.fx__path');
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      const tl = gsap.timeline({ scrollTrigger: { trigger: '#ficha', start: 'top 85%', end: 'bottom 55%', scrub: 1.6 } });
      tl.to(path, { strokeDashoffset: 0, ease: 'none' }, 0)
        .fromTo('.fx__b', { opacity: 0.25 }, { opacity: 1, color: '#E3D6B9', ease: 'none' }, 0.6)
        .fromTo('#ficha .kv > div', { opacity: 0.25 }, { opacity: 1, stagger: 0.15, ease: 'none' }, 0.3);
    },
    // 2 · Números que assentam: 20, 20′ e 100% contam uma vez ao entrar, com a linha de cima se desenhando.
    () => {
      document.querySelectorAll('.big strong[data-count]').forEach((el, i) => {
        const end = +el.dataset.count; const suf = el.dataset.suffix || ''; const o = { v: 0 };
        el.setAttribute('aria-label', end + suf);
        gsap.to(o, {
          v: end, duration: 1.6, delay: i * 0.18, ease: 'power2.out',
          scrollTrigger: { trigger: '.big', start: 'top 80%', once: true },
          onUpdate: () => { el.textContent = Math.round(o.v) + suf; },
        });
      });
      gsap.fromTo('.big', { '--line': 0 }, { '--line': 1, duration: 1.4, ease: 'power2.inOut', scrollTrigger: { trigger: '.big', start: 'top 80%', once: true } });
    },
  ];

  document.querySelectorAll('.big strong[data-count]').forEach((el) => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
  // Cenas escolhidas na Etapa 6: 2 (BRL → USD) e 3 (Números que assentam). A cena 1 foi descartada.
  gsap.context(() => { scenes[1](); scenes[2](); });
})();
