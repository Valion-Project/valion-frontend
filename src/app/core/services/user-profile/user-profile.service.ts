import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {UserProfileApiResponse} from "../../models/api-responses/user-profile-api-response";
import {UserProfileDto} from "../../models/user-profile.dto";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class UserProfileService extends BaseService<UserProfileApiResponse, UserProfileDto>{

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'user-profiles';
  }

  getMyContextOptions(): Observable<UserProfileApiResponse> {
    return this.http.get<UserProfileApiResponse>(`${this.basePath}/my-context-options`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    }).pipe(catchError(this.handleError));
  }

  generateMyProfileToken(type: string, userProfileId: number): Observable<UserProfileApiResponse> {
    return this.http.get<UserProfileApiResponse>(`${this.basePath}/my-profile-token/${type}/${userProfileId}`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    }).pipe(catchError(this.handleError));
  }

  validateProfileToken(): Observable<UserProfileApiResponse> {
    return this.http.get<UserProfileApiResponse>(`${this.basePath}/validate-profile-token`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    }).pipe(catchError(this.handleError));
  }
}
