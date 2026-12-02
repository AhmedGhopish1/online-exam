import { Route } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const appRoutes: Route[] = [
    { path: '', redirectTo: '/auth/login', pathMatch: 'full' },
    {
        path:'',
        loadChildren:()=>import('./features/auth/auth.routes').then((m)=>m.authRoutes)
    },
     {
    path: 'dashboard',
    
    loadChildren: () =>
      import('./features/Dashboard/dashboard.routes').then(
        (m) => m.dashboardRoutes
      ),
      canActivate: [authGuard],
  },
];
