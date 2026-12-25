import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../Services/auth';

@Component({
  selector: 'app-verify-otp',
  standalone: false,
  templateUrl: './verify-otp.html',
  styleUrl: './verify-otp.css',
})
export class VerifyOtp implements OnInit {
  private auth = inject(Auth);
  private router = inject(Router);
  digits = ['', '', '', '', '', ''];
  loading = signal(false);
  message = signal('');
  error = signal('');

  ngOnInit() {
    if (!this.auth.resetEmail) this.router.navigate(['/forgot-password']);
  }

  onInput(event: Event, i: number) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/\D/g, '').slice(-1);
    this.digits[i] = input.value;
    if (input.value) (input.nextElementSibling as HTMLInputElement | null)?.focus();
  }

  onBack(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.value) (input.previousElementSibling as HTMLInputElement | null)?.focus();
  }

  onPaste(event: ClipboardEvent) {
    event.preventDefault();
    const code = (event.clipboardData?.getData('text') ?? '').replace(/\D/g, '');
    this.digits = this.digits.map((_, i) => code[i] ?? '');
  }

  verify() {
    const otp = this.digits.join('');
    if (otp.length !== 6) {
      this.error.set('Enter the 6 digits.');
      return;
    }
    this.loading.set(true);
    this.error.set('');
    this.message.set('');
    this.auth.verifyOtp(otp).subscribe({
      next: () => {
        this.auth.resetOtp = otp;
        this.router.navigate(['/reset-password']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.data ?? 'Cannot reach the server.');
      },
    });
  }

  resend() {
    this.error.set('');
    this.message.set('');
    this.auth.forgotPassword(this.auth.resetEmail).subscribe({
      next: () => this.message.set('A new code was sent.'),
      error: (err) => this.error.set(err.error?.data ?? 'Cannot reach the server.'),
    });
  }
}