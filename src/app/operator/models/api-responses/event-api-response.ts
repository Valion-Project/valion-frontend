import {EventDto} from "../event.dto";

export interface EventApiResponse {
  event: EventDto;
  events: EventDto[];
}
