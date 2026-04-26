import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {CardApiResponse} from "../../models/api-responses/card-api-response";
import {CardDto} from "../../models/card.dto";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class CardService extends BaseService<CardApiResponse, CardDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'cards';
  }

  getByClientIdAndCompanyId(clientId: number, companyId: number): Observable<CardApiResponse> {
    return this.http.get<CardApiResponse>(`${this.basePath}/client/${clientId}/company/${companyId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }

  getWalletByClientId(clientId: number): Observable<CardApiResponse> {
    return this.http.get<CardApiResponse>(`${this.basePath}/wallet/${clientId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }
}
