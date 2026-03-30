import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {UserApiResponse} from "../../models/api-responses/user-api-response";
import {HttpClient} from "@angular/common/http";
import {UserDto} from "../../models/user.dto";
import {catchError, Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class UserService extends BaseService<UserApiResponse, UserDto>{

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'users';
  }

  generateTokenByProfileToken(): Observable<UserApiResponse> {
    return this.http.get<UserApiResponse>(`${this.basePath}/token-from-profile-token`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    }).pipe(catchError(this.handleError));
  }
}
