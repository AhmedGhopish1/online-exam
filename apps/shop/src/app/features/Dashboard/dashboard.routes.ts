import { Route } from '@angular/router';
import { DashboardComponent } from '../../core/layouts/dashboard/dashboard.component';

export const dashboardRoutes: Route[] = [

  {
    path: '',
    component: DashboardComponent,
    children: [
      { path: '', redirectTo: 'diplomas', pathMatch: 'full' },
      {
        path: 'diplomas',
        loadComponent: () =>
          import('./pages/diplomas/diplomas.component').then(
            (m) => m.DiplomasComponent
          ),
      },
      {
        path: 'exams/:diplomaId',
        loadComponent: () =>
          import('./pages/exams/exams.component').then(
            (m) => m.ExamsComponent
          ),
      },
      {
        path: 'examquestions/:examId',
        loadComponent: () =>
          import('./pages/examquestions/examquestions.component').then(
            (m) => m.ExamquestionsComponent
          ),
      },
    //   {
    //     path: 'results/:examId',
    //     loadComponent: () =>
    //       import('./pages/results/results.component').then(
    //         (m) => m.ResultsComponent
    //       ),
    //   },
    ],
  },
]
