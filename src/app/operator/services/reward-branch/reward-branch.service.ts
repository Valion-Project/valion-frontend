import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {RewardBranchApiResponse} from "../../models/api-responses/reward-branch-api-response";
import {RewardBranchDto} from "../../models/reward-branch.dto";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class RewardBranchService extends BaseService<RewardBranchApiResponse, RewardBranchDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'reward-branches';
  }

  getByBranchId(branchId: number): Observable<RewardBranchApiResponse> {
    return this.http.get<RewardBranchApiResponse>(`${this.basePath}/branch/${branchId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }
}
