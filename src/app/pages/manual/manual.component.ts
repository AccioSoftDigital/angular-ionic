// =============================================================
// ARCHIVO: src/app/pages/manual/manual.component.ts
// =============================================================
// Este componente es la GUÍA PEDAGÓGICA del proyecto.
// Se accede en: http://localhost:4200/manual
//
// Propósito: presentar en el navegador, sección a sección,
// todos los conceptos Angular usados en este proyecto,
// con el código real como ejemplo.
//
// DECISIÓN DE DISEÑO: los bloques de código de ejemplo se almacenan
// como propiedades string en el TypeScript y se renderizan con
// interpolación {{ }}. Esto evita que Angular intente
// interpretar el código de ejemplo como directivas reales.
// =============================================================

import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

// Definimos la estructura de cada sección del manual
interface SeccionManual {
  id: number;
  icono: string;
  titulo: string;
  subtitulo: string;
  archivo: string;
}

@Component({
  selector: 'app-manual',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manual.component.html',
  styleUrl: './manual.component.css',
})
export class ManualComponent {

  // =============================================================
  // ESTADO DEL COMPONENTE CON SIGNALS
  // =============================================================
  seccionActiva = signal(0);

  // =============================================================
  // SECCIONES DEL MANUAL (orden pedagógico)
  // =============================================================
  secciones: SeccionManual[] = [
    { id: 0,  icono: '🗂️', titulo: 'Estructura del Proyecto',              subtitulo: 'Qué hace cada archivo y carpeta',                  archivo: 'angular.json, package.json, tsconfig.json, src/' },
    { id: 1,  icono: '🧩', titulo: 'Componentes',                           subtitulo: 'La unidad básica de Angular',                       archivo: 'header.component.ts / .html / .css' },
    { id: 2,  icono: '🔗', titulo: 'Data Binding',                          subtitulo: 'Conectar TypeScript con el HTML',                   archivo: 'task-card.component.html' },
    { id: 3,  icono: '📥', titulo: '@Input y @Output',                      subtitulo: 'Comunicación entre componentes padre e hijo',        archivo: 'task-card.component.ts + task-list.component.ts' },
    { id: 4,  icono: '🔄', titulo: 'Control de Flujo',                      subtitulo: '@if, @for, @else — nueva sintaxis Angular 17',      archivo: 'task-card.component.html, tasks.component.html' },
    { id: 5,  icono: '⚡', titulo: 'Signals',                               subtitulo: 'Reactividad moderna en Angular 17',                 archivo: 'task.service.ts' },
    { id: 6,  icono: '🛠️', titulo: 'Servicios e Inyección de Dependencias', subtitulo: 'Compartir lógica y datos entre componentes',        archivo: 'task.service.ts + inject()' },
    { id: 7,  icono: '🔧', titulo: 'Pipes',                                 subtitulo: 'Transformar datos en el template',                  archivo: 'prioridad.pipe.ts' },
    { id: 8,  icono: '📋', titulo: 'Formularios Reactivos',                 subtitulo: 'FormBuilder, FormGroup, Validators',                archivo: 'task-form.component.ts' },
    { id: 9,  icono: '🗺️', titulo: 'Routing',                              subtitulo: 'Navegación SPA y lazy loading',                     archivo: 'app.routes.ts' },
    { id: 10, icono: '🛡️', titulo: 'Guards',                               subtitulo: 'Proteger rutas con canActivate',                    archivo: 'auth.guard.ts' },
    { id: 11, icono: '📐', titulo: 'Modelos TypeScript',                    subtitulo: 'Interfaces, tipos y enums',                         archivo: 'task.model.ts' },
    { id: 12, icono: '♻️', titulo: 'Ciclo de Vida',                        subtitulo: 'ngOnInit, ngOnDestroy, ngOnChanges',                archivo: 'task-detail.component.ts' },
    { id: 13, icono: '🔭', titulo: 'ViewChild y ContentChild',              subtitulo: 'Acceder al DOM y a componentes hijos',              archivo: 'task-form.component.ts' },
    { id: 14, icono: '🎨', titulo: 'Encapsulación de Estilos',              subtitulo: ':host, ::ng-deep, ViewEncapsulation',               archivo: 'header.component.css, task-card.component.css' },
    { id: 15, icono: '🌐', titulo: 'HttpClient y APIs REST',                subtitulo: 'Llamadas HTTP, observables, interceptors',          archivo: 'task.service.ts (versión con API)' },
    { id: 16, icono: '📌', titulo: 'Directivas Personalizadas',             subtitulo: 'Crear directivas de atributo y estructurales',      archivo: 'src/app/directives/' },
    { id: 17, icono: '⚙️', titulo: 'Change Detection',                     subtitulo: 'OnPush vs Default — optimización de rendimiento',   archivo: 'task-card.component.ts' },
    { id: 18, icono: '📦', titulo: 'Standalone vs NgModule',                subtitulo: 'Evolución de Angular y por qué standalone es mejor',archivo: 'main.ts, app.routes.ts' },
    { id: 19, icono: '✅', titulo: 'Buenas Prácticas',                      subtitulo: 'Convenciones, errores comunes y patrones',          archivo: 'Todo el proyecto' },
  ];

