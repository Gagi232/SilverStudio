import { Component } from '@angular/core';
import { ScrollRevealDirective } from '../../core/scroll-reveal.directive';

@Component({
  selector: 'app-instagram-strip',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './instagram-strip.html',
  styleUrl: './instagram-strip.css'
})
export class InstagramStrip {
  placeholderItems = ['/img/7.png', '/img/1.png', '/img/6.png', '/img/2.png', '/img/5.png', '/img/3.png'];
}