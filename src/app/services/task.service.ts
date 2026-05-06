// =============================================================
// ARCHIVO: src/app/services/task.service.ts
// =============================================================
// ¿QUÉ ES UN SERVICIO EN ANGULAR?
// Un servicio es una clase que contiene LÓGICA DE NEGOCIO y ESTADO.
// Los componentes son para mostrar datos; los servicios para gestionarlos.
//
// ¿POR QUÉ SEPARAR LÓGICA EN SERVICIOS?
// 1. Reutilización: varios componentes pueden usar el mismo servicio.
// 2. Testabilidad: es más fácil testear lógica sin UI.
// 3. Separación de responsabilidades: componente = vista, servicio = lógica.
//
// ¿QUÉ ES 'providedIn: root'?
// Significa que Angular crea UNA SOLA instancia del servicio (singleton)
// y la comparte con TODOS los componentes de la aplicación.
// Si el Header y TasksPage usan el mismo servicio, ven los mismos datos.
//
// SIGNALS EN ANGULAR 17:
// Los signals son la nueva forma de gestionar estado reactivo en Angular.
// Antes se usaba BehaviorSubject (RxJS) — más complejo.
// Ahora: signal(), computed(), effect() — más simple y eficiente.
// =============================================================

import { Injectable, signal, computed } from '@angular/core';
// ↑ Injectable: decorador que marca esta clase como inyectable.
//   signal: crea un valor reactivo.
//   computed: crea un valor derivado de otros signals.

import { Task, TaskStatus } from '../models/task.model';

@Injectable({
  providedIn: 'root',
  // ↑ 'root': instancia única compartida en toda la app.
  //   Alternativas:
  //   providedIn: 'any' → instancia nueva por módulo lazy
  //   Sin providedIn → hay que declararlo en providers[] del componente
})
export class TaskService {

  // =============================================================
  // ESTADO CON SIGNALS
  // =============================================================

  // Signal principal: array de tareas
  tasks = signal<Task[]>([
    // ↑ signal<Task[]>([...]): crea un signal con valor inicial.
    //   Task[] es el tipo TypeScript: array de objetos Task.
    //   El valor inicial son las tareas de ejemplo.
    //
    //   Para LEER el valor: this.tasks()  ← los () son obligatorios
    //   Para CAMBIAR el valor: this.tasks.set([...])
    //   Para ACTUALIZAR basándose en el valor anterior: this.tasks.update(prev => [...prev, nuevaTarea])

    {
      id: 1,
      titulo: 'Configurar proyecto Angular 17',
      descripcion: 'Crear la estructura base con standalone components, routing y estilos globales.',
      prioridad: 'alta',
      estado: 'completada',
      completada: true,
      fechaCreacion: new Date('2024-01-10'),
      etiquetas: ['angular', 'setup'],
    },
    {
      id: 2,
      titulo: 'Implementar TaskService con Signals',
      descripcion: 'Crear el servicio con signal(), computed() y los métodos CRUD.',
      prioridad: 'alta',
      estado: 'completada',
      completada: true,
      fechaCreacion: new Date('2024-01-11'),
      etiquetas: ['signals', 'servicio'],
    },
    {
      id: 3,
      titulo: 'Crear componente TaskCard',
      descripcion: 'Componente presentacional con @Input y @Output para mostrar una tarea.',
      prioridad: 'media',
      estado: 'completada',
      completada: true,
      fechaCreacion: new Date('2024-01-12'),
      etiquetas: ['componente', 'ui'],
    },
    {
      id: 4,
      titulo: 'Formulario reactivo con validaciones',
      descripcion: 'FormGroup, FormControl, Validators y FormArray para crear tareas.',
      prioridad: 'alta',
      estado: 'en-progreso',
      completada: false,
      fechaCreacion: new Date('2024-01-13'),
      fechaVencimiento: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // en 2 días
      etiquetas: ['formularios', 'validacion'],
    },
    {
      id: 5,
      titulo: 'Pipes personalizados',
      descripcion: 'Crear PrioridadPipe y TiempoRelativoPipe para transformar datos en el template.',
      prioridad: 'media',
      estado: 'pendiente',
      completada: false,
      fechaCreacion: new Date('2024-01-14'),
      etiquetas: ['pipes'],
    },
    {
      id: 6,
      titulo: 'Routing con lazy loading',
      descripcion: 'Configurar rutas con loadComponent() para cargar componentes bajo demanda.',
      prioridad: 'baja',
      estado: 'pendiente',
      completada: false,
      fechaCreacion: new Date('2024-01-15'),
      fechaVencimiento: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // en 7 días
      etiquetas: ['routing', 'performance'],
    },
  ]);

