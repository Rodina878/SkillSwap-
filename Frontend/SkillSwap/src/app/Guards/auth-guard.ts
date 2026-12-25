import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  try {
    const payload = localStorage.getItem('token')!.split('.')[1];
    const { exp } = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    if (exp * 1000 > Date.now()) return true;
  } catch {}

  localStorage.removeItem('token');
  return router.createUrlTree(['/login']);
};