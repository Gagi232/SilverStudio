import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ApiService, Service } from '../../core/api.service';
import { ScrollRevealDirective } from '../../core/scroll-reveal.directive';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [ScrollRevealDirective, RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent {
  private api = inject(ApiService);
  private images = ['/img/2.png', '/img/3.png', '/img/7.png', '/img/6.png', '/img/1.png', '/img/4.png', '/img/5.png'];

  private rawServices = toSignal(this.api.getServices(), { initialValue: [] as Service[] });

  services = computed(() =>
    this.rawServices().map((s, i) => ({ ...s, image: this.images[i % this.images.length] }))
  );
}