import { Component } from '@angular/core';

interface Reward {
  id: number;
  name: string;
  description: string;
  pointsRequirement?: number;
  visitsRequirement?: number;
}

interface StoreDetailData {
  id: number;
  name: string;
  category: string;
  logo: string;
  banner: string;
  programs: string[];
  pointsAffiliated: boolean;
  visitsAffiliated: boolean;
  rewards: Reward[];
}

@Component({
  selector: 'app-store-detail',
  standalone: false,
  templateUrl: './store-detail.html',
  styleUrl: './store-detail.css',
})
export class StoreDetail {
  store: StoreDetailData = {
    id: 1,
    name: 'La Trattoria',
    category: 'Restaurante Italiano',
    logo: 'https://placehold.co/100x100?text=Logo',
    banner: 'https://placehold.co/800x300?text=Banner+La+Trattoria',
    programs: ['Puntos', 'Visitas'],
    pointsAffiliated: false,
    visitsAffiliated: true,
    rewards: [
      { id: 1, name: 'Postre gratis', description: 'Un delicioso postre a elección', pointsRequirement: 50 },
      { id: 2, name: 'Plato de fondo 50% desc.', description: 'Válido para cualquier plato de la carta', pointsRequirement: 100, visitsRequirement: 5 },
      { id: 3, name: 'Bebida de cortesía', description: 'Refresco o agua mineral', visitsRequirement: 5 },
      { id: 4, name: 'Pizza familiar gratis', description: 'Cualquier especialidad de la casa', pointsRequirement: 200, visitsRequirement: 10 },
    ]
  };

  joinPointsProgram() {
    this.store.pointsAffiliated = true;
    console.log('Unido al programa de puntos');
  }

  joinVisitsProgram() {
    this.store.visitsAffiliated = true;
    console.log('Unido al programa de visitas');
  }
}
