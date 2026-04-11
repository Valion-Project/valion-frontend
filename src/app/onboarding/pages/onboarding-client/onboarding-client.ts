import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {OnboardingSessionService} from "../../../operator/services/onboarding-session/onboarding-session.service";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {OnboardingSessionDto} from "../../../operator/models/onboarding-session.dto";
import {MatSnackBar} from "@angular/material/snack-bar";
import {UserService} from "../../../core/services/user/user.service";
import {UserQuickStartDto} from "../../../security/models/user-quick-start.dto";

@Component({
  selector: 'app-onboarding-client',
  standalone: false,
  templateUrl: './onboarding-client.html',
  styleUrl: './onboarding-client.css',
})
export class OnboardingClient implements OnInit {
  dataLoaded: number = 0;
  loading: boolean = false;

  userQuickStartDto: UserQuickStartDto;

  onboardingSession: OnboardingSessionDto;

  constructor(private onboardingSessionService: OnboardingSessionService, private userService: UserService,
              private route: ActivatedRoute, private router: Router,
              private snackBar: MatSnackBar, private cdr: ChangeDetectorRef) {
    this.userQuickStartDto = {
      onboardingSessionId: this.route.snapshot.params['id']
    } as UserQuickStartDto;
    this.onboardingSession = {} as OnboardingSessionDto;
  }

  ngOnInit() {
    this.dataLoaded = 0;
    this.onboardingSessionService.getByIdStringToValidate(this.userQuickStartDto.onboardingSessionId).subscribe({
      next: (response) => {
        this.dataLoaded = 1;
        this.onboardingSession = response.onboardingSession;
        this.cdr.detectChanges();
      },
      error: (error: ErrorMessage) => {
        this.dataLoaded = -1;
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

  startOnboarding() {
    this.loading = true;
    this.snackBar.open('Enviando correo para completar cuenta');
    this.userService.quickStart(this.userQuickStartDto).subscribe({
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
