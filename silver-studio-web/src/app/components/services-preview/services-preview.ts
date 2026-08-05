import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ApiService, Service } from '../../core/api.service';
import { ScrollRevealDirective } from '../../core/scroll-reveal.directive';

@Component({
  selector: 'app-services-preview',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './services-preview.html',
  styleUrl: './services-preview.css'
})
export class ServicesPreview {
  private api = inject(ApiService);
  services = toSignal(this.api.getServices(), { initialValue: [] as Service[] });
  private previewImages = ['/img/3.png', '/img/7.png', '/img/6.png'];

  featured = computed(() =>
    this.services().slice(1, 4).map((s, i) => ({ ...s, image: this.previewImages[i] }))
  );
}