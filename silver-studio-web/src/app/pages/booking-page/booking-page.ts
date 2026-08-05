import { Component } from '@angular/core';
import { BookingWidgetComponent } from '../../components/booking-widget/booking-widget';


@Component({
  selector: 'app-booking-page',
  imports: [BookingWidgetComponent],
  templateUrl: './booking-page.html',
  styleUrl: './booking-page.css',
})
export class BookingPage {}