  // Signal para el filtro activo
  filtroActivo = signal<TaskStatus | 'todas'>('todas');
  // ↑ El tipo es una unión: TaskStatus | 'todas'
  //   Esto garantiza que solo podemos poner valores válidos.

  // =============================================================
  // COMPUTED SIGNALS (valores derivados)
  // =============================================================
  // computed(): crea un signal que se recalcula automáticamente
  // cuando cambian los signals de los que depende.
  // Es como una propiedad calculada, pero reactiva.

  // Tareas filtradas según el filtro activo
  tareasFiltradas = computed(() => {
    // ↑ Este computed depende de: this.tasks() y this.filtroActivo()
    //   Cuando cualquiera de los dos cambia, tareasFiltradas se recalcula.

    const filtro = this.filtroActivo();
    const todasLasTareas = this.tasks();

    if (filtro === 'todas') return todasLasTareas;
    return todasLasTareas.filter(t => t.estado === filtro);
  });

  // Total de tareas
  totalTareas = computed(() => this.tasks().length);
  // ↑ Computed simple: solo depende de tasks().

  // Tareas completadas
  tareasCompletadas = computed(() =>
    this.tasks().filter(t => t.completada).length
  );

  // Tareas pendientes (no completadas)
  tareasPendientes = computed(() =>
    this.tasks().filter(t => !t.completada).length
  );

  // Tareas por prioridad (objeto con contadores)
  tareasPorPrioridad = computed(() => {
    const tareas = this.tasks();
    return {
      alta: tareas.filter(t => t.prioridad === 'alta' && !t.completada).length,
      media: tareas.filter(t => t.prioridad === 'media' && !t.completada).length,
      baja: tareas.filter(t => t.prioridad === 'baja' && !t.completada).length,
    };
  });

  // =============================================================
  // MÉTODOS CRUD
  // =============================================================

  agregarTarea(datos: Omit<Task, 'id' | 'fechaCreacion'>): void {
    // ↑ Omit<Task, 'id' | 'fechaCreacion'>: tipo Task sin los campos 'id' y 'fechaCreacion'.
    //   El servicio genera el id y la fecha automáticamente.
    //   El componente solo pasa los datos que el usuario introduce.

    const nuevaTarea: Task = {
      ...datos,
      // ↑ Spread operator: copia todas las propiedades de 'datos'.
      id: this.generarId(),
      fechaCreacion: new Date(),
    };

    this.tasks.update(prev => [...prev, nuevaTarea]);
    // ↑ update(): recibe una función que toma el valor anterior y devuelve el nuevo.
    //   [...prev, nuevaTarea]: spread del array anterior + nueva tarea al final.
    //   Esto crea un NUEVO array (inmutabilidad), no modifica el anterior.
    //   La inmutabilidad es importante para que Angular detecte los cambios.
  }

  toggleCompletada(id: number): void {
    this.tasks.update(prev =>
      prev.map(tarea =>
        tarea.id === id
          ? {
              ...tarea,
              completada: !tarea.completada,
              estado: !tarea.completada ? 'completada' : 'pendiente',
              // ↑ Si completamos → estado 'completada'. Si descompletamos → 'pendiente'.
            }
          : tarea
          // ↑ Las tareas que no coinciden con el id se devuelven sin cambios.
      )
    );
    // ↑ map(): crea un nuevo array transformando cada elemento.
    //   Solo modificamos la tarea con el id dado, el resto permanece igual.
  }

  eliminarTarea(id: number): void {
    this.tasks.update(prev => prev.filter(t => t.id !== id));
    // ↑ filter(): crea un nuevo array con solo los elementos que pasan el test.
    //   t.id !== id → mantiene todas las tareas EXCEPTO la que queremos eliminar.
  }

  cambiarFiltro(filtro: TaskStatus | 'todas'): void {
    this.filtroActivo.set(filtro);
    // ↑ set(): establece un nuevo valor en el signal.
    //   Todos los computed que dependen de filtroActivo se recalculan.
    //   Todos los componentes que usan filtroActivo() se re-renderizan.
  }

  // Método privado para generar IDs únicos
  private generarId(): number {
    // ↑ private: solo se puede usar dentro de esta clase.
    //   Los componentes no necesitan saber cómo se generan los IDs.

    const tareas = this.tasks();
    if (tareas.length === 0) return 1;
    return Math.max(...tareas.map(t => t.id)) + 1;
    // ↑ Math.max(...array): obtiene el máximo del array.
    //   El spread (...) convierte el array en argumentos individuales.
    //   Sumamos 1 para que el nuevo ID sea siempre mayor que el máximo actual.
  }
}
