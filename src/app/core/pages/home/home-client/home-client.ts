import {ChangeDetectorRef, Component} from '@angular/core';
import {UserDto} from "../../../models/user.dto";
import {UserAuxService} from "../../../../shared/services/user-aux/user-aux.service";
import {Router} from "@angular/router";
import {Subscription} from "rxjs";
import {CommunicationService} from "../../../../shared/services/communicacion/communication.service";

@Component({
  selector: 'app-home-client',
  standalone: false,
  templateUrl: './home-client.html',
  styleUrl: './home-client.css',
})
export class HomeClient {
  user: UserDto;

  userInfoChangedSubscription: Subscription;

  constructor(private userAuxService: UserAuxService, private router: Router,
              private communicationService: CommunicationService, private cdr: ChangeDetectorRef) {
    this.user = this.userAuxService.getUser();
    this.userInfoChangedSubscription = this.communicationService.userInfoChanged.subscribe((value) => {
      if (value.infoChanged === "User") {
        this.user = this.userAuxService.getUser();
      }
      this.cdr.detectChanges();
    });
  }

  signOut() {
    localStorage.removeItem('token');
    this.userAuxService.signOut();
    this.router.navigate(['login']).then();
  }
}
