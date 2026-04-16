import {ChangeDetectorRef, Component} from '@angular/core';
import {UserDto} from "../../../models/user.dto";
import {UserAuxService} from "../../../../shared/services/user-aux/user-aux.service";
import {Router} from "@angular/router";
import {Subscription} from "rxjs";
import {CommunicationService} from "../../../../shared/services/communicacion/communication.service";
import {MatDialog, MatDialogConfig} from "@angular/material/dialog";
import {ClientDto} from "../../../models/client.dto";
import {PersonalQrDialog} from "../../../../client/dialogs/personal-qr-dialog/personal-qr-dialog";

@Component({
  selector: 'app-home-client',
  standalone: false,
  templateUrl: './home-client.html',
  styleUrl: './home-client.css',
})
export class HomeClient {
  user: UserDto;

  client: ClientDto;

  userInfoChangedSubscription: Subscription;

  constructor(private userAuxService: UserAuxService, private router: Router,
              private communicationService: CommunicationService, private cdr: ChangeDetectorRef,
              private dialog: MatDialog) {
    this.user = this.userAuxService.getUser();
    this.client = this.userAuxService.getClient();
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

  openQrDialog() {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.data = {
      client: this.client
    };

    this.dialog.open(PersonalQrDialog, dialogConfig);
  }
}
