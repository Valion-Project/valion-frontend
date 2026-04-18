import {CardDto} from "../card.dto";

export interface CardApiResponse {
  card: CardDto;
  cards: CardDto[];
}
