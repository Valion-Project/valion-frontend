import { AfterViewInit, Component, ElementRef, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { Html5Qrcode, Html5QrcodeScanner } from "html5-qrcode";
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-qr-scanner',
  standalone: true,
  imports: [MatIcon],
  templateUrl: './qr-scanner.html',
  styleUrl: './qr-scanner.css',
})
export class QrScaner {

  private html5QrCode!: Html5Qrcode;
  readonly dialog = inject(MatDialog);

  iniciarCaptura() {
  }
}