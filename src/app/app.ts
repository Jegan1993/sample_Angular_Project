import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1>Angular Crud Applications</h1>
    <nav>
      <a routerLink="/">Home</a> |
      <a routerLink="/add">Add User</a>
    </nav>
    <router-outlet></router-outlet>
  `,
  styles: [
    `
      nav a {
        margin-right: 10px;
        text-decoration: none;
        color: blue;
      }
    `,
  ],
})
export class AppComponent {}
