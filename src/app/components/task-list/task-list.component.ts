// =============================================================
// ARCHIVO: src/app/components/task-list/task-list.component.ts
// =============================================================
// ¿QUÉ HACE ESTE COMPONENTE?
// Recibe un array de tareas y las renderiza como una lista de TaskCards.
// También muestra el EmptyState si no hay tareas.
//
// PATRÓN: Componente "Contenedor de Lista"
// Este componente es el intermediario entre:
//   - TasksPage (que tiene el estado y la lógica)
//   - TaskCard (que muestra una sola tarea)
//
// FLUJO DE DATOS:
//   TasksPage → [tareas] → TaskListComponent → [tarea] → TaskCardComponent
//   TasksPage ← (acción) ← TaskListComponent ← (acción) ← TaskCardComponent
//
// ¿POR QUÉ NO PONER EL @for DIRECTAMENTE EN TasksPage?
// Porque si mañana necesitas mostrar la lista en otro lugar (ej: sidebar),
// solo usas <app-task-list [tareas]="misTareas" /> y listo.
// =============================================================

import { Component, Input, Output, EventEmitter } from '@angular/core';
// ↑ Component, Input: ya los conocemos.
// ↑ Output: decorador para emitir eventos al componente padre.
// ↑ EventEmitter: clase que permite emitir eventos tipados.

import { Task } from '../../models/task.model';
// ↑ Importamos el tipo Task para tipar el @Input.
//   Sin esto, TypeScript no sabría qué forma tienen los objetos del array.

import { TaskCardComponent } from '../task-card/task-card.component';
// ↑ Necesitamos importar TaskCard para usarlo en el template.
//   En standalone components, cada componente declara sus propias dependencias.

import { EmptyStateComponent } from '../empty-state/empty-state.component';
// ↑ Para mostrar el estado vacío cuando no hay tareas.

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    TaskCardComponent,
    // ↑ Permite usar <app-task-card> en el template de este componente.
    EmptyStateComponent,
    // ↑ Permite usar <app-empty-state> en el template.
  ],

  template: `
    <!-- RENDERIZADO CONDICIONAL con @if (nueva sintaxis Angular 17) -->
    @if (tareas.length === 0) {
      <!--
        ¿QUÉ ES @if?
        La nueva sintaxis de control de flujo de Angular 17.
        Antes se usaba: *ngIf="condicion"
        Ahora: @if (condicion) { ... }
        
        Ventajas de la nueva sintaxis:
        1. Más legible (parece JavaScript real)
        2. No necesita importar NgIf
        3. Mejor rendimiento (compilado de forma diferente)
        4. Soporta @else y @else if nativamente
      -->
      <app-empty-state
        [icono]="iconoVacio"
        [titulo]="tituloVacio"
        [mensaje]="mensajeVacio"
      />
      <!--
        ↑ Pasamos los @Input del EmptyState con binding:
        [icono]="iconoVacio" → el valor de iconoVacio (variable de esta clase)
        "icono"="📭"         → string literal (sin corchetes)
        
        Regla: [propiedad]="expresión" para valores dinámicos
               propiedad="texto"       para strings literales
      -->
    } @else {
      <!--
        @else: se ejecuta cuando la condición del @if es falsa.
        Equivalente a: <ng-template #sinTareas>...</ng-template>
        Pero mucho más legible.
      -->
      <div class="task-list">
        @for (tarea of tareas; track tarea.id) {
          <!--
            ¿QUÉ ES @for?
            La nueva sintaxis para iterar arrays en Angular 17.
            Antes: *ngFor="let tarea of tareas; trackBy: trackById"
            Ahora: @for (tarea of tareas; track tarea.id) { ... }
            
            ¿QUÉ ES 'track'?
            Angular necesita saber cómo identificar cada elemento del array.
            'track tarea.id' le dice: "usa el id para identificar cada tarea".
            
            ¿POR QUÉ ES IMPORTANTE?
            Sin track, Angular re-renderiza TODOS los elementos al cambiar el array.
            Con track, Angular solo re-renderiza los elementos que cambiaron.
            → Mejor rendimiento, especialmente con listas grandes.
            
            ¿QUÉ PASA SI NO TENGO ID?
            Puedes usar: track $index (el índice del array)
            Pero es menos eficiente porque el índice cambia al reordenar.
          -->
          <app-task-card
            [tarea]="tarea"
            (toggleCompletada)="onToggleCompletada($event)"
            (eliminar)="onEliminar($event)"
            (editar)="onEditar($event)"
          />
          <!--
            ↑ Comunicación padre-hijo:
            [tarea]="tarea"                    → @Input: pasamos la tarea al card
            (toggleCompletada)="on...($event)" → @Output: escuchamos el evento
            
            $event: contiene el valor emitido por el EventEmitter del hijo.
            Si el hijo emite: this.toggleCompletada.emit(this.tarea.id)
            Entonces $event === this.tarea.id (un número)
          -->
        } @empty {
          <!--
            @empty: se ejecuta si el array está vacío.
            Es un shortcut de @for que evita el @if exterior.
            Aquí lo tenemos como fallback adicional.
          -->
          <app-empty-state titulo="Lista vacía" />
        }
      </div>
    }
  `,

  styles: [`
    .task-list {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      /* gap: espacio entre cada TaskCard */
    }
  `]
})
export class TaskListComponent {

