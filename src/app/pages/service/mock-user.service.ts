// src/app/services/mock-user-api.service.ts
import { Injectable } from '@angular/core';
import { faker } from '@faker-js/faker';
import { BehaviorSubject, Observable, of } from 'rxjs';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  permissions: string[];
}

export type UserUpdatableFields = Omit<Partial<User>, 'id' | 'password'>;

@Injectable({ providedIn: 'root' })
export class MockUserApiService {
  private allUsers: User[] = [];
  private users$ = new BehaviorSubject<User[]>([]);

  constructor() {
    const stored = localStorage.getItem('users');
    if (stored) {
      this.allUsers = JSON.parse(stored);
    } else {
      const users: User[] = Array.from({ length: 10 }, () => ({
        id: faker.string.uuid(),
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: '123456',
        role: 'user',
        permissions: ['READ']
      }));

      const admins: User[] = Array.from({ length: 3 }, () => ({
        id: faker.string.uuid(),
        name: faker.person.fullName(),
        email: faker.internet.email(),
        password: 'admin123',
        role: 'admin',
        permissions: ['READ', 'WRITE', 'DELETE']
      }));

      this.allUsers = [...users, ...admins];
      localStorage.setItem('users', JSON.stringify(this.allUsers));
    }
    console.log(this.allUsers);
    this.users$.next(this.allUsers);
  }

  // 🔐 Login
  login(email: string, password: string): Observable<User | null> {
    const user = this.allUsers.find(u => u.email === email && u.password === password) || null;
    return of(user);
  }

  // 👤 Register
  register(user: Omit<User, 'id' | 'permissions'>): Observable<User> {
    const newUser: User = { ...user, id: faker.string.uuid(), permissions: ['READ'] };
    this.allUsers.push(newUser);
    this.saveUsers();
    return of(newUser);
  }

  // ❌ Remove
  removeUser(id: string): Observable<boolean> {
    const index = this.allUsers.findIndex(u => u.id === id);
    if (index !== -1) {
      this.allUsers.splice(index, 1);
      this.saveUsers();
      return of(true);
    }
    return of(false);
  }

  // 🛠️ Update
  updateUser(id: string, data: Partial<User>): Observable<User | null> {
    const index = this.allUsers.findIndex(u => u.id === id);
    if (index !== -1) {
      const updated = { ...this.allUsers[index], ...data };
      this.allUsers[index] = updated;
      this.saveUsers();
      return of(updated);
    }
    return of(null);
  }

  // 📋 List
  listUsers(role?: 'user' | 'admin'): Observable<User[]> {
    const result = role ? this.allUsers.filter(u => u.role === role) : this.allUsers;
    return of(result);
  }

  // ✅ Assign Permission
  assignPermission(id: string, permission: string): Observable<boolean> {
    const user = this.allUsers.find(u => u.id === id);
    if (user && !user.permissions.includes(permission)) {
      user.permissions.push(permission);
      this.saveUsers();
      return of(true);
    }
    return of(false);
  }

  // ❌ Unassign Permission
  unassignPermission(id: string, permission: string): Observable<boolean> {
    const user = this.allUsers.find(u => u.id === id);
    if (user && user.permissions.includes(permission)) {
      user.permissions = user.permissions.filter(p => p !== permission);
      this.saveUsers();
      return of(true);
    }
    return of(false);
  }

  // ℹ️ Internal helper
  private saveUsers() {
    localStorage.setItem('users', JSON.stringify(this.allUsers));
    this.users$.next(this.allUsers);
  }

  // 📡 Subscribe to live updates
  getUsers(): Observable<User[]> {
    return this.users$.asObservable();
  }
}
