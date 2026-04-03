import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {MatSnackBar} from "@angular/material/snack-bar";
import {catchError, map, of} from "rxjs";
import {ErrorMessage} from "../../shared/models/error-message";
import {ErrorSnackBar} from "../../shared/pages/error-snack-bar/error-snack-bar";
import {UserService} from "../../core/services/user/user.service";
import {UserAuxService} from "../../shared/services/user-aux/user-aux.service";

export const noTokenGuard: CanActivateFn = () => {
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);
  const userService = inject(UserService);
  const userAuxService = inject(UserAuxService);

  if (localStorage.getItem('token')) {
    if (userAuxService.getUser().id === undefined) {
      return userService.getObject().pipe(
          map((userApiResponse) => {
            userAuxService.setUser(userApiResponse.user);
            return router.createUrlTree(['/selection-context']);
          }),
          catchError((error: ErrorMessage) => {
            localStorage.removeItem('token');
            userAuxService.signOut();
            snackBar.openFromComponent(ErrorSnackBar, {
              data: {
                messages: error.message
              },
              duration: 2000
            });
            return of(true);
          })
      );
    } else {
      return router.createUrlTree(['/selection-context']);
    }
  } else {
    return true;
  }
};
