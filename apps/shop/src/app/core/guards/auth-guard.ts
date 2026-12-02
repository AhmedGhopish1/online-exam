import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { TokenService } from '../auth/services/token.service';

export const authGuard: CanActivateFn = (route, state) => {
  const _TokenService=inject(TokenService);
  const _Router=inject(Router);
  if(_TokenService.getToken()) return true;

  return _Router.createUrlTree(['/auth/login']);
};
