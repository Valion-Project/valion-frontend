import {UserDto} from '../user.dto';

export interface UserApiResponse {
  user: UserDto;

  token: string;
}
