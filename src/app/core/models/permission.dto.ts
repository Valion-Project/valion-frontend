export enum PermissionDomain {
  OPERATOR = 'OPERATOR', ADMIN = 'ADMIN', BRANCH = 'BRANCH'
}

export interface PermissionDto {
  id: number;
  name: string;
  description: string;
  domain: PermissionDomain;
}
