import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CompanyDto} from "../../../core/models/company.dto";
import {UserAuxService} from "../../../shared/services/user-aux/user-aux.service";
import {RewardService} from "../../../operator/services/reward/reward.service";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {MatSnackBar} from "@angular/material/snack-bar";
import {RewardDto} from "../../../operator/models/reward.dto";
import {firstValueFrom} from "rxjs";
import {CardService} from "../../../operator/services/card/card.service";
import {ClientDto} from "../../../core/models/client.dto";
import {CardDto} from "../../../operator/models/card.dto";
import {ErrorMessage} from "../../../shared/models/error-message";

@Component({
  selector: 'app-store-detail',
  standalone: false,
  templateUrl: './store-detail.html',
  styleUrl: './store-detail.css',
})
export class StoreDetail implements OnInit {
  dataLoaded: number = 0;
  loading: boolean = false;

  company: CompanyDto;
  client: ClientDto;

  card: CardDto;

  rewards: RewardDto[];

  pointsAffiliated: boolean = false;
  visitsAffiliated: boolean = false;

  constructor(private rewardService: RewardService, private cardService: CardService,
              private userAuxService: UserAuxService, private snackBar: MatSnackBar,
              private cdr: ChangeDetectorRef) {
    this.company = this.userAuxService.getCompanyDetail();
    this.company.logo = 'https://placehold.co/100x100?text=Logo';
    this.company.banner = 'https://placehold.co/800x300?text=Banner+La+Trattoria';
    this.company.category = 'Restaurante Italiano';
    this.company.pointProgram = this.company.companyPrograms.some(
      companyProgram => companyProgram.loyaltyProgram.name === 'POINTS'
    );
    this.company.visitProgram = this.company.companyPrograms.some(
      companyProgram => companyProgram.loyaltyProgram.name === 'VISITS'
    );
    this.client = this.userAuxService.getClient();
    this.card = {
      companyId: this.company.id,
      clientId: this.client.id
    } as CardDto;
    this.rewards = [];
  }

  async ngOnInit() {
    const cardApiResponse = await firstValueFrom(this.cardService.getByClientIdAndCompanyId(this.client.id, this.company.id)).catch(() => null);

    if (cardApiResponse) {
      const cardCompanyProgramIds = new Set(
        cardApiResponse.cards.map(card => card.companyProgram.id)
      );

      this.pointsAffiliated = this.company.pointProgram && this.company.companyPrograms.some(companyProgram =>
        cardCompanyProgramIds.has(companyProgram.id)
      );
      this.visitsAffiliated = this.company.visitProgram && this.company.companyPrograms.some(companyProgram =>
        cardCompanyProgramIds.has(companyProgram.id)
      );
    }

    try {
      const rewardApiResponse = await firstValueFrom(this.rewardService.getByCompanyId(this.company.id));
      this.rewards = rewardApiResponse.rewards;

      this.dataLoaded = 1;
      this.cdr.detectChanges();
    } catch (error: any) {
      this.dataLoaded = -1;
      this.cdr.detectChanges();
      this.snackBar.openFromComponent(ErrorSnackBar, {
        data: {
          messages: error.message
        },
        duration: 2000
      });
    }
  }

  joinPointsProgram() {
    this.loading = true;
    const companyProgram = this.company.companyPrograms.find(
      companyProgram => companyProgram.loyaltyProgram.name === 'POINTS'
    );
    if (companyProgram) {
      this.card.companyProgramId = companyProgram.id;
    }
    this.snackBar.open("Afiliándote al programa");
    this.cardService.create(this.card).subscribe({
      next: () => {
        this.loading = false;
        this.pointsAffiliated = true;
        this.cdr.detectChanges();
        this.snackBar.dismiss();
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

  joinVisitsProgram() {
    this.loading = true;
    const companyProgram = this.company.companyPrograms.find(
      companyProgram => companyProgram.loyaltyProgram.name === 'VISITS'
    );
    if (companyProgram) {
      this.card.companyProgramId = companyProgram.id;
    }
    this.snackBar.open("Afiliándote al programa");
    this.cardService.create(this.card).subscribe({
      next: () => {
        this.loading = false;
        this.visitsAffiliated = true;
        this.cdr.detectChanges();
        this.snackBar.dismiss();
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
