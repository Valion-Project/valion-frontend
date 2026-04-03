import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {MatSnackBar} from "@angular/material/snack-bar";

export const homeDefaultRedirectGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);

  const roleParam = route.parent?.paramMap.get('role');

  if (roleParam === 'CLIENT') {
    return router.createUrlTree(['/home', roleParam, 'events-client']);
  } else if (roleParam === 'OPERATOR') {
    return router.createUrlTree(['/home', roleParam, 'profile']);
  } else {
    localStorage.removeItem('token');
    snackBar.open('No tienes permiso para ingresar', 'Entendido', { duration: 2000 });
    return router.createUrlTree(['/login']);
  }
};
