import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../services/user.model';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [CommonModule, FormsModule],

  template: `
    <h2>Add User</h2>
    <form #userForm="ngForm" (ngSubmit)="onSubmit(userForm)">
      <!-- Name Field -->
      <div>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          [(ngModel)]="user.name"
          required
          minlength="3"
          #name="ngModel"
        />
        <div *ngIf="name.invalid && (name.touched || submitted)" class="error">
          <small *ngIf="name.errors?.['required']">Name is required</small>
          <small *ngIf="name.errors?.['minlength']">Name must be at least 3 characters</small>
        </div>
      </div>

      <!-- Email Field -->
      <div>
        <label>Email:</label>
        <input type="email" name="email" [(ngModel)]="user.email" required email #email="ngModel" />
        <div *ngIf="email.invalid && (email.touched || submitted)" class="error">
          <small *ngIf="email.errors?.['required']">Email is required</small>
          <small *ngIf="email.errors?.['email']">Enter a valid email</small>
        </div>
      </div>

      <!-- Phone Field -->
      <div>
        <label>Phone:</label>
        <input
          type="text"
          name="phone"
          [(ngModel)]="user.phone"
          required
          pattern="^[0-9]{10}$"
          #phone="ngModel"
        />
        <div *ngIf="phone.invalid && (phone.touched || submitted)" class="error">
          <small *ngIf="phone.errors?.['required']">Phone number is required</small>
          <small *ngIf="phone.errors?.['pattern']">Phone must be 10 digits</small>
        </div>
      </div>

      <button type="submit">Add</button>
    </form>
  `,
  styles: [
    `
      form {
        display: flex;
        flex-direction: column;
        gap: 12px;
        width: 300px;
      }
      input.ng-invalid.ng-touched {
        border-color: red;
      }
      .error small {
        color: red;
      }
    `,
  ],
})
export class AddUserComponent {
  user: User = { name: '', email: '', phone: '' };
  submitted = false;

  constructor(private userService: UserService, private router: Router) {}

  onSubmit(form: NgForm) {
    this.submitted = true; // mark form as submitted → show all errors

    if (form.invalid) {
      // mark all fields as touched so errors appear
      Object.values(form.controls).forEach((control) => control.markAsTouched());
      return;
    }

    this.userService.addUser(this.user).subscribe(() => this.router.navigate(['/']));
  }
}
