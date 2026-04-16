import {ChangeDetectorRef, Component, Inject, OnInit} from '@angular/core';
import {ClientDto} from "../../../core/models/client.dto";
import {MAT_DIALOG_DATA} from "@angular/material/dialog";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ClientService} from "../../../core/services/client/client.service";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";

type ClientInfo = {
  client: ClientDto;
}

@Component({
  selector: 'app-personal-qr-dialog',
  standalone: false,
  templateUrl: './personal-qr-dialog.html',
  styleUrl: './personal-qr-dialog.css',
})
export class PersonalQrDialog implements OnInit {
  loading: boolean = true;

  qrSrc: string;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ClientInfo,
    private snackBar: MatSnackBar,
    private clientService: ClientService,
    private cdr: ChangeDetectorRef
  ) {
    this.qrSrc = '';
  }

  ngOnInit(): void {
    this.clientService.getQrById(this.data.client.id).subscribe({
      next: (response) => {
        this.loading = false;
        this.qrSrc = response.qrCode;
        this.cdr.detectChanges();
      },
      error: (error: ErrorMessage) => {
        this.loading = false;
        this.cdr.detectChanges();
        this.snackBar.openFromComponent(ErrorSnackBar, {
          data: {
            messages: error.message
          },
          duration: 2000
        });
      }
    })
  }
}
