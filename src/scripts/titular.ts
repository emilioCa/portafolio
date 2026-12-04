// Frases que se escriben y se borran en el título del inicio.
const destino = document.querySelector<HTMLElement>('#typed');
const pausa = (ms: number) => new Promise((ok) => setTimeout(ok, ms));

async function rotar(el: HTMLElement, frases: string[]) {
  for (let i = 1; ; i = (i + 1) % frases.length) {
    await pausa(1800);
    for (let n = el.textContent!.length - 1; n >= 0; n--) {
      el.textContent = el.textContent!.slice(0, n);
      await pausa(25);
    }
    for (let n = 1; n <= frases[i].length; n++) {
      el.textContent = frases[i].slice(0, n);
      await pausa(55);
    }
  }
}

if (destino && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  rotar(destino, JSON.parse(destino.dataset.frases!));
}
