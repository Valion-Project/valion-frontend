import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {OnboardingSessionApiResponse} from "../../models/api-responses/onboarding-session-api-response";
import {OnboardingSessionDto} from "../../models/onboarding-session.dto";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root',
})
export class OnboardingSessionService extends BaseService<OnboardingSessionApiResponse, OnboardingSessionDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'onboarding-sessions';
  }
}
