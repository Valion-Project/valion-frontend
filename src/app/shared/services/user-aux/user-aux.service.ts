import { Injectable } from '@angular/core';
import {UserDto} from "../../../core/models/user.dto";
import {ContextOptions} from "../../../core/models/api-responses/user-profile-api-response";

@Injectable({
  providedIn: 'root'
})
export class UserAuxService {
  private user: UserDto = {} as UserDto;
  private contextOptions: ContextOptions = {} as ContextOptions;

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
}
