import { Component } from '@angular/core';

interface LoyaltyCard {
  id: number;
  type: 'Puntos' | 'Visitas';
  balance: number;
}

interface CompanyWallet {
  companyName: string;
  cards: LoyaltyCard[];
}

@Component({
  selector: 'app-my-wallet',
  standalone: false,
  templateUrl: './my-wallet.html',
  styleUrl: './my-wallet.css',
})
export class MyWallet {
  wallets: CompanyWallet[] = [
    {
      companyName: 'La Trattoria',
      cards: [
        { id: 1, type: 'Puntos', balance: 120 },
        { id: 2, type: 'Visitas', balance: 3 }
      ]
    },
    {
      companyName: 'Coffee Break',
      cards: [
        { id: 3, type: 'Visitas', balance: 5 }
      ]
    },
    {
      companyName: 'Sushi Zen',
      cards: [
        { id: 4, type: 'Puntos', balance: 450 }
      ]
    }
  ];
}
