import { Component } from '@angular/core';
import {MatIconModule } from '@angular/material/icon';
import { QRCodeComponent} from 'angularx-qrcode';

@Component({
  selector: 'app-qr-dialog',
  standalone: true,
  imports: [QRCodeComponent, MatIconModule],
  templateUrl: './qr-dialog.html',
  styleUrl: './qr-dialog.css',
})
export class QrDialog {

  qrValue= "{clientId: 15}";
}
