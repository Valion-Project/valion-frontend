import { Injectable } from '@angular/core';
import {UserDto} from "../../../core/models/user.dto";
import {ContextOptions} from "../../../core/models/api-responses/user-profile-api-response";
import {UserProfileDto} from "../../../core/models/user-profile.dto";
import {BranchDto} from "../../../operator/models/branch.dto";
import {ClientDto} from "../../../core/models/client.dto";
import {CompanyDto} from "../../../core/models/company.dto";
import {CardDto} from "../../../operator/models/card.dto";

@Injectable({
  providedIn: 'root'
})
export class UserAuxService {
  private user: UserDto = {} as UserDto;
  private contextOptions: ContextOptions = {} as ContextOptions;
  private userType: string = '';
  private userProfile: UserProfileDto = {} as UserProfileDto;

  private branch: BranchDto = {} as BranchDto;
  private client: ClientDto = {} as ClientDto;

  private companyDetail: CompanyDto = {} as CompanyDto;
  private cardDetail: CardDto = {} as CardDto;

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

  setBranch(branch: BranchDto) {
    this.branch = branch;
  }
  getBranch(): BranchDto {
    return this.branch;
  }

  setClient(client: ClientDto) {
    this.client = client;
  }
  getClient(): ClientDto {
    return this.client;
  }

  setCompanyDetail(companyDetail: CompanyDto) {
    this.companyDetail = companyDetail;
  }
  getCompanyDetail(): CompanyDto {
    return this.companyDetail;
  }

  setCardDetail(cardDetail: CardDto) {
    this.cardDetail = cardDetail;
  }
  getCardDetail(): CardDto {
    return this.cardDetail;
  }

  getPermissions(): string[] {
    return this.userProfile.profile.profilePermissions.map(pp => pp.permission.name);
  }
  hasAnyPermission(permissions: string[]): boolean {
    const userPermissions = this.getPermissions();
    return permissions.some(p => userPermissions.includes(p));
  }

  contextOptionsCount() {
    let count = 0;

    if (this.contextOptions.superadmin) {
      count++;
    }

    if (this.contextOptions.client) {
      count++;
    }

    for (const company of this.contextOptions.companies) {
      for (const {} of company.profiles) {
        count++;
      }
    }

    return count;
  }

  signOut() {
    this.user = {} as UserDto;
    this.contextOptions = {} as ContextOptions;
    this.userType = '';
    this.userProfile = {} as UserProfileDto;
    this.branch = {} as BranchDto;
    this.client = {} as ClientDto;
    this.companyDetail = {} as CompanyDto;
    this.cardDetail = {} as CardDto;
  }

  partialSignOut() {
    this.contextOptions = {} as ContextOptions;
    this.userType = '';
    this.userProfile = {} as UserProfileDto;
    this.branch = {} as BranchDto;
    this.client = {} as ClientDto;
    this.companyDetail = {} as CompanyDto;
    this.cardDetail = {} as CardDto;
  }
}
