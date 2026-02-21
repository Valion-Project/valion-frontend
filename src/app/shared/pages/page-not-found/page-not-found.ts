import {Component, Input} from '@angular/core';
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";
import {UserService} from "../../../core/services/user/user.service";
import {UserAuxService} from "../../services/user-aux/user-aux.service";

@Component({
  selector: 'app-page-not-found',
  standalone: false,
  templateUrl: './page-not-found.html',
  styleUrl: './page-not-found.css'
})
export class PageNotFound {
  @Input() injected: boolean = false;

  constructor(private userService: UserService, private userAuxService: UserAuxService,
              private snackBar: MatSnackBar, private router: Router) { }

  return() {
    if (localStorage.getItem('token') && !this.injected) {
      this.snackBar.open('Regresando a pagina principal');
      this.userService.getObject().subscribe({
        next: (userApiResponse) => {
          this.snackBar.dismiss();
          this.userAuxService.setUser(userApiResponse.user);
          this.router.navigate(['/selection-context']).then();
        },
        error: () => {
          this.snackBar.dismiss();
          localStorage.removeItem('token');
          this.userAuxService.signOut();
          this.router.navigate(['/login']).then();
        }
      });
    } else {
      localStorage.removeItem('token');
      this.userAuxService.signOut();
      this.router.navigate(['/login']).then();
    }
  }
}
