import type { Idioma } from '../i18n/ui';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const recurso = (ruta: string) => base + ruta;
export const rutaInicio = (idioma: Idioma) => base + (idioma === 'es' ? '' : 'en/');
export const rutaProyecto = (idioma: Idioma, slug: string) =>
  `${rutaInicio(idioma)}${idioma === 'es' ? 'proyectos' : 'projects'}/${slug}/`;
export const rutaCv = (idioma: Idioma) => recurso(`cv/emilio-calisto-cv-${idioma}.pdf`);
