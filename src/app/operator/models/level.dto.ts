import {CompanyDto} from "../../core/models/company.dto";

export interface LevelDto {
  id: number;
  name: string;
  multiplier: number;
  company: CompanyDto;

  companyId: number;
}
