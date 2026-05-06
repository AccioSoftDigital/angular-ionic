// =============================================================
// ARCHIVO: src/app/app.routes.ts
// =============================================================
// ROUTING EN ANGULAR
// ¿QUÉ ES EL ROUTER?
// El Router de Angular mapea URLs a componentes.
// Cuando el usuario navega a /tasks, Angular renderiza TasksComponent.
//
// ¿POR QUÉ ROUTING EN EL CLIENTE?
// En una SPA, el navegador nunca recarga la página.
// Angular intercepta los cambios de URL y renderiza el componente correcto.
// El servidor solo sirve el index.html una vez.
// =============================================================

import { Routes } from '@angular/router';

export const routes: Routes = [
  // Cada objeto en este array es una RUTA.
  // Formato: { path: 'url', component: ComponenteAMostrar }

  {
    path: '',
    // ↑ '' es la ruta raíz: cuando el usuario va a http://localhost:4200/
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    // ↑ LAZY LOADING: el componente se carga solo cuando el usuario navega a esta ruta.
    //   ¿Por qué? Para no cargar todo el código al inicio.
    //   import() es una importación dinámica de JavaScript.
    //   .then(m => m.HomeComponent): accedemos al componente exportado del módulo.
    //
    //   SIN lazy loading (eager loading):
    //   import { HomeComponent } from './pages/home/home.component';
    //   { path: '', component: HomeComponent }
    //   → Todo se carga al inicio, aunque el usuario no visite esa página.
    //
    //   CON lazy loading:
    //   { path: '', loadComponent: () => import(...) }
    //   → Solo se carga cuando el usuario navega a esa ruta.
    //   → Mejora el tiempo de carga inicial (Time to Interactive).
    title: 'Inicio — TaskMaster',
    // ↑ title: Angular actualiza el <title> del documento automáticamente.
  },

  {
    path: 'tasks',
    loadComponent: () => import('./pages/tasks/tasks.component').then(m => m.TasksComponent),
    title: 'Mis Tareas — TaskMaster',
  },

  {
    path: 'tasks/:id',
    // ↑ :id es un PARÁMETRO DE RUTA (route parameter).
    //   Coincide con: /tasks/1, /tasks/2, /tasks/42, etc.
    //   El componente lee el valor con: route.snapshot.params['id']
    loadComponent: () => import('./pages/task-detail/task-detail.component').then(m => m.TaskDetailComponent),
    title: 'Detalle de Tarea — TaskMaster',
  },

  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent),
    title: 'Acerca de — TaskMaster',
  },

  {
    path: 'manual',
    loadComponent: () => import('./pages/manual/manual.component').then(m => m.ManualComponent),
    // ↑ Guía pedagógica interactiva del proyecto.
    //   Accesible en: http://localhost:4200/manual
    //   Explica paso a paso todos los conceptos Angular usados en este proyecto.
    title: 'Manual del Proyecto — TaskMaster',
  },

  {
    path: 'ejercicios',
    loadComponent: () => import('./pages/ejercicios/ejercicios.component').then(m => m.EjerciciosComponent),
    // ↑ Página de ejercicios prácticos para la clase.
    //   Accesible en: http://localhost:4200/ejercicios
    //   Contiene ejercicios con código de partida y solución desplegable.
    title: 'Ejercicios — TaskMaster',
  },

  {
    path: 'herramientas',
    loadComponent: () => import('./pages/herramientas/herramientas.component').then(m => m.HerramientasComponent),
    // ↑ Guía de herramientas: comandos Angular/npm/git y extensiones de VS Code.
    //   Accesible en: http://localhost:4200/herramientas
    title: 'Herramientas — TaskMaster',
  },

  {
    path: '**',
    // ↑ '**' es el WILDCARD: coincide con cualquier URL no definida.
    //   Debe ser SIEMPRE la última ruta, porque Angular evalúa las rutas en orden.
    //   Si la ponemos primero, capturaría todas las rutas.
    redirectTo: '',
    // ↑ Redirige a la ruta raíz ('').
    //   Alternativa: mostrar un componente 404.
    pathMatch: 'full',
    // ↑ pathMatch: 'full' → la URL completa debe coincidir con el path.
    //   pathMatch: 'prefix' (por defecto) → coincide si la URL empieza con el path.
    //   Para '' y '**', siempre usar 'full' para evitar redirecciones infinitas.
  },
];

// =============================================================
// GUARDS (PROTECCIÓN DE RUTAS) — Concepto avanzado
// =============================================================
// Los guards protegen rutas de acceso no autorizado.
// Ejemplo: solo usuarios logueados pueden ver /dashboard.
//
// canActivate: se ejecuta antes de navegar a la ruta.
// canDeactivate: se ejecuta antes de salir de la ruta (ej: confirmar cambios).
// canLoad: controla si el módulo lazy se puede cargar.
//
// Ejemplo de guard:
// {
//   path: 'admin',
//   component: AdminComponent,
//   canActivate: [authGuard]  // ← función o clase que devuelve boolean
// }
//
// En este proyecto no usamos guards para mantenerlo simple,
// pero en producción son esenciales para la seguridad.
// =============================================================
