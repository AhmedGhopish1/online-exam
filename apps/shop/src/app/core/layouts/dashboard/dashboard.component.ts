import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DashboardShellComponent } from '../../../features/Dashboard/components/dashboardShell/dashboardShell.component';
import { BreadcrumbComponent } from '../../../features/Dashboard/components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet,DashboardShellComponent,BreadcrumbComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {

}
