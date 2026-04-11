import { AfterViewInit, Component, ElementRef, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-qr-scanner',
  standalone: true,
  imports: [MatIcon],
  templateUrl: './qr-scanner.html',
  styleUrl: './qr-scanner.css',
})
export class QrScaner {

  readonly dialog = inject(MatDialog);

  iniciarCaptura() {
  }
}