  // Computed: número total de secciones
  totalSecciones = computed(() => this.secciones.length);

  // Computed: porcentaje de progreso en el manual
  progreso = computed(() =>
    Math.round(((this.seccionActiva() + 1) / this.totalSecciones()) * 100)
  );

  // Computed: sección actual completa
  seccionActualObj = computed(() => this.secciones[this.seccionActiva()]);

  // =============================================================
  // BLOQUES DE CÓDIGO — almacenados como strings para evitar
  // que Angular los interprete como directivas
  // =============================================================

  // ── Sección 1: Componentes ────────────────────────────────────
  codigoDecorador = `@Component({
  selector: 'app-header',
  // ↑ Cómo se usa: <app-header /> en otros templates

  standalone: true,
  // ↑ No necesita NgModule (Angular 17+)

  imports: [RouterLink, RouterLinkActive],
  // ↑ Todo lo que usa el template debe declararse aquí

  templateUrl: './header.component.html',
  // ↑ Archivo HTML externo (mejor para componentes grandes)
  // Alternativa inline: template: \`<h1>Hola</h1>\`

  styleUrl: './header.component.css',
  // ↑ Archivo CSS externo (encapsulado automáticamente)
  // Alternativa inline: styles: [\`.clase { color: red }\`]
})
export class HeaderComponent {
  // La clase TypeScript con la lógica del componente
}`;

  // ── Sección 2: Data Binding ───────────────────────────────────
  codigoDataBinding = `<!-- Interpolación: muestra el valor como texto -->
<h3>{{ tarea.titulo }}</h3>

<!-- Property binding: clase CSS condicional -->
<div [class.task-card--completada]="tarea.completada">

<!-- Property binding: atributo title dinámico -->
<button [title]="tarea.completada ? 'Deshacer' : 'Completar'">

<!-- Event binding: escucha el click del usuario -->
<button (click)="onToggle()">

<!-- Property binding: routerLink dinámico con array -->
<a [routerLink]="['/tasks', tarea.id]">

<!-- Interpolación con pipe: transforma el dato antes de mostrarlo -->
<span>{{ tarea.prioridad | prioridad }}</span>`;

  // ── Sección 3: @Input y @Output ───────────────────────────────
  codigoInput = `// En task-card.component.ts (HIJO):
@Input({ required: true }) tarea!: Task;
// ↑ required: true → error si el padre no lo pasa
// ↑ ! → TypeScript: "confío en que siempre tendrá valor"

// En task-list.component.html (PADRE):
<app-task-card [tarea]="item" />
//              ↑ [] = property binding
//              ↑ "item" = variable del padre`;

  codigoOutput = `// En task-card.component.ts (HIJO):
@Output() toggleCompletada = new EventEmitter<number>();
// ↑ EventEmitter<number> → el evento lleva un número (el id)

onToggle(): void {
  this.toggleCompletada.emit(this.tarea.id);
  // ↑ emit() dispara el evento con el valor
}

// En task-list.component.html (PADRE):
<app-task-card
  (toggleCompletada)="onToggleCompletada($event)">
// ↑ () = event binding
// ↑ $event = el valor emitido (el id de la tarea)`;

