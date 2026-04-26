import {RewardDto} from "../reward.dto";

export interface RewardApiResponse {
  reward: RewardDto;
  rewards: RewardDto[];
}
