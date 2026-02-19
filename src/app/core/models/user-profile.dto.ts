import {UserDto} from "./user.dto";
import {ProfileDto} from "./profile.dto";

export interface UserProfileDto {
  id: number;
  branchId: number;
  user: UserDto;
  profile: ProfileDto;
}
