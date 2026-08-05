import { Component, HostListener, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../core/scroll-reveal.directive';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  @ViewChild('bgImage') bgImage!: ElementRef<HTMLImageElement>;

  @HostListener('window:scroll')
  onScroll() {
    const offset = window.scrollY * 0.3;
    if (this.bgImage) {
      this.bgImage.nativeElement.style.transform = `translateY(${offset}px)`;
    }
  }
}