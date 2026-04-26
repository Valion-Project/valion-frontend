import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CardService} from "../../../operator/services/card/card.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {CompanyWalletDto} from "../../models/company-wallet.dto";
import {UserAuxService} from "../../../shared/services/user-aux/user-aux.service";

@Component({
  selector: 'app-my-wallet',
  standalone: false,
  templateUrl: './my-wallet.html',
  styleUrl: './my-wallet.css',
})
export class MyWallet implements OnInit {
  dataLoaded: number = 0;

  clientId: number;

  companyWallet: CompanyWalletDto[];

  constructor(private cardService: CardService, private userAuxService: UserAuxService,
              private snackBar: MatSnackBar,
              private cdr: ChangeDetectorRef) {
    this.clientId = this.userAuxService.getClient().id;
    this.companyWallet = [];
  }

  ngOnInit(): void {
    this.refreshCompanies();
  }

  refreshCompanies() {
    this.dataLoaded = 0;
    this.cardService.getWalletByClientId(this.clientId).subscribe({
      next: (response) => {
        this.dataLoaded = 1;
        this.companyWallet = response.companyWallet;
        this.companyWallet = this.companyWallet.map(companyCard => {
          return {
            ...companyCard,
            cards: companyCard.cards.map(card => {
              return {
                ...card,
                type: card.companyProgram.loyaltyProgram.name
              }
            })
          }
        });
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
