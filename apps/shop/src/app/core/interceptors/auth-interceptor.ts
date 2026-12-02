import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { TokenService } from '../auth/services/token.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(TokenService).getToken();
  if(!token)return next(req);
  if(req.url.includes('/api/auth/login')|| req.url.includes('/auth/register')){
    return next(req);
  }

  return next(req.clone({
    setHeaders:{Authorization:`Bearer ${token}`}
  }));
};
