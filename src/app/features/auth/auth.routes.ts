import { Routes } from '@angular/router';
import { authPageGuard } from '../../core/guards/auth.guards';

export const AUTH_ROUTES: Routes = [
  {
    path: 'register',
    canActivate: [authPageGuard],
    loadComponent: () =>
      import('./pages/register/register').then(m => m.Register),
  },
  {
    path: 'login',
    canActivate: [authPageGuard],
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login),
  },
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  {
  path: 'reset-password',
  loadComponent: () =>
    import('./pages/reset-password/reset-password').then(m => m.ResetPassword),
  }
];