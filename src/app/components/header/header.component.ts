// =============================================================
// ARCHIVO: src/app/components/header/header.component.ts
// =============================================================
//
// ╔══════════════════════════════════════════════════════════╗
// ║  COMPONENTE CON ARCHIVOS SEPARADOS vs INLINE             ║
// ╠══════════════════════════════════════════════════════════╣
// ║  FORMA 1 — TODO EN UN ARCHIVO (inline):                  ║
// ║    @Component({                                          ║
// ║      template: `<h1>Hola</h1>`,   ← HTML aquí           ║
// ║      styles: [`.h1 { color: red }`] ← CSS aquí          ║
// ║    })                                                    ║
// ║                                                          ║
// ║  FORMA 2 — ARCHIVOS SEPARADOS (este componente):         ║
// ║    @Component({                                          ║
// ║      templateUrl: './header.component.html', ← .html  ║
// ║      styleUrl:    './header.component.css',  ← .css   ║
// ║    })                                                    ║
// ╠══════════════════════════════════════════════════════════╣
// ║  ¿CUÁNDO USAR CADA UNO?                                  ║
// ║                                                          ║
// ║  INLINE (template/styles):                               ║
// ║  ✓ Componentes pequeños (< 20 líneas de HTML)            ║
// ║  ✓ Prototipado rápido                                    ║
// ║  ✗ Difícil de leer cuando crece                          ║
// ║  ✗ Sin autocompletado HTML/CSS en algunos editores       ║
// ║                                                          ║
// ║  ARCHIVOS SEPARADOS (templateUrl/styleUrl):              ║
// ║  ✓ Componentes medianos o grandes                        ║
// ║  ✓ Mejor soporte de editores (HTML/CSS con IntelliSense) ║
// ║  ✓ Separación clara de responsabilidades                 ║
// ║  ✓ Más fácil de revisar en Pull Requests                 ║
// ║  ✓ Estándar en proyectos profesionales                   ║
// ╚══════════════════════════════════════════════════════════╝
//
// ESTRUCTURA DE ARCHIVOS DE ESTE COMPONENTE:
//   header/
//   ├── header.component.ts    ← ESTE ARCHIVO: lógica TypeScript
//   ├── header.component.html  ← Template HTML (ver ese archivo)
//   └── header.component.css   ← Estilos CSS encapsulados (ver ese archivo)
//
// Los 3 archivos juntos forman UN componente Angular.
// Angular los une en tiempo de compilación gracias a templateUrl y styleUrl.
// =============================================================

import { Component, inject } from '@angular/core';
// ↑ Component: decorador que transforma una clase TypeScript en componente Angular.
//   inject: función moderna para inyectar servicios (Angular 14+).

import { RouterLink, RouterLinkActive } from '@angular/router';
// ↑ RouterLink: directiva para crear enlaces de navegación SPA (sin recargar página).
//   RouterLinkActive: añade una clase CSS cuando la ruta coincide con el enlace.
//   Ambas son standalone → se importan directamente, sin necesidad de NgModule.

import { TaskService } from '../../services/task.service';
// ↑ Importamos el servicio para acceder a las estadísticas de tareas.
//   La ruta '../../' sube dos niveles: components/header → components → app