  // ── Sección 4: Control de flujo ───────────────────────────────
  codigoIfAntes = `<span *ngIf="tareasPendientes > 0">
  {{ tareasPendientes }}
</span>

<!-- Para else necesitabas ng-template: -->
<div *ngIf="lista.length; else vacio">...</div>
<ng-template #vacio>Sin tareas</ng-template>`;

  codigoIfAhora = `@if (tareasPendientes > 0) {
  <span>{{ tareasPendientes }}</span>
}

<!-- @else es nativo y más limpio: -->
@if (lista.length) {
  <div>...</div>
} @else {
  <p>Sin tareas</p>
}`;

  codigoForAntes = `<div *ngFor="let tarea of tareas;
             trackBy: trackById">
  {{ tarea.titulo }}
</div>`;

  codigoForAhora = `@for (tarea of tareas; track tarea.id) {
  <div>{{ tarea.titulo }}</div>
} @empty {
  <p>No hay tareas</p>
}`;

  codigoForVariables = `@for (tarea of tareas; track tarea.id;
      let i = $index, first = $first, last = $last) {
  <div [class.primero]="first" [class.ultimo]="last">
    {{ i + 1 }}. {{ tarea.titulo }}
  </div>
}

<!-- Variables disponibles: -->
<!-- $index  → índice actual (0, 1, 2...) -->
<!-- $first  → true si es el primer elemento -->
<!-- $last   → true si es el último elemento -->
<!-- $even   → true si el índice es par -->
<!-- $odd    → true si el índice es impar -->
<!-- $count  → número total de elementos -->`;

  // ── Sección 5: Signals ────────────────────────────────────────
  codigoSignals = `// En task.service.ts:

// 1. signal() — estado mutable
private _tareas = signal<Task[]>([...tareasIniciales]);
//                ↑ Crea un signal con valor inicial
//                ↑ Solo puede modificarse dentro del servicio (private)

// 2. computed() — valor derivado (solo lectura)
totalTareas = computed(() => this._tareas().length);
tareasPendientes = computed(() =>
  this._tareas().filter(t => !t.completada).length
);
//  ↑ Se recalcula automáticamente cuando _tareas() cambia
//  ↑ Angular cachea el resultado hasta que cambia la dependencia`;

  codigoSignalsModificar = `// LEER: llamar al signal como función
const lista = this._tareas();    // devuelve Task[]
const total = this.totalTareas(); // devuelve number

// MODIFICAR con set() — reemplaza el valor completo
this._tareas.set([]);

// MODIFICAR con update() — transforma el valor actual
this._tareas.update(tareas => [
  ...tareas,
  nuevaTarea
]);`;

  codigoSignalsTemplate = `<!-- En header.component.html: -->
<span>✅ {{ taskService.tareasCompletadas() }}/{{ taskService.totalTareas() }}</span>
<!--                   ↑ Los () son OBLIGATORIOS en el template -->
<!--                     Los signals son funciones getter -->

@if (taskService.tareasPendientes() > 0) {
  <span class="badge">{{ taskService.tareasPendientes() }}</span>
}`;

  // ── Sección 6: Servicios ──────────────────────────────────────
  codigoServicio = `// task.service.ts:
@Injectable({
  providedIn: 'root',
  // ↑ 'root' = una sola instancia para toda la app (Singleton)
  // Angular crea el servicio la primera vez que alguien lo inyecta
  // y reutiliza esa misma instancia en todos los componentes
})
export class TaskService {
  private _tareas = signal<Task[]>([...]);

  // Métodos públicos que los componentes pueden usar:
  agregarTarea(tarea: Omit<Task, 'id'>): void { ... }
  eliminarTarea(id: number): void { ... }
  toggleCompletada(id: number): void { ... }
}`;

  codigoInject = `// FORMA MODERNA (Angular 14+) — recomendada:
export class HeaderComponent {
  taskService = inject(TaskService);
  // ↑ inject() busca la instancia en el árbol de inyectores
  // No necesita constructor
}

// FORMA CLÁSICA (aún válida):
export class HeaderComponent {
  constructor(public taskService: TaskService) {}
  // ↑ Angular inyecta la instancia automáticamente
}`;

