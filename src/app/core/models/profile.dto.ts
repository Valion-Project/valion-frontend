import {ProfilePermissionDto} from "./profile-permission.dto";

export interface ProfileDto {
  id: number;
  name: string;
  companyId: number;
  domain: string;

  profilePermissions: ProfilePermissionDto[];
}
