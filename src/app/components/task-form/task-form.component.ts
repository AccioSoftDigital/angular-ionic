// =============================================================
// ARCHIVO: src/app/components/task-form/task-form.component.ts
// =============================================================
// FORMULARIOS REACTIVOS EN ANGULAR
// ¿QUÉ SON LOS FORMULARIOS REACTIVOS?
// Son formularios donde la lógica de validación vive en el TypeScript,
// no en el HTML. Esto los hace más testables, predecibles y potentes.
//
// COMPARACIÓN:
// Template-driven forms: validación en el HTML con directivas (ngModel).
//   Más simple, menos control. Bueno para formularios básicos.
// Reactive forms: validación en TypeScript con FormGroup/FormControl.
//   Más verboso, más control. Recomendado para formularios complejos.
//
// En Angular profesional → siempre Reactive Forms.
// =============================================================

import { Component, Output, EventEmitter, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
// ↑ ReactiveFormsModule: módulo que habilita los formularios reactivos.
//   FormBuilder: servicio que simplifica la creación de FormGroup.
//   FormGroup: representa un formulario completo (grupo de controles).
//   Validators: colección de validadores built-in (required, minLength, etc.).
//   FormArray: array dinámico de controles (para listas variables).

import { CommonModule } from '@angular/common';
import { Task, TaskPriority, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  // ↑ ReactiveFormsModule es OBLIGATORIO para usar [formGroup], formControlName, etc.

  template: `
    <div class="task-form">
      <h2 class="task-form__titulo">➕ Nueva Tarea</h2>

      <!-- [formGroup]="formulario": conecta este form HTML con nuestro FormGroup.
           Angular sincroniza automáticamente los valores entre ambos.
           (ngSubmit)="onSubmit()": se llama cuando el usuario envía el formulario. -->
      <form [formGroup]="formulario" (ngSubmit)="onSubmit()" class="task-form__form">

        <!-- CAMPO: TÍTULO -->
        <div class="task-form__campo">
          <label class="task-form__label" for="titulo">
            Título <span class="task-form__requerido">*</span>
          </label>
          <input
            id="titulo"
            type="text"
            formControlName="titulo"
            class="task-form__input"
            [class.task-form__input--error]="campoInvalido('titulo')"
            placeholder="Ej: Implementar autenticación JWT"
          />
          <!-- formControlName: conecta este input con el FormControl 'titulo'.
               Angular maneja el value, los cambios y la validación automáticamente.
               NO necesitamos [(ngModel)] ni event listeners manuales. -->
          @if (campoInvalido('titulo')) {
            <span class="task-form__error">
              @if (formulario.get('titulo')?.errors?.['required']) {
                El título es obligatorio
              }
              @if (formulario.get('titulo')?.errors?.['minlength']) {
                Mínimo 3 caracteres
              }
              @if (formulario.get('titulo')?.errors?.['maxlength']) {
                Máximo 100 caracteres
              }
            </span>
            <!-- formulario.get('titulo')?.errors: accede a los errores del control.
                 El '?' es optional chaining: si get() devuelve null, no falla.
                 errors?.['required']: accedemos al error específico.
                 Angular pone true en el error cuando la validación falla. -->
          }
        </div>

        <!-- CAMPO: DESCRIPCIÓN -->
        <div class="task-form__campo">
          <label class="task-form__label" for="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            formControlName="descripcion"
            class="task-form__input task-form__textarea"
            placeholder="Describe qué hay que hacer y por qué..."
            rows="3"
          ></textarea>
        </div>

        <!-- CAMPOS EN FILA: PRIORIDAD Y ESTADO -->
        <div class="task-form__fila">
          <div class="task-form__campo">
            <label class="task-form__label" for="prioridad">Prioridad</label>
            <select id="prioridad" formControlName="prioridad" class="task-form__input">
              <!-- Los <option> son estáticos aquí, pero podrían generarse con @for -->
              <option value="alta">🔴 Alta</option>
              <option value="media">🟡 Media</option>
              <option value="baja">🟢 Baja</option>
            </select>
          </div>

          <div class="task-form__campo">
            <label class="task-form__label" for="estado">Estado inicial</label>
            <select id="estado" formControlName="estado" class="task-form__input">
              <option value="pendiente">Pendiente</option>
              <option value="en-progreso">En progreso</option>
            </select>
          </div>
        </div>

        <!-- CAMPO: FECHA DE VENCIMIENTO -->
        <div class="task-form__campo">
          <label class="task-form__label" for="fechaVencimiento">
            Fecha límite <span class="task-form__opcional">(opcional)</span>
          </label>
          <input
            id="fechaVencimiento"
            type="date"
            formControlName="fechaVencimiento"
            class="task-form__input"
            [min]="hoy"
          />
          <!-- [min]="hoy": binding de propiedad. No permite fechas pasadas.
               'hoy' es una propiedad del componente con la fecha actual. -->
        </div>

        <!-- CAMPO: ETIQUETAS (FormArray dinámico) -->
        <div class="task-form__campo">
          <label class="task-form__label">Etiquetas</label>
          <div class="task-form__etiquetas-container">
            <!-- formArrayName: conecta este div con el FormArray 'etiquetas' -->
            <div formArrayName="etiquetas" class="task-form__etiquetas-lista">
              @for (control of etiquetasArray.controls; track $index) {
                <!-- $index: variable especial de @for con el índice actual.
                     Otras variables: $first, $last, $even, $odd, $count -->
                <div class="task-form__etiqueta-item">
                  <input
                    [formControlName]="$index"
                    class="task-form__input task-form__input--etiqueta"
                    placeholder="ej: angular"
                  />
                  <!-- [formControlName]="$index": binding dinámico al índice.
                       Cada control del FormArray tiene su índice como nombre. -->
                  <button type="button"
                          (click)="eliminarEtiqueta($index)"
                          class="task-form__btn-remove">
                    ✕
                  </button>
                </div>
              }
            </div>
            <button type="button"
                    (click)="agregarEtiqueta()"
                    class="task-form__btn-add"
                    [disabled]="etiquetasArray.length >= 5">
              <!-- [disabled]="condición": deshabilita el botón si hay 5 etiquetas.
                   Los [] indican binding de propiedad (expresión TypeScript). -->
              + Añadir etiqueta
            </button>
          </div>
        </div>

        <!-- BOTONES DE ACCIÓN -->
        <div class="task-form__acciones">
          <button type="button"
                  (click)="onCancelar()"
                  class="task-form__btn task-form__btn--cancelar">
            Cancelar
          </button>
          <button type="submit"
                  class="task-form__btn task-form__btn--guardar"
                  [disabled]="formulario.invalid">
            <!-- formulario.invalid: true si alguna validación falla.
                 Deshabilita el botón de guardar hasta que el formulario sea válido. -->
            💾 Guardar tarea
          </button>
        </div>

        <!-- DEBUG: ESTADO DEL FORMULARIO (útil en desarrollo) -->
        <details class="task-form__debug">
          <summary>🔍 Debug: Estado del formulario</summary>
          <pre>{{ formulario.value | json }}</pre>
          <!-- | json: pipe built-in que convierte cualquier objeto a JSON legible.
               Muy útil para depurar durante el desarrollo. -->
          <p>Válido: {{ formulario.valid }} | Tocado: {{ formulario.touched }}</p>
        </details>
      </form>
    </div>
  `,

  styles: [`
    .task-form {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      border: 1px solid #e2e8f0;
      max-width: 600px;
    }

    .task-form__titulo {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1e293b;
      margin: 0 0 1.5rem;
    }

    .task-form__form { display: flex; flex-direction: column; gap: 1.25rem; }

    .task-form__campo { display: flex; flex-direction: column; gap: 0.4rem; }

    .task-form__fila {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .task-form__label {
      font-size: 0.875rem;
      font-weight: 600;
      color: #374151;
    }

    .task-form__requerido { color: #e94560; }
    .task-form__opcional { color: #94a3b8; font-weight: 400; font-size: 0.8rem; }

    .task-form__input {
      padding: 0.625rem 0.875rem;
      border: 1px solid #d1d5db;
      border-radius: 8px;
      font-size: 0.9rem;
      color: #1e293b;
      transition: border-color 0.15s;
      outline: none;
      width: 100%;
      box-sizing: border-box;
    }

    .task-form__input:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.1); }
    .task-form__input--error { border-color: #e94560; }
    .task-form__textarea { resize: vertical; min-height: 80px; }

    .task-form__error {
      font-size: 0.8rem;
      color: #e94560;
    }

    .task-form__etiquetas-container { display: flex; flex-direction: column; gap: 0.5rem; }
    .task-form__etiquetas-lista { display: flex; flex-direction: column; gap: 0.4rem; }

    .task-form__etiqueta-item { display: flex; gap: 0.5rem; align-items: center; }
    .task-form__input--etiqueta { flex: 1; }

    .task-form__btn-remove {
      background: none;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      cursor: pointer;
      padding: 4px 8px;
      color: #94a3b8;
    }

    .task-form__btn-add {
      background: none;
      border: 1px dashed #d1d5db;
      border-radius: 8px;
      padding: 0.5rem;
      cursor: pointer;
      color: #64748b;
      font-size: 0.85rem;
    }

    .task-form__btn-add:disabled { opacity: 0.5; cursor: not-allowed; }

    .task-form__acciones { display: flex; gap: 0.75rem; justify-content: flex-end; }

    .task-form__btn {
      padding: 0.625rem 1.5rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      border: none;
      transition: all 0.15s;
    }

    .task-form__btn--cancelar {
      background: #f1f5f9;
      color: #64748b;
    }

    .task-form__btn--guardar {
      background: #e94560;
      color: white;
    }

    .task-form__btn--guardar:disabled { opacity: 0.5; cursor: not-allowed; }

    .task-form__debug {
      background: #f8fafc;
      border-radius: 8px;
      padding: 0.75rem;
      font-size: 0.8rem;
    }

    .task-form__debug pre { margin: 0.5rem 0 0; overflow: auto; }
  `]
})
export class TaskFormComponent {

