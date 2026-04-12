import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {OnboardingSessionApiResponse} from "../../models/api-responses/onboarding-session-api-response";
import {OnboardingSessionDto} from "../../models/onboarding-session.dto";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class OnboardingSessionService extends BaseService<OnboardingSessionApiResponse, OnboardingSessionDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'onboarding-sessions';
  }

  getByIdString(id: string): Observable<OnboardingSessionApiResponse> {
    return this.http.get<OnboardingSessionApiResponse>(`${this.basePath}/id/${id}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }

  getByIdStringToValidate(id: string): Observable<OnboardingSessionApiResponse> {
    return this.http.get<OnboardingSessionApiResponse>(`${this.basePath}/validate/${id}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }
}
