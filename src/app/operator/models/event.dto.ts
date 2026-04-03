import {BranchDto} from "./branch.dto";
import {CardDto} from "./card.dto";
import {RewardDto} from "./reward.dto";
import {UserDto} from "../../core/models/user.dto";
import {EventTypeDto} from "./event-type.dto";

export interface EventDto {
  id: number;
  points: number;
  visits: number;
  operatorUser: UserDto;
  branch: BranchDto;
  card: CardDto;
  reward: RewardDto;
  eventType: EventTypeDto;
}
