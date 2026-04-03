import { Component } from '@angular/core';
import { BottomNav } from '../../core/components/bottom-nav/bottom-nav';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-client-layout',
  standalone: true,
  imports: [BottomNav, RouterOutlet],
  templateUrl: './client-layout.html',
  styleUrl: './client-layout.css',
})
export class ClientLayout {

}
