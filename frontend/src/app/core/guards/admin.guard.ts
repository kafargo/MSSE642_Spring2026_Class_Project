import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Vulnerable: Only client-side check - can be bypassed
  if (authService.isAdmin()) {
    return true;
  }

  // Redirect to trips page if not admin
  return router.createUrlTree(['/trips']);
};
