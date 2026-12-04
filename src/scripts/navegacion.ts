// Barra de progreso, sección activa del menú y cargos abiertos al imprimir.
const barra = document.querySelector<HTMLElement>('#progress')!;
const enlaces = document.querySelectorAll<HTMLAnchorElement>('.nav nav a');

addEventListener('scroll', () => {
  const total = document.documentElement.scrollHeight - innerHeight;
  barra.style.width = `${total > 0 ? (scrollY / total) * 100 : 0}%`;
}, { passive: true });

const observador = new IntersectionObserver((entradas) => {
  for (const { isIntersecting, target } of entradas) {
    if (isIntersecting) enlaces.forEach((a) => a.classList.toggle('on', a.hash === `#${target.id}`));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach((s) => observador.observe(s));

addEventListener('beforeprint', () => {
  document.querySelectorAll<HTMLDetailsElement>('.job').forEach((d) => { d.open = true; });
});
