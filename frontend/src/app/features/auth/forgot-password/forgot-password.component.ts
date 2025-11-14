import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  forgotPasswordForm: FormGroup;
  resetPasswordForm: FormGroup;
  loading = false;
  resetToken: string | null = null;
  isResetMode = false;
  resetTokenDisplay = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });

    this.resetPasswordForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });

    // Check if there's a reset token in the URL
    this.route.queryParams.subscribe(params => {
      if (params['token']) {
        this.resetToken = params['token'];
        this.isResetMode = true;
      }
    });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('newPassword');
    const confirmPassword = form.get('confirmPassword');

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
      return { passwordMismatch: true };
    }

    return null;
  }

  onForgotPasswordSubmit(): void {
    if (this.forgotPasswordForm.valid) {
      this.loading = true;

      this.authService.forgotPassword(this.forgotPasswordForm.value).subscribe({
        next: (token) => {
          this.loading = false;
          this.resetTokenDisplay = token;
          this.snackBar.open(
            'Password reset instructions sent! (In production, this would be an email)',
            'Close',
            { duration: 5000 }
          );
        },
        error: (error) => {
          this.loading = false;
          this.snackBar.open(
            error.message || 'Failed to send reset instructions',
            'Close',
            { duration: 5000 }
          );
        }
      });
    }
  }

  onResetPasswordSubmit(): void {
    if (this.resetPasswordForm.valid && this.resetToken) {
      this.loading = true;

      const input = {
        token: this.resetToken,
        newPassword: this.resetPasswordForm.value.newPassword
      };

      this.authService.resetPassword(input).subscribe({
        next: () => {
          this.loading = false;
          this.snackBar.open('Password reset successful! Please login.', 'Close', { duration: 3000 });
          this.router.navigate(['/auth/login']);
        },
        error: (error) => {
          this.loading = false;
          this.snackBar.open(
            error.message || 'Failed to reset password',
            'Close',
            { duration: 5000 }
          );
        }
      });
    }
  }

  useToken(): void {
    if (this.resetTokenDisplay) {
      this.resetToken = this.resetTokenDisplay;
      this.isResetMode = true;
    }
  }

  get email() {
    return this.forgotPasswordForm.get('email');
  }

  get newPassword() {
    return this.resetPasswordForm.get('newPassword');
  }

  get confirmPassword() {
    return this.resetPasswordForm.get('confirmPassword');
  }
}
