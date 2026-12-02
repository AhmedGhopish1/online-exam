import { Routes } from '@angular/router';
import { AuthComponent } from './auth.component';

export const authRoutes: Routes = [
     {
    path: 'auth', component: AuthComponent, children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      {
        path: 'login',
        title: 'Login',
        loadComponent: () =>
          import('./pages/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: 'register',
        title: 'Register',
        loadComponent: () =>
          import('./pages/register/register.component').then((m) => m.RegisterComponent),
      },
      {
        path: 'forgotPassword',
        title: 'forgotPassword',
        loadComponent: () =>
          import('./pages/forgot-password/forgot-password.component').then((m) => m.ForgotPasswordComponent),
      },
      {
        path: 'verifyResetCode',
        title: 'Code Verify',
        loadComponent: () =>
          import('./pages/forgot-password/verifyResetCode/verifyResetCode.component').then((m) => m.VerifyResetCodeComponent),
      },
      {
        path: 'ResetPassword',
        title: 'Create New password',
        loadComponent: () =>
          import('./pages/forgot-password/reset-password/resetPassword.component').then((m) => m.ResetPasswordComponent),
      },
    ],
  },


];