  // ── Sección 7: Pipes ──────────────────────────────────────────
  codigoPipesBuiltin = `<!-- Fechas -->
{{ tarea.fechaCreacion | date:'dd/MM/yyyy' }}  <!-- 15/01/2024 -->
{{ tarea.fechaCreacion | date:'longDate' }}    <!-- January 15, 2024 -->

<!-- Texto -->
{{ tarea.estado | titlecase }}   <!-- 'en-progreso' → 'En-Progreso' -->
{{ tarea.titulo | slice:0:50 }} <!-- primeros 50 caracteres -->

<!-- Números -->
{{ precio | currency:'EUR' }}    <!-- 1.234,56 € -->
{{ ratio | percent }}            <!-- 75% -->

<!-- Debug -->
{{ objeto | json }}              <!-- muestra el objeto como JSON -->`;

  codigoPipePersonalizado = `// prioridad.pipe.ts:
@Pipe({
  name: 'prioridad',   // ← nombre que se usa en el template: | prioridad
  standalone: true,    // ← standalone, se importa directamente
  pure: true,          // ← solo se recalcula si cambia el input
})
export class PrioridadPipe implements PipeTransform {
  transform(value: string): string {
    const iconos: Record<string, string> = {
      'alta':  '🔴 Alta',
      'media': '🟡 Media',
      'baja':  '🟢 Baja',
    };
    return iconos[value] ?? value;
  }
}

// Uso en el template:
{{ tarea.prioridad | prioridad }}
// 'alta' → '🔴 Alta'`;

  // ── Sección 8: Formularios ────────────────────────────────────
  codigoFormulario = `// task-form.component.ts:
private fb = inject(FormBuilder);

formulario = this.fb.group({
  titulo: ['', [
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(100),
  ]],
  descripcion: ['', Validators.maxLength(500)],
  prioridad: ['media', Validators.required],
  etiquetas: this.fb.array([]),
  // ↑ FormArray: lista dinámica de controles
});`;

  codigoFormularioHtml = `<!-- task-form.component.html: -->
<form [formGroup]="formulario" (ngSubmit)="onSubmit()">
  <!--  ↑ [formGroup]: conecta el form HTML con el FormGroup del .ts -->
  <!--  ↑ (ngSubmit): se dispara al hacer submit -->

  <input formControlName="titulo">
  <!--    ↑ formControlName: conecta el input con el control -->

  <!-- Mostrar error de validación: -->
  @if (formulario.get('titulo')?.invalid && formulario.get('titulo')?.touched) {
    <span class="error">El título es obligatorio (mín. 3 caracteres)</span>
  }

  <button type="submit" [disabled]="formulario.invalid">Guardar</button>
  <!--                   ↑ Desactiva el botón si el formulario no es válido -->
</form>`;

  codigoFormArray = `// Getter para acceder al FormArray:
get etiquetas(): FormArray {
  return this.formulario.get('etiquetas') as FormArray;
}

// Añadir una etiqueta:
agregarEtiqueta(): void {
  this.etiquetas.push(this.fb.control('', Validators.required));
}

// Eliminar una etiqueta:
eliminarEtiqueta(indice: number): void {
  this.etiquetas.removeAt(indice);
}`;

  // ── Sección 9: Routing ────────────────────────────────────────
  codigoRoutes = `export const routes: Routes = [
  {
    path: '',                    // URL: /
    loadComponent: () => import('./pages/home/home.component')
      .then(m => m.HomeComponent),
    // ↑ LAZY LOADING: el componente se carga solo cuando se navega aquí
    title: 'Inicio — TaskMaster',
    // ↑ Angular actualiza el <title> del documento automáticamente
  },
  {
    path: 'tasks/:id',
    // ↑ :id es un PARÁMETRO DE RUTA
    // Coincide con: /tasks/1, /tasks/42, /tasks/abc
    loadComponent: () => import('./pages/task-detail/task-detail.component')
      .then(m => m.TaskDetailComponent),
  },
  {
    path: '**',
    // ↑ WILDCARD: captura cualquier URL no definida
    // SIEMPRE debe ser la última ruta
    redirectTo: '',
    pathMatch: 'full',
  },
];`;

  codigoRoutingTemplate = `<!-- Enlace estático: -->
<a routerLink="/tasks">Mis Tareas</a>

<!-- Enlace dinámico con parámetro: -->
<a [routerLink]="['/tasks', tarea.id]">Ver detalle</a>

<!-- Marcar enlace activo automáticamente: -->
<a routerLink="/tasks"
   routerLinkActive="clase-activa"
   [routerLinkActiveOptions]="{ exact: true }">
  Tareas
</a>`;

