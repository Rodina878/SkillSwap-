import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Signup } from './Components/signup/signup';
import { Login } from './Components/login/login';
import { ForgotPassword } from './Components/forgot-password/forgot-password';
import { VerifyOtp } from './Components/verify-otp/verify-otp';
import { ResetPassword } from './Components/reset-password/reset-password';
import { Assessment } from './Components/assessment/assessment';

const routes: Routes = [
  { path: 'signup', component: Signup },
  { path: 'login', component: Login },
  { path: 'forgot-password', component: ForgotPassword },
  { path: 'verify-otp', component: VerifyOtp },
  { path: 'reset-password', component: ResetPassword },
  { path: 'assessment', component: Assessment },
  { path: '**', redirectTo: 'signup' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
