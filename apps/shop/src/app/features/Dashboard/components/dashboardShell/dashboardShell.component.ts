import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideEllipsisVertical, LucideFolderCode, LucideGraduationCap, LucideUser } from '@lucide/angular';

@Component({
  selector: 'app-dashboard-shell',
  imports: [RouterLink, RouterLinkActive,LucideFolderCode,LucideGraduationCap,LucideUser,LucideEllipsisVertical],
  templateUrl: './dashboardShell.component.html',
  styleUrl: './dashboardShell.component.css',
})
export class DashboardShellComponent {

   readonly user = {  
   firstName: 'Firstname',
    email: 'user-email@example.com',
    avatar: '', // image url, leave empty to show the first letter
  };

  readonly links = [
    { label: 'Diplomas', path: 'diplomas', icon: 'diplomas' },
    { label: 'Account Settings', path: 'account-settings', icon: 'account' },
  ];
}
