import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {BranchApiResponse} from "../../models/api-responses/branch-api-response";
import {BranchDto} from "../../models/branch.dto";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root',
})
export class BranchService extends BaseService<BranchApiResponse, BranchDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'branches';
  }
}
