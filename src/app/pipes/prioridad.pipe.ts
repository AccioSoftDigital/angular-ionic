// =============================================================
// ARCHIVO: src/app/pipes/prioridad.pipe.ts
// =============================================================
// ¿QUÉ ES UN PIPE EN ANGULAR?
// Un pipe es una función de transformación que usamos en los TEMPLATES.
// Sintaxis en HTML: {{ valor | nombrePipe }}
// Ejemplo: {{ tarea.prioridad | prioridad }} → muestra "🔴 Alta"
//
// ¿CUÁNDO USAR UN PIPE?
// Cuando necesitas transformar un valor SOLO para mostrarlo en pantalla.
// El pipe NO modifica el dato original, solo cambia cómo se ve.
//
// PIPES BUILT-IN DE ANGULAR (ya vienen incluidos):
//   {{ fecha | date:'dd/MM/yyyy' }}     → formatea fechas
//   {{ precio | currency:'EUR' }}       → formatea moneda
//   {{ texto | uppercase }}             → MAYÚSCULAS
//   {{ texto | lowercase }}             → minúsculas
//   {{ objeto | json }}                 → muestra JSON (útil para debug)
//   {{ array | slice:0:3 }}             → muestra solo los primeros 3
//
// PIPES PERSONALIZADOS (como este):
// Cuando los built-in no son suficientes, creamos los nuestros.
// =============================================================

import { Pipe, PipeTransform } from '@angular/core';
// ↑ Pipe: decorador que marca esta clase como un pipe.
//   PipeTransform: interfaz que obliga a implementar el método 'transform'.

import { TaskPriority } from '../models/task.model';

@Pipe({
  name: 'prioridad',
  // ↑ Este es el nombre que usaremos en el template: {{ valor | prioridad }}

  standalone: true,
  // ↑ Angular 17 usa componentes/pipes/directivas standalone por defecto.
  //   Significa que no necesita estar declarado en un NgModule.
  //   Se importa directamente en los componentes que lo necesitan.

  pure: true,
  // ↑ ¿QUÉ SIGNIFICA 'pure: true'?
  //   Un pipe puro solo se ejecuta cuando el INPUT cambia.
  //   Si el valor es el mismo, Angular reutiliza el resultado anterior.
  //   Esto es una OPTIMIZACIÓN DE RENDIMIENTO importante.
  //
  //   pure: false → el pipe se ejecuta en cada ciclo de detección de cambios.
  //   Usar pure: false solo cuando sea absolutamente necesario (es costoso).
})
export class PrioridadPipe implements PipeTransform {
  // ↑ 'implements PipeTransform' obliga a tener el método 'transform'.
  //   Si no lo implementamos, TypeScript nos dará un error.

  transform(value: TaskPriority): string {
    // ↑ 'transform' es el método que Angular llama cuando usa el pipe.
    //   'value' es el valor que viene antes del pipe: {{ tarea.prioridad | prioridad }}
    //   En este caso, value sería 'alta', 'media' o 'baja'.
    //
    //   Los pipes también pueden recibir argumentos adicionales:
    //   {{ tarea.prioridad | prioridad:'emoji' }}
    //   transform(value: TaskPriority, formato: string = 'texto')
    //   Pero en este caso no los necesitamos.

    switch (value) {
      case 'alta':
        return '🔴 Alta';
        // ↑ Devolvemos un string con emoji + texto.
        //   Podríamos devolver HTML, pero los pipes devuelven strings por convención.
        //   Si necesitamos HTML, usamos una directiva o un componente.
      case 'media':
        return '🟡 Media';
      case 'baja':
        return '🟢 Baja';
      default:
        // ↑ El 'default' en TypeScript con union types es redundante
        //   (TypeScript sabe que solo hay 3 casos), pero es buena práctica
        //   tenerlo para manejar valores inesperados en tiempo de ejecución.
        return value;
    }
  }
}

// =============================================================
// ARCHIVO: src/app/pipes/tiempo-relativo.pipe.ts
// (Incluido aquí para no crear otro archivo — en producción iría separado)
// =============================================================
// Este pipe convierte una fecha en texto relativo: "hace 2 días", "ayer", etc.
// Es un ejemplo de pipe más complejo con lógica real.

@Pipe({
  name: 'tiempoRelativo',
  standalone: true,
  pure: true,
})
export class TiempoRelativoPipe implements PipeTransform {
  transform(value: Date | string | null | undefined): string {
    // ↑ Aceptamos Date, string (ISO), null o undefined.
    //   Ser flexible con los tipos de entrada hace el pipe más robusto.

    if (!value) return 'Sin fecha';
    // ↑ Guard clause: si no hay valor, salimos rápido.
    //   Esto evita anidar el código en un if/else.

    const fecha = value instanceof Date ? value : new Date(value);
    // ↑ Si ya es un Date, lo usamos. Si es string, lo convertimos.
    //   'instanceof' comprueba el tipo en tiempo de ejecución.

    if (isNaN(fecha.getTime())) return 'Fecha inválida';
    // ↑ new Date('texto-no-válido') no lanza error, devuelve "Invalid Date".
    //   getTime() de una fecha inválida devuelve NaN.
    //   Siempre validamos las fechas antes de usarlas.

    const ahora = new Date();
    const diffMs = ahora.getTime() - fecha.getTime();
    // ↑ Diferencia en milisegundos. Puede ser negativa (fecha futura).

    const diffDias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    // ↑ Convertimos ms a días:
    //   1000 ms = 1 segundo
    //   1000 * 60 = 1 minuto
    //   1000 * 60 * 60 = 1 hora
    //   1000 * 60 * 60 * 24 = 1 día

    if (diffDias < 0) return `en ${Math.abs(diffDias)} días`;
    if (diffDias === 0) return 'hoy';
    if (diffDias === 1) return 'ayer';
    if (diffDias < 7) return `hace ${diffDias} días`;
    if (diffDias < 30) return `hace ${Math.floor(diffDias / 7)} semanas`;
    if (diffDias < 365) return `hace ${Math.floor(diffDias / 30)} meses`;
    return `hace ${Math.floor(diffDias / 365)} años`;
  }
}
