import { Component, inject, output,  } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserInfo } from '../../../../../core/auth/interfaces/user-info';

@Component({
  selector: 'app-user-info',
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './user-info.component.html',
  styleUrl: './user-info.component.css',
})
export class UserInfoComponent {

  private readonly _FormBuilder = inject(FormBuilder);
  readonly done = output<UserInfo>();

  readonly countries = [
    { iso: 'eg', name: 'EG', dialCode: '+20' },
    { iso: 'sa', name: 'SA', dialCode: '+966' },
    { iso: 'ae', name: 'AE', dialCode: '+971' },
  ];
  country = this.countries[0];

  readonly userInfoForm = this._FormBuilder.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    username: ['', [Validators.required, Validators.minLength(3)]],
    phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
  });

  submit() {
    if (this.userInfoForm.invalid) {
      this.userInfoForm.markAllAsTouched();
      return;
    }

    const value = this.userInfoForm.getRawValue();
    console.log({ ...value, phone: `${this.country.dialCode}${value.phone}` })

    this.done.emit({ ...value, phone: `${this.country.dialCode}${value.phone}` });
  }

  invalid(name: 'firstName' | 'lastName' | 'username' | 'phone') {
    const c = this.userInfoForm.controls[name];
    return c.touched && c.invalid;
  }

}
