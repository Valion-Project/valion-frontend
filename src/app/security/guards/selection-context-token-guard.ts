import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {MatSnackBar} from "@angular/material/snack-bar";
import {catchError, map, of, switchMap} from "rxjs";
import {ErrorMessage} from "../../shared/models/error-message";
import {ErrorSnackBar} from "../../shared/pages/error-snack-bar/error-snack-bar";
import {UserAuxService} from "../../shared/services/user-aux/user-aux.service";
import {UserService} from "../../core/services/user/user.service";
import {UserProfileService} from "../../core/services/user-profile/user-profile.service";

export const selectionContextTokenGuard: CanActivateFn = () => {
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);
  const userService = inject(UserService);
  const userProfileService = inject(UserProfileService);
  const userAuxService = inject(UserAuxService);

  if (localStorage.getItem('token')) {
    if (userAuxService.getUser().id === undefined) {
      return userService.getObject().pipe(
        switchMap(response => {
          userAuxService.setUser(response.user);

          return userProfileService.getMyContextOptions().pipe(
            map(userProfileApiResponse => {
              userAuxService.setContextOptions(userProfileApiResponse.contextOptions);
              const modes: { type: string }[] = [];

              if (userProfileApiResponse.contextOptions.superadmin) {
                modes.push({ type: 'SUPERADMIN' });
              }

              if (userProfileApiResponse.contextOptions.client) {
                modes.push({ type: 'CLIENT' });
              }

              for (const company of userProfileApiResponse.contextOptions.companies) {
                for (const profile of company.profiles) {
                  modes.push({ type: profile.domain });
                }
              }

              if (modes.length === 1) {
                if (modes[0].type === 'SUPERADMIN' || modes[0].type === 'ADMIN') {
                  return router.createUrlTree(['/home', modes[0].type]);
                } else {
                  localStorage.removeItem('token');
                  snackBar.open('No tienes permiso para ingresar', 'Entendido', { duration: 2000 });
                  return router.createUrlTree(['/login']);
                }
              } else {
                return true;
              }
            })
          );
        }),
        catchError((error: ErrorMessage) => {
          localStorage.removeItem('token');
          snackBar.openFromComponent(ErrorSnackBar, {
            data: {
              messages: error.message
            },
            duration: 2000
          });
          return of(router.createUrlTree(['/login']));
        })
      );
    } else {
      if (userAuxService.getContextOptions().superadmin === undefined) {
        return userProfileService.getMyContextOptions().pipe(
          map(userProfileApiResponse => {
            userAuxService.setContextOptions(userProfileApiResponse.contextOptions);
            const modes: { type: string }[] = [];

            if (userProfileApiResponse.contextOptions.superadmin) {
              modes.push({ type: 'SUPERADMIN' });
            }

            if (userProfileApiResponse.contextOptions.client) {
              modes.push({ type: 'CLIENT' });
            }

            for (const company of userProfileApiResponse.contextOptions.companies) {
              for (const profile of company.profiles) {
                modes.push({ type: profile.domain });
              }
            }

            if (modes.length === 1) {
              if (modes[0].type === 'SUPERADMIN' || modes[0].type === 'ADMIN') {
                return router.createUrlTree(['/home', modes[0].type]);
              } else {
                localStorage.removeItem('token');
                snackBar.open('No tienes permiso para ingresar', 'Entendido', { duration: 2000 });
                return router.createUrlTree(['/login']);
              }
            } else {
              return true;
            }
          })
        );
      } else {
        const contextOptions = userAuxService.getContextOptions();
        const modes: { type: string }[] = [];

        if (contextOptions.superadmin) {
          modes.push({ type: 'SUPERADMIN' });
        }

        if (contextOptions.client) {
          modes.push({ type: 'CLIENT' });
        }

        for (const company of contextOptions.companies) {
          for (const profile of company.profiles) {
            modes.push({ type: profile.domain });
          }
        }

        if (modes.length === 1) {
          if (modes[0].type === 'SUPERADMIN' || modes[0].type === 'ADMIN') {
            return router.createUrlTree(['/home', modes[0].type]);
          } else {
            localStorage.removeItem('token');
            snackBar.open('No tienes permiso para ingresar', 'Entendido', { duration: 2000 });
            return router.createUrlTree(['/login']);
          }
        } else {
          return true;
        }
      }
    }
  } else {
    return router.createUrlTree(['/login']);
  }
};
