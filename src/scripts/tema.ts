// El tema guardado se aplica en el <head>, antes de pintar la página.
const raiz = document.documentElement;

document.querySelector('#theme')?.addEventListener('click', () => {
  const oscuro = raiz.dataset.theme
    ? raiz.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  raiz.dataset.theme = oscuro ? 'light' : 'dark';
  try {
    localStorage.setItem('theme', raiz.dataset.theme);
  } catch {
    // Sin almacenamiento, el tema dura solo esta visita.
  }
});
