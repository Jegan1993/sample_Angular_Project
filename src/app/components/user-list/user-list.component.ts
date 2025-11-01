import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../services/user.model';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, NgxDatatableModule],
  template: `
    <div class="container mt-4">
      <h2 class="mb-3">User List</h2>

      <ngx-datatable
        class="bootstrap"
        [rows]="pagedUsers"
        [columns]="columns"
        [columnMode]="'force'"
        [headerHeight]="50"
        [footerHeight]="50"
        [rowHeight]="'auto'"
      >
      </ngx-datatable>

      <!-- ✅ Custom Pagination Controls -->
      <div class="pagination-container">
        <button (click)="prevPage()" [disabled]="page === 1">« Prev</button>
        <span>Page {{ page }} / {{ totalPages }}</span>
        <button (click)="nextPage()" [disabled]="page === totalPages">Next »</button>
      </div>
    </div>
  `,
  styles: [
    `
      :host ::ng-deep .ngx-datatable.bootstrap {
        box-shadow: none;
        border: 1px solid #ddd;
        border-radius: 8px;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      }

      .pagination-container {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 12px;
        margin-top: 15px;
        font-weight: 500;
      }

      .pagination-container button {
        background-color: #007bff;
        color: white;
        border: none;
        padding: 6px 14px;
        border-radius: 5px;
        cursor: pointer;
      }

      .pagination-container button:disabled {
        background-color: #ccc;
        cursor: not-allowed;
      }
    `,
  ],
})
export class UserListComponent {
  users: User[] = [];
  pagedUsers: User[] = [];
  page = 1;
  pageSize = 5;
  totalPages = 1;

  columns = [
    { prop: 'id', name: 'ID', width: 50 },
    { prop: 'name', name: 'Name' },
    { prop: 'email', name: 'Email' },
    { prop: 'phone', name: 'Phone' },
  ];

  constructor(private userService: UserService, private router: Router) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe((data) => {
      this.users = data;
      this.totalPages = Math.ceil(this.users.length / this.pageSize);
      this.setPageData();
    });
  }

  setPageData() {
    const start = (this.page - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.pagedUsers = this.users.slice(start, end);
  }

  nextPage() {
    if (this.page < this.totalPages) {
      this.page++;
      this.setPageData();
    }
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.setPageData();
    }
  }
}
