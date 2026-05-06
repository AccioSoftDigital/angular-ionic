# Guía de archivos de configuración — Angular 17

> **AccioSoft Dev Academy** — Explicación detallada de cada archivo del proyecto.

---

## `package.json` — El "carnet de identidad" del proyecto

```json
{
  "name": "angular-demo-clase",
  "version": "1.0.0",
  "description": "Proyecto didáctico Angular 17"
```

**¿Qué es?** El archivo que Node.js usa para saber qué es este proyecto y qué necesita para funcionar.  
Cuando haces `npm install`, Node lee este archivo y descarga todo lo que está listado.

### Scripts — Atajos de terminal

```json
"scripts": {
  "start": "ng serve",    ← npm start  → levanta el servidor de desarrollo en localhost:4200
  "build": "ng build",    ← npm run build → compila el proyecto para producción (carpeta dist/)
  "watch": "ng build --watch --configuration development"  ← recompila automáticamente al guardar
}
```

**¿Por qué `ng serve` y no simplemente abrir el HTML?**  
Angular es una SPA (Single Page Application). El HTML generado necesita un servidor que:
- Sirva los archivos JavaScript compilados
- Gestione las rutas (cuando vas a `/tasks`, devuelve el mismo `index.html`)
- Recargue automáticamente al hacer cambios (Hot Module Replacement)

### Dependencies vs DevDependencies

```json
"dependencies": { ... }     ← Paquetes necesarios en PRODUCCIÓN (van al bundle final)
"devDependencies": { ... }  ← Paquetes solo para DESARROLLO (no van al bundle final)
```

**Regla de oro:** Si el usuario final necesita ese código para que la app funcione → `dependencies`.  
Si solo lo necesitas tú para desarrollar → `devDependencies`.

### Paquetes explicados

| Paquete | Para qué sirve |
|---------|----------------|
| `@angular/core` | El núcleo de Angular: `Component`, `Injectable`, `signal`, etc. |
| `@angular/common` | Directivas comunes: `@if`, `@for`, `DatePipe`, `AsyncPipe` |
| `@angular/forms` | Formularios: `ReactiveFormsModule`, `FormGroup`, `FormControl` |
| `@angular/router` | Enrutamiento: `RouterLink`, `RouterOutlet`, `ActivatedRoute` |
| `@angular/animations` | Animaciones de Angular |
| `@angular/platform-browser` | Integración con el DOM del navegador |
| `rxjs` | Programación reactiva: `Observable`, `Subject`, `BehaviorSubject` |
| `zone.js` | Detección de cambios automática (Angular lo necesita internamente) |
| `tslib` | Helpers de TypeScript compilado (reduce el tamaño del bundle) |
| `@angular/cli` | Herramienta de línea de comandos: `ng generate`, `ng serve`, etc. |
| `@angular/compiler-cli` | Compilador de Angular (convierte templates a JavaScript) |
| `typescript` | El lenguaje TypeScript (solo en devDependencies porque se compila) |

### El símbolo `^` y `~` en versiones

```
"@angular/core": "^17.3.0"
                  ↑ ↑ ↑
                  | | └── patch: correcciones de bugs
                  | └──── minor: nuevas funcionalidades compatibles
                  └────── major: cambios que pueden romper compatibilidad

^ (caret):  permite actualizar minor y patch → ^17.3.0 acepta 17.4.0, 17.5.0, pero NO 18.0.0
~ (tilde):  permite actualizar solo patch    → ~7.8.0 acepta 7.8.1, 7.8.2, pero NO 7.9.0
```

---

## `angular.json` — La configuración del CLI de Angular

Este es el archivo más complejo. Le dice al Angular CLI cómo construir, servir y testear el proyecto.

```json
{
  "$schema": "...",         ← URL del schema JSON para autocompletado en VS Code
  "version": 1,             ← Versión del formato de angular.json
  "newProjectRoot": "projects",  ← Dónde crear nuevos proyectos (monorepo)
  "projects": {
    "angular-demo-clase": {  ← Nombre del proyecto (igual que en package.json)
      "projectType": "application",  ← "application" o "library"
      "root": "",            ← Carpeta raíz del proyecto
      "sourceRoot": "src",   ← Dónde está el código fuente
      "prefix": "app",       ← Prefijo de los selectores: app-header, app-card, etc.
```

### La sección `architect` — Cómo construir el proyecto

