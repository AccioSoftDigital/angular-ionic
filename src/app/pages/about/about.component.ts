// =============================================================
// ARCHIVO: src/app/pages/about/about.component.ts
// =============================================================
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="about">
      <h1 class="about__titulo">Acerca de este proyecto</h1>
      <p class="about__subtitulo">
        Proyecto didáctico creado para AccioSoft Dev Academy — Sprint 5
      </p>

      <div class="about__seccion">
        <h2>¿Qué es este proyecto?</h2>
        <p>
          <strong>TaskMaster</strong> es una aplicación de gestión de tareas construida con
          <strong>Angular 17</strong>. Cada archivo está comentado línea por línea
          explicando el <em>por qué</em> de cada decisión técnica, no solo el <em>qué</em>.
        </p>
        <p>
          El objetivo es que puedas leer el código y entender los fundamentos de Angular
          sin necesidad de memorizar — entendiendo la lógica detrás de cada concepto.
        </p>
      </div>

      <div class="about__seccion">
        <h2>Stack tecnológico</h2>
        <div class="about__stack">
          @for (tech of stack; track tech.nombre) {
            <div class="about__tech-card">
              <span class="about__tech-icon">{{ tech.icon }}</span>
              <div>
                <strong>{{ tech.nombre }}</strong>
                <p>{{ tech.descripcion }}</p>
              </div>
            </div>
          }
        </div>
      </div>

      <div class="about__seccion">
        <h2>Estructura de archivos</h2>
        <pre class="about__estructura">
src/
├── app/
│   ├── components/          ← Componentes reutilizables
│   │   ├── header/          ← Cabecera con navegación
│   │   ├── task-card/       ← Tarjeta de tarea (&#64;Input, &#64;Output)
│   │   └── task-form/       ← Formulario reactivo
│   ├── pages/               ← Componentes de página (rutas)
│   │   ├── home/            ← Página de inicio
│   │   ├── tasks/           ← Lista de tareas
│   │   ├── task-detail/     ← Detalle de tarea (ActivatedRoute)
│   │   └── about/           ← Esta página
│   ├── services/
│   │   └── task.service.ts  ← Lógica de negocio + Signals
│   ├── models/
│   │   └── task.model.ts    ← Interfaces TypeScript
│   ├── pipes/
│   │   └── prioridad.pipe.ts ← Pipes personalizados
│   ├── app.component.ts     ← Componente raíz
│   └── app.routes.ts        ← Configuración de rutas
├── main.ts                  ← Punto de entrada
├── index.html               ← HTML base (SPA)
└── styles.css               ← Estilos globales</pre>
      </div>

      <a routerLink="/" class="about__back">← Volver al inicio</a>
    </div>
  `,
  styles: [`
    .about {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .about__titulo {
      font-size: 2rem;
      font-weight: 800;
      color: #1e293b;
      margin: 0;
    }

    .about__subtitulo { color: #64748b; margin: 0; }

    .about__seccion {
      background: white;
      border-radius: 16px;
      padding: 1.75rem;
      border: 1px solid #e2e8f0;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .about__seccion h2 {
      font-size: 1.1rem;
      font-weight: 700;
      color: #1e293b;
      margin: 0;
    }

    .about__seccion p {
      color: #475569;
      line-height: 1.7;
      margin: 0;
    }

    .about__stack {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .about__tech-card {
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      padding: 0.75rem;
      background: #f8fafc;
      border-radius: 8px;
    }

    .about__tech-icon { font-size: 1.5rem; }

    .about__tech-card strong { font-size: 0.9rem; color: #1e293b; }
    .about__tech-card p { font-size: 0.8rem; color: #64748b; margin: 0.2rem 0 0; }

    .about__estructura {
      background: #1e293b;
      color: #e2e8f0;
      padding: 1.25rem;
      border-radius: 8px;
      font-size: 0.8rem;
      line-height: 1.7;
      overflow-x: auto;
      white-space: pre;
    }

    .about__back {
      color: #e94560;
      text-decoration: none;
      font-weight: 600;
    }
  `]
})
export class AboutComponent {
  stack = [
    {
      icon: '🔴',
      nombre: 'Angular 17',
      descripcion: 'Framework frontend. Standalone components, Signals, nueva sintaxis @if/@for.',
    },
    {
      icon: '🔷',
      nombre: 'TypeScript 5',
      descripcion: 'JavaScript tipado. Interfaces, tipos, decoradores. Detecta errores antes de ejecutar.',
    },
    {
      icon: '⚡',
      nombre: 'Vite',
      descripcion: 'Bundler ultrarrápido. Reemplaza Webpack en Angular 17. Hot reload instantáneo.',
    },
    {
      icon: '🎨',
      nombre: 'CSS puro',
      descripcion: 'Sin frameworks CSS. Estilos encapsulados por componente. Variables CSS globales.',
    },
  ];
}
