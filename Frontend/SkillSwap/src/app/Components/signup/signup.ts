import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { finalize } from 'rxjs';
import { Auth } from '../../Services/auth';
import { Router } from '@angular/router';

const passwordsMatch = (form: AbstractControl) =>
form.get('password')?.value === form.get('confirmPassword')?.value ? null : { mismatch: true };
const nameRegex = /^\s*\p{Lu}[\p{L}\p{M} .'-]{1,22}[\p{L}\p{M}.]\s*$/u;
const passwordRules = [
  { regex: /[A-Z]/, message: 'At least one capital letter (A-Z)' },
  { regex: /[a-z]/, message: 'At least one small letter (a-z)' },
  { regex: /\d/, message: 'At least one number (0-9)' },
  { regex: /[^A-Za-z0-9\s]/, message: 'At least one special character (! @ # $)' },
  { regex: /^\S*$/, message: 'No spaces allowed' },
  { regex: /^.{8,}$/, message: 'At least 8 characters' },
];

@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private fb = inject(FormBuilder);
  private auth = inject(Auth);
private router = inject(Router);
  loading = signal(false);
  success = signal('');
  error = signal('');
  showPassword = false;
  showConfirm = false;

  form = this.fb.nonNullable.group(
    {
      firstName: ['', [Validators.required, Validators.pattern(nameRegex)]],
      lastName: ['', [Validators.required, Validators.pattern(nameRegex)]],
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/),
          Validators.maxLength(72),
        ],
      ],
      confirmPassword: ['', Validators.required],
      terms: [false, Validators.requiredTrue],
    },
    { validators: passwordsMatch },
  );

  missingRules() {
    const value = this.form.controls.password.value;
    return passwordRules.filter((rule) => !rule.regex.test(value));
  }

  invalid(field: string) {
    const control = this.form.get(field)!;
    return control.touched && control.invalid;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.success.set('');
    this.error.set('');

    const { firstName, lastName, email, password } = this.form.getRawValue();

    this.auth
      .register({ firstName, lastName, email, password })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          localStorage.setItem('token', res.data.token);
          this.router.navigate(['/assessment']);
        },
        error: (err: HttpErrorResponse) =>
          this.error.set(err.error?.data ?? 'Cannot reach the server. Please try again.'),
      });
  }
}
