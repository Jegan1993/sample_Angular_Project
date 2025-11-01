import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Login</h2>
    <form #loginForm="ngForm" (ngSubmit)="onLogin(loginForm)">
      <div>
        <label>Email:</label>
        <input type="email" name="email" [(ngModel)]="credentials.email" required />
      </div>

      <div>
        <label>Password:</label>
        <input type="password" name="password" [(ngModel)]="credentials.password" required />
      </div>

      <button type="submit">Login</button>
      <p style="color: red">{{ message }}</p>
    </form>
  `,
})
export class LoginComponent {
  credentials = { email: '', password: '' };
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin(form: any) {
    if (form.valid) {
      this.auth.login(this.credentials).subscribe({
        next: (res) => {
          if (res.token) {
            this.auth.saveToken(res.token);
            this.message = 'Login successful!';
            this.router.navigate(['/dashboard']);
          } else {
            this.message = 'Token not found in response.';
          }
        },
        error: (err) => {
          this.message = err.error?.message || 'Invalid credentials';
        },
      });
    }
  }
}
