// =============================================================
// ARCHIVO: src/app/pages/task-detail/task-detail.component.ts
// =============================================================
// ¿QUÉ ES UNA PÁGINA EN ANGULAR?
// Una "página" es un componente que se renderiza cuando el usuario
// navega a una ruta específica. En este caso: /tasks/:id
//
// DIFERENCIA ENTRE COMPONENTE Y PÁGINA:
// - Componente (components/): reutilizable, recibe datos por @Input
// - Página (pages/): asociada a una ruta, lee datos de la URL y servicios
//
// CONCEPTOS QUE DEMUESTRA ESTE ARCHIVO:
// 1. ActivatedRoute: leer parámetros de la URL (/tasks/:id → id = 1, 2, 3...)
// 2. Router: navegación programática (router.navigate(['/tasks']))
// 3. computed(): signal derivado que busca la tarea por id
// 4. El operador '!' (non-null assertion): cuando sabemos que el valor existe
// 5. Pipes en el template: | prioridad, | tiempoRelativo, | date
// =============================================================

import { Component, inject, computed } from '@angular/core';
// ↑ Component: decorador para definir el componente.
// ↑ inject: función para inyectar servicios (alternativa al constructor).
// ↑ computed: crea un signal derivado que se recalcula automáticamente.

import { ActivatedRoute, Router, RouterLink } from '@angular/router';
// ↑ ActivatedRoute: servicio que representa la ruta actualmente activa.
//   Nos da acceso a: parámetros (:id), query params (?filtro=alta), datos, etc.
// ↑ Router: servicio para navegar programáticamente desde TypeScript.
// ↑ RouterLink: directiva para crear enlaces de navegación en el template.

import { CommonModule } from '@angular/common';
// ↑ CommonModule incluye pipes built-in: DatePipe, TitleCasePipe, etc.

import { TaskService } from '../../services/task.service';
// ↑ Nuestro servicio de tareas. Tiene el array de tareas como Signal.

import { PrioridadPipe, TiempoRelativoPipe } from '../../pipes/prioridad.pipe';
// ↑ Nuestros pipes personalizados para formatear datos en el template.

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, PrioridadPipe, TiempoRelativoPipe],
  template: `
    <div class="task-detail">
      <div class="task-detail__nav">
        <a routerLink="/tasks" class="task-detail__back">
          ← Volver a tareas
        </a>
      </div>

      @if (tarea()) {
        <!-- tarea() llama al computed signal. Si hay tarea, mostramos el detalle. -->
        <div class="task-detail__card">
          <div class="task-detail__header">
            <div class="task-detail__badges">
              <span class="task-detail__badge task-detail__badge--prioridad">
                {{ tarea()!.prioridad | prioridad }}
              </span>
              <span class="task-detail__badge task-detail__badge--estado">
                {{ tarea()!.estado }}
              </span>
            </div>
            <div class="task-detail__acciones">
              <button (click)="toggleCompletada()" class="task-detail__btn">
                {{ tarea()!.completada ? '↩️ Marcar pendiente' : '✅ Completar' }}
              </button>
              <button (click)="eliminar()" class="task-detail__btn task-detail__btn--danger">
                🗑️ Eliminar
              </button>
            </div>
          </div>

          <h1 class="task-detail__titulo"
              [class.task-detail__titulo--completada]="tarea()!.completada">
            {{ tarea()!.titulo }}
          </h1>

          <p class="task-detail__descripcion">
            {{ tarea()!.descripcion || 'Sin descripción' }}
          </p>

          <div class="task-detail__meta">
            <div class="task-detail__meta-item">
              <span class="task-detail__meta-label">Creada</span>
              <span>{{ tarea()!.fechaCreacion | tiempoRelativo }}</span>
            </div>
            @if (tarea()!.fechaVencimiento) {
              <div class="task-detail__meta-item">
                <span class="task-detail__meta-label">Vence</span>
                <span>{{ tarea()!.fechaVencimiento | date:'dd/MM/yyyy' }}</span>
              </div>
            }
          </div>

          @if (tarea()!.etiquetas.length > 0) {
            <div class="task-detail__etiquetas">
              @for (etiqueta of tarea()!.etiquetas; track etiqueta) {
                <span class="task-detail__etiqueta">#{{ etiqueta }}</span>
              }
            </div>
          }
        </div>
      } @else {
        <div class="task-detail__not-found">
          <p>❌ Tarea no encontrada</p>
          <a routerLink="/tasks">Volver a la lista</a>
        </div>
      }
    </div>
  `,
  styles: [`
    .task-detail {
      max-width: 700px;
      margin: 0 auto;
      padding: 2rem;
    }

    .task-detail__back {
      color: #64748b;
      text-decoration: none;
      font-size: 0.9rem;
      display: inline-block;
      margin-bottom: 1.5rem;
    }

    .task-detail__back:hover { color: #e94560; }

    .task-detail__card {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      border: 1px solid #e2e8f0;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .task-detail__header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .task-detail__badges { display: flex; gap: 0.5rem; }

    .task-detail__badge {
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 600;
    }

    .task-detail__badge--prioridad { background: #fef3c7; color: #d97706; }
    .task-detail__badge--estado { background: #eff6ff; color: #3b82f6; }

    .task-detail__acciones { display: flex; gap: 0.5rem; }

    .task-detail__btn {
      padding: 0.5rem 1rem;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      background: white;
      cursor: pointer;
      font-size: 0.85rem;
      transition: all 0.15s;
    }

    .task-detail__btn:hover { background: #f8fafc; }
    .task-detail__btn--danger:hover { background: #fee2e2; border-color: #fca5a5; }

    .task-detail__titulo {
      font-size: 1.75rem;
      font-weight: 700;
      color: #1e293b;
      margin: 0;
    }

    .task-detail__titulo--completada {
      text-decoration: line-through;
      color: #94a3b8;
    }

    .task-detail__descripcion {
      color: #475569;
      line-height: 1.7;
      margin: 0;
    }

    .task-detail__meta {
      display: flex;
      gap: 2rem;
      padding: 1rem;
      background: #f8fafc;
      border-radius: 8px;
    }

    .task-detail__meta-item { display: flex; flex-direction: column; gap: 0.25rem; }
    .task-detail__meta-label { font-size: 0.75rem; color: #94a3b8; font-weight: 600; text-transform: uppercase; }

    .task-detail__etiquetas { display: flex; flex-wrap: wrap; gap: 0.5rem; }

    .task-detail__etiqueta {
      background: #eff6ff;
      color: #3b82f6;
      padding: 4px 12px;
      border-radius: 6px;
      font-size: 0.8rem;
    }

    .task-detail__not-found {
      text-align: center;
      padding: 4rem;
      color: #94a3b8;
    }
  `]
})
export class TaskDetailComponent {

