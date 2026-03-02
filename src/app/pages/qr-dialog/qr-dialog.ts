import { Component } from '@angular/core';
import { QRCodeComponent} from 'angularx-qrcode';

@Component({
  selector: 'app-qr-dialog',
  standalone: true,
  imports: [QRCodeComponent],
  templateUrl: './qr-dialog.html',
  styleUrl: './qr-dialog.css',
})
export class QrDialog {

  qrValue= "{clientId: 15}";
}