  codigoRoutingTs = `// task-detail.component.ts:
private router = inject(Router);
private route = inject(ActivatedRoute);

// Leer el parámetro :id de la URL:
const id = Number(this.route.snapshot.params['id']);

// Navegar programáticamente:
this.router.navigate(['/tasks']);        // ir a /tasks
this.router.navigate(['/tasks', id]);    // ir a /tasks/42
this.router.navigateByUrl('/');          // ir a la raíz`;

  // ── Sección 10: Guards ────────────────────────────────────────
  codigoGuard = `// auth.guard.ts:
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const estaLogueado = !!localStorage.getItem('usuario');

  if (estaLogueado) {
    return true;  // ← permite la navegación
  }

  // Redirige al login y bloquea la navegación:
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url }
    // ↑ Guarda la URL original para redirigir después del login
  });
};`;

  codigoGuardRuta = `// app.routes.ts:
{
  path: 'admin',
  loadComponent: () => import('./pages/admin/admin.component')
    .then(m => m.AdminComponent),
  canActivate: [authGuard],
  // ↑ Angular ejecuta authGuard antes de cargar este componente
  // Si devuelve false o UrlTree → no navega
  // Si devuelve true → navega normalmente
}`;

  // ── Sección 11: Modelos ───────────────────────────────────────
  codigoModelos = `// Tipo literal: solo puede ser uno de estos valores
export type Prioridad = 'alta' | 'media' | 'baja';
export type EstadoTarea = 'pendiente' | 'en-progreso' | 'completada';

// Interface: define la forma del objeto Task
export interface Task {
  id: number;
  titulo: string;
  descripcion: string;
  completada: boolean;
  prioridad: Prioridad;        // ← solo 'alta', 'media' o 'baja'
  estado: EstadoTarea;         // ← solo los 3 valores definidos
  fechaCreacion: Date;
  fechaVencimiento?: Date;     // ← ? significa opcional (puede ser undefined)
  etiquetas: string[];         // ← array de strings
}`;

  codigoUtilidades = `// Omit<T, K>: Task sin el campo 'id'
type NuevaTarea = Omit<Task, 'id'>;

// Partial<T>: todos los campos de Task son opcionales
type ActualizacionTarea = Partial<Task>;

// Pick<T, K>: solo algunos campos de Task
type ResumenTarea = Pick<Task, 'id' | 'titulo' | 'completada'>;

// Required<T>: todos los campos son obligatorios (elimina el ?)
type TaskCompleta = Required<Task>;`;

  // ── Sección 12: Ciclo de vida ─────────────────────────────────
  codigoCicloVida = `export class TaskDetailComponent implements OnInit, OnDestroy, OnChanges {

  // ngOnInit: se ejecuta UNA VEZ después de que Angular
  // inicializa los @Input() del componente.
  // Aquí se hacen las llamadas HTTP, se leen parámetros de ruta, etc.
  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.tarea = this.taskService.obtenerPorId(id);
  }

  // ngOnChanges: se ejecuta cada vez que cambia un @Input().
  // Recibe un objeto con los valores anteriores y nuevos.
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tarea']) {
      const anterior = changes['tarea'].previousValue;
      const nuevo    = changes['tarea'].currentValue;
      console.log('Tarea cambió:', anterior, '→', nuevo);
    }
  }

  // ngOnDestroy: se ejecuta cuando el componente se elimina del DOM.
  // Aquí se cancelan suscripciones, timers, event listeners, etc.
  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    clearInterval(this.timer);
  }
}`;

  codigoCicloOrden = `// Orden de ejecución de los hooks:
//
// 1. constructor()        → inyección de dependencias
// 2. ngOnChanges()        → primera vez (si hay @Input)
// 3. ngOnInit()           → inicialización del componente
// 4. ngDoCheck()          → detección de cambios manual
// 5. ngAfterContentInit() → después de proyectar ng-content
// 6. ngAfterViewInit()    → después de renderizar la vista
// 7. ngOnChanges()        → cada vez que cambia un @Input
// 8. ngOnDestroy()        → antes de destruir el componente
//
// Los más usados: ngOnInit, ngOnDestroy, ngOnChanges`;

