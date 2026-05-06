// =============================================================
// ARCHIVO: src/main.ts
// =============================================================
// Este es el PUNTO DE ENTRADA de la aplicación Angular.
// Es el primer archivo que se ejecuta cuando el navegador carga la app.
//
// ¿QUÉ HACE?
// 1. Configura Angular (providers, router, etc.)
// 2. Monta el AppComponent en el DOM (en <app-root> del index.html)
// =============================================================

import { bootstrapApplication } from '@angular/platform-browser';
// ↑ bootstrapApplication: función para iniciar una aplicación standalone.
//   En Angular < 14 se usaba platformBrowserDynamic().bootstrapModule(AppModule).
//   Con standalone components, ya no necesitamos AppModule.

import { provideRouter, withComponentInputBinding } from '@angular/router';
// ↑ provideRouter: configura el Router de Angular con nuestras rutas.
//   withComponentInputBinding: permite pasar parámetros de ruta como @Input().
//   Ej: en vez de inject(ActivatedRoute), podemos usar @Input() id: string.

import { provideHttpClient } from '@angular/common/http';
// ↑ provideHttpClient: configura el HttpClient para hacer peticiones HTTP.
//   Aunque en este proyecto no hacemos llamadas a API, lo incluimos
//   para mostrar cómo se configura (en proyectos reales es esencial).

import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  // ↑ bootstrapApplication(ComponenteRaíz, configuración)
  //   AppComponent es el componente raíz que se monta en <app-root>.

  providers: [
    // ↑ providers: array de servicios y configuraciones globales.
    //   Todo lo que pongamos aquí está disponible en toda la aplicación.

    provideRouter(
      routes,
      // ↑ Le pasamos nuestras rutas definidas en app.routes.ts.

      withComponentInputBinding(),
      // ↑ Habilita pasar parámetros de ruta como @Input() en componentes.
      //   Característica de Angular 16+.
    ),

    provideHttpClient(),
    // ↑ Registra HttpClient como servicio inyectable.
    //   Sin esto, inject(HttpClient) daría error.

    // OTROS PROVIDERS COMUNES (no usados aquí pero útiles saber):
    // provideAnimations()        → habilita animaciones de Angular
    // provideAnimationsAsync()   → carga animaciones de forma lazy (Angular 17)
    // provideStore(reducers)     → NgRx store para gestión de estado compleja
    // provideTransloco(config)   → internacionalización (i18n)
  ]
}).catch(err => console.error(err));
// ↑ .catch(): si hay un error al iniciar la app, lo mostramos en consola.
//   Errores comunes: módulo no encontrado, error de compilación, etc.
