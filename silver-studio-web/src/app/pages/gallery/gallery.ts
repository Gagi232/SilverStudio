import { Component, signal, computed } from '@angular/core';
import { ScrollRevealDirective } from '../../core/scroll-reveal.directive';

interface GalleryItem {
  id: string;
  category: string;
  imageUrl: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css'
})
export class Gallery {
  categories = ['Sve', 'Farbanje', 'Pramenovi', 'Šišanje', 'Svečane frizure'];
  activeCategory = signal('Sve');

  items = signal<GalleryItem[]>([
    { id: '1', category: 'Pramenovi', imageUrl: '/img/1.png' },
    { id: '2', category: 'Farbanje', imageUrl: '/img/2.png' },
    { id: '3', category: 'Svečane frizure', imageUrl: '/img/3.png' },
    { id: '4', category: 'Pramenovi', imageUrl: '/img/4.png' },
    { id: '5', category: 'Farbanje', imageUrl: '/img/5.png' },
    { id: '6', category: 'Farbanje', imageUrl: '/img/6.png' },
    { id: '7', category: 'Šišanje', imageUrl: '/img/7.png' },
  ]);

  filteredItems = computed(() => {
    const cat = this.activeCategory();
    const all = this.items();
    return cat === 'Sve' ? all : all.filter(i => i.category === cat);
  });
}