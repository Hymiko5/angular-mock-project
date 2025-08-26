import { Routes } from '@angular/router';
import { Landing } from './app/pages/landing/landing';
import { Notfound } from './app/pages/notfound/notfound';
import { LoginComponent } from './app/pages/auth/login';
import { RegisterComponent } from './app/pages/auth/register';
import { ProfileComponent } from './app/pages/auth/profile';
import { UserManagementComponent } from './app/pages/auth/user-management';
import { AppLayout } from './app/layout/component/app.layout';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Documentation } from './app/pages/documentation/documentation';
import { PermissionManagementComponent } from './app/pages/auth/permission-management';
import { PermissionGuard } from './app/guards/permission.guard';
import { NoPermissionComponent } from './app/pages/no-permission/no-permission';

export const appRoutes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    {
    path: '',
    component: AppLayout,
    children: [
      { path: 'register', component: RegisterComponent },
      { path: 'profile', component: ProfileComponent },
      {
        path: 'manage-users',
        component: UserManagementComponent,
        canActivate: [PermissionGuard],
        data: { permissions: ['WRITE', 'DELETE'] }
      },
      {
        path: 'permissions',
        component: PermissionManagementComponent,
        canActivate: [PermissionGuard],
        data: { role: 'admin' }
      }
    ]
  },
    {
        path: 'dashboard',
        component: AppLayout,
        children: [
            { path: '', component: Dashboard },
            { path: 'uikit', loadChildren: () => import('./app/pages/uikit/uikit.routes') },
            { path: 'documentation', component: Documentation },
            { path: 'pages', loadChildren: () => import('./app/pages/pages.routes') }
        ]
    },
    { path: 'landing', component: Landing },
    { path: 'no-permission', component: NoPermissionComponent },
    { path: 'notfound', component: Notfound },
    { path: '**', redirectTo: '/notfound' }
];
