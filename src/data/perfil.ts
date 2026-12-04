import type { Traducido } from '../i18n/ui';

export const contacto = {
  nombre: 'Emilio Calisto Martínez',
  correo: 'emilio.calisto@outlook.com',
  linkedin: 'https://www.linkedin.com/in/emilio-calisto-martinez-354564194',
  github: 'https://github.com/emilioCa',
};

/** Título del inicio: prefijo fijo + frases que van rotando. La primera es la que usa el CV. */
export const titular: Traducido<{ prefijo: string; frases: string[] }> = {
  es: {
    prefijo: 'Desarrollador',
    frases: ['backend y fullstack', 'de APIs REST', 'con Angular y Node.js', 'de automatizaciones RPA', 'con monitoreo en Splunk'],
  },
  en: {
    prefijo: '',
    frases: ['Backend and fullstack developer', 'REST API developer', 'Angular and Node.js developer', 'RPA automation developer', 'Monitoring with Splunk and Nagios'],
  },
};

export const presentacion: Traducido = {
  es: 'Más de 6 años creando APIs REST, aplicaciones web y automatizaciones que funcionan en producción. Acompaño cada solución desde el diseño hasta su puesta en marcha.',
  en: '6+ years building REST APIs, web apps and automations that run in production. I follow each solution from design to go-live.',
};

export const sobreMi: Traducido<string[]> = {
  es: [
    'Desarrollador backend y fullstack con más de 6 años construyendo APIs REST, aplicaciones web y automatizaciones en producción, 4 de ellos en proyectos para Entel. Sé cómo se comporta el software una vez desplegado: monitoreo con Splunk y Nagios, scripting en Linux y entornos de alta disponibilidad.',
    'Busco cargos backend o fullstack donde pueda aportar desde el diseño de la solución hasta su puesta en marcha.',
  ],
  en: [
    'Backend and fullstack developer with 6+ years building REST APIs, web apps and automations in production, 4 of them on Entel projects. I know how software behaves once deployed: monitoring with Splunk and Nagios, Linux scripting and high-availability environments.',
    'I am looking for backend or fullstack roles where I can contribute from solution design to go-live.',
  ],
};

export const cifras: { valor: number; sufijo?: Traducido; texto: Traducido }[] = [
  { valor: 6, sufijo: { es: '+', en: '+' }, texto: { es: 'años de experiencia', en: 'years of experience' } },
  { valor: 4, texto: { es: 'años en proyectos para Entel', en: 'years on Entel projects' } },
  { valor: 10, sufijo: { es: ' mil', en: 'k' }, texto: { es: 'equipos con métricas en tiempo real', en: 'devices with real-time metrics' } },
  { valor: 5, texto: { es: 'reportes diarios automatizados', en: 'daily reports automated' } },
];