  @Output() tareaCreada = new EventEmitter<Omit<Task, 'id' | 'fechaCreacion'>>();
  @Output() cancelado = new EventEmitter<void>();
  // ↑ EventEmitter<void>: el evento no lleva datos, solo notifica que ocurrió.

  // Inyectamos FormBuilder para crear el formulario de forma más concisa
  private fb = inject(FormBuilder);
  // ↑ FormBuilder es un servicio de Angular que simplifica la creación
  //   de FormGroup y FormControl. Sin él, tendríamos que escribir:
  //   new FormGroup({ titulo: new FormControl('', [Validators.required]) })
  //   Con él: this.fb.group({ titulo: ['', [Validators.required]] })

  // CREACIÓN DEL FORMULARIO REACTIVO
  formulario: FormGroup = this.fb.group({
    // ↑ fb.group() crea un FormGroup.
    //   Cada propiedad es un FormControl.
    //   Formato: [valorInicial, [validadores]]

    titulo: ['', [
      Validators.required,
      // ↑ required: el campo no puede estar vacío.
      Validators.minLength(3),
      // ↑ minLength(3): mínimo 3 caracteres.
      Validators.maxLength(100),
      // ↑ maxLength(100): máximo 100 caracteres.
    ]],

    descripcion: [''],
    // ↑ Sin validadores: el campo es opcional.

    prioridad: ['media' as TaskPriority],
    // ↑ Valor inicial: 'media'. El 'as TaskPriority' es un type assertion.

    estado: ['pendiente' as TaskStatus],

    fechaVencimiento: [null],
    // ↑ null: sin fecha por defecto.

    etiquetas: this.fb.array([]),
    // ↑ fb.array(): crea un FormArray vacío.
    //   Los FormArray son para listas dinámicas de controles.
    //   Podemos añadir y eliminar controles en tiempo de ejecución.
  });

