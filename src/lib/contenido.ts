import { getCollection } from 'astro:content';
import { IDIOMAS, type Idioma } from '../i18n/ui';

/** Nombre del archivo sin el idioma: "es/mi-proyecto" -> "mi-proyecto" */
export const slugDe = (id: string) => id.slice(id.indexOf('/') + 1);

/** Detiene el build si un archivo publicado no existe en todos los idiomas. */
function exigirTraducciones(coleccion: string, ids: string[]) {
  const publicados = new Set(ids);
  for (const id of ids) {
    for (const idioma of IDIOMAS) {
      const esperado = `${idioma}/${slugDe(id)}`;
      if (!publicados.has(esperado)) {
        throw new Error(
          `Falta la traducción src/content/${coleccion}/${esperado}.md (existe ${id}.md). ` +
            'Créala, o marca "borrador: true" en ambos archivos.',
        );
      }
    }
  }
}

export async function obtenerProyectos(idioma: Idioma) {
  const todos = await getCollection('proyectos', ({ data }) => !data.borrador);
  exigirTraducciones('proyectos', todos.map((p) => p.id));
  return todos
    .filter((p) => p.id.startsWith(`${idioma}/`))
    .sort((a, b) => a.data.orden - b.data.orden);
}

export async function obtenerExperiencia(idioma: Idioma) {
  const todos = await getCollection('experiencia', ({ data }) => !data.borrador);
  exigirTraducciones('experiencia', todos.map((c) => c.id));
  return todos
    .filter((c) => c.id.startsWith(`${idioma}/`))
    .sort((a, b) => b.data.inicio.localeCompare(a.data.inicio));
}
