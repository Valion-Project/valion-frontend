import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {OnboardingSessionService} from "../../../operator/services/onboarding-session/onboarding-session.service";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {OnboardingSessionDto} from "../../../operator/models/onboarding-session.dto";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
  selector: 'app-onboarding-client',
  standalone: false,
  templateUrl: './onboarding-client.html',
  styleUrl: './onboarding-client.css',
})
export class OnboardingClient implements OnInit {
  dataLoaded: number = 0;

  onboardingSessionId: number;

  onboardingSession: OnboardingSessionDto;

  email: string;

  constructor(private onboardingSessionService: OnboardingSessionService, private route: ActivatedRoute,
              private snackBar: MatSnackBar, private cdr: ChangeDetectorRef) {
    this.onboardingSessionId = this.route.snapshot.params['id'];
    this.onboardingSession = {} as OnboardingSessionDto;
    this.email = "";
  }

  ngOnInit() {
    this.dataLoaded = 0;
    this.onboardingSessionService.getById(this.onboardingSessionId).subscribe({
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

  }
}
