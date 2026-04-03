import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {UserAuxService} from "../../shared/services/user-aux/user-aux.service";

export const operatorRoleGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const userAuxService = inject(UserAuxService);

  const roleParam = route.parent?.paramMap.get('role');

  if (roleParam === 'OPERATOR') {
    return true;
  } else {
    const role = userAuxService.getUserType();
    return router.createUrlTree(['/home', role]);
  }
};
