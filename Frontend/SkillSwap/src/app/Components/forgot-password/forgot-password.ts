import { Component, inject, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../Services/auth';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {
  private auth = inject(Auth);
  private router = inject(Router);
  email = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] });
  loading = signal(false);
  error = signal('');

  submit() {
    if (this.email.invalid) {
      this.error.set('Enter a valid email address.');
      return;
    }
    this.loading.set(true);
    this.error.set('');
    this.auth.forgotPassword(this.email.value).subscribe({
      next: () => {
        this.auth.resetEmail = this.email.value;
        this.router.navigate(['/verify-otp']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.data ?? 'Cannot reach the server.');
      },
    });
  }
}