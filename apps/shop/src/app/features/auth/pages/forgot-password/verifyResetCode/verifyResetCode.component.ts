import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {LucideArrowLeft } from '@lucide/angular';

@Component({
  selector: 'app-verify-reset-code',
  imports: [LucideArrowLeft,RouterLink],
  templateUrl: './verifyResetCode.component.html',
  styleUrl: './verifyResetCode.component.css',
})
export class VerifyResetCodeComponent {
  private readonly _ActivatedRoute=inject(ActivatedRoute);

  readonly email =signal(this._ActivatedRoute.snapshot.queryParamMap.get('email')??'');

}
