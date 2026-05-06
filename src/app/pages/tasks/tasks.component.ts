// =============================================================
// ARCHIVO: src/app/pages/tasks/tasks.component.ts
// =============================================================
// Esta es la PÁGINA PRINCIPAL de tareas.
// Es un componente "contenedor" o "smart component":
//   - Conoce el servicio y gestiona el estado
//   - Coordina los componentes hijos
//   - Maneja los eventos de los hijos
//
// Los componentes "presentacionales" (TaskCard, TaskForm):
//   - Solo muestran datos que reciben por @Input()
//   - Emiten eventos por @Output()
//   - No conocen el servicio directamente
//
// Esta separación es el patrón Container/Presentational de Angular.
// =============================================================

import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { TaskCardComponent } from '../../components/task-card/task-card.component';
import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, TaskCardComponent, TaskFormComponent],
  template: `
    <div class="tasks-page">

      <!-- CABECERA DE LA PÁGINA -->
      <div class="tasks-page__header">
        <div class="tasks-page__header-info">
          <h1 class="tasks-page__titulo">Mis Tareas</h1>
          <p class="tasks-page__subtitulo">
            {{ taskService.tareasFiltradas().length }} tareas
            @if (filtroActivo() !== 'todas') {
              en estado "{{ filtroActivo() }}"
            }
          </p>
        </div>

        <button class="tasks-page__btn-nueva"
                (click)="toggleFormulario()">
          {{ mostrarFormulario() ? '✕ Cancelar' : '+ Nueva tarea' }}
          <!-- mostrarFormulario() llama al signal como función.
               El operador ternario cambia el texto según el estado. -->
        </button>
      </div>

      <!-- ESTADÍSTICAS RÁPIDAS -->
      <div class="tasks-page__stats">
        <div class="tasks-page__stat-card">
          <span class="tasks-page__stat-numero">{{ taskService.totalTareas() }}</span>
          <span class="tasks-page__stat-label">Total</span>
        </div>
        <div class="tasks-page__stat-card tasks-page__stat-card--pendiente">
          <span class="tasks-page__stat-numero">{{ taskService.tareasPendientes() }}</span>
          <span class="tasks-page__stat-label">Pendientes</span>
        </div>
        <div class="tasks-page__stat-card tasks-page__stat-card--completada">
          <span class="tasks-page__stat-numero">{{ taskService.tareasCompletadas() }}</span>
          <span class="tasks-page__stat-label">Completadas</span>
        </div>
        <div class="tasks-page__stat-card tasks-page__stat-card--alta">
          <span class="tasks-page__stat-numero">{{ taskService.tareasPorPrioridad().alta }}</span>
          <span class="tasks-page__stat-label">Alta prioridad</span>
        </div>
      </div>

      <!-- FORMULARIO (se muestra/oculta con @if) -->
      @if (mostrarFormulario()) {
        <!-- @if con signal: Angular re-evalúa cuando cambia mostrarFormulario() -->
        <div class="tasks-page__form-container">
          <app-task-form
            (tareaCreada)="onTareaCreada($event)"
            (cancelado)="mostrarFormulario.set(false)">
            <!-- (tareaCreada)="onTareaCreada($event)": escuchamos el @Output del hijo.
                 $event contiene el valor emitido por el EventEmitter.
                 (cancelado)="mostrarFormulario.set(false)": inline, sin método. -->
          </app-task-form>
        </div>
      }

      <!-- FILTROS -->
      <div class="tasks-page__filtros">
        <span class="tasks-page__filtros-label">Filtrar:</span>
        @for (filtro of filtros; track filtro.valor) {
          <button class="tasks-page__filtro-btn"
                  [class.tasks-page__filtro-btn--activo]="filtroActivo() === filtro.valor"
                  (click)="cambiarFiltro(filtro.valor)">
            {{ filtro.etiqueta }}
            @if (filtro.valor !== 'todas') {
              ({{ contarPorEstado(filtro.valor) }})
            }
          </button>
        }
      </div>

      <!-- LISTA DE TAREAS -->
      @if (taskService.tareasFiltradas().length > 0) {
        <div class="tasks-page__grid">
          @for (tarea of taskService.tareasFiltradas(); track tarea.id) {
            <!-- track tarea.id: Angular usa el id para identificar cada elemento.
                 Cuando la lista cambia, Angular solo actualiza los elementos
                 que realmente cambiaron, no re-renderiza toda la lista.
                 Esto es una optimización de rendimiento crítica. -->
            <app-task-card
              [tarea]="tarea"
              (toggleCompletada)="onToggleCompletada($event)"
              (eliminarTarea)="onEliminarTarea($event)">
              <!-- [tarea]="tarea": pasamos la tarea al hijo por @Input().
                   (toggleCompletada)="...": escuchamos el @Output del hijo.
                   $event es el id de la tarea (number). -->
            </app-task-card>
          }
        </div>
      } @else {
        <!-- @else: bloque alternativo cuando @if es false.
             Angular 17 soporta @if / @else if / @else nativamente. -->
        <div class="tasks-page__empty">
          <p class="tasks-page__empty-icon">📭</p>
          <p class="tasks-page__empty-texto">
            @if (filtroActivo() === 'todas') {
              No hay tareas. ¡Crea tu primera tarea!
            } @else {
              No hay tareas con estado "{{ filtroActivo() }}"
            }
          </p>
        </div>
      }
    </div>
  `,

  styles: [`
    .tasks-page {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .tasks-page__header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .tasks-page__titulo {
      font-size: 1.75rem;
      font-weight: 700;
      color: #1e293b;
      margin: 0;
    }

    .tasks-page__subtitulo {
      color: #64748b;
      margin: 0.25rem 0 0;
      font-size: 0.9rem;
    }

    .tasks-page__btn-nueva {
      background: #e94560;
      color: white;
      border: none;
      padding: 0.625rem 1.25rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s;
    }

    .tasks-page__btn-nueva:hover { background: #c73652; }

    .tasks-page__stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
    }

    .tasks-page__stat-card {
      background: white;
      border-radius: 12px;
      padding: 1rem 1.25rem;
      border: 1px solid #e2e8f0;
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .tasks-page__stat-numero {
      font-size: 1.75rem;
      font-weight: 700;
      color: #1e293b;
    }

    .tasks-page__stat-label { font-size: 0.8rem; color: #64748b; }
    .tasks-page__stat-card--pendiente .tasks-page__stat-numero { color: #d97706; }
    .tasks-page__stat-card--completada .tasks-page__stat-numero { color: #16a34a; }
    .tasks-page__stat-card--alta .tasks-page__stat-numero { color: #e94560; }

    .tasks-page__form-container {
      animation: slideDown 0.2s ease;
    }

    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .tasks-page__filtros {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    .tasks-page__filtros-label {
      font-size: 0.85rem;
      color: #64748b;
      font-weight: 600;
    }

    .tasks-page__filtro-btn {
      background: white;
      border: 1px solid #e2e8f0;
      border-radius: 20px;
      padding: 0.375rem 1rem;
      font-size: 0.8rem;
      cursor: pointer;
      color: #64748b;
      transition: all 0.15s;
    }

    .tasks-page__filtro-btn:hover { border-color: #e94560; color: #e94560; }

    .tasks-page__filtro-btn--activo {
      background: #e94560;
      border-color: #e94560;
      color: white;
    }

    .tasks-page__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1rem;
    }

    .tasks-page__empty {
      text-align: center;
      padding: 4rem 2rem;
      color: #94a3b8;
    }

    .tasks-page__empty-icon { font-size: 3rem; margin: 0; }
    .tasks-page__empty-texto { font-size: 1rem; margin: 0.5rem 0 0; }
  `]
})
export class TasksComponent {

