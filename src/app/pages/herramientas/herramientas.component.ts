// =============================================================
// ARCHIVO: src/app/pages/herramientas/herramientas.component.ts
//
// Componente de la página "Herramientas".
// Muestra los comandos Angular/npm más importantes y las
// extensiones de VS Code recomendadas para desarrollar con Angular.
//
// PATRÓN: Los bloques de código se almacenan como propiedades string
// en el TypeScript y se muestran en el HTML con [innerText].
// Esto evita que Angular interprete las llaves {{ }} y los bloques
// @if/@for como expresiones reales del template.
// =============================================================

import { Component, signal } from '@angular/core';
import { CommonModule }      from '@angular/common';

// ─────────────────────────────────────────────────────────────
// INTERFAZ: Comando Angular/npm
// ─────────────────────────────────────────────────────────────
interface Comando {
  cmd:         string;   // El comando en sí
  descripcion: string;   // Qué hace
  ejemplo?:    string;   // Ejemplo de uso real (opcional)
  categoria:   string;   // Categoría para agrupar
  peligroso?:  boolean;  // Si puede borrar/modificar archivos
}

// ─────────────────────────────────────────────────────────────
// INTERFAZ: Extensión de VS Code
// ─────────────────────────────────────────────────────────────
interface Extension {
  nombre:      string;
  autor:       string;
  id:          string;   // ID para instalar con: code --install-extension <id>
  descripcion: string;
  imprescindible: boolean;
  icono:       string;   // Emoji representativo
}

@Component({
  selector:    'app-herramientas',
  standalone:  true,
  imports:     [CommonModule],
  templateUrl: './herramientas.component.html',
  styleUrl:    './herramientas.component.css',
})
export class HerramientasComponent {

  // ── Estado de la sección activa ──────────────────────────────
  seccionActiva = signal<string>('instalacion');

  secciones = [
    { id: 'instalacion',  icono: '⚙️',  titulo: 'Instalación y Setup' },
    { id: 'ng-new',       icono: '🆕',  titulo: 'Crear Proyectos' },
    { id: 'ng-generate',  icono: '🧩',  titulo: 'Generar Código (ng g)' },
    { id: 'ng-serve',     icono: '🚀',  titulo: 'Servidor de Desarrollo' },
    { id: 'ng-build',     icono: '🏗️',  titulo: 'Build y Producción' },
    { id: 'ng-test',      icono: '🧪',  titulo: 'Testing' },
    { id: 'npm',          icono: '📦',  titulo: 'Comandos npm' },
    { id: 'git',          icono: '🔀',  titulo: 'Git Esencial' },
    { id: 'vscode',       icono: '💻',  titulo: 'Extensiones VS Code' },
    { id: 'atajos',       icono: '⌨️',  titulo: 'Atajos de Teclado VS Code' },
  ];

  cambiarSeccion(id: string): void {
    this.seccionActiva.set(id);
  }

  // ── Comandos de instalación ──────────────────────────────────
  cmdInstalacion: Comando[] = [
    {
      cmd: 'node --version',
      descripcion: 'Verifica la versión de Node.js instalada. Angular requiere Node 18.x o superior.',
      ejemplo: '→ v20.11.0',
      categoria: 'verificacion',
    },
    {
      cmd: 'npm --version',
      descripcion: 'Verifica la versión de npm (Node Package Manager). Viene incluido con Node.js.',
      ejemplo: '→ 10.2.4',
      categoria: 'verificacion',
    },
    {
      cmd: 'npm install -g @angular/cli',
      descripcion: 'Instala Angular CLI de forma GLOBAL en tu sistema. Solo necesitas hacerlo una vez. El flag -g significa "global".',
      ejemplo: 'npm install -g @angular/cli@17',
      categoria: 'instalacion',
    },
    {
      cmd: 'ng version',
      descripcion: 'Muestra la versión de Angular CLI instalada y las versiones de los paquetes del proyecto actual.',
      ejemplo: '→ Angular CLI: 17.3.x',
      categoria: 'verificacion',
    },
    {
      cmd: 'ng update @angular/cli @angular/core',
      descripcion: 'Actualiza Angular CLI y el núcleo de Angular a la última versión compatible. Ejecutar en la carpeta del proyecto.',
      categoria: 'actualizacion',
    },
  ];

