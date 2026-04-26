import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {RewardApiResponse} from "../../models/api-responses/reward-api-response";
import {RewardDto} from "../../models/reward.dto";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class RewardService extends BaseService<RewardApiResponse, RewardDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'rewards';
  }

  getByCompanyId(companyId: number): Observable<RewardApiResponse> {
    return this.http.get<RewardApiResponse>(`${this.basePath}/company/${companyId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }

  getByCompanyProgramId(companyProgramId: number): Observable<RewardApiResponse> {
    return this.http.get<RewardApiResponse>(`${this.basePath}/company-program/${companyProgramId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }
}
