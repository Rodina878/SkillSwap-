import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../Services/auth';

@Component({
  selector: 'app-reset-password',
  standalone: false,
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css',
})
export class ResetPassword implements OnInit {
  private auth = inject(Auth);
  private router = inject(Router);
  loading = signal(false);
  error = signal('');

  ngOnInit() {
    if (!this.auth.resetOtp) this.router.navigate(['/forgot-password']);
  }

  submit(password: string, confirm: string) {
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/.test(password)) {
      this.error.set('Use 8+ characters with capital, small, number and symbol, no spaces.');
      return;
    }
    if (password !== confirm) {
      this.error.set('Passwords do not match.');
      return;
    }
    this.loading.set(true);
    this.error.set('');
    this.auth.resetPassword(password).subscribe({
      next: () => {
        this.auth.resetEmail = this.auth.resetOtp = '';
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.data ?? 'Cannot reach the server.');
      },
    });
  }
}