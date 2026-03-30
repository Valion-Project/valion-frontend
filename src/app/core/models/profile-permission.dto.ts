import {ProfileDto} from "./profile.dto";
import {PermissionDto} from "./permission.dto";

export interface ProfilePermissionDto {
  id: number;
  isAvailable: boolean;
  permission: PermissionDto;
  profile: ProfileDto;

  changed: boolean;
  permissionId: number;
  profileId: number;
}
