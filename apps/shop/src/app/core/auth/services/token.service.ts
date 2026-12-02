import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  private readonly _isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly TOKEN_KEY = 'token';
  setToken(token: string) {
    if (this._isBrowser) localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return this._isBrowser ? localStorage.getItem(this.TOKEN_KEY) : null;
  }

  removeToken() {
    if (this._isBrowser) localStorage.removeItem(this.TOKEN_KEY);
  }
}
