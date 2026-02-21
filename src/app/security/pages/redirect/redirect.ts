import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {UserProfileService} from "../../../core/services/user-profile/user-profile.service";
import {firstValueFrom} from "rxjs";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
  selector: 'app-redirect',
  standalone: false,
  templateUrl: './redirect.html',
  styleUrl: './redirect.css',
})
export class Redirect implements OnInit {

  constructor(private userProfileService: UserProfileService, private route: ActivatedRoute,
              private snackBar: MatSnackBar, private router: Router) {
    localStorage.setItem('token', this.route.snapshot.params['token']);
  }

  async ngOnInit() {
    try {
      const userProfileApiResponse = await firstValueFrom(this.userProfileService.validateProfileToken());
      this.router.navigate(['/home', userProfileApiResponse.type]).then();
    } catch (error: any) {
      this.snackBar.openFromComponent(ErrorSnackBar, {
        data: {
          messages: error.message
        },
        duration: 2000
      });
    }
  }
}
