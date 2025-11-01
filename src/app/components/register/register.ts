import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Register</h2>
    <form #registerForm="ngForm" (ngSubmit)="onRegister(registerForm)">
      <div>
        <label>Name:</label>
        <input type="text" name="name" [(ngModel)]="user.name" required />
      </div>

      <div>
        <label>Email:</label>
        <input type="email" name="email" [(ngModel)]="user.email" required />
      </div>

      <div>
        <label>Password:</label>
        <input type="password" name="password" [(ngModel)]="user.password" required />
      </div>

      <button type="submit">Register</button>
      <p style="color: red">{{ message }}</p>
    </form>
  `,
})
export class RegisterComponent {
  user = { name: '', email: '', password: '' };
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  onRegister(form: any) {
    if (form.valid) {
      this.auth.register(this.user).subscribe({
        next: (res) => {
          this.message = 'Registration successful! Please login.';
          this.router.navigate(['/login']);
        },
        error: (err) => {
          this.message = err.error?.message || 'Registration failed.';
        },
      });
    }
  }
}