  // Getter para acceder al FormArray de etiquetas de forma tipada
  get etiquetasArray() {
    return this.formulario.get('etiquetas') as FormArray;
    // ↑ formulario.get('etiquetas') devuelve AbstractControl.
    //   El 'as FormArray' es un type assertion: le decimos a TypeScript
    //   que sabemos que es un FormArray, no solo AbstractControl.
    //   Esto nos da acceso a los métodos específicos de FormArray.
  }

  // Fecha de hoy en formato YYYY-MM-DD para el atributo min del input date
  hoy = new Date().toISOString().split('T')[0];
  // ↑ toISOString() → "2024-01-15T10:30:00.000Z"
  //   split('T')[0] → "2024-01-15"
  //   El input type="date" espera formato YYYY-MM-DD.

  // MÉTODOS DEL FORMULARIO

  campoInvalido(nombre: string): boolean {
    const control = this.formulario.get(nombre);
    // ↑ formulario.get('nombre'): accede al FormControl por nombre.

    return !!(control?.invalid && control?.touched);
    // ↑ invalid: true si alguna validación falla.
    //   touched: true si el usuario ha interactuado con el campo.
    //   Mostramos el error solo si el campo es inválido Y ha sido tocado.
    //   Sin 'touched', mostraríamos errores antes de que el usuario escriba.
    //   !! convierte a boolean (doble negación).
  }

