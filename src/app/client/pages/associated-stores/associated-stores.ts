import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {CompanyService} from "../../../core/services/company/company.service";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";
import {CompanyDto} from "../../../core/models/company.dto";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
  selector: 'app-associated-stores',
  standalone: false,
  templateUrl: './associated-stores.html',
  styleUrl: './associated-stores.css',
})
export class AssociatedStores implements OnInit {
  dataLoaded: number = 0;

  companies: CompanyDto[];

  constructor(private companyService: CompanyService, private snackBar: MatSnackBar,
              private cdr: ChangeDetectorRef) {
    this.companies = [];
  }

  ngOnInit(): void {
    this.refreshCompanies();
  }

  refreshCompanies() {
    this.dataLoaded = 0;
    this.companyService.getAll().subscribe({
      next: (response) => {
        this.dataLoaded = 1;
        this.companies = response.companies;
        this.companies = this.companies.map(company => {
          return {
            ...company,
            logo: 'https://ingenieriademenu.com/wp-content/uploads/2022/04/Como-decorar-una-cafeteria-pequena-con-poco-dinero.jpg',
            category: 'Restaurante Japonés'
          }
        });
        this.cdr.detectChanges();
      },
      error: (error: ErrorMessage) => {
        this.dataLoaded = -1;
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
