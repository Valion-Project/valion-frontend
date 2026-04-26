import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CardDto} from "../../../operator/models/card.dto";
import {RewardDto} from "../../../operator/models/reward.dto";
import {RewardService} from "../../../operator/services/reward/reward.service";
import {UserAuxService} from "../../../shared/services/user-aux/user-aux.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";

@Component({
  selector: 'app-card-detail',
  standalone: false,
  templateUrl: './card-detail.html',
  styleUrl: './card-detail.css',
})
export class CardDetail implements OnInit {
  dataLoaded: number = 0;

  card: CardDto;

  rewards: RewardDto[];

  constructor(private rewardService: RewardService, private userAuxService: UserAuxService,
              private snackBar: MatSnackBar, private cdr: ChangeDetectorRef) {
    this.card = this.userAuxService.getCardDetail();
    this.card.type = this.card.companyProgram.loyaltyProgram.name;
    this.card.amount = this.card.type === 'POINTS' ? this.card.points : this.card.visits;
    this.rewards = [];
  }

  ngOnInit() {
    this.refreshRewards();
  }

  refreshRewards() {
    this.dataLoaded = 0;
    this.rewardService.getByCompanyProgramId(this.card.companyProgram.id).subscribe({
      next: (response) => {
        this.dataLoaded = 1;
        this.rewards = response.rewards;
        this.rewards = this.rewards.map(reward => {
          return {
            ...reward,
            requirementValue: this.card.type === 'POINTS' ? reward.pointCost : reward.visitCost
          }
        })
        this.cdr.detectChanges();
      },
      error: (error: ErrorMessage) => {
        this.dataLoaded = -1;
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
