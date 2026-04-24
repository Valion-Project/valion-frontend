import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {HttpClient} from "@angular/common/http";
import {CompanyDto} from "../../models/company.dto";
import {CompanyApiResponse} from "../../models/api-responses/company-api-response";

@Injectable({
  providedIn: 'root',
})
export class CompanyService extends BaseService<CompanyApiResponse, CompanyDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'companies';
  }
}
