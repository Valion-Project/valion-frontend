import {RewardDto} from "./reward.dto";
import {BranchDto} from "./branch.dto";

export interface RewardBranchDto {
  id: number;
  isAvailable: boolean;
  reward: RewardDto;
  branch: BranchDto;

  changed: boolean;
  rewardId: number;
  branchId: number;
}
