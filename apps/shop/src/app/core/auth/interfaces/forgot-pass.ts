export interface ForgotPass 
{
    email:string;
    redirectUrl:string;
}

export interface ForgotPassResponse{
      message: string
      resetToken: string;
}
