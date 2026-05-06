// =============================================================
// ARCHIVO: src/app/pages/ejercicios/ejercicios.component.ts
//
// Componente de ejercicios prácticos para la clase de Angular.
// Contiene 20 bloques de ejercicios, uno por cada sección del
// manual, con código de partida y solución desplegable.
//
// NOTA TÉCNICA: Los bloques de código se almacenan como
// propiedades string del componente para evitar que Angular
// los interprete como expresiones del template.
// =============================================================

import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

// ── Interfaz para un ejercicio individual ────────────────────
interface Ejercicio {
  id: number;
  titulo: string;
  descripcion: string;
  objetivo: string;
  tiempo: string;       // tiempo estimado
  dificultad: 'Básico' | 'Intermedio' | 'Avanzado';
  pistas: string[];
  codigoPartida: string;
  solucion: string;
  archivoDestino: string;  // qué archivo modificar en el proyecto
}

// ── Interfaz para una sección de ejercicios ──────────────────
interface SeccionEjercicios {
  id: number;
  icono: string;
  titulo: string;
  descripcion: string;
  ejercicios: Ejercicio[];
}

@Component({
  selector: 'app-ejercicios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ejercicios.component.html',
  styleUrl: './ejercicios.component.css'
})
export class EjerciciosComponent {

  // ── Estado: qué sección está activa en el índice ────────────
  seccionActiva = signal(1);

  // ── Estado: qué soluciones están desplegadas ────────────────
  // Usamos un Set para guardar los IDs de ejercicios con solución visible
  solucionesVisibles = signal<Set<string>>(new Set());