  // ── Comandos ng new ──────────────────────────────────────────
  cmdNgNew: Comando[] = [
    {
      cmd: 'ng new nombre-proyecto',
      descripcion: 'Crea un nuevo proyecto Angular. Te preguntará: ¿routing? (sí/no) y ¿qué formato de estilos? (CSS/SCSS/SASS).',
      ejemplo: 'ng new mi-app',
      categoria: 'proyecto',
    },
    {
      cmd: 'ng new nombre-proyecto --routing --style=css',
      descripcion: 'Crea un proyecto con routing activado y CSS como formato de estilos, sin preguntas interactivas.',
      ejemplo: 'ng new taskmaster --routing --style=css',
      categoria: 'proyecto',
    },
    {
      cmd: 'ng new nombre-proyecto --standalone',
      descripcion: 'Crea un proyecto usando componentes standalone (sin NgModule). Es el modo por defecto desde Angular 17.',
      categoria: 'proyecto',
    },
    {
      cmd: 'ng new nombre-proyecto --skip-install',
      descripcion: 'Crea el proyecto SIN ejecutar npm install. Útil para ver la estructura antes de instalar dependencias.',
      categoria: 'proyecto',
    },
  ];

  // ── Comandos ng generate ─────────────────────────────────────
  cmdNgGenerate: Comando[] = [
    {
      cmd: 'ng generate component nombre',
      descripcion: 'Genera un componente con sus 4 archivos: .ts, .html, .css y .spec.ts (tests). Forma corta: ng g c nombre.',
      ejemplo: 'ng g c components/task-card',
      categoria: 'componente',
    },
    {
      cmd: 'ng g c nombre --inline-template',
      descripcion: 'Genera un componente con el template HTML inline (dentro del .ts), sin archivo .html separado.',
      ejemplo: 'ng g c header --inline-template --inline-style',
      categoria: 'componente',
    },
    {
      cmd: 'ng g c nombre --skip-tests',
      descripcion: 'Genera un componente sin el archivo .spec.ts de tests. Útil cuando no vas a escribir tests unitarios.',
      categoria: 'componente',
    },
    {
      cmd: 'ng generate service nombre',
      descripcion: 'Genera un servicio con @Injectable. Forma corta: ng g s nombre.',
      ejemplo: 'ng g s services/task',
      categoria: 'servicio',
    },
    {
      cmd: 'ng generate pipe nombre',
      descripcion: 'Genera un pipe personalizado con @Pipe y PipeTransform. Forma corta: ng g p nombre.',
      ejemplo: 'ng g p pipes/prioridad',
      categoria: 'pipe',
    },
    {
      cmd: 'ng generate guard nombre',
      descripcion: 'Genera un guard de rutas. Forma corta: ng g guard nombre. Te pregunta qué tipo: CanActivate, CanDeactivate, etc.',
      ejemplo: 'ng g guard guards/auth',
      categoria: 'guard',
    },
    {
      cmd: 'ng generate directive nombre',
      descripcion: 'Genera una directiva de atributo personalizada. Forma corta: ng g d nombre.',
      ejemplo: 'ng g d directives/highlight',
      categoria: 'directiva',
    },
    {
      cmd: 'ng generate interface nombre',
      descripcion: 'Genera un archivo de interfaz TypeScript. Forma corta: ng g i nombre.',
      ejemplo: 'ng g i models/task',
      categoria: 'modelo',
    },
    {
      cmd: 'ng generate enum nombre',
      descripcion: 'Genera un archivo de enum TypeScript. Forma corta: ng g e nombre.',
      ejemplo: 'ng g e models/prioridad',
      categoria: 'modelo',
    },
  ];

