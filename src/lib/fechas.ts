import { ui, type Idioma, type Traducido } from '../i18n/ui';

const MESES: Traducido<string[]> = {
  es: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

const mesAnio = (fecha: string, idioma: Idioma) => {
  const [anio, mes] = fecha.split('-');
  return `${MESES[idioma][Number(mes) - 1]} ${anio}`;
};

/** "2021-01", "2025-10" -> "Ene 2021 – Oct 2025" */
export const periodo = (idioma: Idioma, inicio: string, fin?: string) =>
  `${mesAnio(inicio, idioma)} – ${fin ? mesAnio(fin, idioma) : ui[idioma].actualidad}`;

/** "2021-01", "2025-10" -> "2021 – 2025" */
export const periodoAnios = (idioma: Idioma, inicio: string, fin?: string) => {
  const desde = inicio.slice(0, 4);
  const hasta = fin ? fin.slice(0, 4) : ui[idioma].actualidad;
  return desde === hasta ? desde : `${desde} – ${hasta}`;
};
