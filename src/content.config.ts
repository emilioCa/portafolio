import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const mes = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Usa el formato "AAAA-MM", entre comillas');

const proyectos = defineCollection({
  loader: glob({ pattern: '{es,en}/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    titulo: z.string(),
    cliente: z.string(),
    area: z.string(),
    resumen: z.string(),
    orden: z.number(),
    flujo: z.array(z.string()).min(2),
    stack: z.array(z.string()).min(1),
    borrador: z.boolean().default(false),
  }),
});

const experiencia = defineCollection({
  loader: glob({ pattern: '{es,en}/*.md', base: './src/content/experiencia' }),
  schema: z.object({
    cargo: z.string(),
    empresa: z.string(),
    cliente: z.string().optional(),
    ubicacion: z.string(),
    inicio: mes,
    fin: mes.optional(),
    borrador: z.boolean().default(false),
  }),
});

export const collections = { proyectos, experiencia };