  // ── Comandos ng serve ────────────────────────────────────────
  cmdNgServe: Comando[] = [
    {
      cmd: 'ng serve',
      descripcion: 'Inicia el servidor de desarrollo. Abre http://localhost:4200. Recarga automáticamente al guardar cambios (Hot Module Replacement).',
      categoria: 'servidor',
    },
    {
      cmd: 'ng serve --open',
      descripcion: 'Inicia el servidor Y abre el navegador automáticamente. Forma corta: ng serve -o.',
      categoria: 'servidor',
    },
    {
      cmd: 'ng serve --port 4201',
      descripcion: 'Inicia el servidor en un puerto diferente. Útil cuando el 4200 está ocupado.',
      ejemplo: 'ng serve --port 4201 --open',
      categoria: 'servidor',
    },
    {
      cmd: 'ng serve --host 0.0.0.0',
      descripcion: 'Permite acceder al servidor desde otros dispositivos en la misma red local (útil para probar en móvil).',
      categoria: 'servidor',
    },
    {
      cmd: 'Ctrl + C',
      descripcion: 'Detiene el servidor de desarrollo. Funciona en Windows, Mac y Linux.',
      categoria: 'servidor',
    },
  ];

  // ── Comandos ng build ────────────────────────────────────────
  cmdNgBuild: Comando[] = [
    {
      cmd: 'ng build',
      descripcion: 'Compila el proyecto para DESARROLLO. Genera la carpeta dist/ con los archivos compilados. Más rápido pero sin optimizaciones.',
      categoria: 'build',
    },
    {
      cmd: 'ng build --configuration production',
      descripcion: 'Compila para PRODUCCIÓN. Aplica: minificación, tree-shaking (elimina código no usado), optimización de imágenes. Forma corta: ng build -c production.',
      categoria: 'build',
    },
    {
      cmd: 'ng build --stats-json',
      descripcion: 'Genera un archivo stats.json con el análisis del bundle. Útil para identificar qué paquetes ocupan más espacio.',
      categoria: 'build',
    },
  ];

  // ── Comandos ng test ─────────────────────────────────────────
  cmdNgTest: Comando[] = [
    {
      cmd: 'ng test',
      descripcion: 'Ejecuta los tests unitarios con Karma y Jasmine. Abre un navegador con los resultados en tiempo real.',
      categoria: 'test',
    },
    {
      cmd: 'ng test --watch=false',
      descripcion: 'Ejecuta los tests una sola vez (sin modo watch) y muestra el resultado en la terminal. Útil para CI/CD.',
      categoria: 'test',
    },
    {
      cmd: 'ng test --code-coverage',
      descripcion: 'Ejecuta los tests y genera un informe de cobertura de código en la carpeta coverage/.',
      categoria: 'test',
    },
    {
      cmd: 'ng e2e',
      descripcion: 'Ejecuta los tests end-to-end (E2E). Requiere tener configurado Cypress o Playwright.',
      categoria: 'test',
    },
  ];

  // ── Comandos npm ─────────────────────────────────────────────
  cmdNpm: Comando[] = [
    {
      cmd: 'npm install',
      descripcion: 'Instala TODAS las dependencias del package.json. Crea la carpeta node_modules/. Ejecutar después de clonar un proyecto.',
      ejemplo: 'npm install  (o simplemente: npm i)',
      categoria: 'dependencias',
    },
    {
      cmd: 'npm install nombre-paquete',
      descripcion: 'Instala un paquete y lo añade a "dependencies" en package.json. Para paquetes que se usan en producción.',
      ejemplo: 'npm install @angular/material',
      categoria: 'dependencias',
    },
    {
      cmd: 'npm install nombre-paquete --save-dev',
      descripcion: 'Instala un paquete como dependencia de DESARROLLO. Se añade a "devDependencies". No se incluye en el build de producción.',
      ejemplo: 'npm install prettier --save-dev',
      categoria: 'dependencias',
    },
    {
      cmd: 'npm uninstall nombre-paquete',
      descripcion: 'Desinstala un paquete y lo elimina del package.json.',
      categoria: 'dependencias',
      peligroso: true,
    },
    {
      cmd: 'npm run nombre-script',
      descripcion: 'Ejecuta un script definido en la sección "scripts" del package.json.',
      ejemplo: 'npm run build  /  npm run start  /  npm run test',
      categoria: 'scripts',
    },
    {
      cmd: 'npm list --depth=0',
      descripcion: 'Lista todos los paquetes instalados en el nivel raíz (sin mostrar sus dependencias).',
      categoria: 'informacion',
    },
    {
      cmd: 'npm outdated',
      descripcion: 'Muestra qué paquetes tienen versiones más nuevas disponibles.',
      categoria: 'actualizacion',
    },
    {
      cmd: 'npm cache clean --force',
      descripcion: 'Limpia la caché de npm. Útil cuando hay problemas con instalaciones corruptas.',
      categoria: 'mantenimiento',
      peligroso: true,
    },
  ];

