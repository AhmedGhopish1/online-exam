import { localHost } from './../../../../core/auth/utilities';
import { Router, RouterLink } from '@angular/router';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/auth/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  imports: [RouterLink,ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent {

  private readonly _FormBuilder= inject(FormBuilder);
  private readonly _AuthService=inject(AuthService);
  private readonly _Router=inject(Router);
  
   readonly errMessage = signal<string>('');
   readonly loadState = signal<boolean>(false);


  forgottenPassForm = this._FormBuilder.nonNullable.group({
    email:['',[Validators.required,Validators.email]],
    redirectUrl:[`${localHost.localHost}/auth/ResetPassword`]
  })

  sendResetLink(){

    const email = this.forgottenPassForm.getRawValue().email;
     if (this.forgottenPassForm.invalid) {
       this.forgottenPassForm.markAllAsTouched(); 
       return;
     }
        this.loadState.set(true); 
      this._AuthService.forgotPassword(this.forgottenPassForm.getRawValue()).subscribe({
      next:(res)=>{
        console.log(res)
        this.loadState.set(false);
        console.log(email)
        this._Router.navigate(['/auth/verifyResetCode'],{queryParams:{email}})
        
      },
      error:(err)=>{
        console.log(err)
        this.loadState.set(false);
      }
    })
    
    console.log(this.forgottenPassForm.getRawValue())

  }



}