  // ── Sección 13: ViewChild ─────────────────────────────────────
  codigoViewChild = `// Acceder a un elemento del DOM:
export class TaskFormComponent implements AfterViewInit {

  @ViewChild('inputTitulo')
  inputTitulo!: ElementRef<HTMLInputElement>;
  // ↑ ElementRef envuelve el elemento nativo del DOM

  ngAfterViewInit(): void {
    // ngAfterViewInit: la vista ya está renderizada
    // Es el momento correcto para acceder al DOM
    this.inputTitulo.nativeElement.focus();
    // ↑ .nativeElement = el elemento HTML real
  }
}

// En el template:
<input #inputTitulo formControlName="titulo">
//      ↑ #inputTitulo = template reference variable`;

  codigoViewChildComponente = `// Acceder a un componente hijo:
export class TasksComponent implements AfterViewInit {

  @ViewChild(TaskFormComponent)
  formulario!: TaskFormComponent;
  // ↑ Angular busca el primer TaskFormComponent en la vista

  @ViewChildren(TaskCardComponent)
  tarjetas!: QueryList<TaskCardComponent>;
  // ↑ QueryList: lista reactiva de todos los TaskCardComponent

  ngAfterViewInit(): void {
    console.log('Número de tarjetas:', this.tarjetas.length);

    // Escuchar cambios en la lista (si se añaden/eliminan):
    this.tarjetas.changes.subscribe(lista => {
      console.log('Lista actualizada:', lista.length);
    });
  }
}`;

  codigoContentChild = `// ContentChild: accede a contenido proyectado con ng-content
// (diferente a ViewChild que accede a la propia vista)

// Componente padre:
<app-card>
  <app-badge #insignia />  <!-- contenido proyectado -->
</app-card>

// Componente card:
export class CardComponent implements AfterContentInit {

  @ContentChild('insignia')
  insignia!: BadgeComponent;

  ngAfterContentInit(): void {
    // El contenido proyectado ya está disponible aquí
    console.log(this.insignia);
  }
}`;

  // ── Sección 14: Encapsulación de estilos ─────────────────────
  codigoEncapsulacion = `// Angular tiene 3 modos de encapsulación de estilos:

@Component({
  // MODO 1: Emulated (por defecto)
  // Angular añade atributos únicos a los elementos HTML
  // Los estilos solo afectan a este componente
  encapsulation: ViewEncapsulation.Emulated,

  // MODO 2: None
  // Los estilos son globales (afectan a toda la app)
  // Útil para librerías de componentes
  encapsulation: ViewEncapsulation.None,

  // MODO 3: ShadowDom
  // Usa el Shadow DOM nativo del navegador
  // Aislamiento total, pero menos soporte en IE
  encapsulation: ViewEncapsulation.ShadowDom,
})`;

  codigoHost = `/* header.component.css */

/* :host → selecciona el elemento <app-header> en sí mismo */
:host {
  display: block;
  position: sticky;
  top: 0;
  z-index: 100;
}

/* :host-context() → aplica estilos según el contexto del padre */
:host-context(.tema-oscuro) {
  background: #1a1a2e;
}

/* ::ng-deep → rompe la encapsulación (usar con cuidado) */
/* Útil para sobrescribir estilos de librerías externas */
::ng-deep .mat-button {
  border-radius: 8px !important;
}`;

  // ── Sección 15: HttpClient ────────────────────────────────────
  codigoHttpClient = `// main.ts — registrar HttpClient:
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),  // ← añadir esto
  ]
});

// task.service.ts — inyectar y usar:
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.ejemplo.com/tasks';

  // GET: obtener lista
  getTareas(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  // POST: crear tarea
  crearTarea(tarea: Omit<Task, 'id'>): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, tarea);
  }

  // PUT: actualizar tarea
  actualizarTarea(id: number, cambios: Partial<Task>): Observable<Task> {
    return this.http.put<Task>(\`\${this.apiUrl}/\${id}\`, cambios);
  }

  // DELETE: eliminar tarea
  eliminarTarea(id: number): Observable<void> {
    return this.http.delete<void>(\`\${this.apiUrl}/\${id}\`);
  }
}`;

