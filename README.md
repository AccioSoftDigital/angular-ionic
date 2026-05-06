# TaskMaster — Proyecto Didáctico Angular 17

> **AccioSoft Dev Academy** — Material de clase para explicar Angular 17 paso a paso.

---

## ¿Qué es este proyecto?

**TaskMaster** es una aplicación de gestión de tareas construida con Angular 17.  
Cada archivo está **comentado línea por línea** explicando el *por qué* de cada decisión técnica, no solo el *qué*.

El objetivo es que puedas leer el código y **entender** los fundamentos de Angular — no memorizarlos.

---

## Cómo ejecutarlo

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo
npm start

# 3. Abrir en el navegador
# http://localhost:4200
```

---

## Estructura del proyecto

```
src/
├── app/
│   ├── components/              ← Componentes reutilizables
│   │   ├── header/              ← Cabecera con navegación y RouterLink
│   │   ├── task-card/           ← Tarjeta de tarea (@Input, @Output, Pipes)
│   │   └── task-form/           ← Formulario reactivo completo
│   ├── pages/                   ← Componentes de página (rutas)
│   │   ├── home/                ← Página de inicio con computed signals
│   │   ├── tasks/               ← Lista de tareas (componente contenedor)
│   │   ├── task-detail/         ← Detalle con ActivatedRoute y Router
│   │   └── about/               ← Esta página
│   ├── services/
│   │   └── task.service.ts      ← Estado con Signals + lógica CRUD
│   ├── models/
│   │   └── task.model.ts        ← Interfaces TypeScript
│   ├── pipes/
│   │   └── prioridad.pipe.ts    ← Pipes personalizados
│   ├── app.component.ts         ← Componente raíz + layout
│   └── app.routes.ts            ← Rutas con lazy loading
├── main.ts                      ← Punto de entrada + providers
├── index.html                   ← HTML base (SPA)
└── styles.css                   ← Estilos globales + variables CSS
```

---

## Conceptos cubiertos

| Concepto | Archivo donde se explica |
|----------|--------------------------|
| **Standalone Components** | Todos los componentes |
| **Signals** (`signal`, `computed`) | `task.service.ts` |
| **@Input() / @Output()** | `task-card.component.ts` |
| **Formularios Reactivos** | `task-form.component.ts` |
| **Pipes personalizados** | `prioridad.pipe.ts` |
| **Routing + Lazy Loading** | `app.routes.ts` |
| **ActivatedRoute + Router** | `task-detail.component.ts` |
| **Inyección de dependencias** | `task.service.ts` + todos los componentes |
| **Nueva sintaxis @if @for** | `tasks.component.ts` |
| **RouterLink + RouterLinkActive** | `header.component.ts` |
| **Encapsulación de estilos** | `styles.css` |
| **Tipos TypeScript** | `task.model.ts` |

---

## Flujo de datos

```
TaskService (estado global con Signals)
    ↓ @Input()           ↑ @Output()
TasksComponent (contenedor)
    ↓ [tarea]            ↑ (toggleCompletada)
TaskCardComponent (presentacional)
```

**Regla de oro:**
- Los datos fluyen **hacia abajo** con `@Input()`
- Los eventos fluyen **hacia arriba** con `@Output()`
- El estado compartido vive en el **servicio**

---

## Preguntas frecuentes

**¿Por qué `signal()` en lugar de variables normales?**  
Las variables normales no son reactivas — Angular no sabe cuándo cambian.  
Los signals notifican a Angular automáticamente cuando su valor cambia,  
lo que permite actualizar solo los componentes afectados (mejor rendimiento).

**¿Por qué `computed()` en lugar de métodos?**  
Los métodos se ejecutan en cada ciclo de detección de cambios.  
Los `computed` solo se recalculan cuando sus dependencias cambian.  
Para datos derivados, `computed` es siempre más eficiente.

**¿Por qué Formularios Reactivos y no Template-Driven?**  
Los formularios reactivos viven en TypeScript → más testables y predecibles.  
Los template-driven viven en el HTML → más simples pero menos control.  
En proyectos profesionales → siempre Reactive Forms.

**¿Por qué Lazy Loading en las rutas?**  
Sin lazy loading, todo el código se carga al inicio aunque el usuario  
no visite esas páginas. Con lazy loading, cada ruta carga su código  
solo cuando se necesita → mejor tiempo de carga inicial.

---

## Próximos pasos (Sprint 6)

- Conectar con una API REST (HttpClient, interceptors)
- Autenticación con JWT
- Guards para proteger rutas
- Tests unitarios con Jasmine/Jest
- Deploy en producción

---

*Creado para AccioSoft Dev Academy — Angular & TypeScript Course*
