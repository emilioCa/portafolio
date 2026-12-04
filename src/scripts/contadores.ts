// Las cifras suben desde cero al entrar en pantalla.
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;

const observador = new IntersectionObserver((entradas) => {
  for (const { isIntersecting, target } of entradas) {
    if (!isIntersecting) continue;
    observador.unobserve(target);
    const el = target as HTMLElement;
    const valor = Number(el.dataset.n);
    const sufijo = el.dataset.s ?? '';
    const inicio = performance.now();
    const paso = (ahora: number) => {
      const p = reducido ? 1 : Math.min(Math.max(ahora - inicio, 0) / 1100, 1);
      el.textContent = Math.round(valor * (1 - (1 - p) ** 3)) + sufijo;
      if (p < 1) requestAnimationFrame(paso);
    };
    paso(inicio);
  }
}, { threshold: 0.6 });

document.querySelectorAll('[data-n]').forEach((el) => observador.observe(el));
