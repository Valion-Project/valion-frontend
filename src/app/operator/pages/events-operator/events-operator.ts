import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {UserDto} from "../../../core/models/user.dto";
import {EventDto} from "../../models/event.dto";
import {EventService} from "../../services/event/event.service";
import {UserAuxService} from "../../../shared/services/user-aux/user-aux.service";
import {MatSnackBar} from "@angular/material/snack-bar";
import {ErrorMessage} from "../../../shared/models/error-message";
import {ErrorSnackBar} from "../../../shared/pages/error-snack-bar/error-snack-bar";

@Component({
  selector: 'app-events-operator',
  standalone: false,
  templateUrl: './events-operator.html',
  styleUrl: './events-operator.css',
})
export class EventsOperator implements OnInit {
  dataLoaded: number = 0;

  user: UserDto;

  events: EventDto[];

  displayedColumns: string[] = ['eventType', 'loyaltyProgram', 'quantity', 'branch', 'reward'];

  constructor(private eventService: EventService, private userAuxService: UserAuxService,
              private snackBar: MatSnackBar, private cdr: ChangeDetectorRef) {
    this.user = this.userAuxService.getUser();
    this.events = [];
  }

  ngOnInit(): void {
    this.refreshEvents();
  }

  refreshEvents() {
    this.dataLoaded = 0;
    this.eventService.getByOperatorUserId(this.user.id).subscribe({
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
