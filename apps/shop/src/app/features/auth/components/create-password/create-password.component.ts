import { Component, inject, input, output, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PasswordData } from '../../../../core/auth/interfaces/user-info';
import { LucideEye, LucideEyeOff } from '@lucide/angular';

@Component({
  selector: 'app-create-password',
  imports: [ReactiveFormsModule,LucideEye,LucideEyeOff],
  templateUrl: './create-password.component.html',
  styleUrl: './create-password.component.css',
})
export class CreatePasswordComponent {

   private readonly _FormBuilder = inject(FormBuilder);

   readonly title = input('Create Account');
  readonly subtitle = input('Create a strong password');
  readonly submitLabel = input('Create Account');

  readonly loading = input(false);
  readonly errorMsg = input('');
  readonly submitted = output<PasswordData>();

  readonly showPassword = signal(false);
  readonly showConfirm = signal(false);

  readonly passwordForm = this._FormBuilder.nonNullable.group(
   {
    password: ['', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).+$/),
    ]],
    confirmPassword: ['', Validators.required],
  },
  {
    validators: (g: AbstractControl) =>
      g.get('password')?.value === g.get('confirmPassword')?.value ? null : { mismatch: true },
  }
  );

  submit() {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.passwordForm.getRawValue());
  }


}
