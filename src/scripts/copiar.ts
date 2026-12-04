// Copia el correo y muestra un aviso; si no se puede copiar, muestra el correo.
const boton = document.querySelector<HTMLButtonElement>('#copy')!;
const aviso = document.querySelector<HTMLElement>('#toast')!;
let temporizador: number | undefined;

boton.addEventListener('click', async () => {
  const correo = boton.dataset.v!;
  try {
    await navigator.clipboard.writeText(correo);
    aviso.textContent = boton.dataset.aviso!;
  } catch {
    aviso.textContent = correo;
  }
  aviso.classList.add('show');
  clearTimeout(temporizador);
  temporizador = window.setTimeout(() => aviso.classList.remove('show'), 2000);
});
