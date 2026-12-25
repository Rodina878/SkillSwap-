// import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { AppRoutingModule } from './app-routing-module';
// import { App } from './app';
// import { Signup } from './Components/signup/signup';

// @NgModule({
//   declarations: [App, Signup],
//   imports: [BrowserModule, AppRoutingModule],
//   providers: [provideBrowserGlobalErrorListeners()],
//   bootstrap: [App],
// })
// export class AppModule {}

import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Signup } from './Components/signup/signup';
import { Login } from './Components/login/login';
import { ForgotPassword } from './Components/forgot-password/forgot-password';
import { VerifyOtp } from './Components/verify-otp/verify-otp';
import { ResetPassword } from './Components/reset-password/reset-password';
import { Assessment } from './Components/assessment/assessment';

@NgModule({
  declarations: [App, Signup, Login, ForgotPassword, VerifyOtp, ResetPassword, Assessment],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
