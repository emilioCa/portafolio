import type { Traducido } from '../i18n/ui';

/** Un texto simple se muestra igual en ambos idiomas. */
type Nombre = string | Traducido;

export const principales = [
  { nombre: 'Python', color: '#3776ab' },
  { nombre: 'TypeScript', color: '#3178c6' },
  { nombre: 'Node.js', color: '#5fa04e' },
  { nombre: 'Angular', color: '#dd0031' },
  { nombre: 'PostgreSQL', color: '#336791' },
  { nombre: 'Docker', color: '#2496ed' },
  { nombre: 'Linux', color: '#e2a400' },
  { nombre: 'Splunk', color: '#65a637' },
];

export const areas: { id: string; nombre: Nombre; items: Nombre[] }[] = [
  {
    id: 'backend',
    nombre: 'Backend',
    items: ['Node.js', 'Express', 'Python', 'Flask', 'FastAPI', 'ASP.NET', 'C#', { es: 'APIs REST', en: 'REST APIs' }, { es: 'Microservicios', en: 'Microservices' }, 'Swagger'],
  },
  {
    id: 'frontend',
    nombre: 'Frontend',
    items: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'SCSS'],
  },
  {
    id: 'datos',
    nombre: { es: 'Datos', en: 'Data' },
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'SQL', { es: 'Modelado de datos', en: 'Data modeling' }],
  },
  {
    id: 'devops',
    nombre: { es: 'DevOps y monitoreo', en: 'DevOps and monitoring' },
    items: ['Docker', 'Docker Compose', 'Linux', 'Bash', 'Git', 'GitLab', 'GitHub', 'Splunk (SPL)', 'Nagios'],
  },
  {
    id: 'practicas',
    nombre: { es: 'Prácticas', en: 'Practices' },
    items: [{ es: 'Arquitectura de software', en: 'Software architecture' }, { es: 'Documentación técnica', en: 'Technical documentation' }, 'Jira', 'RPA (Selenium)'],
  },
];
