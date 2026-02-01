import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {LoginApiResponse} from "../../models/api-responses/login-api-response";
import {HttpClient} from "@angular/common/http";
import {LoginDto} from "../../models/login.dto";

@Injectable({
  providedIn: 'root'
})
export class LoginService extends BaseService<LoginApiResponse, LoginDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'users/login';
  }
}
