import {LoyaltyProgramDto} from "./loyalty-program.dto";
import {CompanyDto} from "../../core/models/company.dto";

export interface CompanyProgramDto {
  id: number;
  company: CompanyDto;
  loyaltyProgram: LoyaltyProgramDto;

  create: boolean;
  companyId: number;
  loyaltyProgramId: number;
}
