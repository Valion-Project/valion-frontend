import {CompanyProgramDto} from "../../operator/models/company-program.dto";

export interface CompanyDto {
  id: number;
  name: string;
  companyPrograms: CompanyProgramDto[];

  pointProgram: boolean;
  visitProgram: boolean;

  logo: string;
  category: string;
  banner: string;
}
