import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-explore',
  standalone: true,
  imports: [MatCardModule, CommonModule],
  templateUrl: './explore.html',
  styleUrl: './explore.css',
})
export class Explore {
stores = [
  {
    name: 'The Roast House',
    category: 'Cafetería de especialidad',
    rating: 4.9,
    reviews: 120,
    image: 'https://ingenieriademenu.com/wp-content/uploads/2022/04/Como-decorar-una-cafeteria-pequena-con-poco-dinero.jpg'
  },
  {
    name: 'Urban Coffee',
    category: 'Café moderno',
    rating: 4.7,
    reviews: 95,
    image: 'https://ingenieriademenu.com/wp-content/uploads/2022/04/Como-decorar-una-cafeteria-pequena-con-poco-dinero.jpg'
  },
  {
    name: 'Barber Pro',
    category: 'Barbería',
    rating: 4.8,
    reviews: 60,
    image: 'https://ingenieriademenu.com/wp-content/uploads/2022/04/Como-decorar-una-cafeteria-pequena-con-poco-dinero.jpg'
  }
];
}
