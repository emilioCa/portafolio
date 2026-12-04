// Panel NOC con datos simulados.
const PUNTOS = 40;
const EQUIPOS = ['core-sc-01', 'edge-vn-14', 'agg-cc-07', 'olt-ar-22'];
const $ = (s: string) => document.querySelector(s)!;

const panel = document.querySelector<HTMLElement>('.panel')!;
const region = document.documentElement.lang === 'en' ? 'en-US' : 'es-CL';
let valor = 50;
const siguiente = () => (valor = Math.max(15, Math.min(80, valor + (Math.random() - 0.5) * 14)));
const puntos = Array.from({ length: PUNTOS }, siguiente);

function actualizar() {
  puntos.push(siguiente());
  puntos.shift();
  $('#area').setAttribute(
    'points',
    puntos.map((y, i) => `${((i * 300) / (PUNTOS - 1)).toFixed(1)},${(90 - y).toFixed(1)}`).join(' '),
  );
  $('#k2').textContent = (18 + valor / 4 + Math.random() * 3).toFixed(0);
  $('#k3').textContent = `${(99.9 - Math.random() * 0.08).toFixed(2)}%`;
  $('#clock').textContent = new Date().toLocaleTimeString(region);

  const visibles = [...EQUIPOS].sort(() => Math.random() - 0.5).slice(0, 3);
  $('#alarms').replaceChildren(
    ...visibles.map((nombre, i) => {
      const alerta = i === 2 && valor > 60;
      const li = document.createElement('li');
      const equipo = document.createElement('span');
      const estado = document.createElement('span');
      equipo.textContent = nombre;
      estado.className = `tag ${alerta ? 'warn' : 'ok'}`;
      estado.textContent = (alerta ? panel.dataset.atencion : panel.dataset.normal)!;
      li.append(equipo, estado);
      return li;
    }),
  );
}

actualizar();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setInterval(actualizar, 1800);