  // ── Comandos Git ─────────────────────────────────────────────
  cmdGit: Comando[] = [
    {
      cmd: 'git init',
      descripcion: 'Inicializa un repositorio Git en la carpeta actual. Crea la carpeta oculta .git/',
      categoria: 'inicio',
    },
    {
      cmd: 'git clone URL',
      descripcion: 'Clona un repositorio remoto (GitHub, GitLab, etc.) en tu máquina local.',
      ejemplo: 'git clone https://github.com/usuario/repo.git',
      categoria: 'inicio',
    },
    {
      cmd: 'git status',
      descripcion: 'Muestra el estado actual: qué archivos han cambiado, cuáles están en staging y cuáles no están trackeados.',
      categoria: 'informacion',
    },
    {
      cmd: 'git add .',
      descripcion: 'Añade TODOS los archivos modificados al área de staging (preparados para el commit). El punto "." significa "todo".',
      categoria: 'staging',
    },
    {
      cmd: 'git add nombre-archivo',
      descripcion: 'Añade un archivo específico al staging.',
      ejemplo: 'git add src/app/task.service.ts',
      categoria: 'staging',
    },
    {
      cmd: 'git commit -m "mensaje"',
      descripcion: 'Guarda los cambios del staging con un mensaje descriptivo. El mensaje debe explicar QUÉ cambió y POR QUÉ.',
      ejemplo: 'git commit -m "feat: añadir componente task-card con @Input/@Output"',
      categoria: 'commit',
    },
    {
      cmd: 'git push origin main',
      descripcion: 'Sube los commits locales al repositorio remoto (GitHub). "origin" es el nombre del remoto, "main" es la rama.',
      categoria: 'remoto',
    },
    {
      cmd: 'git pull origin main',
      descripcion: 'Descarga y fusiona los cambios del repositorio remoto con tu rama local.',
      categoria: 'remoto',
    },
    {
      cmd: 'git log --oneline',
      descripcion: 'Muestra el historial de commits en formato compacto (una línea por commit).',
      categoria: 'informacion',
    },
    {
      cmd: 'git branch nombre-rama',
      descripcion: 'Crea una nueva rama. Las ramas permiten trabajar en features sin afectar la rama principal.',
      ejemplo: 'git branch feature/task-detail',
      categoria: 'ramas',
    },
    {
      cmd: 'git checkout nombre-rama',
      descripcion: 'Cambia a otra rama. Forma moderna: git switch nombre-rama.',
      categoria: 'ramas',
    },
    {
      cmd: 'git merge nombre-rama',
      descripcion: 'Fusiona los cambios de otra rama en la rama actual.',
      categoria: 'ramas',
    },
  ];

