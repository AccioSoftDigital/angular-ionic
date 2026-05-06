// =============================================================
// ARCHIVO: src/app/models/task.model.ts
// =============================================================
// ¿POR QUÉ TENEMOS UN ARCHIVO DE MODELOS?
// En Angular (y en TypeScript en general) separamos los "tipos de datos"
// en archivos propios. Esto tiene tres ventajas clave:
//   1. REUTILIZACIÓN: cualquier componente o servicio puede importar
//      este tipo sin duplicar código.
//   2. SEGURIDAD DE TIPOS: TypeScript nos avisará si intentamos usar
//      una propiedad que no existe, evitando bugs en tiempo de compilación.
//   3. DOCUMENTACIÓN VIVA: el modelo describe exactamente qué forma
//      tiene un objeto Task en toda la aplicación.
// =============================================================

// ¿QUÉ ES UN "type" EN TYPESCRIPT?
// Un 'type' es un contrato que define la forma de un objeto.
// Alternativa: también podríamos usar 'interface' — la diferencia
// es que 'interface' permite herencia y declaración múltiple,
// mientras que 'type' es más flexible para uniones y alias.
// Para modelos de datos simples, ambos funcionan igual.

export type TaskPriority = 'alta' | 'media' | 'baja';
// ↑ Esto es un "union type": TaskPriority SOLO puede ser uno de estos
//   tres valores. Si escribimos task.priority = 'urgente', TypeScript
//   nos dará un error. Esto es mucho mejor que usar string libre.

export type TaskStatus = 'pendiente' | 'en-progreso' | 'completada';
// ↑ Mismo concepto: los estados posibles de una tarea están definidos
//   aquí. Cambiar un estado a uno no válido es imposible.

export interface Task {
  // ¿POR QUÉ 'interface' AQUÍ Y NO 'type'?
  // Para objetos con propiedades, 'interface' es la convención en Angular.
  // Es más legible y permite que otras interfaces la extiendan en el futuro.

  id: number;
  // ↑ Identificador único. Usamos number porque vendrá de una base de datos
  //   (auto_increment en MySQL). En una API real, podría ser string (UUID).

  titulo: string;
  // ↑ Título obligatorio. Al ser 'string' (sin '?'), TypeScript exige
  //   que siempre esté presente cuando creamos un objeto Task.

  descripcion: string;
  // ↑ Descripción de la tarea. También obligatoria.

  prioridad: TaskPriority;
  // ↑ Usamos nuestro type personalizado, no 'string'.
  //   Esto garantiza que solo se puedan asignar valores válidos.

  estado: TaskStatus;
  // ↑ Estado actual de la tarea. Mismo patrón que prioridad.

  fechaCreacion: Date;
  // ↑ Usamos Date (tipo nativo de JavaScript) para poder hacer
  //   operaciones de fecha: comparar, formatear, calcular diferencias.

  fechaVencimiento?: Date;
  // ↑ El '?' hace esta propiedad OPCIONAL.
  //   Significa que puede ser Date o undefined.
  //   No todas las tareas tienen fecha límite.

  etiquetas: string[];
  // ↑ Array de strings. Las etiquetas permiten categorizar tareas.
  //   Podría ser [] (array vacío) si no tiene etiquetas.

  completada: boolean;
  // ↑ Booleano simple para saber si está completada.
  //   Podría parecer redundante con 'estado', pero es útil para
  //   filtros rápidos sin comparar strings.
}

// ¿POR QUÉ EXPORTAMOS?
// La palabra 'export' hace que este tipo sea importable desde otros archivos.
// Sin 'export', solo existiría en este archivo y sería inútil.
// En Angular, casi todo se exporta porque los módulos necesitan compartir tipos.
