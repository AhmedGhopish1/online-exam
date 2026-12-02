import { LoginComponent } from './pages/login/login.component';
import { Component } from '@angular/core';
import { RegisterComponent } from './pages/register/register.component';
import { RouterOutlet } from '@angular/router';
import { LucideBookOpenCheck, LucideBrain, LucideFolderCode, LucideRectangleEllipsis } from '@lucide/angular';

type FeatureIcon = 'brain' | 'book' | 'form';

interface Feature {
  icon: FeatureIcon;
  title: string;
  description: string;
}
@Component({
  selector: 'app-auth',
  imports: [RouterOutlet, RegisterComponent,LoginComponent,LucideFolderCode, LucideBrain, LucideBookOpenCheck, LucideRectangleEllipsis],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.css',
})
export class AuthComponent {
  readonly headline = 'Empower your learning journey with our smart exam platform.';

  readonly features: Feature[] = [
    {
      icon: 'brain',
      title: 'Tailored Diplomas',
      description: 'Choose from specialized tracks like Frontend, Backend, and Mobile Development.',
    },
    {
      icon: 'book',
      title: 'Focused Exams',
      description: 'Access topic-specific tests including HTML, CSS, JavaScript, and more.',
    },
    {
      icon: 'form',
      title: 'Smart Multi-Step Forms',
      description: 'Choose from specialized tracks like Frontend, Backend, and Mobile Development.',
    },
  ];
}
