import {OnboardingSessionDto} from "../onboarding-session.dto";

export interface OnboardingSessionApiResponse {
  onboardingSession: OnboardingSessionDto;
  qrCode: string;
}
