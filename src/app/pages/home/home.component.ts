// =============================================================
// ARCHIVO: src/app/pages/home/home.component.ts
// =============================================================
// Página de inicio. Muestra un resumen y enlace a las tareas.
// Demuestra: computed signals, RouterLink, interpolación básica.
// =============================================================

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home">
      <div class="home__hero">
        <h1 class="home__titulo">
          Bienvenido a <span class="home__titulo-accent">TaskMaster</span>
        </h1>
        <p class="home__subtitulo">
          Proyecto didáctico Angular 17 — AccioSoft Dev Academy
        </p>
        <p class="home__descripcion">
          Este proyecto demuestra los conceptos fundamentales de Angular 17:
          componentes standalone, signals, formularios reactivos, routing,
          pipes personalizados y comunicación entre componentes.
        </p>

        <a routerLink="/tasks" class="home__cta">
          Ver mis tareas →
        </a>
      </div>

      <!-- RESUMEN DE ESTADO -->
      <div class="home__resumen">
        <div class="home__resumen-card">
          <div class="home__resumen-numero">{{ taskService.totalTareas() }}</div>
          <div class="home__resumen-label">Tareas totales</div>
        </div>
        <div class="home__resumen-card home__resumen-card--progreso">
          <div class="home__resumen-numero">{{ progreso() }}%</div>
          <div class="home__resumen-label">Completadas</div>
        </div>
        <div class="home__resumen-card">
          <div class="home__resumen-numero">{{ taskService.tareasPendientes() }}</div>
          <div class="home__resumen-label">Pendientes</div>
        </div>
      </div>

      <!-- CONCEPTOS DEMOSTRADOS -->
      <div class="home__conceptos">
        <h2 class="home__conceptos-titulo">Conceptos en este proyecto</h2>
        <div class="home__conceptos-grid">
          @for (concepto of conceptos; track concepto.titulo) {
            <div class="home__concepto-card">
              <span class="home__concepto-icon">{{ concepto.icon }}</span>
              <div>
                <h3 class="home__concepto-titulo">{{ concepto.titulo }}</h3>
                <p class="home__concepto-desc">{{ concepto.descripcion }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home {
      max-width: 1200px;
      margin: 0 auto;
      padding: 3rem 2rem;
      display: flex;
      flex-direction: column;
      gap: 3rem;
    }

    .home__hero { text-align: center; }

    .home__titulo {
      font-size: 2.5rem;
      font-weight: 800;
      color: #1e293b;
      margin: 0 0 1rem;
    }

    .home__titulo-accent { color: #e94560; }

    .home__subtitulo {
      font-size: 1rem;
      color: #64748b;
      margin: 0 0 1rem;
      font-weight: 600;
    }

    .home__descripcion {
      max-width: 600px;
      margin: 0 auto 2rem;
      color: #475569;
      line-height: 1.7;
    }

    .home__cta {
      display: inline-block;
      background: #e94560;
      color: white;
      padding: 0.875rem 2rem;
      border-radius: 10px;
      text-decoration: none;
      font-weight: 700;
      font-size: 1rem;
      transition: background 0.15s;
    }

    .home__cta:hover { background: #c73652; }

    .home__resumen {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;
      max-width: 500px;
      margin: 0 auto;
    }

    .home__resumen-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      text-align: center;
      border: 1px solid #e2e8f0;
    }

    .home__resumen-numero {
      font-size: 2rem;
      font-weight: 800;
      color: #1e293b;
    }

    .home__resumen-card--progreso .home__resumen-numero { color: #16a34a; }
    .home__resumen-label { font-size: 0.8rem; color: #64748b; margin-top: 0.25rem; }

    .home__conceptos-titulo {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 1.5rem;
    }

    .home__conceptos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1rem;
    }

    .home__concepto-card {
      background: white;
      border-radius: 12px;
      padding: 1.25rem;
      border: 1px solid #e2e8f0;
      display: flex;
      gap: 1rem;
      align-items: flex-start;
    }

    .home__concepto-icon { font-size: 1.5rem; }

    .home__concepto-titulo {
      font-size: 0.9rem;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 0.25rem;
    }

    .home__concepto-desc {
      font-size: 0.8rem;
      color: #64748b;
      margin: 0;
      line-height: 1.5;
    }
  `]
})
export class HomeComponent {
  taskService = inject(TaskService);

  // Computed local: porcentaje de tareas completadas
  progreso = () => {
    const total = this.taskService.totalTareas();
    if (total === 0) return 0;
    return Math.round((this.taskService.tareasCompletadas() / total) * 100);
  };
  // ↑ Podríamos usar computed() aquí también, pero como es simple
  //   y solo se usa en este componente, una función arrow es suficiente.

  conceptos = [
    {
      icon: '🧩',
      titulo: 'Standalone Components',
      descripcion: 'Componentes sin NgModule. Cada uno gestiona sus propias dependencias.',
    },
    {
      icon: '⚡',
      titulo: 'Signals',
      descripcion: 'Estado reactivo de Angular 17. Más simple y eficiente que BehaviorSubject.',
    },
    {
      icon: '📋',
      titulo: 'Formularios Reactivos',
      descripcion: 'FormGroup, FormControl, Validators y FormArray para formularios complejos.',
    },
    {
      icon: '🔀',
      titulo: 'Router',
      descripcion: 'Navegación SPA con RouterLink, RouterLinkActive y parámetros de ruta.',
    },
    {
      icon: '🔧',
      titulo: 'Pipes Personalizados',
      descripcion: 'Transformación de datos en el template: prioridad, tiempo relativo.',
    },
    {
      icon: '📡',
      titulo: '@Input / @Output',
      descripcion: 'Comunicación padre-hijo: pasar datos y escuchar eventos entre componentes.',
    },
    {
      icon: '🏗️',
      titulo: 'Servicios e Inyección',
      descripcion: 'Lógica de negocio centralizada. Singleton compartido entre componentes.',
    },
    {
      icon: '🔄',
      titulo: 'Nueva Sintaxis @if @for',
      descripcion: 'Control de flujo nativo de Angular 17. Reemplaza *ngIf y *ngFor.',
    },
  ];
}