  // ==========================================
  // INPUTS: datos que recibimos del padre
  // ==========================================

  @Input({ required: true }) tareas: Task[] = [];
  // ↑ required: true → Angular dará un error si el padre no pasa este @Input.
  //   Es como decir "este @Input es obligatorio".
  //   Task[] → array de objetos Task (tipado con nuestra interfaz).
  //   [] → valor por defecto (array vacío, evita errores si llega undefined).

  @Input() iconoVacio: string = '📋';
  // ↑ Icono para el EmptyState. El padre puede personalizarlo.
  //   Ejemplo: si estamos filtrando y no hay resultados → '🔍'

  @Input() tituloVacio: string = 'No hay tareas';
  // ↑ Título del EmptyState personalizable.

  @Input() mensajeVacio: string = 'Crea tu primera tarea para empezar.';
  // ↑ Mensaje del EmptyState personalizable.

  // ==========================================
  // OUTPUTS: eventos que enviamos al padre
  // ==========================================

  @Output() toggleCompletada = new EventEmitter<number>();
  // ↑ @Output(): propiedad que emite eventos al componente padre.
  //   EventEmitter<number>: emite un número (el id de la tarea).
  //   El padre escucha con: (toggleCompletada)="miMetodo($event)"
  //   $event será el número que emitimos.

  @Output() eliminar = new EventEmitter<number>();
  // ↑ Emite el id de la tarea a eliminar.

  @Output() editar = new EventEmitter<Task>();
  // ↑ Emite el objeto Task completo para editar.
  //   EventEmitter<Task>: el tipo genérico define qué se emite.

  // ==========================================
  // MÉTODOS: reenvían eventos del hijo al padre
  // ==========================================

  onToggleCompletada(id: number): void {
    // ↑ Cuando TaskCard emite 'toggleCompletada', este método se llama.
    //   Simplemente reenvía el evento hacia arriba (al padre de TaskList).
    //   Este patrón se llama "event bubbling manual".
    this.toggleCompletada.emit(id);
    // ↑ .emit(valor): dispara el evento con el valor dado.
    //   El padre que escucha (toggleCompletada)="handler($event)" recibirá 'id'.
  }

  onEliminar(id: number): void {
    this.eliminar.emit(id);
    // ↑ Mismo patrón: recibe del hijo, reenvía al padre.
  }

  onEditar(tarea: Task): void {
    this.editar.emit(tarea);
    // ↑ Aquí emitimos el objeto Task completo, no solo el id.
    //   El padre necesita todos los datos para rellenar el formulario de edición.
  }

  // PREGUNTA FRECUENTE: ¿Por qué no llamar directamente al servicio desde aquí?
  // Porque TaskList es un componente PRESENTACIONAL.
  // No sabe nada del estado global ni de los servicios.
  // Solo muestra datos y comunica eventos.
  // La lógica de negocio (llamar al servicio) es responsabilidad del padre (TasksPage).
  // Esto hace el componente más reutilizable y testeable.
}