  // ==========================================
  // INYECCIÓN DE DEPENDENCIAS
  // ==========================================

  private route = inject(ActivatedRoute);
  // ↑ ActivatedRoute: servicio que da acceso a la ruta activa.
  //   Nos permite leer los parámetros de la URL: /tasks/:id → params['id']
  //
  //   FORMAS DE LEER PARÁMETROS:
  //   1. route.snapshot.params['id']  → valor en el momento de cargar (estático)
  //   2. route.params.subscribe(...)  → observable, se actualiza si cambia la URL
  //   3. @Input() id: string          → si withComponentInputBinding() está activo

  private router = inject(Router);
  // ↑ Router: servicio para navegación programática.
  //   Métodos principales:
  //   router.navigate(['/tasks'])          → navega a /tasks
  //   router.navigate(['/tasks', id])      → navega a /tasks/1
  //   router.navigateByUrl('/tasks?filtro=alta')  → URL completa

  private taskService = inject(TaskService);
  // ↑ Servicio de tareas. Contiene el array de tareas como Signal.

  // ==========================================
  // COMPUTED SIGNAL
  // ==========================================

  tarea = computed(() => {
    // ↑ computed(): crea un signal derivado.
    //   Se recalcula automáticamente cuando cambian los signals que lee.
    //   En este caso: taskService.tasks() (si se elimina/modifica una tarea).
    //
    //   ¿Por qué computed y no una propiedad normal?
    //   Si usáramos: tarea = this.taskService.tasks().find(...)
    //   → Se calcularía una vez al crear el componente y nunca más.
    //   Con computed() → se recalcula si el array de tareas cambia.

    const id = Number(this.route.snapshot.params['id']);
    // ↑ route.snapshot.params['id']: el parámetro :id de la URL como string.
    //   URL: /tasks/42 → params['id'] = '42' (string)
    //   Number('42') = 42 (número)
    //   Number('abc') = NaN (no es un número válido)
    //
    //   ¿Por qué convertir a número?
    //   En el modelo, Task.id es number.
    //   Si comparamos '42' === 42, el resultado es false (tipos diferentes).
    //   Con Number(), comparamos 42 === 42 → true.

    return this.taskService.tasks().find(t => t.id === id);
    // ↑ Array.find(): devuelve el primer elemento que cumple la condición.
    //   Si ninguno cumple → devuelve undefined.
    //   El tipo de retorno es: Task | undefined
    //
    //   En el template, el @if (tarea()) maneja el caso undefined:
    //   - Si tarea() es un objeto Task → @if es true → mostramos el detalle
    //   - Si tarea() es undefined → @if es false → mostramos "no encontrada"
  });

  // ==========================================
  // MÉTODOS
  // ==========================================

  toggleCompletada(): void {
    // Comprobamos que la tarea existe antes de actuar
    if (this.tarea()) {
      this.taskService.toggleCompletada(this.tarea()!.id);
      // ↑ El '!' (non-null assertion) le dice a TypeScript que confiamos
      //   en que tarea() no es undefined aquí.
      //   Es seguro porque acabamos de comprobar con if (this.tarea()).
    }
  }

  eliminar(): void {
    if (this.tarea() && confirm(`¿Eliminar "${this.tarea()!.titulo}"?`)) {
      // ↑ confirm(): muestra un diálogo nativo del navegador.
      //   Devuelve true si el usuario hace clic en "Aceptar".
      //   En producción, se reemplazaría por un modal personalizado.

      this.taskService.eliminarTarea(this.tarea()!.id);

      this.router.navigate(['/tasks']);
      // ↑ Navegación programática después de eliminar.
      //   Si no navegamos, el usuario se quedaría en /tasks/42
      //   pero la tarea ya no existiría → mostraría "Tarea no encontrada".
      //   Mejor experiencia: redirigir automáticamente a la lista.
      //
      //   router.navigate(['/tasks']) vs routerLink="/tasks":
      //   - routerLink: en el template HTML (declarativo)
      //   - router.navigate: en TypeScript (imperativo, para lógica)
    }
  }
}
