import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Signup } from './Components/signup/signup';
import { Login } from './Components/login/login';
import { ForgotPassword } from './Components/forgot-password/forgot-password';
import { VerifyOtp } from './Components/verify-otp/verify-otp';
import { ResetPassword } from './Components/reset-password/reset-password';
import { Assessment } from './Components/assessment/assessment';
import { authGuard } from './Guards/auth-guard';
import { Home } from './Components/home/home';
import { Placeholder } from './Components/placeholder/placeholder';
import { Matching } from './Components/matching/matching';

const routes: Routes = [
  { path: 'signup', component: Signup },
  { path: 'login', component: Login },
  { path: 'forgot-password', component: ForgotPassword },
  { path: 'verify-otp', component: VerifyOtp },
  { path: 'reset-password', component: ResetPassword },
  { path: 'assessment', component: Assessment, canActivate: [authGuard] },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: 'matching', component: Matching, canActivate: [authGuard] },
...['browse', 'profile', 'messages', 'requests', 'notifications', 'settings'].map(
  (path) => ({ path, component: Placeholder, canActivate: [authGuard] }),
),
  { path: '**', redirectTo: 'signup' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
