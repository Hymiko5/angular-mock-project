import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class PermissionGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const user = JSON.parse(localStorage.getItem('user') || 'null');

    if (!user) {
      this.router.navigate(['/login']);
      return false;
    }

    const requiredPermissions = route.data['permissions'] as string[] || [];
    const requiredRole = route.data['role'] as string | undefined;
    const hasPermission = requiredPermissions.length === 0 || requiredPermissions.some(p => user.permissions.includes(p));
    const hasRole = requiredRole ? user.role === requiredRole : true;

    if (!hasPermission || !hasRole) {
      this.router.navigate(['/no-permission']);
      return false;
    }

    return true;
  }
}
