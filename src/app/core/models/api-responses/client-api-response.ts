import {ClientDto} from "../client.dto";

export interface ClientApiResponse {
  client: ClientDto;
  clients: ClientDto[];
  qrCode: string;
}
