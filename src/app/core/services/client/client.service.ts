import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {ClientApiResponse} from "../../models/api-responses/client-api-response";
import {ClientDto} from "../../models/client.dto";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class ClientService extends BaseService<ClientApiResponse, ClientDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'clients';
  }

  getByDniAndCompanyId(identificationNumber: string, companyId: number): Observable<ClientApiResponse> {
    return this.http.get<ClientApiResponse>(`${this.basePath}/identificationNumber/${identificationNumber}/company/${companyId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }

  getQrById(id: number): Observable<ClientApiResponse> {
    return this.http.get<ClientApiResponse>(`${this.basePath}/qr-id/${id}/`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }

  getByIdAndCompanyId(id: number, companyId: number): Observable<ClientApiResponse> {
    return this.http.get<ClientApiResponse>(`${this.basePath}/id/${id}/company/${companyId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }
}