```json
"architect": {
  "build": {               ← Configuración para 'ng build'
    "builder": "@angular-devkit/build-angular:application",
    "options": {
      "outputPath": "dist/angular-demo-clase",  ← Dónde se guarda el build
      "index": "src/index.html",               ← El HTML base
      "browser": "src/main.ts",                ← El punto de entrada de la app
      "tsConfig": "tsconfig.app.json",         ← Configuración TypeScript
      "assets": ["src/favicon.ico", "src/assets"],  ← Archivos que se copian tal cual
      "styles": ["src/styles.css"],            ← Estilos globales
      "scripts": []                            ← Scripts JS globales (jQuery, etc.)
    },
    "configurations": {
      "production": {
        "budgets": [...],    ← Límites de tamaño del bundle (alerta si es muy grande)
        "outputHashing": "all",  ← Añade hash al nombre: main.abc123.js (cache busting)
        "optimization": true     ← Minifica y optimiza el código
      },
      "development": {
        "optimization": false,   ← Sin minificación (más fácil de debuggear)
        "extractLicenses": false,
        "sourceMap": true        ← Mapas de fuente para ver el TypeScript original en DevTools
      }
    }
  },
  "serve": {               ← Configuración para 'ng serve'
    "options": {
      "port": 4200           ← Puerto del servidor de desarrollo
    }
  }
}
```

**¿Por qué hay configuraciones `production` y `development`?**  
En desarrollo queremos: código legible, source maps, recarga automática.  
En producción queremos: código minificado, sin comentarios, máxima velocidad.  
`ng build` usa `production` por defecto. `ng serve` usa `development`.

---

## `tsconfig.json` — Configuración de TypeScript

```json
{
  "compileOnSave": false,
  "compilerOptions": {
    "outDir": "./dist/out-tsc",    ← Dónde va el JS compilado (Angular lo gestiona)
    "strict": true,                ← MODO ESTRICTO: activa todas las comprobaciones de TypeScript
    "noImplicitOverride": true,    ← Obliga a usar 'override' al sobreescribir métodos
    "noPropertyAccessFromIndexSignature": true,  ← Evita acceso con [] a propiedades tipadas
    "noImplicitReturns": true,     ← Error si una función no retorna en todos los caminos
    "noFallthroughCasesInSwitch": true,  ← Error si un case de switch no tiene break/return
    "esModuleInterop": true,       ← Permite importar módulos CommonJS como ES modules
    "sourceMap": true,             ← Genera mapas de fuente para debugging
    "declaration": false,          ← No genera archivos .d.ts (solo para librerías)
    "downlevelIteration": true,    ← Soporte para iteradores en ES5
    "experimentalDecorators": true, ← Habilita decoradores: @Component, @Injectable, etc.
    "moduleResolution": "bundler", ← Cómo resolver imports (bundler = Vite/Webpack)
    "importHelpers": true,         ← Usa tslib en lugar de duplicar helpers
    "target": "ES2022",            ← Versión de JavaScript de salida
    "module": "ES2022",            ← Sistema de módulos (import/export nativo)
    "lib": ["ES2022", "dom", "dom.iterable"]  ← APIs disponibles: ES2022 + APIs del navegador
  }
}
```

**¿Por qué `"strict": true`?**  
El modo estricto activa varias comprobaciones que previenen bugs comunes:
- `strictNullChecks`: no puedes asignar `null` a una variable que no lo acepta
- `noImplicitAny`: no puedes tener variables sin tipo definido
- `strictFunctionTypes`: comprobación estricta de tipos en funciones

En proyectos profesionales, siempre `strict: true`.

---

## `tsconfig.app.json` — TypeScript solo para la aplicación

```json
{
  "extends": "./tsconfig.json",  ← Hereda toda la configuración base
  "compilerOptions": {
    "outDir": "./dist/out-tsc",
    "types": []                  ← Sin tipos globales adicionales (como @types/node)
  },
  "files": ["src/main.ts"],      ← Punto de entrada: TypeScript empieza aquí
  "include": ["src/**/*.d.ts"]   ← Incluye archivos de declaración de tipos
}
```

**¿Por qué hay dos tsconfig?**  
- `tsconfig.json`: configuración base compartida
- `tsconfig.app.json`: para la aplicación (excluye tests)
- `tsconfig.spec.json` (si existe): para los tests (incluye jasmine, etc.)

Esta separación permite compilar la app y los tests con configuraciones diferentes.

---

## `src/index.html` — El único HTML de la aplicación

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <!--
    viewport: hace que la página se adapte al ancho del dispositivo.
    Sin esto, los móviles muestran la versión de escritorio en miniatura.
    width=device-width: el ancho es el del dispositivo
    initial-scale=1: sin zoom inicial
  -->
  <title>TaskMaster — Angular 17 Demo</title>
</head>
<body>
  <app-root></app-root>
  <!--
    Este es el selector del AppComponent: selector: 'app-root'
    Angular monta TODA la aplicación aquí.
    
    Proceso de arranque (bootstrap):
    1. Navegador carga index.html
    2. Carga los scripts compilados (main.js, polyfills.js, etc.)
    3. Angular ejecuta main.ts → bootstrapApplication(AppComponent)
    4. Angular busca <app-root> en el DOM
    5. Renderiza el template de AppComponent
    6. AppComponent renderiza Header + <router-outlet>
    7. RouterOutlet renderiza el componente de la ruta actual
    
    Cuando el usuario navega a /tasks:
    - El servidor sigue devolviendo ESTE mismo index.html
    - Angular lee la URL y renderiza TasksComponent en el RouterOutlet
    - No hay recarga de página → SPA (Single Page Application)
  -->
