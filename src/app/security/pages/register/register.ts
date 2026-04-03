import {ChangeDetectorRef, Component} from '@angular/core';
import {RegisterDto} from "../../models/register.dto";
import {UserService} from "../../../core/services/user/user.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {Router} from "@angular/router";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  loading: boolean = false;

  registerDto: RegisterDto = {} as RegisterDto;

  constructor(private userService: UserService, private snackBar: MatSnackBar,
              private router: Router, private cdr: ChangeDetectorRef) {}

  register() {
    this.loading = true;
    this.snackBar.open('Registrando usuario');
    this.userService.register(this.registerDto).subscribe({
      next: () => {
        this.loading = false;
        this.cdr.detectChanges();
        this.snackBar.dismiss();
        this.router.navigate(['/login']).then();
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
    })
  }
}