  // ── Método: cambiar sección activa ──────────────────────────
  irA(id: number): void {
    this.seccionActiva.set(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ── Método: mostrar/ocultar solución ────────────────────────
  toggleSolucion(key: string): void {
    this.solucionesVisibles.update(set => {
      const nuevo = new Set(set);
      if (nuevo.has(key)) {
        nuevo.delete(key);
      } else {
        nuevo.add(key);
      }
      return nuevo;
    });
  }

  // ── Método: comprobar si una solución está visible ──────────
  estaVisible(key: string): boolean {
    return this.solucionesVisibles().has(key);
  }

  // ── Getter: sección actualmente visible ─────────────────────
  get seccionVisual(): SeccionEjercicios | undefined {
    return this.secciones.find(s => s.id === this.seccionActiva());
  }

  // ── Getter: progreso (%) ─────────────────────────────────────
  get progreso(): number {
    return Math.round((this.seccionActiva() / this.secciones.length) * 100);
  }

  // =============================================================
  // DATOS: Las 20 secciones con sus ejercicios
  // =============================================================

  readonly secciones: SeccionEjercicios[] = [

    // ── 1. ESTRUCTURA DEL PROYECTO ──────────────────────────────
    {
      id: 1, icono: '🗂️',
      titulo: 'Estructura del Proyecto',
      descripcion: 'Aprende a orientarte en un proyecto Angular y a entender para qué sirve cada archivo de configuración.',
      ejercicios: [
        {
          id: 1, titulo: 'Explorar angular.json',
          descripcion: 'Localiza en el angular.json del proyecto los campos más importantes y responde las preguntas.',
          objetivo: 'Entender la estructura de angular.json y qué controla cada campo.',
          tiempo: '10 min', dificultad: 'Básico',
          archivoDestino: 'angular.json',
          pistas: [
            'Busca la clave "outputPath" dentro de "build" → ahí se genera el bundle.',
            'La clave "assets" define qué archivos se copian tal cual al bundle.',
            '"styles" es donde registras hojas de estilo globales.',
          ],
          codigoPartida: `// Abre angular.json y responde:
// 1. ¿Dónde se genera el bundle de producción? (outputPath)
// 2. ¿Qué archivo de estilos globales está registrado?
// 3. ¿Qué hace la opción "sourceMap: true"?
// 4. ¿Qué diferencia hay entre "development" y "production"?
// 5. ¿Para qué sirve "budgets"?`,
          solucion: `// RESPUESTAS:
// 1. outputPath: "dist/angular-demo-clase"
//    → Aquí va el resultado de "ng build"

// 2. styles: ["src/styles.css"]
//    → Hoja de estilos global (afecta a TODA la app)

// 3. sourceMap: true → genera archivos .map para depurar
//    en DevTools con el código TypeScript original

// 4. development: sin minificación, con sourcemaps
//    production: minificado, tree-shaking, sin sourcemaps

// 5. budgets: Angular avisa si el bundle supera un tamaño
//    máximo (evita que la app se vuelva muy pesada)`
        },
        {
          id: 2, titulo: 'Explorar package.json',
          descripcion: 'Identifica los scripts disponibles y la diferencia entre dependencias y devDependencies.',
          objetivo: 'Saber qué hace cada script y qué tipo de dependencia es cada paquete.',
          tiempo: '10 min', dificultad: 'Básico',
          archivoDestino: 'package.json',
          pistas: [
            '"scripts" define los comandos que puedes ejecutar con npm run.',
            '"dependencies" son paquetes que van al bundle de producción.',
            '"devDependencies" solo se usan durante el desarrollo.',
          ],
          codigoPartida: `// Abre package.json y responde:
// 1. ¿Qué comando inicia el servidor de desarrollo?
// 2. ¿Qué hace "ng build"?
// 3. ¿Por qué @angular/core está en "dependencies"
//    pero @angular/cli está en "devDependencies"?
// 4. ¿Qué versión de Angular usa el proyecto?`,
          solucion: `// RESPUESTAS:
// 1. "npm start" → ejecuta "ng serve"
//    Inicia el servidor en http://localhost:4200

// 2. "ng build" → compila TypeScript a JavaScript,
//    minifica, hace tree-shaking y genera dist/

// 3. @angular/core es el framework en sí → va al bundle
//    @angular/cli es la herramienta de desarrollo →
//    no se incluye en producción

// 4. Busca "@angular/core": "^XX.X.X" en dependencies`
        }
      ]
    },

    // ── 2. COMPONENTES ──────────────────────────────────────────
    {
      id: 2, icono: '🧩',
      titulo: 'Componentes',
      descripcion: 'Practica la creación de componentes standalone con sus 3 archivos separados.',
      ejercicios: [
        {
          id: 1, titulo: 'Crear un componente Badge',
          descripcion: 'Crea un componente badge (etiqueta) que muestre un texto con un color de fondo configurable.',
          objetivo: 'Practicar la estructura de un componente standalone con 3 archivos separados.',
          tiempo: '15 min', dificultad: 'Básico',
          archivoDestino: 'src/app/components/badge/',
          pistas: [
            'Crea 3 archivos: badge.component.ts, badge.component.html, badge.component.css',
            'Usa templateUrl y styleUrl (no inline) en el decorador @Component.',
            'El selector puede ser "app-badge".',
          ],
          codigoPartida: `// badge.component.ts — COMPLETA el decorador:
import { Component } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: true,
  // ❓ ¿Qué propiedad apunta al archivo HTML?
  // ❓ ¿Qué propiedad apunta al archivo CSS?
})
export class BadgeComponent {
  // Por ahora vacío — lo rellenaremos en el ejercicio de @Input
}

// badge.component.html — ESCRIBE el template:
// <span class="badge">Texto del badge</span>

// badge.component.css — ESCRIBE el estilo:
// .badge { padding: 4px 12px; border-radius: 20px; }`,
          solucion: `// badge.component.ts ✅
@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [],
  templateUrl: './badge.component.html',  // ← apunta al .html
  styleUrl: './badge.component.css'       // ← apunta al .css
})
export class BadgeComponent {}

// badge.component.html ✅
// <span class="badge">Texto del badge</span>

// badge.component.css ✅
// .badge {
//   display: inline-block;
//   padding: 4px 12px;
//   border-radius: 20px;
//   background: #6c63ff;
//   color: white;
//   font-size: 0.8rem;
//   font-weight: 600;
// }`
        }
      ]
    },

    // ── 3. DATA BINDING ─────────────────────────────────────────
    {
      id: 3, icono: '🔗',
      titulo: 'Data Binding',
      descripcion: 'Practica los 4 tipos de binding: interpolación, property, event y two-way.',
      ejercicios: [
        {
          id: 1, titulo: 'Los 4 tipos de binding en un componente contador',
          descripcion: 'Crea un componente contador que use los 4 tipos de data binding.',
          objetivo: 'Entender cuándo usar cada tipo de binding y la diferencia entre ellos.',
          tiempo: '20 min', dificultad: 'Básico',
          archivoDestino: 'src/app/components/contador/',
          pistas: [
            'Interpolación {{ }}: para mostrar valores en el HTML.',
            '[propiedad]="valor": para pasar datos al DOM o a un componente hijo.',
            '(evento)="metodo()": para escuchar eventos del DOM.',
            '[(ngModel)]: two-way binding (necesita FormsModule en imports).',
          ],
          codigoPartida: `// contador.component.ts
export class ContadorComponent {
  contador = 0;
  nombre = '';
  colorActivo = false;

  incrementar() { this.contador++; }
  decrementar() { this.contador--; }
  resetear()    { this.contador = 0; }
}

// contador.component.html — COMPLETA los binding:
// <h2>Contador: ___</h2>          ← interpolación
// <p>Nombre: ___</p>              ← interpolación

// <button ___="incrementar()">+</button>   ← event binding
// <button ___="decrementar()">-</button>
// <button ___="resetear()">Reset</button>

// <div [class.activo]="___">...</div>      ← property binding
// <input ___ [(___)]="nombre">            ← two-way binding`,
          solucion: `// contador.component.html ✅
// <h2>Contador: {{ contador }}</h2>
// <p>Nombre: {{ nombre }}</p>

// <button (click)="incrementar()">+</button>
// <button (click)="decrementar()">-</button>
// <button (click)="resetear()">Reset</button>

// <div [class.activo]="colorActivo">...</div>

// Necesitas FormsModule en imports del componente:
// <input type="text" [(ngModel)]="nombre">

// EXPLICACIÓN:
// {{ }} → interpolación: TS → HTML (solo lectura)
// [prop] → property binding: TS → HTML (solo lectura)
// (event) → event binding: HTML → TS (solo escritura)
// [(ngModel)] → two-way: TS ↔ HTML (lectura y escritura)`
        }
      ]
    },

    // ── 4. @INPUT Y @OUTPUT ─────────────────────────────────────
    {
      id: 4, icono: '📥',
      titulo: '@Input y @Output',
      descripcion: 'Practica la comunicación entre componentes padre e hijo.',
      ejercicios: [
        {
          id: 1, titulo: 'Añadir @Input al componente Badge',
          descripcion: 'Amplía el Badge del ejercicio anterior para que reciba el texto y el color como @Input.',
          objetivo: 'Entender cómo un padre pasa datos a un hijo con @Input.',
          tiempo: '15 min', dificultad: 'Básico',
          archivoDestino: 'src/app/components/badge/badge.component.ts',
          pistas: [
            'Usa input() de @angular/core (API moderna) o @Input() del decorador.',
            'El padre usa [texto]="miVariable" para pasar el valor.',
            'Marca el input como required si es obligatorio.',
          ],
          codigoPartida: `// badge.component.ts — AÑADE los @Input:
import { Component, input } from '@angular/core';

@Component({ /* ... */ })
export class BadgeComponent {
  // ❓ Declara un input "texto" de tipo string (requerido)
  // ❓ Declara un input "color" de tipo string con valor por defecto '#6c63ff'
}

// badge.component.html — USA los inputs:
// <span class="badge" [style.background]="___">
//   {{ ___ }}
// </span>

// En el padre (p.ej. tasks.component.html):
// <app-badge ___ ___ />`,
          solucion: `// badge.component.ts ✅
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-badge',
  standalone: true,
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.css'
})
export class BadgeComponent {
  texto = input.required<string>();           // obligatorio
  color = input<string>('#6c63ff');           // con valor por defecto
}

// badge.component.html ✅
// <span class="badge" [style.background]="color()">
//   {{ texto() }}
// </span>

// En el padre ✅
// <app-badge texto="Completada" color="#22c55e" />
// <app-badge texto="Pendiente" [color]="tarea.colorPrioridad" />`
        },
        {
          id: 2, titulo: 'Emitir evento con @Output',
          descripcion: 'Añade un botón "×" al Badge que emita un evento al padre para eliminarlo.',
          objetivo: 'Entender cómo un hijo notifica al padre con @Output y EventEmitter.',
          tiempo: '15 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/components/badge/badge.component.ts',
          pistas: [
            'Usa output() de @angular/core (API moderna) o @Output() + EventEmitter.',
            'El padre escucha el evento con (eliminar)="miMetodo()".',
            'El hijo llama a this.eliminar.emit() cuando se hace click.',
          ],
          codigoPartida: `// badge.component.ts — AÑADE el @Output:
import { Component, input, output } from '@angular/core';

export class BadgeComponent {
  texto = input.required<string>();
  color = input<string>('#6c63ff');

  // ❓ Declara un output llamado "eliminar" (sin valor)
}

// badge.component.html — AÑADE el botón:
// <span class="badge" [style.background]="color()">
//   {{ texto() }}
//   <button ___="___">×</button>  ← emite el evento
// </span>

// En el padre:
// <app-badge texto="Tag" (___) = "quitarTag($event)" />`,
          solucion: `// badge.component.ts ✅
import { Component, input, output } from '@angular/core';

export class BadgeComponent {
  texto = input.required<string>();
  color = input<string>('#6c63ff');

  eliminar = output<void>();  // ← output sin valor
}

// badge.component.html ✅
// <span class="badge" [style.background]="color()">
//   {{ texto() }}
//   <button (click)="eliminar.emit()">×</button>
// </span>

// En el padre ✅
// <app-badge
//   texto="Angular"
//   (eliminar)="quitarTag('Angular')"
// />`
        }
      ]
    },

    // ── 5. CONTROL DE FLUJO ─────────────────────────────────────
    {
      id: 5, icono: '🔄',
      titulo: 'Control de Flujo',
      descripcion: 'Practica @if, @for y @switch con la nueva sintaxis de Angular 17+.',
      ejercicios: [
        {
          id: 1, titulo: 'Renderizado condicional con @if',
          descripcion: 'Muestra un mensaje diferente según el estado de una tarea.',
          objetivo: 'Dominar @if / @else if / @else y compararlo con el *ngIf antiguo.',
          tiempo: '10 min', dificultad: 'Básico',
          archivoDestino: 'src/app/components/task-card/task-card.component.html',
          pistas: [
            '@if (condicion) { } @else if (otra) { } @else { }',
            'La condición puede ser cualquier expresión TypeScript.',
            'No necesitas importar nada extra — es sintaxis del compilador.',
          ],
          codigoPartida: `<!-- Completa el template con @if / @else if / @else -->
<!-- Muestra un icono diferente según tarea.prioridad: -->
<!-- 'alta' → 🔴  'media' → 🟡  'baja' → 🟢  otro → ⚪ -->

<div class="prioridad-icono">
  <!-- ❓ Escribe aquí el @if con sus ramas -->
</div>

<!-- También muestra el badge "COMPLETADA" solo si tarea.completada es true -->
<!-- ❓ Escribe el @if para el badge -->`,
          solucion: `<!-- ✅ Solución -->
<div class="prioridad-icono">
  @if (tarea.prioridad === 'alta') {
    <span>🔴</span>
  } @else if (tarea.prioridad === 'media') {
    <span>🟡</span>
  } @else if (tarea.prioridad === 'baja') {
    <span>🟢</span>
  } @else {
    <span>⚪</span>
  }
</div>

@if (tarea.completada) {
  <span class="badge badge--completada">COMPLETADA</span>
}

<!-- ANTES (Angular < 17) era así — más verboso:
<span *ngIf="tarea.prioridad === 'alta'">🔴</span>
<span *ngIf="tarea.prioridad === 'media'">🟡</span>
-->`
        },
        {
          id: 2, titulo: 'Listas con @for y variables especiales',
          descripcion: 'Renderiza una lista de etiquetas usando @for y muestra el número de orden.',
          objetivo: 'Usar @for con track y las variables $index, $first, $last, $even, $odd.',
          tiempo: '15 min', dificultad: 'Básico',
          archivoDestino: 'src/app/components/task-card/task-card.component.html',
          pistas: [
            '@for (item of lista; track item.id) { }',
            'Las variables especiales: $index, $first, $last, $even, $odd, $count.',
            '@empty { } se ejecuta si la lista está vacía.',
          ],
          codigoPartida: `<!-- Renderiza tarea.etiquetas con @for -->
<!-- Requisitos:
     - Muestra el número de orden (1, 2, 3...) antes de cada etiqueta
     - Añade la clase CSS "primero" si es el primer elemento
     - Añade la clase CSS "ultimo" si es el último elemento
     - Si no hay etiquetas, muestra "Sin etiquetas"
-->
<div class="etiquetas">
  <!-- ❓ Escribe el @for con @empty -->
</div>`,
          solucion: `<!-- ✅ Solución -->
<div class="etiquetas">
  @for (etiqueta of tarea.etiquetas; track etiqueta; let i = $index; let primero = $first; let ultimo = $last) {
    <span
      class="etiqueta"
      [class.primero]="primero"
      [class.ultimo]="ultimo"
    >
      {{ i + 1 }}. {{ etiqueta }}
    </span>
  } @empty {
    <span class="sin-etiquetas">Sin etiquetas</span>
  }
</div>

<!-- NOTA: track es OBLIGATORIO en Angular 17+
     Usa track item.id si los objetos tienen id,
     o track item si son strings/primitivos -->`
        }
      ]
    },

    // ── 6. SIGNALS ──────────────────────────────────────────────
    {
      id: 6, icono: '⚡',
      titulo: 'Signals',
      descripcion: 'Practica signal(), computed() y el patrón reactivo de Angular 16+.',
      ejercicios: [
        {
          id: 1, titulo: 'Convertir propiedades normales a Signals',
          descripcion: 'Toma el componente contador del ejercicio anterior y conviértelo para usar signals.',
          objetivo: 'Entender la diferencia entre propiedades normales y signals, y cuándo usar cada una.',
          tiempo: '20 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/components/contador/contador.component.ts',
          pistas: [
            'signal(valorInicial) crea un signal.',
            'Para leer: contador() — se llama como función.',
            'Para escribir: contador.set(5) o contador.update(v => v + 1).',
            'computed(() => ...) crea un valor derivado que se actualiza solo.',
          ],
          codigoPartida: `// VERSIÓN SIN SIGNALS (punto de partida):
export class ContadorComponent {
  contador = 0;
  nombre = '';

  // Propiedad derivada calculada manualmente:
  get esPositivo(): boolean {
    return this.contador > 0;
  }

  incrementar() { this.contador++; }
  decrementar() { this.contador--; }
  resetear()    { this.contador = 0; }
}

// ❓ CONVIERTE el código anterior para usar signals:
// - contador → signal(0)
// - nombre → signal('')
// - esPositivo → computed(() => ...)
// - Los métodos deben usar .set() o .update()`,
          solucion: `// ✅ VERSIÓN CON SIGNALS:
import { Component, signal, computed } from '@angular/core';

export class ContadorComponent {
  // signal() en lugar de propiedad normal:
  contador = signal(0);
  nombre = signal('');

  // computed() en lugar de getter manual:
  // Se recalcula automáticamente cuando contador() cambia
  esPositivo = computed(() => this.contador() > 0);

  // Los métodos usan .update() para transformar el valor actual:
  incrementar() { this.contador.update(v => v + 1); }
  decrementar() { this.contador.update(v => v - 1); }
  resetear()    { this.contador.set(0); }
}

// En el template se usa igual pero con ():
// {{ contador() }}   ← nota los paréntesis
// @if (esPositivo()) { ... }

// VENTAJA: Angular solo re-renderiza cuando el signal cambia,
// no en cada ciclo de detección de cambios.`
        }
      ]
    },

    // ── 7. SERVICIOS ────────────────────────────────────────────
    {
      id: 7, icono: '🛠️',
      titulo: 'Servicios e Inyección de Dependencias',
      descripcion: 'Crea un servicio propio y aprende a inyectarlo en componentes.',
      ejercicios: [
        {
          id: 1, titulo: 'Crear un servicio NotificacionService',
          descripcion: 'Crea un servicio que gestione una lista de notificaciones globales con signals.',
          objetivo: 'Entender @Injectable, providedIn: root y el patrón de estado compartido con signals.',
          tiempo: '25 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/services/notificacion.service.ts',
          pistas: [
            '@Injectable({ providedIn: "root" }) → singleton para toda la app.',
            'Usa signal([]) para la lista de notificaciones.',
            'Los componentes inyectan el servicio con inject(NotificacionService).',
          ],
          codigoPartida: `// notificacion.service.ts — COMPLETA el servicio:
import { Injectable, signal, computed } from '@angular/core';

interface Notificacion {
  id: number;
  mensaje: string;
  tipo: 'info' | 'exito' | 'error';
  leida: boolean;
}

@Injectable({
  // ❓ ¿Qué valor va aquí para que sea singleton?
})
export class NotificacionService {
  // ❓ Declara un signal privado con la lista de notificaciones

  // ❓ Computed: solo las no leídas
  // noLeidas = computed(() => ...)

  // ❓ Método: añadir notificación
  // agregar(mensaje: string, tipo: ...) { }

  // ❓ Método: marcar como leída
  // marcarLeida(id: number) { }
}`,
          solucion: `// ✅ notificacion.service.ts
import { Injectable, signal, computed } from '@angular/core';

interface Notificacion {
  id: number;
  mensaje: string;
  tipo: 'info' | 'exito' | 'error';
  leida: boolean;
}

@Injectable({ providedIn: 'root' })  // ← singleton global
export class NotificacionService {

  // Signal privado (solo se modifica desde el servicio)
  private _notificaciones = signal<Notificacion[]>([]);

  // Señal pública de solo lectura
  readonly notificaciones = this._notificaciones.asReadonly();

  // Derivado: solo las no leídas
  noLeidas = computed(() =>
    this._notificaciones().filter(n => !n.leida)
  );

  agregar(mensaje: string, tipo: 'info' | 'exito' | 'error' = 'info'): void {
    this._notificaciones.update(lista => [
      ...lista,
      { id: Date.now(), mensaje, tipo, leida: false }
    ]);
  }

  marcarLeida(id: number): void {
    this._notificaciones.update(lista =>
      lista.map(n => n.id === id ? { ...n, leida: true } : n)
    );
  }
}

// En el componente:
// private notifService = inject(NotificacionService);
// this.notifService.agregar('Tarea creada', 'exito');`
        }
      ]
    },

    // ── 8. PIPES ────────────────────────────────────────────────
    {
      id: 8, icono: '🔧',
      titulo: 'Pipes',
      descripcion: 'Crea un pipe personalizado y practica los pipes built-in de Angular.',
      ejercicios: [
        {
          id: 1, titulo: 'Crear el pipe TiempoRelativoPipe',
          descripcion: 'Crea un pipe que convierta una fecha a texto relativo: "hace 5 minutos", "hace 2 días"...',
          objetivo: 'Entender PipeTransform, la diferencia entre pipe puro e impuro, y cómo registrar un pipe.',
          tiempo: '25 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/pipes/tiempo-relativo.pipe.ts',
          pistas: [
            'Implementa la interfaz PipeTransform con el método transform(value: Date): string.',
            'Usa Date.now() - value.getTime() para obtener los milisegundos de diferencia.',
            '1 minuto = 60_000 ms, 1 hora = 3_600_000 ms, 1 día = 86_400_000 ms.',
          ],
          codigoPartida: `// tiempo-relativo.pipe.ts — COMPLETA el pipe:
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tiempoRelativo',
  standalone: true,
  pure: true  // ← ¿qué significa esto?
})
export class TiempoRelativoPipe implements PipeTransform {

  transform(fecha: Date | string): string {
    // ❓ Convierte la fecha a objeto Date si viene como string
    // ❓ Calcula los ms de diferencia con Date.now()
    // ❓ Devuelve:
    //    - "hace X segundos" si < 60s
    //    - "hace X minutos" si < 1h
    //    - "hace X horas"   si < 24h
    //    - "hace X días"    si < 30d
    //    - "hace X meses"   si >= 30d
    return '';
  }
}`,
          solucion: `// ✅ tiempo-relativo.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'tiempoRelativo', standalone: true, pure: true })
export class TiempoRelativoPipe implements PipeTransform {

  transform(fecha: Date | string): string {
    const date = fecha instanceof Date ? fecha : new Date(fecha);
    const diff = Date.now() - date.getTime(); // ms

    const seg  = Math.floor(diff / 1_000);
    const min  = Math.floor(diff / 60_000);
    const hora = Math.floor(diff / 3_600_000);
    const dia  = Math.floor(diff / 86_400_000);
    const mes  = Math.floor(diff / 2_592_000_000);

    if (seg  < 60)  return \`hace \${seg} segundo\${seg !== 1 ? 's' : ''}\`;
    if (min  < 60)  return \`hace \${min} minuto\${min !== 1 ? 's' : ''}\`;
    if (hora < 24)  return \`hace \${hora} hora\${hora !== 1 ? 's' : ''}\`;
    if (dia  < 30)  return \`hace \${dia} día\${dia !== 1 ? 's' : ''}\`;
    return \`hace \${mes} mes\${mes !== 1 ? 'es' : ''}\`;
  }
}

// Uso en template:
// {{ tarea.fechaCreacion | tiempoRelativo }}
// → "hace 3 horas"

// pure: true → solo se recalcula si cambia la referencia
// pure: false → se recalcula en cada ciclo (más costoso)`
        }
      ]
    },

    // ── 9. FORMULARIOS REACTIVOS ────────────────────────────────
    {
      id: 9, icono: '📋',
      titulo: 'Formularios Reactivos',
      descripcion: 'Practica FormBuilder, validaciones y manejo de errores en formularios.',
      ejercicios: [
        {
          id: 1, titulo: 'Añadir validación de longitud mínima',
          descripcion: 'Modifica el task-form para que el título tenga mínimo 5 caracteres y muestre el error.',
          objetivo: 'Entender Validators, el estado touched/dirty y cómo mostrar errores en el template.',
          tiempo: '20 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/components/task-form/task-form.component.ts',
          pistas: [
            'Validators.minLength(5) como tercer elemento del array de validadores.',
            'En el template: campo.hasError("minlength") para detectar el error.',
            'Muestra el error solo si campo.touched (el usuario ya lo tocó).',
          ],
          codigoPartida: `// task-form.component.ts — AÑADE la validación:
this.form = this.fb.group({
  titulo: ['', [
    Validators.required,
    // ❓ Añade minLength(5)
    // ❓ Añade maxLength(100)
  ]],
  // ...
});

// task-form.component.html — MUESTRA el error:
// <input formControlName="titulo" />
// ❓ Añade un @if que muestre el error cuando:
//    - El campo tiene el error "minlength"
//    - Y el campo ha sido tocado (touched)
// Mensaje: "El título debe tener al menos 5 caracteres"`,
          solucion: `// ✅ task-form.component.ts
this.form = this.fb.group({
  titulo: ['', [
    Validators.required,
    Validators.minLength(5),   // ← mínimo 5 caracteres
    Validators.maxLength(100), // ← máximo 100 caracteres
  ]],
});

// Getter de conveniencia (opcional pero recomendado):
get tituloCtrl() { return this.form.get('titulo')!; }

// ✅ task-form.component.html
// <input formControlName="titulo" />
//
// @if (tituloCtrl.touched && tituloCtrl.hasError('required')) {
//   <p class="error">El título es obligatorio</p>
// }
// @if (tituloCtrl.touched && tituloCtrl.hasError('minlength')) {
//   <p class="error">
//     El título debe tener al menos
//     {{ tituloCtrl.errors?.['minlength']?.requiredLength }} caracteres
//   </p>
// }
// @if (tituloCtrl.touched && tituloCtrl.hasError('maxlength')) {
//   <p class="error">El título es demasiado largo</p>
// }`
        }
      ]
    },

    // ── 10. ROUTING ─────────────────────────────────────────────
    {
      id: 10, icono: '🗺️',
      titulo: 'Routing',
      descripcion: 'Practica la configuración de rutas, lazy loading y parámetros de URL.',
      ejercicios: [
        {
          id: 1, titulo: 'Añadir una ruta con parámetro',
          descripcion: 'Añade una ruta /perfil/:username que muestre el perfil de un usuario.',
          objetivo: 'Entender cómo definir rutas con parámetros y leerlos en el componente.',
          tiempo: '20 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/app.routes.ts',
          pistas: [
            'En app.routes.ts: { path: "perfil/:username", loadComponent: () => import(...) }',
            'En el componente: usa ActivatedRoute o el input binding para leer el parámetro.',
            'withComponentInputBinding() en main.ts permite recibir params como @Input.',
          ],
          codigoPartida: `// app.routes.ts — AÑADE la ruta:
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'tasks', loadComponent: () => import('./pages/tasks/...')},
  // ❓ Añade la ruta /perfil/:username con lazy loading

  { path: '**', redirectTo: '' }
];

// perfil.component.ts — LEE el parámetro:
export class PerfilComponent {
  // ❓ Opción A: con @Input (si tienes withComponentInputBinding())
  // username = input<string>('');

  // ❓ Opción B: con ActivatedRoute
  // private route = inject(ActivatedRoute);
  // username = '';
  // ngOnInit() { this.username = this.route.snapshot.params['username']; }
}`,
          solucion: `// ✅ app.routes.ts
{
  path: 'perfil/:username',
  loadComponent: () =>
    import('./pages/perfil/perfil.component')
      .then(m => m.PerfilComponent)
},

// ✅ perfil.component.ts — Opción A (recomendada, Angular 16+):
import { Component, input } from '@angular/core';

@Component({ /* ... */ })
export class PerfilComponent {
  // Angular inyecta el parámetro :username automáticamente
  // gracias a withComponentInputBinding() en main.ts
  username = input<string>('');
}

// ✅ perfil.component.ts — Opción B (compatible con todas las versiones):
import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

export class PerfilComponent implements OnInit {
  private route = inject(ActivatedRoute);
  username = '';

  ngOnInit() {
    this.username = this.route.snapshot.params['username'];
    // O con observable para cambios dinámicos:
    // this.route.params.subscribe(p => this.username = p['username']);
  }
}`
        }
      ]
    },

    // ── 11. GUARDS ──────────────────────────────────────────────
    {
      id: 11, icono: '🛡️',
      titulo: 'Guards',
      descripcion: 'Crea un guard que proteja rutas según el rol del usuario.',
      ejercicios: [
        {
          id: 1, titulo: 'Guard de rol de administrador',
          descripcion: 'Crea un guard que solo permita acceder a /admin si el usuario tiene rol "admin".',
          objetivo: 'Entender CanActivateFn, inject() en guards y cómo devolver UrlTree para redirigir.',
          tiempo: '20 min', dificultad: 'Avanzado',
          archivoDestino: 'src/app/guards/admin.guard.ts',
          pistas: [
            'CanActivateFn es un tipo función, no una clase.',
            'Usa inject(Router) para crear el UrlTree de redirección.',
            'Devuelve true para permitir, UrlTree para redirigir.',
          ],
          codigoPartida: `// admin.guard.ts — COMPLETA el guard:
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
// import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  // const auth = inject(AuthService);

  // ❓ Comprueba si el usuario tiene rol 'admin'
  // ❓ Si sí → devuelve true
  // ❓ Si no → redirige a '/home' con router.createUrlTree(['/'])

  return true; // ← reemplaza esto
};

// app.routes.ts — APLICA el guard:
// {
//   path: 'admin',
//   canActivate: [___],  // ← ¿qué va aquí?
//   loadComponent: () => import('./pages/admin/...')
// }`,
          solucion: `// ✅ admin.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);

  // Simulamos un servicio de auth (en producción usarías inject(AuthService))
  const usuario = JSON.parse(localStorage.getItem('usuario') || '{}');

  if (usuario?.rol === 'admin') {
    return true;  // ← permite el acceso
  }

  // Redirige al home con un UrlTree (más limpio que router.navigate)
  return router.createUrlTree(['/']);
};

// ✅ app.routes.ts
{
  path: 'admin',
  canActivate: [adminGuard],  // ← array de guards
  loadComponent: () =>
    import('./pages/admin/admin.component')
      .then(m => m.AdminComponent)
}`
        }
      ]
    },

    // ── 12. MODELOS TYPESCRIPT ──────────────────────────────────
    {
      id: 12, icono: '📐',
      titulo: 'Modelos TypeScript',
      descripcion: 'Practica interfaces, tipos utilitarios y el sistema de tipos de TypeScript.',
      ejercicios: [
        {
          id: 1, titulo: 'Tipos utilitarios: Partial, Omit, Pick',
          descripcion: 'Usa los tipos utilitarios de TypeScript para crear variantes del modelo Tarea.',
          objetivo: 'Entender Partial<T>, Omit<T,K>, Pick<T,K>, Required<T> y cuándo usarlos.',
          tiempo: '20 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/models/task.model.ts',
          pistas: [
            'Partial<T> hace todos los campos opcionales (útil para updates parciales).',
            'Omit<T, "campo"> excluye campos (útil para crear sin el id).',
            'Pick<T, "campo1" | "campo2"> incluye solo los campos indicados.',
          ],
          codigoPartida: `// task.model.ts — CREA los tipos derivados:
export interface Tarea {
  id: string;
  titulo: string;
  descripcion: string;
  completada: boolean;
  prioridad: 'alta' | 'media' | 'baja';
  etiquetas: string[];
  fechaCreacion: Date;
  fechaVencimiento?: Date;
}

// ❓ Tipo para crear una tarea (sin id ni fechaCreacion):
// export type TareaCrear = ...

// ❓ Tipo para actualizar una tarea (todos los campos opcionales excepto id):
// export type TareaActualizar = ...

// ❓ Tipo para el resumen de una tarea (solo id, titulo, completada):
// export type TareaResumen = ...`,
          solucion: `// ✅ task.model.ts

// Para CREAR: sin id (lo genera el servidor) ni fechaCreacion (se pone sola)
export type TareaCrear = Omit<Tarea, 'id' | 'fechaCreacion'>;

// Para ACTUALIZAR: el id es obligatorio, el resto opcional
export type TareaActualizar = Pick<Tarea, 'id'> & Partial<Omit<Tarea, 'id'>>;
// Equivalente a: { id: string; titulo?: string; descripcion?: string; ... }

// Para RESUMEN: solo los campos necesarios para la lista
export type TareaResumen = Pick<Tarea, 'id' | 'titulo' | 'completada' | 'prioridad'>;

// USO en el servicio:
// agregarTarea(datos: TareaCrear): void { ... }
// actualizarTarea(datos: TareaActualizar): void { ... }
// getTareas(): TareaResumen[] { ... }`
        }
      ]
    },

    // ── 13. CICLO DE VIDA ───────────────────────────────────────
    {
      id: 13, icono: '♻️',
      titulo: 'Ciclo de Vida',
      descripcion: 'Practica los hooks del ciclo de vida: ngOnInit, ngOnDestroy y ngOnChanges.',
      ejercicios: [
        {
          id: 1, titulo: 'Usar ngOnInit y ngOnDestroy con un intervalo',
          descripcion: 'Crea un componente reloj que muestre la hora actual y se limpie al destruirse.',
          objetivo: 'Entender cuándo usar ngOnInit vs constructor, y por qué es crucial ngOnDestroy.',
          tiempo: '20 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/components/reloj/',
          pistas: [
            'ngOnInit: lógica de inicialización (llamadas HTTP, suscripciones, intervalos).',
            'ngOnDestroy: limpieza (clearInterval, unsubscribe) para evitar memory leaks.',
            'Guarda la referencia del intervalo en una propiedad para poder limpiarlo.',
          ],
          codigoPartida: `// reloj.component.ts — COMPLETA los hooks:
import { Component, OnInit, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-reloj',
  standalone: true,
  template: '<p class="reloj">{{ horaActual() }}</p>'
})
export class RelojComponent implements OnInit, OnDestroy {

  horaActual = signal('');
  private intervaloId?: ReturnType<typeof setInterval>;

  // ❓ ¿Por qué NO poner el setInterval en el constructor?

  ngOnInit(): void {
    // ❓ Inicializa la hora inmediatamente
    // ❓ Crea un intervalo que actualice horaActual cada segundo
  }

  ngOnDestroy(): void {
    // ❓ Limpia el intervalo para evitar memory leak
    // ❓ ¿Qué pasaría si NO lo limpias?
  }

  private formatearHora(): string {
    // ❓ Devuelve la hora actual en formato HH:MM:SS
    return '';
  }
}`,
          solucion: `// ✅ reloj.component.ts
import { Component, OnInit, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-reloj',
  standalone: true,
  template: '<p class="reloj">{{ horaActual() }}</p>'
})
export class RelojComponent implements OnInit, OnDestroy {

  horaActual = signal('');
  private intervaloId?: ReturnType<typeof setInterval>;

  // El constructor NO hace lógica: solo inyecta dependencias.
  // Si pusieras el setInterval aquí, se ejecutaría antes de
  // que el componente esté en el DOM.

  ngOnInit(): void {
    // 1. Inicializar inmediatamente
    this.horaActual.set(this.formatearHora());

    // 2. Actualizar cada segundo
    this.intervaloId = setInterval(() => {
      this.horaActual.set(this.formatearHora());
    }, 1000);
  }

  ngOnDestroy(): void {
    // CRUCIAL: sin esto, el intervalo sigue ejecutándose
    // aunque el componente ya no esté en el DOM → memory leak
    if (this.intervaloId) {
      clearInterval(this.intervaloId);
    }
  }

  private formatearHora(): string {
    return new Date().toLocaleTimeString('es-ES', {
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    });
  }
}`
        }
      ]
    },

    // ── 14. VIEWCHILD ───────────────────────────────────────────
    {
      id: 14, icono: '🔭',
      titulo: 'ViewChild / ContentChild',
      descripcion: 'Accede a elementos del DOM y componentes hijos desde el TypeScript.',
      ejercicios: [
        {
          id: 1, titulo: 'Enfocar un input con ViewChild',
          descripcion: 'Usa @ViewChild para enfocar automáticamente el primer campo de un formulario al abrirse.',
          objetivo: 'Entender ViewChild, la referencia #nombreRef y cuándo está disponible el DOM.',
          tiempo: '15 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/components/task-form/task-form.component.ts',
          pistas: [
            'En el template: <input #tituloInput ... />',
            'En el TS: @ViewChild("tituloInput") tituloInput!: ElementRef',
            'Solo disponible en ngAfterViewInit, no en ngOnInit.',
          ],
          codigoPartida: `// task-form.component.ts — AÑADE ViewChild:
import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({ /* ... */ })
export class TaskFormComponent implements AfterViewInit {

  // ❓ Declara el ViewChild para el input con ref #tituloInput

  ngAfterViewInit(): void {
    // ❓ Enfoca el input automáticamente
    // ❓ ¿Por qué no puedes hacerlo en ngOnInit?
  }
}

// task-form.component.html — AÑADE la referencia:
// <input #___  formControlName="titulo" ... />`,
          solucion: `// ✅ task-form.component.ts
import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

export class TaskFormComponent implements AfterViewInit {

  // ElementRef envuelve el elemento nativo del DOM
  @ViewChild('tituloInput') tituloInput!: ElementRef<HTMLInputElement>;

  ngAfterViewInit(): void {
    // El DOM ya está renderizado → podemos acceder al elemento
    this.tituloInput.nativeElement.focus();

    // ¿Por qué no en ngOnInit?
    // En ngOnInit el template AÚN NO está en el DOM,
    // por lo que tituloInput sería undefined.
  }
}

// ✅ task-form.component.html
// <input #tituloInput formControlName="titulo" type="text" />`
        }
      ]
    },

    // ── 15. ENCAPSULACIÓN ───────────────────────────────────────
    {
      id: 15, icono: '🎨',
      titulo: 'Encapsulación de Estilos',
      descripcion: 'Entiende cómo Angular aísla los estilos y cómo usar :host y ::ng-deep.',
      ejercicios: [
        {
          id: 1, titulo: 'Estilos con :host y variables CSS',
          descripcion: 'Usa :host para aplicar estilos al componente desde dentro, y variables CSS para tematización.',
          objetivo: 'Entender ViewEncapsulation, :host, :host-context y variables CSS en componentes.',
          tiempo: '20 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/components/badge/badge.component.css',
          pistas: [
            ':host { } aplica estilos al elemento raíz del componente (el <app-badge> en sí).',
            ':host([color="rojo"]) { } aplica estilos cuando el host tiene ese atributo.',
            'Las variables CSS (--mi-var) permiten que el padre personalice el hijo.',
          ],
          codigoPartida: `/* badge.component.css — COMPLETA los estilos: */

/* ❓ Aplica display: inline-flex al componente raíz */

/* ❓ Cuando el componente tiene el atributo [size="grande"],
      aumenta el padding y el font-size */

/* ❓ Define una variable CSS --badge-bg con valor por defecto #6c63ff
      y úsala en el background del .badge */

/* En el padre, el usuario puede sobreescribir la variable:
   app-badge { --badge-bg: #e94560; } */`,
          solucion: `/* ✅ badge.component.css */

/* :host → el elemento <app-badge> en sí */
:host {
  display: inline-flex;
  vertical-align: middle;
}

/* :host([atributo]) → cuando el host tiene ese atributo */
:host([size="grande"]) .badge {
  padding: 8px 20px;
  font-size: 1rem;
}

.badge {
  /* var(--nombre, valorPorDefecto) */
  background: var(--badge-bg, #6c63ff);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

/* El padre puede personalizar el color sin tocar el componente:
   app-badge.peligro { --badge-bg: #ef4444; }
   app-badge.exito   { --badge-bg: #22c55e; } */`
        }
      ]
    },

    // ── 16. HTTPCLIENT ──────────────────────────────────────────
    {
      id: 16, icono: '🌐',
      titulo: 'HttpClient y APIs REST',
      descripcion: 'Practica llamadas HTTP a una API pública con HttpClient y manejo de errores.',
      ejercicios: [
        {
          id: 1, titulo: 'Consumir la API de JSONPlaceholder',
          descripcion: 'Crea un servicio que obtenga posts de https://jsonplaceholder.typicode.com/posts y los muestre.',
          objetivo: 'Entender HttpClient, Observables, async pipe y manejo de estados loading/error.',
          tiempo: '30 min', dificultad: 'Avanzado',
          archivoDestino: 'src/app/services/posts.service.ts',
          pistas: [
            'provideHttpClient() debe estar en main.ts o app.config.ts.',
            'inject(HttpClient) en el servicio.',
            'this.http.get<Post[]>(url) devuelve un Observable.',
            'En el template usa el async pipe: {{ posts$ | async }}',
          ],
          codigoPartida: `// posts.service.ts — COMPLETA el servicio:
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

@Injectable({ providedIn: 'root' })
export class PostsService {
  // ❓ Inyecta HttpClient
  private readonly API = 'https://jsonplaceholder.typicode.com';

  // ❓ Método que devuelve Observable<Post[]>
  // getPosts(): Observable<Post[]> { ... }

  // ❓ Método que devuelve un post por id
  // getPost(id: number): Observable<Post> { ... }
}

// posts.component.ts — USA el servicio:
// posts$ = this.postsService.getPosts();
// En template: @for (post of (posts$ | async) ?? []; track post.id)`,
          solucion: `// ✅ posts.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PostsService {
  private http = inject(HttpClient);
  private readonly API = 'https://jsonplaceholder.typicode.com';

  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(\`\${this.API}/posts\`).pipe(
      catchError(err => {
        console.error('Error al cargar posts:', err);
        return of([]); // devuelve array vacío si falla
      })
    );
  }

  getPost(id: number): Observable<Post> {
    return this.http.get<Post>(\`\${this.API}/posts/\${id}\`);
  }
}

// ✅ posts.component.ts
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe],
  template: \`
    @for (post of (posts$ | async) ?? []; track post.id) {
      <article>
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
      </article>
    }
  \`
})
export class PostsComponent {
  private service = inject(PostsService);
  posts$ = this.service.getPosts(); // Observable, no se suscribe manualmente
}

// En main.ts añadir:
// provideHttpClient()`
        }
      ]
    },

    // ── 17. DIRECTIVAS ──────────────────────────────────────────
    {
      id: 17, icono: '📌',
      titulo: 'Directivas Personalizadas',
      descripcion: 'Crea una directiva de atributo que cambie el estilo de un elemento.',
      ejercicios: [
        {
          id: 1, titulo: 'Directiva HighlightDirective',
          descripcion: 'Crea una directiva [appHighlight] que cambie el color de fondo al pasar el ratón.',
          objetivo: 'Entender @Directive, @HostListener, @HostBinding y @Input en directivas.',
          tiempo: '20 min', dificultad: 'Intermedio',
          archivoDestino: 'src/app/directives/highlight.directive.ts',
          pistas: [
            '@Directive({ selector: "[appHighlight]" }) — los corchetes son el selector de atributo.',
            '@HostListener("mouseenter") para escuchar eventos del elemento host.',
            '@HostBinding("style.backgroundColor") para modificar estilos del host.',
          ],
          codigoPartida: `// highlight.directive.ts — COMPLETA la directiva:
import { Directive, HostListener, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',  // ← se usa como atributo: <div appHighlight>
  standalone: true
})
export class HighlightDirective {

  // ❓ @Input para recibir el color de highlight (por defecto 'yellow')
  // @Input() appHighlight = 'yellow';

  // ❓ @HostBinding para el backgroundColor
  // @HostBinding('style.backgroundColor') bgColor = '';

  // ❓ @HostListener para mouseenter → cambia el color
  // ❓ @HostListener para mouseleave → quita el color

}

// Uso en template:
// <p appHighlight>Texto normal</p>
// <p [appHighlight]="'lightblue'">Texto azul</p>`,
          solucion: `// ✅ highlight.directive.ts
import { Directive, HostListener, HostBinding, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {

  // El mismo nombre que el selector permite: [appHighlight]="'color'"
  @Input() appHighlight = '#fff3cd'; // amarillo suave por defecto

  @HostBinding('style.backgroundColor') bgColor = '';
  @HostBinding('style.transition') transition = 'background-color 0.2s';

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.bgColor = this.appHighlight;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.bgColor = '';
  }
}

// ✅ Uso en template (importar en el componente):
// <p appHighlight>Resaltado amarillo</p>
// <p [appHighlight]="'#d1fae5'">Resaltado verde</p>
// <li *ngFor="..." [appHighlight]="'#e0e7ff'">Item</li>`
        }
      ]
    },

    // ── 18. CHANGE DETECTION ────────────────────────────────────
    {
      id: 18, icono: '⚙️',
      titulo: 'Change Detection',
      descripcion: 'Entiende OnPush vs Default y cómo optimizar el rendimiento.',
      ejercicios: [
        {
          id: 1, titulo: 'Migrar a OnPush con objetos inmutables',
          descripcion: 'Convierte el task-card a ChangeDetectionStrategy.OnPush y corrige los bugs que aparecen.',
          objetivo: 'Entender por qué OnPush requiere inmutabilidad y cómo aplicarla correctamente.',
          tiempo: '25 min', dificultad: 'Avanzado',
          archivoDestino: 'src/app/components/task-card/task-card.component.ts',
          pistas: [
            'OnPush solo re-renderiza si cambia la REFERENCIA del @Input, no el contenido.',
            'Mutar un objeto (tarea.completada = true) NO dispara el re-render con OnPush.',
            'Debes crear un nuevo objeto: { ...tarea, completada: true }.',
          ],
          codigoPartida: `// task-card.component.ts — AÑADE OnPush:
import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  // ❓ Añade changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskCardComponent {
  // Con OnPush, este código ROTO no actualizará la vista:
  // ❌ this.tarea.completada = true; // muta el objeto original

  // ❓ ¿Cómo debes hacerlo para que OnPush detecte el cambio?
  // Pista: el padre debe emitir un NUEVO objeto, no mutar el existente
}

// tasks.component.ts (el padre) — CORRIGE el método:
// ❌ ROTO con OnPush:
// toggleTarea(id: string) {
//   const tarea = this.tareas.find(t => t.id === id);
//   if (tarea) tarea.completada = !tarea.completada; // mutación!
// }

// ❓ CORRECTO con OnPush:
// toggleTarea(id: string) { ... }`,
          solucion: `// ✅ task-card.component.ts
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
  // Ahora Angular solo re-renderiza si:
  // 1. Cambia la REFERENCIA de un @Input
  // 2. Se emite un evento (Output)
  // 3. Se llama markForCheck() manualmente
  // 4. Un Observable emitido con async pipe produce un valor
})
export class TaskCardComponent { }

// ✅ tasks.component.ts — INMUTABILIDAD:
toggleTarea(id: string): void {
  // Crea un NUEVO array con el objeto modificado
  this.tareas.update(lista =>
    lista.map(t =>
      t.id === id
        ? { ...t, completada: !t.completada }  // nuevo objeto ✅
        : t
    )
  );
  // Angular detecta que la referencia del array cambió → re-render
}

// REGLA DE ORO con OnPush:
// NUNCA mutes objetos directamente.
// SIEMPRE crea nuevas referencias con spread operator o métodos inmutables.`
        }
      ]
    },

    // ── 19. STANDALONE VS NGMODULE ──────────────────────────────
    {
      id: 19, icono: '📦',
      titulo: 'Standalone vs NgModule',
      descripcion: 'Compara la arquitectura moderna (standalone) con la clásica (NgModule).',
      ejercicios: [
        {
          id: 1, titulo: 'Migrar un componente NgModule a Standalone',
          descripcion: 'Toma un componente de la arquitectura NgModule y conviértelo a standalone.',
          objetivo: 'Entender las diferencias entre ambas arquitecturas y el proceso de migración.',
          tiempo: '20 min', dificultad: 'Avanzado',
          archivoDestino: 'Ejercicio teórico — no modifica el proyecto',
          pistas: [
            'En NgModule: el componente se declara en declarations[] del módulo.',
            'En Standalone: el componente se declara a sí mismo con standalone: true.',
            'Las dependencias van en imports[] del componente, no del módulo.',
          ],
          codigoPartida: `// ── ARQUITECTURA NGMODULE (Angular < 14) ──────────────
// app.module.ts
@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,   // ← declarado aquí
    TaskCardComponent, // ← declarado aquí
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    FormsModule,
    ReactiveFormsModule,
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}

// header.component.ts (NgModule)
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  // ❌ NO tiene standalone: true
  // ❌ NO tiene imports[]
})
export class HeaderComponent {}

// ❓ CONVIERTE HeaderComponent a standalone:`,
          solucion: `// ✅ ARQUITECTURA STANDALONE (Angular 14+, por defecto en 17+)

// header.component.ts (Standalone)
@Component({
  selector: 'app-header',
  standalone: true,              // ← ya no necesita NgModule
  imports: [RouterLink, RouterLinkActive], // ← gestiona sus propias deps
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {}

// main.ts (reemplaza AppModule)
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    // Sin BrowserModule, sin AppModule
  ]
});

// VENTAJAS de Standalone:
// ✅ Cada componente es autocontenido
// ✅ Lazy loading más granular (por componente, no por módulo)
// ✅ Menos boilerplate
// ✅ Más fácil de entender el árbol de dependencias
// ✅ Tree-shaking más eficiente`
        }
      ]
    },

    // ── 20. BUENAS PRÁCTICAS ────────────────────────────────────
    {
      id: 20, icono: '✅',
      titulo: 'Buenas Prácticas',
      descripcion: 'Identifica y corrige errores comunes en código Angular.',
      ejercicios: [
        {
          id: 1, titulo: 'Code Review: encuentra los 6 errores',
          descripcion: 'El siguiente componente tiene 6 errores o malas prácticas. Identifícalos y corrígelos.',
          objetivo: 'Reconocer patrones problemáticos y aplicar las convenciones de Angular.',
          tiempo: '25 min', dificultad: 'Avanzado',
          archivoDestino: 'Ejercicio de análisis — no modifica el proyecto',
          pistas: [
            'Revisa los nombres de archivos y clases.',
            'Fíjate en cómo se inyectan las dependencias.',
            'Busca suscripciones que no se limpian.',
            'Comprueba si hay lógica en el constructor.',
          ],
          codigoPartida: `// ❌ CÓDIGO CON 6 ERRORES — encuéntralos:

// Archivo: MiComponente.ts  ← ERROR 1
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'miComponente',  // ← ERROR 2
  standalone: true,
  template: '<div>{{ datos }}</div>'
})
export class MiComponente implements OnInit {

  datos: any;  // ← ERROR 3
  private sub: any;

  constructor(private http: HttpClient) {
    // ← ERROR 4
    this.sub = this.http.get('/api/datos').subscribe(d => {
      this.datos = d;
    });
  }

  ngOnInit(): void {}

  // El componente NO implementa OnDestroy  ← ERROR 5
  // y no limpia this.sub                   ← ERROR 6
}`,
          solucion: `// ✅ CÓDIGO CORREGIDO:

// ✅ ERROR 1 → nombre de archivo en kebab-case:
// mi-componente.component.ts

// ✅ ERROR 2 → selector con prefijo y kebab-case:
// selector: 'app-mi-componente'

// ✅ ERROR 3 → tipado explícito en lugar de any:
// datos: DatosInterface | null = null;

// ✅ ERROR 4 → lógica en ngOnInit, no en constructor:
// El constructor SOLO inyecta dependencias.

// ✅ ERRORES 5 y 6 → implementar OnDestroy y limpiar:

import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-mi-componente',  // ✅ prefijo + kebab-case
  standalone: true,
  template: '<div>{{ datos | json }}</div>'
})
export class MiComponenteComponent implements OnInit, OnDestroy {

  datos: DatosInterface | null = null;  // ✅ tipado
  private sub?: Subscription;

  private http = inject(HttpClient);  // ✅ inject() en lugar de constructor

  constructor() {}  // ✅ constructor vacío

  ngOnInit(): void {  // ✅ lógica en ngOnInit
    this.sub = this.http.get<DatosInterface>('/api/datos')
      .subscribe(d => this.datos = d);
  }

  ngOnDestroy(): void {  // ✅ limpieza
    this.sub?.unsubscribe();
  }
}`
        }
      ]
    }
  ];
}
