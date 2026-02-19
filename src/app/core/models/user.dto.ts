export interface UserDto {
  id: number;
  name: string;
  lastName: string;
  email: string;
  password: string;
  tokenVersion: number;
  isSuperAdmin: boolean;
}