  taskService = inject(TaskService);
  // ↑ Inyectamos el servicio. Es la misma instancia que usa el Header.
  //   Los cambios aquí se reflejan automáticamente en el Header y viceversa.

  // SIGNAL LOCAL DEL COMPONENTE
  // Este signal es local: solo existe en este componente.
  // No necesita estar en el servicio porque solo este componente lo usa.
  mostrarFormulario = signal(false);
  // ↑ signal(false): valor inicial false.
  //   Para leer: this.mostrarFormulario()
  //   Para cambiar: this.mostrarFormulario.set(true)

  // Getter para el filtro activo (delegamos al servicio)
  filtroActivo = this.taskService.filtroActivo;
  // ↑ Asignamos el signal del servicio directamente.
  //   No creamos un signal nuevo, reutilizamos el del servicio.

  // Datos estáticos para los botones de filtro
  filtros: { valor: TaskStatus | 'todas'; etiqueta: string }[] = [
    { valor: 'todas', etiqueta: 'Todas' },
    { valor: 'pendiente', etiqueta: 'Pendientes' },
    { valor: 'en-progreso', etiqueta: 'En progreso' },
    { valor: 'completada', etiqueta: 'Completadas' },
  ];

  // MANEJADORES DE EVENTOS

  toggleFormulario(): void {
    // .update() con función: invierte el valor booleano
    this.mostrarFormulario.update(v => !v);
  }

  onTareaCreada(tarea: Omit<Task, 'id' | 'fechaCreacion'>): void {
    // El hijo emitió el evento → llamamos al servicio
    this.taskService.agregarTarea(tarea);
    // Ocultamos el formulario después de crear la tarea
    this.mostrarFormulario.set(false);
  }

  onToggleCompletada(id: number): void {
    // El hijo emitió el id → llamamos al servicio
    this.taskService.toggleCompletada(id);
  }

  onEliminarTarea(id: number): void {
    this.taskService.eliminarTarea(id);
  }

  cambiarFiltro(filtro: TaskStatus | 'todas'): void {
    this.taskService.cambiarFiltro(filtro);
  }

  contarPorEstado(estado: TaskStatus | 'todas'): number {
    if (estado === 'todas') return this.taskService.totalTareas();
    return this.taskService.tasks().filter(t => t.estado === estado).length;
  }
}
