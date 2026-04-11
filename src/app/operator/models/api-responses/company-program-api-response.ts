import {CompanyProgramDto} from "../company-program.dto";

export interface CompanyProgramApiResponse {
  companyProgram: CompanyProgramDto;
  companyPrograms: CompanyProgramDto[];
}
