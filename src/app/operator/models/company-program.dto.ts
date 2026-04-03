import {CompanyDto} from "./company.dto";
import {LoyaltyProgramDto} from "./loyalty-program.dto";

export interface CompanyProgramDto {
  id: number;
  company: CompanyDto;
  loyaltyProgram: LoyaltyProgramDto;

  create: boolean;
  companyId: number;
  loyaltyProgramId: number;
}
