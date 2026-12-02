import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router'; 
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { LucideEye, LucideEyeOff } from '@lucide/angular';
import { TokenService } from '../../../../core/auth/services/token.service';


@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,RouterLink, LucideEye, LucideEyeOff],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

    private readonly _FormBuilder = inject(FormBuilder);
  private readonly _AuthService = inject(AuthService);
  private readonly _Router = inject(Router);
  private readonly _TokenService =inject(TokenService)

  readonly loading = signal(false);
  readonly errorMsg = signal('');
  readonly showPassword = signal(false);

  readonly loginForm = this._FormBuilder.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  submit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMsg.set('');

    this._AuthService.login(this.loginForm.getRawValue()).subscribe({
      next: (res) => {
        this.loading.set(false);
        console.log(res);
       this._TokenService.setToken(res.payload.token); 
        this._Router.navigate(['/dashboard/diplomas'])
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err?.error?.message ?? 'Something went wrong');
      },
    });


  }

  invalid(name: 'username' | 'password') {
    const c = this.loginForm.controls[name];
    return c.touched && c.invalid;
  }

}
  