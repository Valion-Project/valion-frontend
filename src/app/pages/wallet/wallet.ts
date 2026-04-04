import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButton, MatFabButton, MatMiniFabButton } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { QrDialog } from '../qr-dialog/qr-dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { TransactionDto } from '../../shared/models/TransactionDto';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule, MatIcon, MatMiniFabButton, MatTableModule],
  templateUrl: './wallet.html',
  styleUrl: './wallet.css',
})
export class WalletComponent {
  cards = [
    { label: 'Visa Valion', points: 1250.50, color: '#1a1a1a', logo: "https://www.svgrepo.com/show/447721/online-class.svg" },
    { label: 'Mastercard Gold', points: 3400.00, color: '#d81b60', logo: "https://svgsilh.com/svg_v2/558025.svg" }
  ];

  displayedColumns: string[] = ['business', 'date', 'description', 'points'];

  dataSource = new MatTableDataSource<TransactionDto>([
    {
      business: 'Coffee Hub',
      icon: 'local_cafe',
      date: 'Hace 2 horas',
      description: 'Compra de Latte Mediano',
      points: 25
    },
    {
      business: 'Moda Urbana',
      icon: 'checkroom',
      date: 'Ayer, 18:45',
      description: 'Canje de Cupón 20%',
      points: -150
    },
    {
      business: 'TechWorld',
      icon: 'devices',
      date: '15 Oct 2023',
      description: 'Compra de Auriculares Bluetooth',
      points: 450
    }
  ]);
  

  readonly dialog = inject(MatDialog);

  openDialog(): void {
    const dialogRef = this.dialog.open(QrDialog);

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
      
    });
  }

}