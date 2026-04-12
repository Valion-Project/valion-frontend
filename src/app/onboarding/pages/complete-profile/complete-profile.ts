import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {UserService} from "../../../core/services/user/user.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {CompleteOnboardingDto} from "../../../security/models/complete-onboarding.dto";

@Component({
  selector: 'app-complete-profile',
  standalone: false,
  templateUrl: './complete-profile.html',
  styleUrl: './complete-profile.css',
})
export class CompleteProfile implements OnInit {
  loading: boolean = false;
  dataLoading: boolean = true;

  token: string;

  completeOnboardingDto: CompleteOnboardingDto;

  constructor(private userService: UserService, private route: ActivatedRoute,
              private snackBar: MatSnackBar, private cdr: ChangeDetectorRef,
              private router: Router) {
    this.token = this.route.snapshot.params['token'];
    this.completeOnboardingDto = {} as CompleteOnboardingDto;
  }

  ngOnInit() {
    this.snackBar.open('Verificando información');
    this.userService.verifyPendingUser(this.token).subscribe({
      next: () => {
        this.dataLoading = false;
        this.cdr.detectChanges();
        this.snackBar.dismiss();
      },
      error: (error: ErrorMessage) => {
        this.cdr.detectChanges();
        this.snackBar.openFromComponent(ErrorSnackBar, {
          data: {
            messages: error.message
          },
          duration: 2000
        });
        this.router.navigate(['/login']).then();
      }
    });
  }

  completeOnboarding() {
    this.loading = true;
    this.snackBar.open('Completando registro');
    this.userService.completeOnboarding(this.token, this.completeOnboardingDto).subscribe({
      next: (userApiResponse) => {
        this.loading = false;
        this.cdr.detectChanges();
        this.snackBar.dismiss();
        localStorage.setItem('token', userApiResponse.token);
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
