import {UserDto} from "./user.dto";

export interface ClientDto {
  id: number;
  identificationNumber: string;
  user: UserDto;

  userId: number;
}
