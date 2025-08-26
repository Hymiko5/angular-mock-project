// src/app/pages/no-permission/no-permission.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-no-permission',
  imports: [RouterLink],
  template: `
    <div class="text-center mt-20">
      <h1 class="text-3xl font-bold text-red-600">Access Denied</h1>
      <p class="mt-4 text-gray-700">You do not have permission to view this page.</p>
      <a routerLink="/dashboard" class="mt-6 inline-block text-blue-500 underline">Go to Dashboard</a>
    </div>
  `
})
export class NoPermissionComponent {}