  agregarEtiqueta(): void {
    // Añadimos un nuevo FormControl vacío al FormArray
    this.etiquetasArray.push(this.fb.control(''));
    // ↑ push(): añade un control al final del FormArray.
    //   fb.control(''): crea un FormControl con valor inicial vacío.
  }

  eliminarEtiqueta(index: number): void {
    this.etiquetasArray.removeAt(index);
    // ↑ removeAt(index): elimina el control en esa posición.
  }

  onSubmit(): void {
    if (this.formulario.invalid) return;
    // ↑ Guard clause: si el formulario no es válido, no hacemos nada.
    //   Aunque el botón está deshabilitado, es buena práctica verificar aquí también.

    const valores = this.formulario.value;
    // ↑ formulario.value: objeto con todos los valores actuales del formulario.

    // Construimos el objeto de tarea limpiando los datos
    const nuevaTarea: Omit<Task, 'id' | 'fechaCreacion'> = {
      titulo: valores.titulo.trim(),
      // ↑ .trim(): elimina espacios al inicio y final.
      descripcion: valores.descripcion?.trim() || '',
      prioridad: valores.prioridad,
      estado: valores.estado,
      fechaVencimiento: valores.fechaVencimiento
        ? new Date(valores.fechaVencimiento)
        : undefined,
      // ↑ Si hay fecha, la convertimos a Date. Si no, undefined.
      etiquetas: valores.etiquetas
        .filter((e: string) => e.trim() !== '')
        .map((e: string) => e.trim().toLowerCase()),
      // ↑ Filtramos etiquetas vacías y las normalizamos a minúsculas.
      completada: false,
    };

    this.tareaCreada.emit(nuevaTarea);
    // ↑ Emitimos el evento con la nueva tarea.
    //   El componente padre la recibirá y la añadirá al servicio.

    this.formulario.reset({
      prioridad: 'media',
      estado: 'pendiente',
      etiquetas: [],
    });
    // ↑ reset(): limpia el formulario y restaura los valores por defecto.
    //   Pasamos los valores que queremos mantener (prioridad y estado).
    //   También limpiamos el FormArray de etiquetas.
    while (this.etiquetasArray.length > 0) {
      this.etiquetasArray.removeAt(0);
    }
  }

  onCancelar(): void {
    this.cancelado.emit();
    // ↑ Notificamos al padre que el usuario canceló.
    //   El padre decidirá qué hacer (ocultar el formulario, navegar, etc.)
  }
}
