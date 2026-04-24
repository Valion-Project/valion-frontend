import { Component } from '@angular/core';

interface Reward {
  name: string;
  description: string;
  requirementValue: number;
}

interface CardDetailData {
  storeName: string;
  storeLogo: string;
  programType: 'points' | 'visits';
  amount: number;
}

@Component({
  selector: 'app-card-detail',
  standalone: false,
  templateUrl: './card-detail.html',
  styleUrl: './card-detail.css',
})
export class CardDetail {
  card: CardDetailData = {
    storeName: 'Café Central',
    storeLogo: 'assets/logos/cafe-central.png',
    programType: 'points',
    amount: 120
  };

  rewards: Reward[] = [
    {
      name: 'Café gratis',
      description: 'Disfruta de cualquier café de nuestra carta',
      requirementValue: 50
    },
    {
      name: 'Muffin de chocolate',
      description: 'Un delicioso acompañamiento para tu café',
      requirementValue: 80
    },
    {
      name: 'Desayuno completo',
      description: 'Café, zumo y tostada a elegir',
      requirementValue: 200
    },
    {
      name: 'Bolsa de café en grano',
      description: '250g de nuestro mejor café para llevar a casa',
      requirementValue: 500
    }
  ];
}
