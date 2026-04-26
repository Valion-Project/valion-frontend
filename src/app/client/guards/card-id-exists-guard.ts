import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {UserAuxService} from "../../shared/services/user-aux/user-aux.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {catchError, map, of} from "rxjs";
import {ErrorMessage} from "../../shared/models/error-message";
import {ErrorSnackBar} from "../../shared/pages/error-snack-bar/error-snack-bar";
import {CardService} from "../../operator/services/card/card.service";

export const cardIdExistsGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);
  const userAuxService = inject(UserAuxService);
  const cardService = inject(CardService);

  const role = userAuxService.getUserType();

  const cardIdParam = route.paramMap.get('id');
  const userClientId = userAuxService.getClient().id;

  return cardService.getById(Number(cardIdParam)).pipe(
    map(response => {
      if (response.card.client.id === userClientId) {
        userAuxService.setCardDetail(response.card);
        return true;
      } else {
        return router.createUrlTree(['/home', role]);
      }
    }),
    catchError((error: ErrorMessage) => {
      snackBar.openFromComponent(ErrorSnackBar, {
        data: {
          messages: error.message
        },
        duration: 2000
      });
      return of(router.createUrlTree(['/home', role]));
    })
  );
};
