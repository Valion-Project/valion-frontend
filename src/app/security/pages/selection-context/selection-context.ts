import { Component } from '@angular/core';
import {ContextOptions} from "../../../core/models/api-responses/user-profile-api-response";
import {UserAuxService} from "../../../shared/services/user-aux/user-aux.service";
import {Router} from "@angular/router";
import {UserProfileService} from "../../../core/services/user-profile/user-profile.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {environment} from "../../../../environment/environment";

@Component({
  selector: 'app-selection-context',
  standalone: false,
  templateUrl: './selection-context.html',
  styleUrl: './selection-context.css',
})
export class SelectionContext {
  contextOptions: ContextOptions;

  constructor(private userProfileService: UserProfileService, private userAuxService: UserAuxService,
              private router: Router, private snackBar: MatSnackBar) {
    this.contextOptions = this.userAuxService.getContextOptions();
  }

  selectMode(mode: string, userProfileId?: number) {
    if (mode === 'SUPERADMIN' || mode === 'CLIENT') {
      this.snackBar.open('Ingresando al sistema');
      this.userProfileService.generateMyProfileToken(mode, 0).subscribe({
        next: (userProfileApiResponse) => {
          this.snackBar.dismiss();
          if (mode === 'SUPERADMIN') {
            window.open(environment.managementAppUrl + "redirect/" + userProfileApiResponse.token);
          } else if (mode === 'CLIENT') {
            localStorage.setItem('token', userProfileApiResponse.token);
            this.router.navigate(['/home', mode]).then();
          }
        },
        error: (error: ErrorMessage) => {
          this.snackBar.openFromComponent(ErrorSnackBar, {
            data: {
              messages: error.message
            },
            duration: 2000
          });
        }
      });
    } else if (mode === 'ADMIN' || mode === 'OPERATOR') {
      this.snackBar.open('Ingresando al sistema');
      this.userProfileService.generateMyProfileToken(mode, userProfileId ? userProfileId : 0).subscribe({
        next: (userProfileApiResponse) => {
          this.snackBar.dismiss();
          if (mode === 'ADMIN') {
            window.open(environment.managementAppUrl + "redirect/" + userProfileApiResponse.token);
          } else if (mode === 'OPERATOR') {
            localStorage.setItem('token', userProfileApiResponse.token);
            this.router.navigate(['/home', mode]).then();
          }
        },
        error: (error: ErrorMessage) => {
          this.snackBar.openFromComponent(ErrorSnackBar, {
            data: {
              messages: error.message
            },
            duration: 2000
          });
        }
      });
    }
  }

  signOut() {
    localStorage.removeItem('token');
    this.userAuxService.signOut();
    this.router.navigate(['login']).then();
  }
}
