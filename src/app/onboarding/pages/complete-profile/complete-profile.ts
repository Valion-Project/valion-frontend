import { Component } from '@angular/core';

@Component({
  selector: 'app-complete-profile',
  standalone: false,
  templateUrl: './complete-profile.html',
  styleUrl: './complete-profile.css',
})
export class CompleteProfile {
  firstName: string;

  lastName: string;

  dni: string;

  password: string;



  constructor() {
    this.firstName = "";
    this.lastName = "";
    this.dni = "";
    this.password = "";
  }

  completeOnboarding() {}
}
