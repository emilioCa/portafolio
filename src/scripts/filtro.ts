// Filtro de tecnologías por área.
const botones = document.querySelectorAll<HTMLButtonElement>('.chip');
const tecnologias = document.querySelectorAll<HTMLElement>('.skill');

botones.forEach((boton) =>
  boton.addEventListener('click', () => {
    const { area } = boton.dataset;
    botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
    tecnologias.forEach((t) => t.classList.toggle('off', !!area && t.dataset.area !== area));
  }),
);
