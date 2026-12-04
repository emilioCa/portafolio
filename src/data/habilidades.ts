import type { Traducido } from '../i18n/ui';

export const habilidades: Traducido<{ titulo: string; texto: string }[]> = {
  es: [
    { titulo: 'Diseño de soluciones', texto: 'Del modelado de datos y la documentación técnica a la puesta en marcha de aplicaciones con Angular, APIs REST y microservicios.' },
    { titulo: 'Observabilidad', texto: 'Alarmas en Nagios y dashboards en Splunk para infraestructura crítica en un NOC de alta disponibilidad.' },
    { titulo: 'Automatización', texto: 'RPA con Python y Selenium, y conectores con las APIs de Facebook Business y Google Ads.' },
    { titulo: 'Backend y datos', texto: 'APIs con Node.js/Express, Flask, FastAPI y ASP.NET sobre PostgreSQL, MySQL y SQL Server.' },
    { titulo: 'Operación y soporte', texto: 'Soporte N2/N3, scripting en Bash y Linux, y contenedores con Docker y Docker Compose.' },
    { titulo: 'Trabajo en equipo', texto: 'Git, GitLab y Jira, con documentación técnica y diagramas de procesos para cada entrega.' },
  ],
  en: [
    { titulo: 'Solution design', texto: 'From data modeling and technical documentation to launching applications with Angular, REST APIs and microservices.' },
    { titulo: 'Observability', texto: 'Nagios alarms and Splunk dashboards for critical infrastructure in a high-availability NOC.' },
    { titulo: 'Automation', texto: 'RPA with Python and Selenium, and connectors to the Facebook Business and Google Ads APIs.' },
    { titulo: 'Backend and data', texto: 'APIs with Node.js/Express, Flask, FastAPI and ASP.NET on PostgreSQL, MySQL and SQL Server.' },
    { titulo: 'Operations and support', texto: 'L2/L3 support, Bash and Linux scripting, and containers with Docker and Docker Compose.' },
    { titulo: 'Teamwork', texto: 'Git, GitLab and Jira, with technical documentation and process diagrams for each delivery.' },
  ],
};