  // ── Extensiones de VS Code ───────────────────────────────────
  extensiones: Extension[] = [
    {
      nombre:         'Angular Language Service',
      autor:          'Angular',
      id:             'Angular.ng-template',
      descripcion:    'IMPRESCINDIBLE. Autocompletado, navegación y detección de errores en templates HTML de Angular. Sin esta extensión, VS Code no entiende la sintaxis de Angular.',
      imprescindible: true,
      icono:          '🔴',
    },
    {
      nombre:         'ESLint',
      autor:          'Microsoft',
      id:             'dbaeumer.vscode-eslint',
      descripcion:    'Muestra errores y advertencias de ESLint directamente en el editor. Ayuda a mantener un código limpio y consistente.',
      imprescindible: true,
      icono:          '🔍',
    },
    {
      nombre:         'Prettier - Code formatter',
      autor:          'Prettier',
      id:             'esbenp.prettier-vscode',
      descripcion:    'Formatea automáticamente el código al guardar. Elimina debates sobre estilo (indentación, comillas, punto y coma).',
      imprescindible: true,
      icono:          '✨',
    },
    {
      nombre:         'GitLens — Git supercharged',
      autor:          'GitKraken',
      id:             'eamodio.gitlens',
      descripcion:    'Muestra quién escribió cada línea de código (git blame), historial de cambios, comparación de ramas y mucho más.',
      imprescindible: true,
      icono:          '🔀',
    },
    {
      nombre:         'Auto Rename Tag',
      autor:          'Jun Han',
      id:             'formulahendry.auto-rename-tag',
      descripcion:    'Cuando renombras una etiqueta HTML de apertura, renombra automáticamente la de cierre. Ahorra tiempo y evita errores.',
      imprescindible: true,
      icono:          '🏷️',
    },
    {
      nombre:         'Path Intellisense',
      autor:          'Christian Kohler',
      id:             'christian-kohler.path-intellisense',
      descripcion:    'Autocompletado de rutas de archivos al escribir imports. Muy útil para los imports de TypeScript.',
      imprescindible: false,
      icono:          '📂',
    },
    {
      nombre:         'Material Icon Theme',
      autor:          'Philipp Kief',
      id:             'PKief.material-icon-theme',
      descripcion:    'Iconos coloridos para los archivos en el explorador. Hace que sea mucho más fácil distinguir archivos .ts, .html, .css, .json, etc.',
      imprescindible: false,
      icono:          '🎨',
    },
    {
      nombre:         'One Dark Pro',
      autor:          'binaryify',
      id:             'zhuangtongfa.material-theme',
      descripcion:    'Tema de colores oscuro muy popular. Excelente contraste y colores para programar durante horas.',
      imprescindible: false,
      icono:          '🌙',
    },
    {
      nombre:         'TypeScript Hero',
      autor:          'Christoph Bühler',
      id:             'rbbit.typescript-hero',
      descripcion:    'Organiza y gestiona los imports de TypeScript automáticamente. Elimina imports no usados y los ordena.',
      imprescindible: false,
      icono:          '📦',
    },
    {
      nombre:         'Bracket Pair Colorizer 2',
      autor:          'CoenraadS',
      id:             'CoenraadS.bracket-pair-colorizer-2',
      descripcion:    'Colorea los paréntesis, corchetes y llaves por pares. Facilita ver qué abre y qué cierra. Nota: VS Code ya incluye esto de forma nativa desde la versión 1.67.',
      imprescindible: false,
      icono:          '🌈',
    },
    {
      nombre:         'REST Client',
      autor:          'Huachao Mao',
      id:             'humao.rest-client',
      descripcion:    'Permite hacer peticiones HTTP directamente desde VS Code (como Postman pero integrado). Muy útil para probar APIs.',
      imprescindible: false,
      icono:          '🌐',
    },
    {
      nombre:         'Live Share',
      autor:          'Microsoft',
      id:             'MS-vsliveshare.vsliveshare',
      descripcion:    'Colaboración en tiempo real. Permite que varias personas editen el mismo código simultáneamente. Ideal para pair programming.',
      imprescindible: false,
      icono:          '👥',
    },
    {
      nombre:         'Error Lens',
      autor:          'Alexander',
      id:             'usernamehw.errorlens',
      descripcion:    'Muestra los errores y advertencias directamente en la línea de código, en lugar de solo subrayarlos. Mucho más visible.',
      imprescindible: false,
      icono:          '🔴',
    },
    {
      nombre:         'Thunder Client',
      autor:          'Thunder Client',
      id:             'rangav.vscode-thunder-client',
      descripcion:    'Cliente REST/API integrado en VS Code. Alternativa a Postman sin salir del editor. Perfecto para probar endpoints.',
      imprescindible: false,
      icono:          '⚡',
    },
  ];

  // ── Atajos de teclado ────────────────────────────────────────
  atajosEdicion = [
    { atajo: 'Ctrl + S',           accion: 'Guardar archivo' },
    { atajo: 'Ctrl + Z',           accion: 'Deshacer' },
    { atajo: 'Ctrl + Shift + Z',   accion: 'Rehacer' },
    { atajo: 'Ctrl + C / X / V',   accion: 'Copiar / Cortar / Pegar' },
    { atajo: 'Ctrl + D',           accion: 'Seleccionar la siguiente ocurrencia de la selección actual' },
    { atajo: 'Ctrl + Shift + L',   accion: 'Seleccionar TODAS las ocurrencias de la selección' },
    { atajo: 'Alt + ↑ / ↓',        accion: 'Mover línea hacia arriba / abajo' },
    { atajo: 'Alt + Shift + ↑ / ↓', accion: 'Duplicar línea hacia arriba / abajo' },
    { atajo: 'Ctrl + /',           accion: 'Comentar / descomentar línea(s) seleccionadas' },
    { atajo: 'Ctrl + Shift + K',   accion: 'Eliminar línea completa' },
    { atajo: 'Tab / Shift + Tab',  accion: 'Indentar / des-indentar' },
  ];

