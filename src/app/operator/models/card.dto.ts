import {ClientDto} from "../../core/models/client.dto";
import {LevelDto} from "./level.dto";
import {CompanyProgramDto} from "./company-program.dto";
import {CompanyDto} from "../../core/models/company.dto";

export interface CardDto {
  id: number;
  points: number;
  visits: number;
  company: CompanyDto;
  level: LevelDto;
  companyProgram: CompanyProgramDto;
  client: ClientDto;

  companyId: number;
  clientId: number;
  companyProgramId: number;

  type: string;
  amount: number;
}
