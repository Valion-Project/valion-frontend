import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from "@angular/router";
import {ClientDto} from "../../../core/models/client.dto";
import {CardDto} from "../../models/card.dto";
import {firstValueFrom} from "rxjs";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {ClientService} from "../../../core/services/client/client.service";
import {CardService} from "../../services/card/card.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {UserAuxService} from "../../../shared/services/user-aux/user-aux.service";
import {UserDto} from "../../../core/models/user.dto";
import {RewardBranchService} from "../../services/reward-branch/reward-branch.service";
import {RewardBranchDto} from "../../models/reward-branch.dto";
import {ErrorMessage} from "../../../shared/models/error-message";
import {EventService} from "../../services/event/event.service";
import {CreateEventAddDto} from "../../models/create-event-add.dto";
import {CreateEventRedeemDto} from "../../models/create-event-redeem.dto";

@Component({
  selector: 'app-info-client',
  standalone: false,
  templateUrl: './info-client.html',
  styleUrl: './info-client.css',
})
export class InfoClient implements OnInit {
  loading: boolean = true;

  clientId: number;
  companyId: number;
  branchId: number;

  client: ClientDto;

  cards: CardDto[];

  createEventAdd: CreateEventAddDto;
  createEventRedeem: CreateEventRedeemDto;

  selectedCard: CardDto;

  actionType: string;
  valueToAdd: number;

  rewardBranches: RewardBranchDto[];

  selectedRewardBranches: RewardBranchDto[];
  isSuccess: boolean = false;

  constructor(private clientService: ClientService, private cardService: CardService,
              private userAuxService: UserAuxService, private rewardBranchService: RewardBranchService,
              private eventService: EventService,
              private router: Router, private snackBar: MatSnackBar,
              private cdr: ChangeDetectorRef, private route: ActivatedRoute) {
    this.clientId = this.route.snapshot.params['clientId'];
    this.companyId = this.userAuxService.getBranch().company.id;
    this.branchId = this.userAuxService.getBranch().id;
    this.client = {
      user: {} as UserDto
    } as ClientDto;
    this.cards = [];
    this.createEventAdd = {
      userProfileId: this.userAuxService.getUserProfile().id,
    } as CreateEventAddDto;
    this.createEventRedeem = {
      userProfileId: this.userAuxService.getUserProfile().id,
    } as CreateEventRedeemDto;
    this.selectedCard = {} as CardDto;
    this.actionType = 'add';
    this.valueToAdd = 0;
    this.rewardBranches = [];
    this.selectedRewardBranches = [];
  }

  async ngOnInit() {
    try {
      const clientApiResponse = await firstValueFrom(this.clientService.getByIdAndCompanyId(this.clientId, this.companyId));
      this.client = clientApiResponse.client;

      const cardApiResponse = await firstValueFrom(this.cardService.getByClientIdAndCompanyId(this.clientId, this.companyId));
      this.cards = cardApiResponse.cards;

      const rewardApiResponse = await firstValueFrom(this.rewardBranchService.getByBranchId(this.branchId));
      this.rewardBranches = rewardApiResponse.rewardBranches;

      this.loading = false;
      this.cdr.detectChanges();
    } catch (error: any) {
      this.snackBar.openFromComponent(ErrorSnackBar, {
        data: {
          messages: error.message
        },
        duration: 2000
      });
      this.router.navigate(['/home/OPERATOR/search-client']).then();
    }
  }

  selectCard(card: CardDto) {
    this.createEventAdd.cardId = card.id;
    this.createEventRedeem.cardId = card.id;
    this.selectedCard = card;
  }

  submit() {
    this.loading = true;
    if (this.actionType === 'add') {
      if (this.selectedCard.points !== null) {
        this.createEventAdd.points = this.valueToAdd;
      } else {
        this.createEventAdd.visits = this.valueToAdd;
      }
      this.snackBar.open('Añadiendo cantidad a la tarjeta');
      this.eventService.createEventAdd(this.createEventAdd).subscribe({
        next: () => {
          this.isSuccess = true;
          this.loading = false;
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
    } else {
      this.createEventRedeem.rewardId = this.selectedRewardBranches[0].reward.id;
      this.snackBar.open('Reclamando recompensa');
      this.eventService.createEventRedeem(this.createEventRedeem).subscribe({
        next: () => {
          this.isSuccess = true;
          this.loading = false;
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

  reset() {
    this.isSuccess = false;
    this.createEventAdd = {
      userProfileId: this.userAuxService.getUserProfile().id,
    } as CreateEventAddDto;
    this.createEventRedeem = {
      userProfileId: this.userAuxService.getUserProfile().id,
    } as CreateEventRedeemDto;
    this.selectedCard = {} as CardDto;
    this.actionType = 'add';
    this.valueToAdd = 0;
    this.selectedRewardBranches = [];
  }
}
