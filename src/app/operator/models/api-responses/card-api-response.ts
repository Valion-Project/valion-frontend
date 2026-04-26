import {CardDto} from "../card.dto";
import {CompanyWalletDto} from "../../../client/models/company-wallet.dto";

export interface CardApiResponse {
  card: CardDto;
  cards: CardDto[];

  companyWallet: CompanyWalletDto[];
}
