import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.scss',
})
export class ResetPassword {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly submitting = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  readonly form = this.fb.nonNullable.group({
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirmPassword: ['', Validators.required],
  });

  async submit(): Promise<void> {
  if (this.form.invalid || this.submitting()) return;

  this.submitting.set(true);
  this.errorMessage.set('');
  this.successMessage.set('');

  try {
    await this.auth.updatePassword(this.form.controls.password.value);
    this.successMessage.set('Password updated successfully.');
    this.form.reset();
    await this.router.navigateByUrl('/auth/login')
  } catch (error) {
    this.errorMessage.set(
      error instanceof Error ? error.message : 'Unable to reset your password.',
    );
  } finally {
    this.submitting.set(false);
  }
  }
}