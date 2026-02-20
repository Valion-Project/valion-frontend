import { Injectable } from '@angular/core';
import {UserDto} from "../../../core/models/user.dto";
import {ContextOptions} from "../../../core/models/api-responses/user-profile-api-response";
import {UserProfileDto} from "../../../core/models/user-profile.dto";

@Injectable({
  providedIn: 'root'
})
export class UserAuxService {
  private user: UserDto = {} as UserDto;
  private contextOptions: ContextOptions = {} as ContextOptions;
  private userType: string = '';
  private userProfile: UserProfileDto = {} as UserProfileDto;

  setUser(user: UserDto) {
    this.user = user;
  }

  getUser(): UserDto {
    return this.user;
  }

  setContextOptions(contextOptions: ContextOptions) {
    this.contextOptions = contextOptions;
  }

  getContextOptions(): ContextOptions {
    return this.contextOptions;
  }

  setUserType(type: string) {
    this.userType = type;
  }
  getUserType(): string {
    return this.userType;
  }

  setUserProfile(userProfile: UserProfileDto) {
    this.userProfile = userProfile;
  }
  getUserProfile(): UserProfileDto {
    return this.userProfile;
  }

  signOut() {
    this.user = {} as UserDto;
    this.contextOptions = {} as ContextOptions;
  }
}
