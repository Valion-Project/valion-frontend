import {ChangeDetectorRef, Component} from '@angular/core';
import {ClientService} from "../../../core/services/client/client.service";
import {UserAuxService} from "../../../shared/services/user-aux/user-aux.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-search-client',
  standalone: false,
  templateUrl: './search-client.html',
  styleUrl: './search-client.css',
})
export class SearchClient {
  loading: boolean = false;

  identificationNumber: string;
  companyId: number;

  constructor(private clientService: ClientService, private userAuxService: UserAuxService,
              private snackBar: MatSnackBar, private cdr: ChangeDetectorRef,
              private router: Router, private route: ActivatedRoute) {
    this.identificationNumber = "";
    this.companyId = this.userAuxService.getBranch().company.id;
  }

  searchClient() {
    if (this.identificationNumber === "") {
      this.snackBar.open("Ingrese un dni", "Entendido", { duration: 2000 });
    } else {
      this.loading = true;
      this.snackBar.open('Buscando cliente');
      this.clientService.getByDniAndCompanyId(this.identificationNumber, this.companyId).subscribe({
        next: (clientApiResponse) => {
          this.loading = false;
          this.snackBar.dismiss();
          this.cdr.detectChanges();
          this.router.navigate(['../info-client', clientApiResponse.client.id], { relativeTo: this.route }).then();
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
      });
    }
  }
}
