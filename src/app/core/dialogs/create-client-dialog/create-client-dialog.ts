import {ChangeDetectorRef, Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {ClientDto} from "../../models/client.dto";
import {ClientService} from "../../services/client/client.service";

type AddClientDto = {
  client: ClientDto;
}

@Component({
  selector: 'app-create-client-dialog',
  standalone: false,
  templateUrl: './create-client-dialog.html',
  styleUrl: './create-client-dialog.css',
})
export class CreateClientDialog {
  loading: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<CreateClientDialog>,
    @Inject(MAT_DIALOG_DATA) public data: AddClientDto,
    private snackBar: MatSnackBar,
    private clientService: ClientService,
    private cdr: ChangeDetectorRef
  ) { }

  onCreateClient() {
    this.loading = true;
    this.snackBar.open('Creando cliente');
    this.clientService.create(this.data.client).subscribe({
      next: (response) => {
        this.loading = false;
        this.snackBar.dismiss();
        this.cdr.detectChanges();
        this.dialogRef.close(response.client);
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
