import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {UserAuxService} from "../../shared/services/user-aux/user-aux.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {CompanyService} from "../../core/services/company/company.service";
import {catchError, map, of} from "rxjs";
import {ErrorMessage} from "../../shared/models/error-message";
import {ErrorSnackBar} from "../../shared/pages/error-snack-bar/error-snack-bar";

export const storeIdExistsGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);
  const userAuxService = inject(UserAuxService);
  const companyService = inject(CompanyService);

  const role = userAuxService.getUserType();

  const companyIdParam = route.paramMap.get('id');

  return companyService.getById(Number(companyIdParam)).pipe(
    map((response) => {
      userAuxService.setCompanyDetail(response.company);
      return true;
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
