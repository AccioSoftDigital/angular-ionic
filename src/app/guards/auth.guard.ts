// =============================================================
// ARCHIVO: src/app/guards/auth.guard.ts
// =============================================================
// ¿QUÉ ES UN GUARD EN ANGULAR?
// Un guard es una función que decide si el usuario puede
// navegar a una ruta o no.
//
// CASOS DE USO REALES:
// - canActivate: ¿Puede el usuario ENTRAR a esta ruta?
//   Ejemplo: /dashboard solo si está autenticado.
// - canDeactivate: ¿Puede el usuario SALIR de esta ruta?
//   Ejemplo: "Tienes cambios sin guardar. ¿Seguro que quieres salir?"
// - canMatch: ¿Puede esta ruta ser cargada (lazy loading)?
//   Ejemplo: rutas de admin solo para usuarios con rol 'admin'.
// - resolve: Carga datos ANTES de activar la ruta.
//   Ejemplo: cargar los datos del usuario antes de mostrar su perfil.
//
// EVOLUCIÓN DE LOS GUARDS EN ANGULAR:
// Angular < 14: class AuthGuard implements CanActivate { canActivate() {...} }
// Angular 14+:  función simple que devuelve boolean | UrlTree | Observable
// Angular 17:   se recomienda siempre la forma funcional (más simple)
//
// ¿POR QUÉ FUNCIONES EN LUGAR DE CLASES?
// Las clases eran más verbosas y difíciles de testear.
// Las funciones son más simples, directas y tree-shakeable.
// =============================================================

import { inject } from '@angular/core';
// ↑ inject(): función para inyectar servicios fuera del constructor.
//   En guards funcionales no hay constructor, así que usamos inject().
//   También funciona en componentes standalone, pipes, etc.

import { Router, CanActivateFn } from '@angular/router';
// ↑ Router: servicio para navegar programáticamente.
// ↑ CanActivateFn: tipo TypeScript para guards de activación.
//   Firma: (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => ...

// =============================================================
// SIMULACIÓN DE SERVICIO DE AUTENTICACIÓN
// En un proyecto real, importarías tu AuthService.
// Aquí simulamos con localStorage para no complicar el ejemplo.
// =============================================================

function isAuthenticated(): boolean {
  // ↑ Función auxiliar que comprueba si el usuario está autenticado.
  //   En un proyecto real: return this.authService.isLoggedIn();

  const token = localStorage.getItem('auth_token');
  // ↑ localStorage: almacenamiento persistente en el navegador.
  //   Los datos sobreviven a recargas de página.
  //   Alternativa: sessionStorage (se borra al cerrar el tab).

  return token !== null && token !== '';
  // ↑ Si existe un token → autenticado.
  //   En producción, también verificarías que el token no ha expirado.
}

// =============================================================
// EL GUARD FUNCIONAL
// =============================================================

export const authGuard: CanActivateFn = (route, state) => {
  // ↑ CanActivateFn: tipo de función que Angular espera para canActivate.
  //   route: información de la ruta que se intenta activar.
  //   state: estado del router (URL actual, etc.).

  const router = inject(Router);
  // ↑ inject(Router): inyecta el servicio Router.
  //   Equivalente a tener constructor(private router: Router) en una clase.
  //   Solo funciona dentro de un contexto de inyección (guard, componente, etc.).

  if (isAuthenticated()) {
    return true;
    // ↑ true → el usuario puede acceder a la ruta.
    //   Angular continúa la navegación normalmente.
  }

  // Si no está autenticado, redirigimos al login
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url }
    // ↑ Guardamos la URL a la que intentaba ir.
    //   Después del login, podemos redirigir al usuario donde quería ir.
    //   Ejemplo: intentó ir a /dashboard → redirige a /login?returnUrl=/dashboard
    //   Después del login: router.navigateByUrl(returnUrl)
  });
  // ↑ createUrlTree(): crea un objeto UrlTree (redirección).
  //   Devolver un UrlTree en lugar de false permite especificar a dónde redirigir.
  //   Si devolviéramos false, Angular simplemente cancela la navegación (sin redirigir).
};

// =============================================================
// CÓMO SE USA EN app.routes.ts:
// =============================================================
//
// import { authGuard } from './guards/auth.guard';
//
// {
//   path: 'dashboard',
//   component: DashboardComponent,
//   canActivate: [authGuard]   ← Array de guards a ejecutar
// }
//
// Si authGuard devuelve true → DashboardComponent se renderiza.
// Si authGuard devuelve UrlTree → redirige a /login.
//
// MÚLTIPLES GUARDS:
// canActivate: [authGuard, adminGuard]
// Todos deben devolver true para que la ruta se active.
// Si cualquiera devuelve false/UrlTree, se cancela la navegación.
//
// =============================================================
// GUARD PARA ROLES (ejemplo avanzado):
// =============================================================
//
// export const adminGuard: CanActivateFn = () => {
//   const authService = inject(AuthService);
//   const router = inject(Router);
//
//   if (authService.currentUser()?.role === 'admin') {
//     return true;
//   }
//   return router.createUrlTree(['/forbidden']);
// };
//
// =============================================================
// GUARD PARA EVITAR SALIR CON CAMBIOS SIN GUARDAR:
// =============================================================
//
// export const unsavedChangesGuard: CanDeactivateFn<FormComponent> = (component) => {
//   if (component.hasUnsavedChanges()) {
//     return confirm('¿Seguro que quieres salir? Perderás los cambios.');
//   }
//   return true;
// };
