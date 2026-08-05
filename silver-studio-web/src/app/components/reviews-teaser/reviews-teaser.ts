import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollRevealDirective } from '../../core/scroll-reveal.directive';

@Component({
  selector: 'app-reviews-teaser',
  standalone: true,
  imports: [RouterLink, ScrollRevealDirective],
  templateUrl: './reviews-teaser.html',
  styleUrl: './reviews-teaser.css',
})
export class ReviewsTeaser {}
