import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ServicesPage } from './pages/services-page/services-page';
import { Gallery } from './pages/gallery/gallery';
import { Team } from './pages/team/team';
import { Reviews } from './pages/reviews/reviews';
import { BookingPage } from './pages/booking-page/booking-page';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'usluge', component: ServicesPage },
  { path: 'galerija', component: Gallery },
  { path: 'nas-tim', component: Team },
  { path: 'recenzije', component: Reviews },
  { path: 'zakazivanje', component: BookingPage },
  { path: 'kontakt', component: Contact },
  { path: '**', redirectTo: '' },
];