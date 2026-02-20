import {UserProfileDto} from "../user-profile.dto";

export interface UserProfileApiResponse {
  contextOptions: ContextOptions;
  token: string;
  type: string;
  userProfile: UserProfileDto;
  success: boolean;
}

export interface ContextOptions {
  superadmin: boolean;
  client: boolean;
  companies: CompaniesContextOptions[];
}

export interface CompaniesContextOptions {
  id: number;
  name: string;
  profiles: ProfilesContextOptions[];
}

export interface ProfilesContextOptions {
  id: number;
  name: string;
  domain: string;
  branchName: string;
}