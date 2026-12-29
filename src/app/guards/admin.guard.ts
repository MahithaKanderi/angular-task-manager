import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);

  // Demo access flag. Change to false to test that the guard blocks the Admin page.
  const adminAccessEnabled = true;

  if (adminAccessEnabled) {
    return true;
  }

  alert('Access denied: Admin access is disabled.');
  return router.parseUrl('/');
};
