import { ResetePassword } from './../../../../../core/auth/interfaces/resete-password';
import { PasswordData } from './../../../../../core/auth/interfaces/user-info';
import { Component, inject, signal } from '@angular/core';
import { CreatePasswordComponent } from '../../../components/create-password/create-password.component';
import { AuthService } from '../../../../../core/auth/services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  imports: [CreatePasswordComponent],
  templateUrl: './resetPassword.component.html',
  styleUrl: './resetPassword.component.css',
})
export class ResetPasswordComponent {

  private readonly _AuthService=inject(AuthService);
  private readonly _Router=inject(Router);
  private readonly _ActivatedRoute=inject(ActivatedRoute);


  readonly loading = signal(false);
  readonly errorMsg = signal('');

  readonly token =signal(
    this._ActivatedRoute.snapshot.queryParamMap.get('token')??''
    )

    resetPassword(pass:PasswordData){
      this.loading.set(true);
    this.errorMsg.set('');

    const resetPassData = signal<ResetePassword>(
      {
        token: this.token(),
        newPassword: pass.password,
        confirmPassword: pass.confirmPassword,
      });
    this._AuthService.resetPassword(resetPassData()).subscribe({
      next:(res)=>{
        this.loading.set(false);
        this._Router.navigate(['/auth/login']);
        console.log(res);
      },
      error:(err)=>{
         this.loading.set(false);
          this.errorMsg.set(err?.error?.message ?? 'Something went wrong');
      }
    })


    }

}
