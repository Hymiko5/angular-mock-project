import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { MockUserApiService, User } from '../service/mock-user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule, ButtonModule, InputTextModule, PasswordModule],
  template: `
    <div class="flex justify-center items-center min-h-screen">
      <div class="w-full max-w-md p-8 bg-white shadow rounded">
        <h2 class="text-2xl font-bold mb-6 text-center">Register</h2>

        <label class="block mb-2 font-medium">Full Name</label>
        <input pInputText [(ngModel)]="name" placeholder="Full Name" class="w-full mb-4" />

        <label class="block mb-2 font-medium">Email</label>
        <input pInputText [(ngModel)]="email" placeholder="Email" class="w-full mb-4" />

        <label class="block mb-2 font-medium">Password</label>
        <p-password [(ngModel)]="password" placeholder="Password" class="w-full mb-6" [toggleMask]="true" [feedback]="false"></p-password>

        <button pButton type="button" label="Register" class="w-full" (click)="onRegister()"></button>
      </div>
    </div>
  `
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';

  constructor(private router: Router, private api: MockUserApiService) {}

  onRegister() {
    this.api
      .register({ name: this.name, email: this.email, password: this.password, role: 'user' })
      .subscribe((user: User) => {
        localStorage.setItem('user', JSON.stringify(user));
        this.router.navigate(['/profile']);
      });
  }
}
