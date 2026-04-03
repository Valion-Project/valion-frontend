import {ChangeDetectorRef, Component} from '@angular/core';
import {ClientDto} from "../../../core/models/client.dto";
import {EventDto} from "../../../operator/models/event.dto";
import {EventService} from "../../../operator/services/event/event.service";
import {UserAuxService} from "../../../shared/services/user-aux/user-aux.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";

@Component({
  selector: 'app-events-client',
  standalone: false,
  templateUrl: './events-client.html',
  styleUrl: './events-client.css',
})
export class EventsClient {
  dataLoaded: number = 0;

  client: ClientDto;

  events: EventDto[];

  displayedColumns: string[] = ['eventType', 'loyaltyProgram', 'quantity', 'company', 'operator', 'reward'];

  constructor(private eventService: EventService, private userAuxService: UserAuxService,
              private snackBar: MatSnackBar, private cdr: ChangeDetectorRef) {
    this.client = this.userAuxService.getClient();
    this.events = [];
  }

  ngOnInit(): void {
    this.refreshEvents();
  }

  refreshEvents() {
    this.dataLoaded = 0;
    this.eventService.getByClientId(this.client.id).subscribe({
      next: (response) => {
        this.dataLoaded = 1;
        this.events = response.events;
        this.cdr.detectChanges();
      },
      error: (error: ErrorMessage) => {
        this.dataLoaded = -1;
        this.cdr.detectChanges();
        this.snackBar.openFromComponent(ErrorSnackBar, {
          data: {
            messages: error.message
          },
          duration: 2000
        });
      }
    });
  }
}
