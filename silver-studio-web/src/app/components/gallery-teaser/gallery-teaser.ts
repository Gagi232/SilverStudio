import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../core/scroll-reveal.directive';

@Component({
  selector: 'app-gallery-teaser',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './gallery-teaser.html',
  styleUrl: './gallery-teaser.css'
})
export class GalleryTeaser {
  placeholderItems = ['/img/1.png', '/img/2.png', '/img/3.png', '/img/4.png', '/img/5.png', '/img/6.png', '/img/7.png', '/img/1.png'];
}