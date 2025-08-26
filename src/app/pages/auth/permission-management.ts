import { Component, OnInit } from '@angular/core';
import { NgForOf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MockUserApiService, User } from '../service/mock-user.service';

@Component({
  selector: 'app-permission-management',
  standalone: true,
  imports: [NgForOf, FormsModule],
  template: `
    <div class="max-w-3xl mx-auto mt-10 bg-white shadow-md rounded-lg p-6">
      <h2 class="text-2xl font-semibold mb-6 text-center text-gray-800">Permission Management</h2>
      <form (ngSubmit)="saveChanges()">
        <ul class="space-y-6">
          <li *ngFor="let user of users" class="border-b pb-4">
            <div class="font-medium text-gray-700 mb-2">
              {{ user.name }} <span class="text-sm text-gray-500">({{ user.role }})</span>
            </div>
            <div class="flex gap-4 flex-wrap">
              <label *ngFor="let perm of allPermissions" class="flex items-center gap-2">
                <input
                  type="checkbox"
                  class="accent-blue-600"
                  [checked]="isChecked(user.id, perm)"
                  [disabled]="user.role === 'admin'"
                  (change)="onCheckboxChange($event, user.id, perm)"
                />
                {{ perm }}
              </label>
            </div>
          </li>
        </ul>
        <div class="text-center mt-6">
          <button type="submit" class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  `
})
export class PermissionManagementComponent implements OnInit {
  users: User[] = [];
  allPermissions = ['READ', 'WRITE', 'DELETE'];
  changes: Record<string, Set<string>> = {};

  constructor(private api: MockUserApiService, private router: Router) {}

  ngOnInit(): void {
    this.api.listUsers().subscribe((users: User[]) => this.users = users);
  }

  isChecked(userId: string, permission: string): boolean {
    const user = this.users.find(u => u.id === userId);
    return !!user?.permissions.includes(permission);
  }

  onCheckboxChange(event: Event, userId: string, permission: string) {
    const checked = (event.target as HTMLInputElement).checked;
    if (!this.changes[userId]) {
      this.changes[userId] = new Set(this.users.find(u => u.id === userId)?.permissions || []);
    }
    if (checked) {
      this.changes[userId].add(permission);
    } else {
      this.changes[userId].delete(permission);
    }
  }

  saveChanges() {
    const updates = Object.entries(this.changes).map(([userId, perms]) =>
      this.api.updateUser(userId, { permissions: Array.from(perms) })
    );

    Promise.all(updates.map(obs => obs.toPromise())).then(() => {
      this.api.listUsers().subscribe((users: User[]) => this.users = users);
      this.changes = {};
      alert('Permissions updated!');
    });
  }
}
