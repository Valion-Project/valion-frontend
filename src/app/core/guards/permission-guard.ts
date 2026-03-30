import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {UserAuxService} from "../../shared/services/user-aux/user-aux.service";

export const permissionGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const userAuxService = inject(UserAuxService);

  const role = userAuxService.getUserType();

  const requiredPermissions = route.data['permissions'] as string[];
  if (!requiredPermissions) return true;

  const hasPermission = userAuxService.hasAnyPermission(requiredPermissions);
  if (!hasPermission) {
    return router.createUrlTree(['/home', role]);
  }

  return true;
};
