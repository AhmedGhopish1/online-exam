import { Component, inject, input, output, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../../../core/auth/services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-email',
  imports: [FormsModule,ReactiveFormsModule,RouterLink],
  templateUrl: './email.component.html',
  styleUrl: './email.component.css',
})
export class EmailComponent {

  private readonly _FormBuilder=inject(FormBuilder);
  private readonly _AuthService=inject(AuthService)
  readonly SentedEmail = output<string>();
    readonly loading = signal(false);
  readonly errorMsg = signal('');
  readonly initialEmail = input<string>('');


  readonly emailToVerifyForm = this._FormBuilder.group({
    email:['',[Validators.email,Validators.required]]
  });

  sendEmail(){

    if(this.emailToVerifyForm.invalid) return this.emailToVerifyForm.markAllAsTouched();

    this.loading.set(true);
    this.errorMsg.set('');

      this._AuthService.sendEmailToVerify(this.emailToVerifyForm.value).subscribe({
      next:(res)=>{
        this.SentedEmail.emit(this.emailToVerifyForm.getRawValue().email!)
        // console.log(res)
        this.loading.set(false)
      },
      error:(err)=>
        {
          // console.log(err)
         this.loading.set(false);
        this.errorMsg.set(err?.error?.message ?? 'Something went wrong');
      }
    })
  }

  ngOnInit() {
  this.emailToVerifyForm.patchValue({ email: this.initialEmail() });
}

}
