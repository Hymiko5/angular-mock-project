import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, NgIf],
  template: `
    <aside class="w-60 min-h-screen bg-gray-100 p-4">
      <ul class="space-y-2">
        <li>
          <a routerLink="/login" routerLinkActive="bg-blue-100 text-blue-700 font-semibold"
             class="block px-4 py-2 rounded hover:bg-blue-50 transition">
            🔐 Login
          </a>
        </li>
        <li>
          <a routerLink="/register" routerLinkActive="bg-blue-100 text-blue-700 font-semibold"
             class="block px-4 py-2 rounded hover:bg-blue-50 transition">
            🆕 Register
          </a>
        </li>
        <li>
          <a routerLink="/profile" routerLinkActive="bg-blue-100 text-blue-700 font-semibold"
             class="block px-4 py-2 rounded hover:bg-blue-50 transition">
            👤 Profile
          </a>
        </li>
        <li>
          <a routerLink="/manage-users" routerLinkActive="bg-blue-100 text-blue-700 font-semibold"
             class="block px-4 py-2 rounded hover:bg-blue-50 transition">
            👥 Manage Users
          </a>
        </li>
        <li *ngIf="user?.role === 'admin'">
          <a routerLink="/permissions" routerLinkActive="bg-blue-100 text-blue-700 font-semibold"
             class="block px-4 py-2 rounded hover:bg-blue-50 transition">
            🔑 Permissions
          </a>
        </li>
      </ul>
    </aside>
  `
})
export class AppSidebarComponent {
  user = JSON.parse(localStorage.getItem('user') || 'null');
}
