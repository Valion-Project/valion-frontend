import {ChangeDetectorRef, Component} from '@angular/core';
import {LoginDto} from "../../models/login.dto";
import {LoginService} from "../../services/login/login.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Router} from "@angular/router";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loading: boolean = false;

  login: LoginDto;

  constructor(private loginService: LoginService, private snackBar: MatSnackBar,
              private router: Router, private cdr: ChangeDetectorRef) {
    this.login = {} as LoginDto;
  }

  onLogin() {
    this.loading = true;
    this.snackBar.open('Iniciando sesión');
    this.loginService.create(this.login).subscribe({
      next: (loginApiResponse) => {
        this.loading = false;
        this.cdr.detectChanges();
        this.snackBar.dismiss();
        localStorage.setItem('token', loginApiResponse.token);
        this.router.navigate(['/selection-context']).then();
      },
      error: (error: ErrorMessage) => {
        this.loading = false;
        this.cdr.detectChanges();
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
