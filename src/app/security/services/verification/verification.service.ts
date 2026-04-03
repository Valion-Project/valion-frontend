import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {VerificationDto} from "../../models/verification.dto";
import {VerificationApiResponse} from "../../models/api-responses/verification-api-response";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class VerificationService extends BaseService<VerificationApiResponse, VerificationDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'security-logs/verification';
  }

  sendVerificationCode(verificationDto: VerificationDto): Observable<VerificationApiResponse> {
    return this.http.post<VerificationApiResponse>(`${this.basePath}/send-verification-code`, verificationDto, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }

  findVerificationCode(verificationDto: VerificationDto): Observable<VerificationApiResponse> {
    return this.http.post<VerificationApiResponse>(`${this.basePath}/find-verification-code`, verificationDto, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }

  resetPassword(verificationDto: VerificationDto): Observable<VerificationApiResponse> {
    return this.http.post<VerificationApiResponse>(`${this.basePath}/reset-password`, verificationDto, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }
}
