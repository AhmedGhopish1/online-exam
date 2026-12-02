import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../api';
import { VerifyResetCode } from '../interfaces/verify-reset-code';
import { UserData } from '../interfaces/user-data';
import { LoginForm } from '../interfaces/login-form';
import { Loginresponse } from '../interfaces/loginresponse';
import { ForgotPass, ForgotPassResponse } from '../interfaces/forgot-pass';
import { ResetePassword, ResetePasswordResponse } from '../interfaces/resete-password';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly _HttpClient=inject(HttpClient);


  sendEmailToVerify(userEmail:object):Observable<{message:string,code:string}>{
    return this._HttpClient.post<{message:string,code:string}>(`${api.baseUrl}${api.sendEmailToVerify}`,userEmail)
  }
  
  verifyResetCode(data:VerifyResetCode):Observable<{message:string}>{

    return this._HttpClient.post<{message:string}>(`${api.baseUrl}${api.verifyResetCode}`,data)

  }

  register(userData:UserData):Observable<UserData>{

    return this._HttpClient.post<UserData>(`${api.baseUrl}${api.register}`,userData);

  }


   login(data:LoginForm): Observable<Loginresponse> {
     return this._HttpClient.post<Loginresponse>(`${api.baseUrl}${api.login}`, data);
   }

   forgotPassword(data:ForgotPass): Observable<ForgotPassResponse>{
    return this._HttpClient.post<ForgotPassResponse>(`${api.baseUrl}${api.forgotPass}`,data)
   }

   resetPassword(data:ResetePassword):Observable<ResetePasswordResponse>{

    return this._HttpClient.post<ResetePasswordResponse>(`${api.baseUrl}${api.resetPassword}`,data)

   }



}
