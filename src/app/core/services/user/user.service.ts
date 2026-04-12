import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {UserApiResponse} from "../../models/api-responses/user-api-response";
import {HttpClient} from "@angular/common/http";
import {UserDto} from "../../models/user.dto";
import {catchError, Observable} from "rxjs";
import {RegisterDto} from "../../../security/models/register.dto";
import {UserQuickStartDto} from "../../../security/models/user-quick-start.dto";
import {CompleteOnboardingDto} from "../../../security/models/complete-onboarding.dto";

@Injectable({
  providedIn: 'root'
})
export class UserService extends BaseService<UserApiResponse, UserDto>{

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'users';
  }

  register(body: RegisterDto): Observable<UserApiResponse> {
    return this.http.post<UserApiResponse>(`${this.basePath}`, body, {
      headers: {
        'Content-Type': 'application/json',
      }
    }).pipe(catchError(this.handleError));
  }

  quickStart(body: UserQuickStartDto): Observable<UserApiResponse> {
    return this.http.post<UserApiResponse>(`${this.basePath}/quick-start`, body, {
      headers: {
        'Content-Type': 'application/json',
      }
    }).pipe(catchError(this.handleError));
  }

  completeOnboarding(token: string, body: CompleteOnboardingDto): Observable<UserApiResponse> {
    return this.http.post<UserApiResponse>(`${this.basePath}/complete-onboarding`, body, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    }).pipe(catchError(this.handleError));
  }

  generateTokenByProfileToken(): Observable<UserApiResponse> {
    return this.http.get<UserApiResponse>(`${this.basePath}/token-from-profile-token`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    }).pipe(catchError(this.handleError));
  }

  verifyPendingUser(token: string): Observable<UserApiResponse> {
    return this.http.get<UserApiResponse>(`${this.basePath}/verify-pending`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    }).pipe(catchError(this.handleError));
  }
}
