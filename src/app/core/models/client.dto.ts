import {UserDto} from "./user.dto";

export interface ClientDto {
  id: number;
  identificationNumber: string;
  isInternal: boolean;
  user: UserDto;

  userId: number;
}
