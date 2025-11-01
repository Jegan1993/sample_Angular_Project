
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../services/user.model';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Add User</h2>
    <form (ngSubmit)="onSubmit()">
      <input [(ngModel)]="user.name" name="name" placeholder="Name" required />
      <input [(ngModel)]="user.email" name="email" placeholder="Email" required />
      <input [(ngModel)]="user.phone" name="phone" placeholder="Phone" required />
      <button type="submit">Add</button>
    </form>
  `,
})
export class AddUserComponent {
  // ✅ this line is very important
  user: User = { name: '', email: '', phone: '' };

  constructor(private userService: UserService, private router: Router) {}

  onSubmit() {
    this.userService.addUser(this.user).subscribe(() => this.router.navigate(['/']));
  }
}
