import { Component } from '@angular/core';

@Component({
  selector: 'app-onboarding-session',
  standalone: false,
  templateUrl: './onboarding-session.html',
  styleUrl: './onboarding-session.css',
})
export class OnboardingSession {
  companyPrograms: any[];

  loyaltyProgramId: number;

  quantity: number;

  qrUrl: string;

  constructor() {
    this.companyPrograms = [];
    this.loyaltyProgramId = 0;
    this.quantity = 0;
    this.qrUrl = '';
  }



  generateSession() {

  }
}
