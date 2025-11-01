import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../services/user.model';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Edit User</h2>
    <form *ngIf="user" (ngSubmit)="onSubmit()">
      <input [(ngModel)]="user.name" name="name" required />
      <input [(ngModel)]="user.email" name="email" required />
      <input [(ngModel)]="user.phone" name="phone" required />
      <button type="submit">Update</button>
    </form>
  `,
})
export class EditUserComponent implements OnInit {
  user: User | undefined;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.userService.getUserById(id).subscribe((data) => (this.user = data));
  }

  onSubmit() {
    if (this.user && this.user.id) {
      this.userService.updateUser(this.user.id, this.user).subscribe(() => {
        this.router.navigate(['/']);
      });
    }
  }
}
