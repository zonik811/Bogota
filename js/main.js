/* =========================================================
   Instructivo Host → GitHub · comportamiento
   ========================================================= */
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- etiquetas de celdas en tablas móviles (.stack) ---------- */
  for (const table of document.querySelectorAll('table.stack')) {
    const heads = [...table.rows[0].cells].map((c) => c.textContent);
    for (const row of [...table.rows].slice(1)) {
      [...row.cells].forEach((cell, i) => { cell.dataset.l = heads[i] || ''; });
    }
  }

  /* ---------- botones Copiar ---------- */
  for (const btn of document.querySelectorAll('.code button')) {
    const label = btn.textContent;
    btn.addEventListener('click', async () => {
      const text = btn.closest('.code').querySelector('pre').innerText;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Copiado';
        btn.classList.add('ok');
      } catch (e) {
        btn.textContent = 'Selecciona y copia';
      }
      setTimeout(() => { btn.textContent = label; btn.classList.remove('ok'); }, 1600);
    });
  }

  /* ---------- barra de progreso de lectura ---------- */
  const bar = document.querySelector('.progress');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- menú: resalta la sección visible ---------- */
  const links = [...document.querySelectorAll('nav .scroll a')];
  const spy = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      for (const a of links) {
        const on = a.getAttribute('href') === '#' + e.target.id;
        a.classList.toggle('on', on);
        if (on) { // desplaza solo el menú horizontal, nunca la página
          const box = a.parentElement;
          box.scrollTo({ left: a.offsetLeft - (box.clientWidth - a.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
        }
      }
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  for (const a of links) {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) spy.observe(target);
  }

  /* ---------- aparición suave al entrar en pantalla ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js');
    const reveal = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        reveal.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    for (const el of document.querySelectorAll('.reveal, .lanes')) reveal.observe(el);
  } else {
    for (const el of document.querySelectorAll('.lanes')) el.classList.add('in');
  }
}
