// =============================================================
// ARCHIVO: src/app/components/empty-state/empty-state.component.ts
// =============================================================
// ¿QUÉ ES UN "EMPTY STATE"?
// Es el estado vacío: lo que se muestra cuando no hay datos.
// Ejemplo: "No tienes tareas todavía. ¡Crea la primera!"
//
// ¿POR QUÉ HACERLO UN COMPONENTE SEPARADO?
// 1. REUTILIZACIÓN: podemos usarlo en cualquier lista vacía de la app.
// 2. CONSISTENCIA: todas las pantallas vacías tienen el mismo diseño.
// 3. PERSONALIZACIÓN: cada uso puede tener su propio mensaje e icono.
//
// CONCEPTO CLAVE: Componente "Presentacional" (Dumb Component)
// Este componente NO tiene lógica propia.
// Solo recibe datos (@Input) y los muestra.
// No llama a servicios, no modifica estado.
// Esto lo hace muy fácil de testear y reutilizar.
// =============================================================

import { Component, Input } from '@angular/core';
// ↑ Component: decorador que convierte una clase en componente Angular.
// ↑ Input: decorador que permite recibir datos del componente padre.

@Component({
  selector: 'app-empty-state',
  // ↑ Cómo se usa en el HTML del componente padre:
  //   <app-empty-state mensaje="No hay tareas" icono="📝" />
  //   Convención: siempre empieza con 'app-' para evitar conflictos con HTML nativo.

  standalone: true,
  // ↑ Standalone = true: este componente NO pertenece a ningún NgModule.
  //   Es autosuficiente: gestiona sus propias dependencias en 'imports'.
  //   Angular 17 recomienda siempre standalone: true.
  //   Antes de Angular 14, todos los componentes necesitaban estar en un NgModule.

  imports: [],
  // ↑ Este componente no usa otros componentes ni directivas,
  //   por eso imports está vacío.
  //   Si usáramos RouterLink, pondríamos: imports: [RouterLink]

  template: `
    <!-- ¿QUÉ ES UN TEMPLATE INLINE?
         En lugar de un archivo .html separado, el HTML está aquí mismo.
         Para componentes pequeños, es más cómodo tenerlo todo junto.
         Para componentes grandes, es mejor usar templateUrl: './mi.component.html'
    -->

    <div class="empty-state">
      <!-- El icono viene del componente padre por @Input() -->
      <div class="empty-icon">{{ icono }}</div>

      <!-- El título también viene del padre -->
      <h3 class="empty-titulo">{{ titulo }}</h3>

      <!-- El mensaje descriptivo -->
      <p class="empty-mensaje">{{ mensaje }}</p>

      <!-- Slot para contenido adicional (botón de acción, etc.) -->
      <!-- ng-content: proyección de contenido (como "slot" en Web Components) -->
      <ng-content />
      <!--
        ¿QUÉ ES ng-content?
        Permite que el componente padre inyecte HTML dentro de este componente.
        
        Uso en el padre:
        <app-empty-state titulo="Sin tareas" mensaje="Crea la primera">
          <button (click)="crearTarea()">+ Nueva tarea</button>
        </app-empty-state>
        
        El <button> del padre se renderiza donde está <ng-content />.
        Esto hace el componente mucho más flexible.
      -->
    </div>
  `,

  styles: [`
    /* Estilos ENCAPSULADOS: solo afectan a este componente */
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 3rem 2rem;
      text-align: center;
      gap: 0.75rem;
    }

    .empty-icon {
      font-size: 3.5rem;
      line-height: 1;
      margin-bottom: 0.5rem;
      /* El icono es un emoji pasado por @Input — no necesitamos imágenes */
    }

    .empty-titulo {
      font-size: 1.25rem;
      font-weight: 600;
      color: #1e293b;
      margin: 0;
    }

    .empty-mensaje {
      font-size: 0.95rem;
      color: #64748b;
      margin: 0;
      max-width: 320px;
      line-height: 1.6;
    }
  `]
})
export class EmptyStateComponent {
  // ↑ La clase del componente. En componentes presentacionales,
  //   solo hay @Input() y a veces @Output().

  @Input() icono: string = '📭';
  // ↑ @Input(): propiedad que el componente padre puede pasar.
  //   '📭' es el valor por defecto si el padre no pasa nada.
  //   Uso: <app-empty-state icono="🔍" />

  @Input() titulo: string = 'Sin resultados';
  // ↑ Otro @Input con valor por defecto.
  //   Si el padre no pasa 'titulo', se muestra 'Sin resultados'.

  @Input() mensaje: string = 'No hay elementos para mostrar.';
  // ↑ El mensaje descriptivo. También tiene valor por defecto.

  // ¿POR QUÉ VALORES POR DEFECTO?
  // Hace el componente más fácil de usar: puedes usarlo con
  // <app-empty-state /> sin pasar nada y ya funciona.
  // Solo personalizas lo que necesitas.

  // NOTA: Este componente NO tiene constructor ni métodos.
  // Es puro @Input → template. Eso es un componente presentacional perfecto.
}
