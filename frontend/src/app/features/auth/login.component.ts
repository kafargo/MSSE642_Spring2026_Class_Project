import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-container">
      <div class="login-card card">
        <h1>Login to Georgia Hiking Club</h1>
        <p class="subtitle">Welcome back! Please login to your account.</p>

        @if (errorMessage()) {
          <div class="alert alert-danger">
            {{ errorMessage() }}
          </div>
        }

        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <div class="form-group">
            <label for="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              [(ngModel)]="credentials.email"
              required
              placeholder="your&#64;email.com"
            >
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              [(ngModel)]="credentials.password"
              required
              placeholder="Enter your password"
            >
          </div>

          <button 
            type="submit" 
            class="btn btn-primary"
            [disabled]="!loginForm.form.valid || loading()"
          >
            {{ loading() ? 'Logging in...' : 'Login' }}
          </button>
        </form>

        <div class="demo-credentials">
          <h3>Demo Credentials (Password: password123)</h3>
          <ul>
            <li><strong>Admin:</strong> admin&#64;hikingclub.com</li>
            <li><strong>Trip Leader:</strong> leader&#64;hikingclub.com</li>
            <li><strong>Member:</strong> member&#64;hikingclub.com</li>
          </ul>
          <p class="warning">⚠️ This is a demo app for penetration testing purposes</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 120px);
    }

    .login-card {
      max-width: 450px;
      width: 100%;
    }

    h1 {
      color: #2e7d32;
      margin-bottom: 10px;
    }

    .subtitle {
      color: #666;
      margin-bottom: 30px;
    }

    .btn-primary {
      width: 100%;
      background: #2e7d32;
      padding: 12px;
      font-size: 16px;
    }

    .btn-primary:hover:not(:disabled) {
      background: #1b5e20;
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .demo-credentials {
      margin-top: 30px;
      padding: 20px;
      background: #f5f5f5;
      border-radius: 4px;
    }

    .demo-credentials h3 {
      font-size: 14px;
      margin-bottom: 10px;
      color: #333;
    }

    .demo-credentials ul {
      list-style: none;
      margin: 0 0 15px 0;
    }

    .demo-credentials li {
      padding: 5px 0;
      font-size: 13px;
    }

    .warning {
      font-size: 12px;
      color: #f57c00;
      margin: 0;
    }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  credentials = {
    email: '',
    password: ''
  };

  errorMessage = signal<string>('');
  loading = signal<boolean>(false);

  onSubmit(): void {
    this.errorMessage.set('');
    this.loading.set(true);

    // Vulnerable: Client-side validation only
    // SQL injection possible if this were sent to real backend
    this.authService.login(this.credentials).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/trips']);
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMessage.set('Invalid email or password. Please try again.');
      }
    });
  }
}
