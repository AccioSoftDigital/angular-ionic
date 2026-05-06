// =============================================================
// ARCHIVO: src/app/app.component.ts
// =============================================================
// El AppComponent es el COMPONENTE RAÍZ de la aplicación.
// Es el primero en cargarse y contiene el layout principal.
//
// ¿QUÉ ES EL COMPONENTE RAÍZ?
// Es el componente que Angular monta en el index.html:
//   <app-root></app-root>  ← esto en index.html
//   selector: 'app-root'  ← esto en AppComponent
// Todo lo demás se renderiza DENTRO de app-root.
// =============================================================

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// ↑ RouterOutlet: directiva que marca DÓNDE se renderizan las páginas.
//   Cuando navegas a /tasks, Angular renderiza TasksComponent en <router-outlet>.
//   Cuando navegas a /, renderiza HomeComponent.

import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  // ↑ Importamos RouterOutlet para el routing y HeaderComponent para el layout.

  template: `
    <!-- LAYOUT PRINCIPAL DE LA APLICACIÓN -->

    <app-header />
    <!-- ↑ El header aparece en TODAS las páginas.
         Está fuera del router-outlet, así no se re-renderiza al navegar. -->

    <main class="main-content">
      <router-outlet />
      <!-- ↑ RouterOutlet: aquí Angular renderiza el componente de la ruta activa.
           Cuando el usuario navega, solo cambia el contenido dentro de este outlet.
           El header (fuera del outlet) permanece igual → esto es una SPA.
           
           SPA = Single Page Application:
           - Solo se carga el HTML una vez
           - La navegación cambia el contenido sin recargar la página
           - Más rápido y fluido que las webs tradicionales -->
    </main>
  `,
  styles: [`
    /* Estilos globales del layout */
    :host {
      /* :host hace referencia al elemento del componente (<app-root>).
         Equivale a escribir 'app-root { ... }' en CSS global. */
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: #f8fafc;
    }

    .main-content {
      flex: 1;
      /* flex: 1 hace que el main ocupe todo el espacio disponible.
         Esto empuja el footer (si lo hubiera) hacia abajo. */
    }
  `]
})
export class AppComponent {
  // El AppComponent es muy simple: solo define el layout.
  // La lógica está en los componentes de página y en los servicios.
  title = 'TaskMaster — Angular 17 Demo';
}
