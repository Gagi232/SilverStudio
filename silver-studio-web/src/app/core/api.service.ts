import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Service {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
}

export interface TimeSlot {
  start: string;
  end: string;
  isAvailable: boolean;
}

export interface BookingRequest {
  serviceId: string;
  startTime: string;
  clientName: string;
  clientPhone: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'https://silverstudio-zh2s.onrender.com';

  constructor(private http: HttpClient) {}

  getServices(): Observable<Service[]> {
    return this.http.get<Service[]>(`${this.baseUrl}/api/services`);
  }

  getAvailability(durationMinutes: number, days = 5): Observable<Record<string, TimeSlot[]>> {
    return this.http.get<Record<string, TimeSlot[]>>(
      `${this.baseUrl}/api/availability/next-days?durationMinutes=${durationMinutes}&days=${days}`
    );
  }

  createBooking(booking: BookingRequest): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.baseUrl}/api/bookings`, booking);
  }
}