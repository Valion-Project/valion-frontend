import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {MatSnackBar} from "@angular/material/snack-bar";
import {catchError, map, of, switchMap} from "rxjs";
import {ErrorMessage} from "../../shared/models/error-message";
import {ErrorSnackBar} from "../../shared/pages/error-snack-bar/error-snack-bar";
import {UserAuxService} from "../../shared/services/user-aux/user-aux.service";
import {UserService} from "../services/user/user.service";
import {UserProfileService} from "../services/user-profile/user-profile.service";
import {BranchService} from "../../operator/services/branch/branch.service";
import {ClientService} from "../services/client/client.service";

export const homeTokenGuard: CanActivateFn = () => {
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);
  const userService = inject(UserService);
  const userProfileService = inject(UserProfileService);
  const userAuxService = inject(UserAuxService);
  const branchService = inject(BranchService);
  const clientService = inject(ClientService)

  if (localStorage.getItem('token')) {
    if (userAuxService.getUser().id === undefined) {
      return userService.getObject().pipe(
        switchMap(response => {
          userAuxService.setUser(response.user);

          return userProfileService.getMyContextOptions().pipe(
            switchMap(userProfileApiResponse => {
              userAuxService.setContextOptions(userProfileApiResponse.contextOptions);
              const modes: { type: string, userProfileId: number }[] = [];

              if (userProfileApiResponse.contextOptions.superadmin) {
                modes.push({ type: 'SUPERADMIN', userProfileId: 0 });
              }

              if (userProfileApiResponse.contextOptions.client) {
                modes.push({ type: 'CLIENT', userProfileId: 0 });
              }

              for (const company of userProfileApiResponse.contextOptions.companies) {
                for (const profile of company.profiles) {
                  modes.push({ type: profile.domain, userProfileId: profile.id });
                }
              }

              if (modes.length === 1) {
                if (modes[0].type === 'OPERATOR' || modes[0].type === 'CLIENT') {
                  return userProfileService.generateMyProfileToken(modes[0].type, modes[0].userProfileId).pipe(
                    switchMap(userProfileApiResponse => {
                      localStorage.setItem('token', userProfileApiResponse.token);
                      if (userAuxService.getUserType() === '') {
                        return userProfileService.validateProfileToken().pipe(
                          switchMap((userProfileApiResponse) => {
                            userAuxService.setUserType(userProfileApiResponse.type);
                            userAuxService.setUserProfile(userProfileApiResponse.userProfile);
                            if (userAuxService.getUserType() === 'OPERATOR') {
                              return branchService.getById(userAuxService.getUserProfile().branchId).pipe(
                                map((branchApiResponse) => {
                                  userAuxService.setBranch(branchApiResponse.branch);
                                  return true;
                                })
                              );
                            } else {
                              return clientService.getObject().pipe(
                                map((clientApiResponse) => {
                                  userAuxService.setClient(clientApiResponse.client);
                                  return true;
                                })
                              );
                            }
                          })
                        );
                      } else {
                        return of(true);
                      }
                    })
                  );
                } else {
                  localStorage.removeItem('token');
                  userAuxService.signOut();
                  snackBar.open('No tienes permiso para ingresar', 'Entendido', { duration: 2000 });
                  return of(router.createUrlTree(['/login']));
                }
              } else {
                if (userAuxService.getUserType() === '') {
                  return userProfileService.validateProfileToken().pipe(
                    switchMap((userProfileApiResponse) => {
                      userAuxService.setUserType(userProfileApiResponse.type);
                      userAuxService.setUserProfile(userProfileApiResponse.userProfile);
                      if (userAuxService.getUserType() === 'OPERATOR') {
                        return branchService.getById(userAuxService.getUserProfile().branchId).pipe(
                          map((branchApiResponse) => {
                            userAuxService.setBranch(branchApiResponse.branch);
                            return true;
                          })
                        );
                      } else {
                        return clientService.getObject().pipe(
                          map((clientApiResponse) => {
                            userAuxService.setClient(clientApiResponse.client);
                            return true;
                          })
                        );
                      }
                    })
                  );
                } else {
                  return of(true);
                }
              }
            })
          );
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
          return of(router.createUrlTree(['/login']));
        })
      );
    } else {
      const contextOptions = userAuxService.getContextOptions();
      const modes: { type: string, userProfileId: number }[] = [];

      if (contextOptions.superadmin) {
        modes.push({ type: 'SUPERADMIN', userProfileId: 0 });
      }

      if (contextOptions.client) {
        modes.push({ type: 'CLIENT', userProfileId: 0 });
      }

      for (const company of contextOptions.companies) {
        for (const profile of company.profiles) {
          modes.push({ type: profile.domain, userProfileId: profile.id });
        }
      }

      if (modes.length === 1) {
        if (modes[0].type === 'OPERATOR' || modes[0].type === 'CLIENT') {
          if (userAuxService.getUserType() === '') {
            return userProfileService.validateProfileToken().pipe(
              switchMap((userProfileApiResponse) => {
                userAuxService.setUserType(userProfileApiResponse.type);
                userAuxService.setUserProfile(userProfileApiResponse.userProfile);
                if (userAuxService.getUserType() === 'OPERATOR') {
                  return branchService.getById(userAuxService.getUserProfile().branchId).pipe(
                    map((branchApiResponse) => {
                      userAuxService.setBranch(branchApiResponse.branch);
                      return true;
                    })
                  );
                } else {
                  return clientService.getObject().pipe(
                    map((clientApiResponse) => {
                      userAuxService.setClient(clientApiResponse.client);
                      return true;
                    })
                  );
                }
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
                return of(router.createUrlTree(['/login']));
              })
            );
          } else {
            return true;
          }
        } else {
          localStorage.removeItem('token');
          userAuxService.signOut();
          snackBar.open('No tienes permiso para ingresar', 'Entendido', { duration: 2000 });
          return router.createUrlTree(['/login']);
        }
      } else {
        if (userAuxService.getUserType() === '') {
          return userProfileService.validateProfileToken().pipe(
            switchMap((userProfileApiResponse) => {
              userAuxService.setUserType(userProfileApiResponse.type);
              userAuxService.setUserProfile(userProfileApiResponse.userProfile);
              if (userAuxService.getUserType() === 'OPERATOR') {
                return branchService.getById(userAuxService.getUserProfile().branchId).pipe(
                  map((branchApiResponse) => {
                    userAuxService.setBranch(branchApiResponse.branch);
                    return true;
                  })
                );
              } else {
                return clientService.getObject().pipe(
                  map((clientApiResponse) => {
                    userAuxService.setClient(clientApiResponse.client);
                    return true;
                  })
                );
              }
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
              return of(router.createUrlTree(['/login']));
            })
          );
        } else {
          return true;
        }
      }
    }
  } else {
    userAuxService.signOut();
    return router.createUrlTree(['/login']);
  }
};
