import { Component } from '@angular/core';

@Component({
  selector: 'app-onboarding-client',
  standalone: false,
  templateUrl: './onboarding-client.html',
  styleUrl: './onboarding-client.css',
})
export class OnboardingClient {
  quantity: number;

  programType: string;

  email: string;

  constructor() {
    this.quantity = 10;
    this.programType = "POINTS";
    this.email = "";
  }



  startOnboarding() {

  }
}
