import { Injectable } from '@angular/core';
import {BaseService} from "../../../shared/services/base/base.service";
import {ClientApiResponse} from "../../models/api-responses/client-api-response";
import {ClientDto} from "../../models/client.dto";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root',
})
export class ClientService extends BaseService<ClientApiResponse, ClientDto> {

  constructor(http: HttpClient) {
    super(http);
    this.basePath = this.basePath + 'clients';
  }
}
