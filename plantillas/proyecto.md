---
titulo: "Nombre del proyecto"
cliente: "Cliente o Personal"
area: "Backend"
orden: 5 # posición en la lista, de menor a mayor
resumen: "Qué es, para quién y qué resultado tuvo, en una o dos frases."
flujo: # diagrama simple de la tarjeta, mínimo 2 pasos
  - "Origen"
  - "Proceso"
  - "Resultado"
stack:
  - "Python"
  - "PostgreSQL"
borrador: true # quita esta línea para publicarlo
---

## Problema

Qué ocurría antes y a quién afectaba.

## Solución

Qué construiste y qué decisiones tomaste.

```mermaid
flowchart LR
  A[Angular] --> B[API Node.js]
  B --> C[(PostgreSQL)]
  B --> D[Microservicio Flask]
```

## Resultado

Qué cambió, con cifras si puedes publicarlas.
