import {ClientDto} from "../../core/models/client.dto";
import {CompanyDto} from "./company.dto";
import {LevelDto} from "./level.dto";
import {CompanyProgramDto} from "./company-program.dto";

export interface CardDto {
  id: number;
  points: number;
  visits: number;
  company: CompanyDto;
  level: LevelDto;
  companyProgram: CompanyProgramDto;
  client: ClientDto;
}
