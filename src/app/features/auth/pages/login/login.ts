import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly resetMessage = signal('');
  readonly resetError = signal('');
  readonly resetting = signal(false);

  async sendPasswordReset(): Promise<void> {
    const emailControl = this.form.controls.email;

    if (emailControl.invalid || this.resetting()) {
      emailControl.markAsTouched();
      return;
    }

    this.resetting.set(true);
    this.resetMessage.set('');
    this.resetError.set('');

    try {
      await this.auth.sendPasswordReset(emailControl.value);
      this.resetMessage.set('If an account exists for that email, a reset link will be sent.');
    } catch (error) {
      this.resetError.set(error instanceof Error ? error.message : 'Could not send reset email.');
    } finally {
      this.resetting.set(false);
    }
  }

  readonly submitting = signal(false);
  readonly errorMessage = signal('');

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  async submit(): Promise<void> {
    if (this.form.invalid || this.submitting()) return;

    this.submitting.set(true);
    this.errorMessage.set('');

    try {
      await this.auth.signIn(
        this.form.controls.email.value,
        this.form.controls.password.value,
      );
      await this.router.navigateByUrl('/dashboard');
    } catch (error) {
      this.errorMessage.set(
        error instanceof Error ? error.message : 'Sign-in failed.',
      );
    } finally {
      this.submitting.set(false);
    }
  }
}