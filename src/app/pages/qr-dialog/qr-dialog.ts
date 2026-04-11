import { Component } from '@angular/core';
import {MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-qr-dialog',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './qr-dialog.html',
  styleUrl: './qr-dialog.css',
})
export class QrDialog {

  qrValue= "{clientId: 15}";
}
