import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { IAuthResponse, IRegister } from '../Models/iuser';

@Injectable({ providedIn: 'root' })
export class Auth {
  private http = inject(HttpClient);
  private api = 'http://localhost:5000/api/auth';
  resetEmail = '';
  resetOtp = '';
  register(data: IRegister) {
    return this.http.post<IAuthResponse>(`${this.api}/register`, data);
  }

  login(data: { email: string; password: string }) {
    return this.http.post<IAuthResponse>(`${this.api}/login`, data);
  }

  forgotPassword(email: string) {
    return this.http.post(`${this.api}/forgot-password`, { email });
  }
  verifyOtp(otp: string) {
    return this.http.post(`${this.api}/verify-otp`, { email: this.resetEmail, otp });
  }
  resetPassword(newPassword: string) {
    return this.http.post(`${this.api}/reset-password`, {
      email: this.resetEmail,
      otp: this.resetOtp,
      newPassword,
    });
  }

 getMe() {
  return this.http.get<{ data: any }>('http://localhost:5000/api/auth/me');
}

saveSkills(skillsOffered: string[], skillsWanted: string[]) {
  return this.http.put('http://localhost:5000/api/auth/skills', { skillsOffered, skillsWanted });
}
getMatches(skill: string) {
  return this.http.get<{ data: any[] }>('http://localhost:5000/api/auth/matches',
    { params: skill ? { skill } : {} });
}
}
