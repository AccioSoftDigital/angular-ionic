// =============================================================
// ARCHIVO: src/app/components/task-card/task-card.component.ts
// =============================================================
// Este componente muestra UNA tarea individual como una tarjeta.
// Conceptos que demuestra:
//   - @Input(): recibir datos del componente padre
//   - @Output() + EventEmitter: enviar eventos al padre
//   - Pipes personalizados en el template
//   - Binding de clases con [class.xxx]
//   - Event binding con (click)
// =============================================================

import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
// ↑ Input: decorador para recibir datos del componente padre.
//   Output: decorador para emitir eventos al componente padre.
//   EventEmitter: clase para crear y emitir eventos personalizados.

import { CommonModule } from '@angular/common';
// ↑ CommonModule incluye directivas básicas como NgClass, NgStyle, etc.
//   En Angular 17 standalone, lo importamos directamente.

import { RouterLink } from '@angular/router';
import { Task } from '../../models/task.model';
import { PrioridadPipe, TiempoRelativoPipe } from '../../pipes/prioridad.pipe';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-card',
  // ↑ Selector: <app-task-card [tarea]="item" /> en el template del padre.

  standalone: true,
  // ↑ Componente standalone: gestiona sus propias dependencias en 'imports'.

  imports: [CommonModule, RouterLink, PrioridadPipe, TiempoRelativoPipe],
  // ↑ Todo lo que usa el template HTML de este componente:
  //   CommonModule: pipes built-in (date, titlecase, etc.)
  //   RouterLink: para [routerLink]="['/tasks', tarea.id]"
  //   PrioridadPipe, TiempoRelativoPipe: nuestros pipes personalizados

  templateUrl: './task-card.component.html',
  // ↑ Archivo HTML externo con el template.
  //   Separado del .ts para mejor legibilidad y soporte de editores.
  //   Ver task-card.component.html para el HTML completo con comentarios.

  styleUrl: './task-card.component.css',
  // ↑ Archivo CSS externo con los estilos encapsulados.
  //   Los estilos SOLO afectan a este componente (View Encapsulation).
  //   Ver task-card.component.css para los estilos con comentarios.
  //
  // ============================================================
  // COMPARACIÓN: INLINE vs ARCHIVOS SEPARADOS
  // ============================================================
  // INLINE (como estaba antes):
  //   template: `<div>...</div>`,   ← HTML dentro del .ts
  //   styles: [`.clase { ... }`]    ← CSS dentro del .ts
  //
  // ARCHIVOS SEPARADOS (ahora):
  //   templateUrl: './task-card.component.html',
  //   styleUrl: './task-card.component.css',
  //
  // El resultado compilado es IDÉNTICO.
  // La diferencia es solo de organización del código fuente.
  // ============================================================
})
export class TaskCardComponent {


  // =============================================================
  // @Input(): RECIBIR DATOS DEL COMPONENTE PADRE
  // =============================================================
  // ¿QUÉ ES @Input()?
  // Es la forma en que un componente HIJO recibe datos del PADRE.
  // El padre pasa el dato en el template: <app-task-card [tarea]="miTarea" />
  // El hijo lo recibe con @Input().
  //
  // FLUJO DE DATOS EN ANGULAR:
  // Padre → Hijo: @Input()
  // Hijo → Padre: @Output() + EventEmitter
  // Componentes sin relación: Servicio compartido

  @Input({ required: true }) tarea!: Task;
  // ↑ required: true → Angular dará error si el padre no pasa este input.
  //   El '!' (non-null assertion) le dice a TypeScript que confiamos en que
  //   siempre tendrá valor (Angular lo garantiza con required: true).

  // =============================================================
  // @Output(): EMITIR EVENTOS AL COMPONENTE PADRE
  // =============================================================
  // ¿QUÉ ES @Output()?
  // Es la forma en que un componente HIJO notifica al PADRE.
  // El hijo emite un evento: this.toggleCompletada.emit(this.tarea.id)
  // El padre lo escucha: <app-task-card (toggleCompletada)="onToggle($event)" />
  //
  // EventEmitter<number>: el evento lleva un número (el id de la tarea).
  // EventEmitter<void>: el evento no lleva datos.
  // EventEmitter<Task>: el evento lleva una tarea completa.

  @Output() toggleCompletada = new EventEmitter<number>();
  @Output() eliminarTarea = new EventEmitter<number>();

  // Inyectamos el servicio para poder llamar a sus métodos
  private taskService = inject(TaskService);
  // ↑ 'private' porque solo se usa dentro de esta clase, no en el template.

  // =============================================================
  // MÉTODOS DEL COMPONENTE
  // =============================================================

  onToggle(): void {
    // Emitimos el evento con el id de la tarea.
    // El componente padre decide qué hacer con este evento.
    this.toggleCompletada.emit(this.tarea.id);
  }

  onEliminar(): void {
    // Confirmación antes de eliminar (buena UX)
    if (confirm(`¿Eliminar "${this.tarea.titulo}"?`)) {
      this.eliminarTarea.emit(this.tarea.id);
    }
  }

  estaVencida(): boolean {
    // Método que calcula si la tarea está vencida.
    // Lo usamos en el template: [class.xxx]="estaVencida()"
    // ¿Por qué un método y no una propiedad?
    // Porque depende de la fecha actual, que cambia con el tiempo.
    if (!this.tarea.fechaVencimiento || this.tarea.completada) return false;
    return new Date() > this.tarea.fechaVencimiento;
  }
}