  codigoObservable = `// Consumir un Observable en el componente:
export class TasksComponent implements OnInit, OnDestroy {
  tareas: Task[] = [];
  private sub!: Subscription;

  ngOnInit(): void {
    // subscribe() → ejecuta el callback cuando llegan los datos
    this.sub = this.taskService.getTareas().subscribe({
      next: (data) => this.tareas = data,
      error: (err) => console.error('Error:', err),
      complete: () => console.log('Completado'),
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe(); // ← SIEMPRE cancelar en ngOnDestroy
  }
}

// Alternativa moderna: async pipe (sin necesidad de unsubscribe)
// En el template:
// @for (tarea of (tareas$ | async) ?? []; track tarea.id) { ... }`;

  codigoInterceptor = `// auth.interceptor.ts — añadir token a todas las peticiones:
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');

  if (token) {
    // clone() crea una copia modificada de la petición
    const reqConToken = req.clone({
      headers: req.headers.set('Authorization', \`Bearer \${token}\`)
    });
    return next(reqConToken);
  }

  return next(req);
};

// main.ts — registrar el interceptor:
provideHttpClient(
  withInterceptors([authInterceptor])
)`;

  // ── Sección 16: Directivas personalizadas ─────────────────────
  codigoDirectiva = `// highlight.directive.ts — directiva de atributo:
@Directive({
  selector: '[appHighlight]',  // ← se usa como atributo HTML
  standalone: true,
})
export class HighlightDirective {

  // @Input para recibir el color desde el template
  @Input('appHighlight') color = 'yellow';

  // inject(ElementRef) → acceso al elemento DOM
  private el = inject(ElementRef);

  // HostListener → escucha eventos del elemento host
  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.el.nativeElement.style.backgroundColor = this.color;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.style.backgroundColor = '';
  }
}

// Uso en el template:
<p appHighlight="lightblue">Pasa el ratón por aquí</p>
<p [appHighlight]="colorDinamico">Color dinámico</p>`;

  codigoDirectivaEstructural = `// Si necesitas crear una directiva estructural (como *ngIf):
@Directive({
  selector: '[appSiAdmin]',
  standalone: true,
})
export class SiAdminDirective {
  private vcr = inject(ViewContainerRef);
  private tmpl = inject(TemplateRef);

  @Input()
  set appSiAdmin(esAdmin: boolean) {
    this.vcr.clear();
    if (esAdmin) {
      this.vcr.createEmbeddedView(this.tmpl);
    }
  }
}

// Uso en el template:
<button *appSiAdmin="usuario.esAdmin">Eliminar</button>
// Solo renderiza el botón si usuario.esAdmin es true`;

  // ── Sección 17: Change Detection ─────────────────────────────
  codigoChangeDetection = `// Por defecto (Default): Angular revisa TODOS los componentes
// en cada evento (click, input, timer, petición HTTP...)
// Es simple pero puede ser lento en apps grandes.

// OnPush: Angular solo revisa el componente cuando:
// 1. Cambia una referencia de @Input()
// 2. El componente emite un evento
// 3. Se llama manualmente a markForCheck()
// 4. Un Signal que usa el componente cambia

@Component({
  selector: 'app-task-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // ↑ Activar OnPush para mejor rendimiento
  template: \`...\`,
})
export class TaskCardComponent {
  @Input() tarea!: Task;
  // ↑ Con OnPush, Angular solo re-renderiza si cambia
  //   la REFERENCIA del objeto, no sus propiedades internas
}`;

  codigoOnPushRegla = `// REGLA IMPORTANTE con OnPush:
// Debes usar INMUTABILIDAD — nunca mutar objetos directamente

// ❌ MAL: muta el objeto → Angular no detecta el cambio
this.tarea.completada = true;

// ✅ BIEN: crea un nuevo objeto → nueva referencia → Angular detecta el cambio
this.tarea = { ...this.tarea, completada: true };

// Con Signals no hay este problema:
// Los signals notifican automáticamente aunque uses OnPush
this._tareas.update(lista =>
  lista.map(t => t.id === id ? { ...t, completada: true } : t)
);`;

  // ── Sección 18: Standalone vs NgModule ───────────────────────
  codigoNgModule = `// ANTES (Angular < 14): todo necesitaba un NgModule
@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    TaskCardComponent,
    // ↑ Todos los componentes declarados aquí
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot(routes),
    ReactiveFormsModule,
    // ↑ Módulos importados para toda la app
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}

// Problemas:
// - Código boilerplate innecesario
// - Difícil saber qué usa cada componente
// - Lazy loading más complejo`;

