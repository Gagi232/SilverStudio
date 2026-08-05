import { Component, inject, signal, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ApiService, Service, TimeSlot } from '../../core/api.service';

@Component({
  selector: 'app-booking-widget',
  standalone: true,
  imports: [],
  templateUrl: './booking-widget.html',
  styleUrl: './booking-widget.css'
})
export class BookingWidgetComponent {
  private api = inject(ApiService);

  services = toSignal(this.api.getServices(), { initialValue: [] as Service[] });

  selectedService = signal<Service | null>(null);
  availability = signal<Record<string, TimeSlot[]>>({});
  selectedDay = signal<string | null>(null);
  selectedSlot = signal<TimeSlot | null>(null);

  clientName = signal('');
  clientPhone = signal('');

  status = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  errorMessage = signal('');

  days = computed(() => Object.keys(this.availability()));
  slotsForSelectedDay = computed(() => {
    const day = this.selectedDay();
    return day ? this.availability()[day] : [];
  });

  selectService(service: Service) {
    this.selectedService.set(service);
    this.selectedDay.set(null);
    this.selectedSlot.set(null);
    this.api.getAvailability(service.durationMinutes, 5).subscribe(data => {
      this.availability.set(data);
    });
  }

  selectDay(day: string) {
    this.selectedDay.set(day);
    this.selectedSlot.set(null);
  }

  selectSlot(slot: TimeSlot) {
    if (!slot.isAvailable) return;
    this.selectedSlot.set(slot);
  }

  confirmBooking() {
    const service = this.selectedService();
    const slot = this.selectedSlot();
    if (!service || !slot) return;

    this.status.set('loading');

    this.api.createBooking({
      serviceId: service.id,
      startTime: slot.start,
      clientName: this.clientName(),
      clientPhone: this.clientPhone(),
    }).subscribe({
      next: () => this.status.set('success'),
      error: (err) => {
        this.status.set('error');
        this.errorMessage.set(
          err.status === 409
            ? 'Termin je upravo zauzet, izaberite drugi.'
            : 'Došlo je do greške, pokušajte ponovo.'
        );
      }
    });
  }

  reset() {
    this.selectedService.set(null);
    this.selectedDay.set(null);
    this.selectedSlot.set(null);
    this.clientName.set('');
    this.clientPhone.set('');
    this.status.set('idle');
  }
}