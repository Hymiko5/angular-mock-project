import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MockUserApiService, User } from '../service/mock-user.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div class="max-w-xl mx-auto p-6 bg-white shadow rounded mt-10">
      <h2 class="text-2xl font-semibold mb-4">Profile</h2>
      <div *ngIf="user">
        <label class="block mb-1 font-medium">Full Name</label>
        <input [(ngModel)]="user.name" placeholder="Full Name" class="w-full mb-4 p-2 border rounded" />

        <label class="block mb-1 font-medium">Email</label>
        <input [(ngModel)]="user.email" placeholder="Email" class="w-full mb-4 p-2 border rounded" />

        <label class="block mb-1 font-medium">Role</label>
        <select [(ngModel)]="user.role" class="w-full mb-6 p-2 border rounded" disabled>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button class="bg-blue-500 text-white px-4 py-2 rounded" (click)="save()">Save</button>
      </div>
    </div>
  `
})
export class ProfileComponent implements OnInit {
  user: User | null = null;

  constructor(private router: Router, private api: MockUserApiService) {}

  ngOnInit() {
    const raw = localStorage.getItem('user');
    try {
      const parsed = JSON.parse(raw || '{}');
      if (parsed?.id) {
        this.user = parsed;
      } else {
        alert('No user logged in.');
      }
    } catch {
      alert('Invalid user data.');
    }
  }

  save() {
    if (!this.user?.id) return;

    this.api.updateUser(this.user.id, this.user).subscribe((updated: User| null) => {
      if (updated) {
        localStorage.setItem('user', JSON.stringify(updated));
        alert('Profile updated!');
        this.router.navigate(['/dashboard']);
      } else {
        alert('Failed to update.');
      }
    });
  }
}