  codigoStandalone = `// AHORA (Angular 17): Standalone Components
// Cada componente declara sus propias dependencias

@Component({
  standalone: true,          // ← sin NgModule
  imports: [
    RouterLink,              // ← solo lo que necesita ESTE componente
    ReactiveFormsModule,
    PrioridadPipe,
  ],
})
export class TaskFormComponent { ... }

// main.ts: arranque sin AppModule
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
  ]
});

// Ventajas:
// ✅ Más simple y explícito
// ✅ Mejor tree-shaking (bundle más pequeño)
// ✅ Lazy loading más fácil
// ✅ Mejor para testing (sin NgModule de prueba)`;

  // ── Sección 19: Buenas prácticas ─────────────────────────────
  codigoConvenciones = `// NOMBRES DE ARCHIVOS (kebab-case):
task-card.component.ts     // ✅
taskCard.component.ts      // ❌

// NOMBRES DE CLASES (PascalCase):
export class TaskCardComponent  // ✅
export class taskCardComponent  // ❌

// NOMBRES DE SELECTORES (kebab-case con prefijo):
selector: 'app-task-card'  // ✅ prefijo 'app-'
selector: 'taskCard'       // ❌

// NOMBRES DE SERVICIOS (PascalCase + Service):
export class TaskService   // ✅
export class Tasks         // ❌

// NOMBRES DE INTERFACES (PascalCase, sin 'I' prefijo):
export interface Task      // ✅ (Angular style)
export interface ITask     // ❌ (Java/C# style, no se usa en Angular)`;

  codigoErroresComunes = `// ❌ ERROR 1: Mutar arrays/objetos directamente con OnPush
this.tareas.push(nueva);          // Angular no detecta el cambio
this.tareas = [...this.tareas, nueva]; // ✅ nueva referencia

// ❌ ERROR 2: Olvidar el track en @for
@for (t of tareas) { ... }        // ❌ Angular lo exige
@for (t of tareas; track t.id) { ... } // ✅

// ❌ ERROR 3: Suscribirse sin desuscribirse
ngOnInit() {
  this.http.get('/api').subscribe(d => this.data = d);
  // ↑ Memory leak si el componente se destruye
}
// ✅ Usar async pipe o unsubscribe en ngOnDestroy

// ❌ ERROR 4: Lógica de negocio en el componente
onSubmit() {
  // Calcular precio, validar stock, llamar API... ← todo esto en el servicio
}
// ✅ El componente solo gestiona la UI, el servicio gestiona los datos

// ❌ ERROR 5: Usar any en TypeScript
const datos: any = respuesta;     // pierde el tipado
const datos: Task[] = respuesta;  // ✅ tipado correcto`;

  codigoPatrones = `// PATRÓN: Contenedor vs Presentacional

// Componente CONTENEDOR (smart):
// - Inyecta servicios
// - Gestiona el estado
// - Pasa datos a los hijos
export class TasksComponent {
  taskService = inject(TaskService);
  tareas = this.taskService.tareas;  // Signal del servicio
}

// Componente PRESENTACIONAL (dumb):
// - Solo recibe @Input()
// - Solo emite @Output()
// - No conoce el servicio
// - Fácil de reutilizar y testear
export class TaskCardComponent {
  @Input({ required: true }) tarea!: Task;
  @Output() toggle = new EventEmitter<number>();
}

// PATRÓN: Single Responsibility
// Cada clase/función hace UNA sola cosa
// Si un componente tiene más de 200 líneas → dividirlo`;

  // =============================================================
  // MÉTODOS DE NAVEGACIÓN
  // =============================================================

  irA(indice: number): void {
    if (indice >= 0 && indice < this.secciones.length) {
      this.seccionActiva.set(indice);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  siguiente(): void {
    this.irA(this.seccionActiva() + 1);
  }

  anterior(): void {
    this.irA(this.seccionActiva() - 1);
  }

  esPrimera(): boolean {
    return this.seccionActiva() === 0;
  }

  esUltima(): boolean {
    return this.seccionActiva() === this.secciones.length - 1;
  }
}