</body>
</html>
```

---

## `src/main.ts` — El punto de entrada de Angular

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
// bootstrapApplication: función para iniciar apps standalone (Angular 14+)
// Antes de Angular 14 se usaba: platformBrowserDynamic().bootstrapModule(AppModule)
// Con standalone, AppModule ya no existe → más simple y tree-shakeable

import { provideRouter, withComponentInputBinding } from '@angular/router';
// provideRouter(routes): registra el Router con nuestras rutas
// withComponentInputBinding(): permite recibir params de ruta como @Input()
//   Sin esto: inject(ActivatedRoute).snapshot.params['id']
//   Con esto: @Input() id!: string  ← mucho más limpio

import { provideHttpClient } from '@angular/common/http';
// Registra HttpClient como servicio inyectable en toda la app
// Sin esto: inject(HttpClient) daría error "No provider for HttpClient"

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
    // OTROS PROVIDERS COMUNES:
    // provideAnimationsAsync()  → animaciones cargadas de forma lazy
    // provideStore(reducers)    → NgRx para estado complejo
    // { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ]
}).catch(err => console.error(err));
// .catch(): captura errores de arranque (módulo no encontrado, etc.)
```

---

## `src/styles.css` — Estilos globales

```css
/* Variables CSS: definen el "design system" de la app */
:root {
  --color-primary: #6366f1;    /* Color principal (botones, links) */
  --color-bg: #f8fafc;         /* Fondo de la página */
  --spacing-md: 1rem;          /* Espaciado base */
  --radius: 8px;               /* Bordes redondeados */
}

/*
  ¿Por qué variables CSS en lugar de valores hardcodeados?
  1. Cambiar el color primario en un lugar → cambia en toda la app
  2. Temas (dark/light): solo cambias las variables
  3. Consistencia: todos los componentes usan los mismos valores
*/
```

**Encapsulación de estilos en Angular:**  
Los estilos dentro de un componente NO afectan a otros componentes.  
Angular añade atributos únicos: `<div _ngcontent-abc-c1>`.  
Los estilos se convierten en: `.mi-clase[_ngcontent-abc-c1] { ... }`.  
Solo los estilos en `styles.css` son verdaderamente globales.

---

## Estructura de carpetas explicada

```
src/
├── app/
│   ├── components/     ← Componentes REUTILIZABLES (no son páginas)
│   │   ├── header/     ← Aparece en todas las páginas
│   │   ├── task-card/  ← Una tarjeta de tarea (recibe datos por @Input)
│   │   ├── task-form/  ← Formulario de crear/editar tarea
│   │   ├── task-list/  ← Lista de tarjetas (itera con @for)
│   │   └── empty-state/← Mensaje cuando no hay tareas
│   │
│   ├── pages/          ← Componentes de PÁGINA (uno por ruta)
│   │   ├── home/       ← Ruta: /
│   │   ├── tasks/      ← Ruta: /tasks
│   │   ├── task-detail/← Ruta: /tasks/:id
│   │   └── about/      ← Ruta: /about
│   │
│   ├── services/       ← Lógica de negocio y estado compartido
│   │   └── task.service.ts  ← CRUD de tareas con Signals
│   │
│   ├── models/         ← Interfaces y tipos TypeScript
│   │   └── task.model.ts    ← Qué forma tiene una Task
│   │
│   ├── pipes/          ← Transformaciones de datos para el template
│   │   └── prioridad.pipe.ts  ← 'alta' → '🔴 Alta'
│   │
│   ├── guards/         ← Protección de rutas
│   │   └── auth.guard.ts    ← ¿Puede el usuario acceder a esta ruta?
│   │
│   ├── app.component.ts  ← Componente raíz: layout principal
│   └── app.routes.ts     ← Definición de todas las rutas
│
├── assets/             ← Imágenes, iconos, fuentes locales
├── environments/       ← Variables de entorno (dev vs prod)
├── index.html          ← El único HTML (SPA)
├── main.ts             ← Punto de entrada: bootstrapApplication()
└── styles.css          ← Estilos globales
```

**Regla de separación:**
- ¿Se usa en más de un lugar? → `components/`
- ¿Es una página con su propia ruta? → `pages/`
- ¿Tiene lógica de negocio o estado? → `services/`
- ¿Transforma datos en el template? → `pipes/`
- ¿Controla acceso a rutas? → `guards/`

---

*AccioSoft Dev Academy — Angular & TypeScript Course*
