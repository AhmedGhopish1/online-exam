import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputOtp, InputOtpModule } from 'primeng/inputotp';
import { AuthService } from '../../../../../core/auth/services/auth.service';
@Component({
  selector: 'app-verifyotp',
  imports: [InputOtpModule, InputOtp  ,FormsModule],
  templateUrl: './verifyotp.component.html',
  styleUrl: './verifyotp.component.css',
})
export class VerifyotpComponent {

  //  readonly email = input.required<string>();
  private readonly _AuthService=inject(AuthService)
   readonly email = input.required<string>();
  readonly verified = output<void>();
  code = '';

  readonly loading = signal(false);
  readonly errorMsg = signal('');
  readonly edit = output<void>();

  verify() {
  
    if (this.code.length < 6) {
      this.errorMsg.set('Please enter the 6-digit code');
      return;
    }

    this.errorMsg.set('');
    this.loading.set(true);

    this._AuthService.verifyResetCode({ email: this.email(), code: this.code }).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.verified.emit();          
      },
      error: (err) => {
        console.log(err)
        this.loading.set(false);
        this.errorMsg.set(err?.error?.message ?? 'Invalid or expired code');
      },
    });
     
  }


  // verify() {
  //   this._AuthService.verifyResetCode({"email":this.email(),"code":this.code}).subscribe({
  //     next:(res)=>{
  //       console.log(res);
  //     },
  //     error:(err)=>{
  //       console.log(err)
  //     }
  //   })
  //   this.verified.emit();
  // }

  //  conso(email:string){
  //   this.email.set(email)
  //  }

  //  OnInit(){
  //   console.log(this.email)
  //  }

}
