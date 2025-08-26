import { Component, OnInit } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MockUserApiService, User } from '../service/mock-user.service';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [NgForOf, NgIf, FormsModule],
  template: `
    <div class="max-w-4xl mx-auto mt-10 bg-white shadow-md rounded-lg p-6">
      <h2 class="text-2xl font-semibold mb-6 text-center text-gray-800">User Management</h2>

      <!-- CREATE / EDIT FORM -->
      <form (ngSubmit)="saveUser()" class="mb-8 space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input [(ngModel)]="form.name" name="name" placeholder="Full Name" class="p-2 border rounded w-full" required />
          <input [(ngModel)]="form.email" name="email" placeholder="Email" class="p-2 border rounded w-full" required />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <select [(ngModel)]="form.role" name="role" class="p-2 border rounded w-full">
            <option value="user">User</option>
            <option *ngIf="isAdmin" value="admin">Admin</option>
          </select>
          <input [(ngModel)]="form.password" name="password" type="password" placeholder="Password" class="p-2 border rounded w-full" [required]="!form.id" />
        </div>
        <div class="text-right">
          <button type="submit" class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            {{ form.id ? 'Update User' : 'Add User' }}
          </button>
          <button type="button" class="ml-2 text-gray-500 hover:text-black" *ngIf="form.id" (click)="resetForm()">Cancel</button>
        </div>
      </form>

      <!-- USERS LIST -->
      <div class="mb-8">
        <h3 class="text-lg font-medium mb-3 text-gray-700">Users</h3>
        <ul class="space-y-2">
          <li *ngFor="let user of users" class="flex justify-between items-center border-b py-2">
            <span>{{ user.name }} ({{ user.email }})</span>
            <div class="space-x-2">
              <button [disabled]="!hasPermission('WRITE') && !isAdmin" class="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 disabled:opacity-50" (click)="editUser(user)">Edit</button>
              <button
                class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 disabled:opacity-50"
                [disabled]="user.id === currentUserId || (!hasPermission('DELETE') && !isAdmin)"
                (click)="deleteUser(user.id)"
              >
                Remove
              </button>
            </div>
          </li>
        </ul>
      </div>

      <!-- ADMINS LIST -->
      <div>
        <h3 class="text-lg font-medium mb-3 text-gray-700">Admins</h3>
        <ul class="space-y-2">
          <li *ngFor="let admin of admins" class="flex justify-between items-center border-b py-2">
            <span>{{ admin.name }} ({{ admin.email }})</span>
            <div class="space-x-2">
              <button [disabled]="!hasPermission('WRITE') && !isAdmin" class="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 disabled:opacity-50" (click)="editUser(admin)">Edit</button>
              <button
                class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 disabled:opacity-50"
                [disabled]="admin.id === currentUserId || (!hasPermission('DELETE') && !isAdmin)"
                (click)="deleteUser(admin.id)"
              >
                Remove
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  `
})
export class UserManagementComponent implements OnInit {
  users: User[] = [];
  admins: User[] = [];
  currentUserId: string | null = null;
  user = JSON.parse(localStorage.getItem('user') || 'null');
  form: Partial<User> & { password?: string } = {
    id: '',
    name: '',
    email: '',
    password: '',
    role: 'user'
  };

  constructor(private router: Router, private api: MockUserApiService) {}

  ngOnInit() {
    this.currentUserId = this.user?.id;
    this.refreshLists();
  }

  refreshLists() {
    this.api.listUsers('user').subscribe((users: User[]) => this.users = users);
    this.api.listUsers('admin').subscribe((admins: User[]) => this.admins = admins);
  }

  saveUser() {
    const { id, ...userData } = this.form;

    if (id) {
      this.api.updateUser(id, userData).subscribe(() => {
        this.resetForm();
        this.refreshLists();
      });
    } else {
      this.api.register(userData as Omit<User, 'id' | 'permissions'>).subscribe(() => {
        this.resetForm();
        this.refreshLists();
      });
    }
  }

  editUser(user: User) {
    this.form = { ...user, password: '' }; // Don't expose real password
  }

  resetForm() {
    this.form = { id: '', name: '', email: '', password: '', role: 'user' };
  }

  deleteUser(id: string) {
    if (id === this.currentUserId) return;
    this.api.removeUser(id).subscribe((success: boolean) => {
      if (success) this.refreshLists();
    });
  }

  hasPermission(perm: string): boolean {
    return this.user?.permissions?.includes(perm);
  }

  get isAdmin(): boolean {
    return this.user?.role === 'admin';
  }
}
