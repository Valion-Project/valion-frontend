import {CompanyDto} from "../../core/models/company.dto";
import {CardDto} from "../../operator/models/card.dto";

export interface CompanyWalletDto {
  company: CompanyDto;
  cards: CardDto[];
}
