import { Component } from '@angular/core';
import {ContextOptions} from "../../../core/models/api-responses/user-profile-api-response";
import {UserAuxService} from "../../../shared/services/user-aux/user-aux.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-selection-context',
  standalone: false,
  templateUrl: './selection-context.html',
  styleUrl: './selection-context.css',
})
export class SelectionContext {
  contextOptions: ContextOptions;

  constructor(private userAuxService: UserAuxService, private router: Router) {
    this.contextOptions = this.userAuxService.getContextOptions();
  }

  selectMode(mode: string) {
    if (mode === 'SUPERADMIN') {
      window.location.href = 'http://localhost:4200';
    } else if (mode === 'CLIENT') {
      this.router.navigate(['/home/CLIENT']).then();
    } else if (mode === 'OPERADOR') {
      this.router.navigate(['/home/OPERATOR']).then();
    } else if (mode === 'ADMIN') {
      window.location.href = 'http://localhost:4200';
    }
  }
}
