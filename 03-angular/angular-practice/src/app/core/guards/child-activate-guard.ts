import { inject } from "@angular/core";
import { CanActivateChildFn, Router } from "@angular/router";
import { AuthService } from "../auth-service";



export const adminChildGuard : CanActivateChildFn = (route, state) => {
    const authService = inject(AuthService);

    const router = inject(Router);
     if(authService.isloggedIn()){ 
        return true;
     }


     return router.createUrlTree(['/login']);
    }