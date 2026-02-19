export interface UserProfileApiResponse {
  contextOptions: ContextOptions;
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