import {ProfilePermissionDto} from "../profile-permission.dto";

export interface ProfilePermissionApiResponse {
  profilePermission: ProfilePermissionDto;
  profilePermissions: ProfilePermissionDto[];
}
