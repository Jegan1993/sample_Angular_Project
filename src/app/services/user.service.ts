import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { User } from './user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users: User[] = [];

  getUsers(): Observable<User[]> {
    return of(this.users);
  }

  getUserById(id: number): Observable<User | undefined> {
    return of(this.users.find((u) => u.id === id));
  }

  addUser(user: User): Observable<User> {
    user.id = this.users.length + 1;
    this.users.push(user);
    return of(user);
  }

  updateUser(id: number, updatedUser: User): Observable<User> {
    const index = this.users.findIndex((u) => u.id === id);
    if (index !== -1) this.users[index] = updatedUser;
    return of(updatedUser);
  }

  deleteUser(id: number): Observable<void> {
    this.users = this.users.filter((u) => u.id !== id);
 
    return of();
  }
}
