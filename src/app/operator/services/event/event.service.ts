import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {EventApiResponse} from "../../models/api-responses/event-api-response";
import {EventDto} from "../../models/event.dto";
import {HttpClient} from "@angular/common/http";
import {catchError, Observable} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class EventService extends BaseService<EventApiResponse, EventDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'events';
  }

  getByOperatorUserId(operatorUserId: number): Observable<EventApiResponse> {
    return this.http.get<EventApiResponse>(`${this.basePath}/operator-user/${operatorUserId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }

  getByClientId(clientId: number): Observable<EventApiResponse> {
    return this.http.get<EventApiResponse>(`${this.basePath}/client/${clientId}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }
}
