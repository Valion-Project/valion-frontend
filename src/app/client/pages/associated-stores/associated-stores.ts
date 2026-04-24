import { Component } from '@angular/core';

interface Store {
  id: number;
  name: string;
  category: string;
  logo: string;
  programs: string[];
}

@Component({
  selector: 'app-associated-stores',
  standalone: false,
  templateUrl: './associated-stores.html',
  styleUrl: './associated-stores.css',
})
export class AssociatedStores {
  stores: Store[] = [
    {
      id: 1,
      name: 'La Trattoria',
      category: 'Restaurante Italiano',
      logo: 'https://ingenieriademenu.com/wp-content/uploads/2022/04/Como-decorar-una-cafeteria-pequena-con-poco-dinero.jpg',
      programs: ['Puntos', 'Visitas']
    },
    {
      id: 2,
      name: 'Coffee Break',
      category: 'Cafetería',
      logo: 'https://ingenieriademenu.com/wp-content/uploads/2022/04/Como-decorar-una-cafeteria-pequena-con-poco-dinero.jpg',
      programs: ['Visitas']
    },
    {
      id: 3,
      name: 'Burger Joint',
      category: 'Comida Rápida',
      logo: 'https://ingenieriademenu.com/wp-content/uploads/2022/04/Como-decorar-una-cafeteria-pequena-con-poco-dinero.jpg',
      programs: ['Puntos']
    },
    {
      id: 4,
      name: 'Sushi Zen',
      category: 'Restaurante Japonés',
      logo: 'https://ingenieriademenu.com/wp-content/uploads/2022/04/Como-decorar-una-cafeteria-pequena-con-poco-dinero.jpg',
      programs: ['Puntos', 'Visitas']
    },
    {
      id: 5,
      name: 'Bakery House',
      category: 'Panadería',
      logo: 'https://ingenieriademenu.com/wp-content/uploads/2022/04/Como-decorar-una-cafeteria-pequena-con-poco-dinero.jpg',
      programs: ['Visitas']
    }
  ];
}
