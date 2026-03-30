import {ChangeDetectorRef, Component} from '@angular/core';
import {UserDto} from "../../../models/user.dto";
import {BranchDto} from "../../../../operator/models/branch.dto";
import {SIDEBAR_ITEMS, SidebarItem} from "../../../models/sidebar-item";
import {Subscription} from "rxjs";
import {UserAuxService} from "../../../../shared/services/user-aux/user-aux.service";
import {Router} from "@angular/router";
import {CommunicationService} from "../../../../shared/services/communicacion/communication.service";

@Component({
  selector: 'app-home-operator',
  standalone: false,
  templateUrl: './home-operator.html',
  styleUrl: './home-operator.css',
})
export class HomeOperator {
  user: UserDto;
  branch: BranchDto;

  sideBarItems: SidebarItem[];

  userInfoChangedSubscription: Subscription;

  constructor(private userAuxService: UserAuxService, private router: Router,
              private communicationService: CommunicationService, private cdr: ChangeDetectorRef) {
    this.user = this.userAuxService.getUser();
    this.branch = this.userAuxService.getBranch();
    this.sideBarItems = SIDEBAR_ITEMS.filter(item => {
      if (!item.permissions) return true;
      return this.userAuxService.hasAnyPermission(item.permissions);
    });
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