@Component({
  selector: 'app-header',
  // ↑ SELECTOR: cómo se usa este componente en otros templates.
  //   <app-header /> en cualquier HTML → Angular renderiza este componente.
  //
  //   Convención de nomenclatura:
  //   - Prefijo 'app-' para componentes propios (evita conflictos con HTML nativo)
  //   - Kebab-case: palabras separadas por guión (app-task-card, app-header)
  //   - El prefijo se configura en angular.json → "prefix": "app"

  standalone: true,
  // ↑ STANDALONE COMPONENT (Angular 14+, estándar en Angular 17):
  //   - NO necesita estar declarado en ningún NgModule
  //   - Gestiona sus propias dependencias en el array 'imports'
  //   - Es la forma moderna y recomendada de crear componentes
  //
  //   Antes de standalone (Angular < 14), había que declarar cada
  //   componente en un NgModule y los NgModules importaban otros NgModules.
  //   Era más verboso y confuso. Standalone simplifica todo esto.

  imports: [RouterLink, RouterLinkActive],
  // ↑ IMPORTS: todo lo que usa el template HTML de este componente.
  //   - RouterLink: para los atributos routerLink="..."
  //   - RouterLinkActive: para los atributos routerLinkActive="..."
  //
  //   ¿Por qué hay que importarlos explícitamente?
  //   Angular es modular. Nada está disponible "por defecto" en el template.
  //   Si usas algo en el HTML, debes declararlo aquí.
  //   Si olvidas importar algo → error de compilación (TypeScript te avisa).

  templateUrl: './header.component.html',
  // ↑ TEMPLATEURL: ruta al archivo HTML externo.
  //   './' significa "en la misma carpeta que este archivo .ts".
  //   Angular carga este HTML en TIEMPO DE COMPILACIÓN (no en runtime).
  //   El resultado final es JavaScript optimizado, no HTML separado.
  //
  //   ALTERNATIVA INLINE (para componentes pequeños):
  //   template: `<header>...</header>`
  //   Con backticks (template literals de JavaScript).
  //
  //   REGLA GENERAL:
  //   < 15 líneas de HTML → template inline
  //   > 15 líneas de HTML → templateUrl con archivo separado

  styleUrl: './header.component.css',
  // ↑ STYLEURL: ruta al archivo CSS externo.
  //   Nota: 'styleUrl' (singular) es Angular 17+.
  //   En versiones anteriores era 'styleUrls' (plural, array):
  //     styleUrls: ['./header.component.css']
  //
  //   ALTERNATIVA INLINE:
  //   styles: [`.header { background: black; }`]
  //
  //   ENCAPSULACIÓN DE ESTILOS (View Encapsulation):
  //   Los estilos de este archivo SOLO afectan a este componente.
  //   Angular añade un atributo único (_ngcontent-xxx) a cada elemento.
  //   La clase .header aquí NO colisiona con .header en otro componente.
  //   Esto es una característica clave de Angular: CSS sin conflictos globales.
})
export class HeaderComponent {
  // =============================================================
  // INYECCIÓN DE DEPENDENCIAS
  // =============================================================
  //
  // ¿QUÉ ES LA INYECCIÓN DE DEPENDENCIAS (DI)?
  // Es un patrón de diseño donde los objetos NO crean sus dependencias,
  // sino que las RECIBEN desde fuera (Angular las crea y gestiona).
  //
  // SIN DI (acoplamiento fuerte — malo):
  //   taskService = new TaskService(); // Cada componente crea su propia instancia
  //
  // CON DI (desacoplado — bueno):
  //   taskService = inject(TaskService); // Angular gestiona la instancia
  //
  // VENTAJAS DE DI:
  // 1. Singleton: todos los componentes comparten la MISMA instancia del servicio
  //    → todos ven los mismos datos en tiempo real
  // 2. Testeable: en tests, podemos inyectar una versión "falsa" del servicio
  // 3. Desacoplado: el componente no sabe CÓMO se crea el servicio
  //
  // FORMAS DE INYECTAR EN ANGULAR:
  //
  // FORMA 1 — inject() (Angular 14+, recomendada):
  taskService = inject(TaskService);
  // ↑ Angular busca la instancia de TaskService en el árbol de inyectores.
  //   Como TaskService tiene 'providedIn: root', hay UNA sola instancia
  //   para toda la aplicación (patrón Singleton).
  //
  //   No ponemos 'private' porque el template HTML accede a esta propiedad.
  //   En Angular, el template puede acceder a propiedades PÚBLICAS de la clase.
  //
  // FORMA 2 — Constructor (Angular clásico, aún válida):
  // constructor(public taskService: TaskService) {}
  //
  // Ambas formas son equivalentes. inject() es más moderna y flexible
  // porque puede usarse fuera del constructor (en funciones, guards, etc.)
}
