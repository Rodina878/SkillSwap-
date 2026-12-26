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
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Signup } from './Components/signup/signup';
import { Login } from './Components/login/login';
import { ForgotPassword } from './Components/forgot-password/forgot-password';
import { VerifyOtp } from './Components/verify-otp/verify-otp';
import { ResetPassword } from './Components/reset-password/reset-password';
import { Assessment } from './Components/assessment/assessment';
import { Navbar } from './Components/navbar/navbar';
import { Home } from './Components/home/home';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './Interceptors/auth-interceptor';
import { Placeholder } from './Components/placeholder/placeholder';
import { Matching } from './Components/matching/matching';
import { BrowseSkills } from './Components/browse-skills/browse-skills';
import { SkillMembers } from './Components/skill-members/skill-members';
import { MemberProfile } from './Components/member-profile/member-profile';
@NgModule({
  declarations: [
    App,
    Signup,
    Login,
    ForgotPassword,
    VerifyOtp,
    ResetPassword,
    Assessment,
    Navbar,
    Home,
    Placeholder,
    Matching,
    BrowseSkills,
    SkillMembers,
    MemberProfile,
  ],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
  bootstrap: [App],
})
export class AppModule {}
