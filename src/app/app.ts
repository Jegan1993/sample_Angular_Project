import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <h1>Angular CRUD Application</h1>

    <nav><a routerLink="/">Home</a> | <a routerLink="/add">Add User</a> |</nav>

    <hr />

    <router-outlet></router-outlet>
  `,
  styles: [
    `
      nav {
        margin-bottom: 15px;
      }

      nav a {
        margin-right: 10px;
        text-decoration: none;
        color: blue;
        font-weight: 500;
      }

      nav a:hover {
        text-decoration: underline;
      }
    `,
  ],
})
export class AppComponent {}
