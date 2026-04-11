import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {CompanyProgramDto} from "../../models/company-program.dto";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable} from "rxjs";
import {CompanyProgramApiResponse} from "../../models/api-responses/company-program-api-response";

@Injectable({
  providedIn: 'root',
})
export class CompanyProgramService extends BaseService<CompanyProgramApiResponse, CompanyProgramDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'company-programs';
  }

  getByCompanyId(companyId: number): Observable<CompanyProgramApiResponse> {
    return this.http.get<CompanyProgramApiResponse>(`${this.basePath}/company/${companyId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }
}