  atajosNavegacion = [
    { atajo: 'Ctrl + P',           accion: 'Abrir archivo rápidamente (buscar por nombre)' },
    { atajo: 'Ctrl + Shift + P',   accion: 'Paleta de comandos (acceder a cualquier función de VS Code)' },
    { atajo: 'Ctrl + `',           accion: 'Abrir / cerrar la terminal integrada' },
    { atajo: 'Ctrl + B',           accion: 'Mostrar / ocultar el panel lateral (explorador)' },
    { atajo: 'Ctrl + Shift + E',   accion: 'Ir al explorador de archivos' },
    { atajo: 'Ctrl + Shift + F',   accion: 'Buscar en todos los archivos del proyecto' },
    { atajo: 'Ctrl + Shift + G',   accion: 'Ir al panel de Git' },
    { atajo: 'Ctrl + Shift + X',   accion: 'Ir al panel de extensiones' },
    { atajo: 'Ctrl + Tab',         accion: 'Cambiar entre archivos abiertos' },
    { atajo: 'Ctrl + W',           accion: 'Cerrar el archivo activo' },
    { atajo: 'Ctrl + \\',          accion: 'Dividir el editor en dos columnas' },
  ];

  atajosCodigo = [
    { atajo: 'F12',                accion: 'Ir a la definición (ir al archivo donde se define una clase/función)' },
    { atajo: 'Alt + F12',          accion: 'Ver la definición sin salir del archivo actual (peek definition)' },
    { atajo: 'Shift + F12',        accion: 'Ver todas las referencias de una variable/función' },
    { atajo: 'F2',                 accion: 'Renombrar símbolo (renombra en todos los archivos del proyecto)' },
    { atajo: 'Ctrl + Space',       accion: 'Activar autocompletado manualmente' },
    { atajo: 'Ctrl + Shift + I',   accion: 'Formatear documento completo (con Prettier)' },
    { atajo: 'Ctrl + K, Ctrl + C', accion: 'Añadir comentario de bloque' },
    { atajo: 'Ctrl + K, Ctrl + U', accion: 'Quitar comentario de bloque' },
    { atajo: 'Ctrl + G',           accion: 'Ir a línea número X' },
    { atajo: 'Ctrl + H',           accion: 'Buscar y reemplazar en el archivo actual' },
    { atajo: 'Ctrl + Shift + H',   accion: 'Buscar y reemplazar en todos los archivos del proyecto' },
  ];

  // ── Código de instalación masiva de extensiones ──────────────
  codigoInstalarExtensiones = `# Instalar todas las extensiones recomendadas de una vez
# Abrir la terminal (Ctrl + \`) y ejecutar:

code --install-extension Angular.ng-template
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension eamodio.gitlens
code --install-extension formulahendry.auto-rename-tag
code --install-extension PKief.material-icon-theme
code --install-extension usernamehw.errorlens
code --install-extension rangav.vscode-thunder-client
code --install-extension christian-kohler.path-intellisense`;

  // ── Código de configuración de VS Code para Angular ──────────
  codigoSettingsJson = `// .vscode/settings.json — Configuración recomendada para Angular
{
  // Formatear al guardar con Prettier
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",

  // Tamaño de indentación: 2 espacios (estándar en Angular)
  "editor.tabSize": 2,
  "editor.insertSpaces": true,

  // Mostrar errores de TypeScript en tiempo real
  "typescript.validate.enable": true,

  // Angular Language Service: usar la versión del proyecto
  "angular.enable-strict-mode-prompt": false,

  // Autoguardado después de 1 segundo sin escribir
  "files.autoSave": "afterDelay",
  "files.autoSaveDelay": 1000,

  // Excluir carpetas del explorador (no las borra, solo las oculta)
  "files.exclude": {
    "**/node_modules": true,
    "**/.angular": true,
    "**/dist": true
  }
}`;
}
