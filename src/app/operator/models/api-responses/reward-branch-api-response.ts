import {RewardBranchDto} from "../reward-branch.dto";

export interface RewardBranchApiResponse {
  rewardBranch: RewardBranchDto;
  rewardBranches: RewardBranchDto[];
}
