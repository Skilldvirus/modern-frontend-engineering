import { inject } from '@angular/core/primitives/di';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../auth-service';

export const adminMatchGuard: CanActivateFn = (route, state) => {
   const authService = inject(AuthService);
   return authService.isAdmin() ? true : false;
};
