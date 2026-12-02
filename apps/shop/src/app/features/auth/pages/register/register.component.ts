import { Component, inject, signal } from '@angular/core';
import { EmailComponent } from './email/email.component';
import { VerifyotpComponent } from './verifyotp/verifyotp.component';
import { UserInfoComponent } from './user-info/user-info.component';
import { PasswordData, UserInfo } from '../../../../core/auth/interfaces/user-info';
import { AuthService } from '../../../../core/auth/services/auth.service';
import { Router } from '@angular/router';
import { UserData } from '../../../../core/auth/interfaces/user-data';
import { CreatePasswordComponent } from '../../components/create-password/create-password.component';

@Component({
  selector: 'app-register',
  imports: [EmailComponent,VerifyotpComponent,UserInfoComponent,CreatePasswordComponent],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {

  private readonly _AuthService = inject(AuthService);
  private readonly _Router = inject(Router);

  readonly step = signal(1);
  readonly steps = [1, 2, 3, 4];

  readonly email = signal('');
  readonly userInfo = signal<UserInfo | null>(null);

  readonly loading = signal(false);
  readonly errorMsg = signal('');

  EmailSent(email: string) { this.email.set(email); this.step.set(2); }
  backToEmail() { this.step.set(1); }
  next() { this.step.update((s) => s + 1); }

  onUserInfo(info: UserInfo) {
    this.userInfo.set(info);
    this.next();
  }

  onPassword(pass: PasswordData) {
    this.loading.set(true);
    this.errorMsg.set('');

    const body:UserData = {
      username: this.userInfo()!.username,
      email: this.email(),
      password: pass.password,
      confirmPassword: pass.confirmPassword,
      firstName: this.userInfo()!.firstName,
      lastName: this.userInfo()!.lastName,
      phone: this.userInfo()!.phone,
    };

    this._AuthService.register(body).subscribe({
      next: () => {
        this.loading.set(false);
        this._Router.navigate(['/auth/login']);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err?.error?.message ?? 'Something went wrong');
      },
    });
  }


}
