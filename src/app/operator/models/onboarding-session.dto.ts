import {BranchDto} from "./branch.dto";
import {UserDto} from "../../core/models/user.dto";
import {CompanyProgramDto} from "./company-program.dto";

export interface OnboardingSessionDto {
  id: number;
  quantity: number;
  status: string;
  operatorUser: UserDto;
  branch: BranchDto;
  companyProgram: CompanyProgramDto;

  userProfileId: number;
  companyProgramId: number;
}
