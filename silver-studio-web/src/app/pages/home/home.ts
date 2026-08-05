import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { TrustBar } from '../../components/trust-bar/trust-bar';
import { GalleryTeaser } from '../../components/gallery-teaser/gallery-teaser';
import { ReviewsTeaser } from '../../components/reviews-teaser/reviews-teaser';
import { InstagramStrip } from '../../components/instagram-strip/instagram-strip';
import { CtaBanner } from '../../components/cta-banner/cta-banner';
import { ServicesPreview } from '../../components/services-preview/services-preview';


@Component({
  selector: 'app-home',
  imports: [Hero, TrustBar, GalleryTeaser, ReviewsTeaser, InstagramStrip, CtaBanner, ServicesPreview],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
