import { Injectable } from '@angular/core';
import {environment} from "../../../../environment/environment";
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {catchError, Observable, throwError} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class BaseService<T, TM> {
  basePath: string = environment.apiUrl;

  constructor(public http: HttpClient) { }

  handleError(error: HttpErrorResponse) {
    return throwError(() => error.error);
  }

  create(body: TM): Observable<T> {
    return this.http.post<T>(`${this.basePath}`, body, {
      headers: {
        'Content-Type': 'application/json',
      }
    }).pipe(catchError(this.handleError));
  }

  getObject(): Observable<T> {
    return this.http.get<T>(`${this.basePath}/my`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    }).pipe(catchError(this.handleError));
  }

  getById(id: number): Observable<T> {
    return this.http.get<T>(`${this.basePath}/id/${id}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }

  getAll(): Observable<T> {
    return this.http.get<T>(`${this.basePath}`, {
      headers: {
        'Content-Type': 'application/json'
      }
    }).pipe(catchError(this.handleError));
  }

  update(id: number, body: TM): Observable<T> {
    return this.http.put<T>(`${this.basePath}/${id}`, body, {
      headers: {
        'Content-Type': 'application/json',
      }
    }).pipe(catchError(this.handleError));
  }
}
