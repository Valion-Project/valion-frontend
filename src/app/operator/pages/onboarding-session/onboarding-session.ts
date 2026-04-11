import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CompanyProgramService} from "../../services/company-program/company-program.service";
import {UserAuxService} from "../../../shared/services/user-aux/user-aux.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {UserDto} from "../../../core/models/user.dto";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {CompanyProgramDto} from "../../models/company-program.dto";
import {OnboardingSessionService} from "../../services/onboarding-session/onboarding-session.service";
import {OnboardingSessionDto} from "../../models/onboarding-session.dto";

@Component({
  selector: 'app-onboarding-session',
  standalone: false,
  templateUrl: './onboarding-session.html',
  styleUrl: './onboarding-session.css',
})
export class OnboardingSession implements OnInit {
  loading: boolean = false;
  onboardingCreated: boolean = false;

  user: UserDto;

  companyId: number;

  onboardingSession: OnboardingSessionDto;

  companyPrograms: CompanyProgramDto[];

  qrSrc: string;

  constructor(private companyProgramService: CompanyProgramService, private onboardingSessionService: OnboardingSessionService,
              private userAuxService: UserAuxService, private snackBar: MatSnackBar,
              private cdr: ChangeDetectorRef) {
    this.user = this.userAuxService.getUser();
    this.companyId = this.userAuxService.getBranch().company.id;
    this.onboardingSession = { userProfileId: this.userAuxService.getUserProfile().id } as OnboardingSessionDto;
    this.companyPrograms = [];
    this.qrSrc = '';
  }

  ngOnInit(): void {
    this.refreshCompanyPrograms();
  }

  refreshCompanyPrograms() {
    this.companyProgramService.getByCompanyId(this.companyId).subscribe({
      next: (response) => {
        this.companyPrograms = response.companyPrograms;
        this.cdr.detectChanges();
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

  generateSession() {
    this.loading = true;
    this.snackBar.open('Creando qr para onboarding');
    this.onboardingSessionService.create(this.onboardingSession).subscribe({
      next: (onboardingSessionApiResponse) => {
        this.loading = false;
        this.onboardingCreated = true;
        this.qrSrc = onboardingSessionApiResponse.qrCode;
        this.snackBar.dismiss();
        this.cdr.detectChanges();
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
