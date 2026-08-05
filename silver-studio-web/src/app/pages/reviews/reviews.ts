import { Component, signal } from '@angular/core';
import { ScrollRevealDirective } from '../../core/scroll-reveal.directive';

interface Review {
  id: string;
  text: string;
  author: string;
}

@Component({
  selector: 'app-reviews',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css'
})
export class Reviews {
  reviews = signal<Review[]>([
    { id: '1', author: 'Sandra Gacina', text: 'Najbolji frizer u Novom Sadu, profesionalan i ljubazan, kosa je uvek kao san. Najbolji tim ikada!' },
    { id: '2', author: 'Dara Jovanović', text: 'Najbolji frizerski salon u Novom Sadu. Topli su i gostoljubivi, usluga je na najvišem nivou — od proizvoda do tehnika koje koriste.' },
    { id: '3', author: 'Milana Božičić', text: 'Najbolji frizerski studio ikada! Njihova mušterija sam godinama, uvek me iznenade svojim gostoprimstvom.' },
    { id: '4', author: 'Loredana Mrkovački', text: 'Najbolji od najboljih. Ništa manje. Oni su razlog zašto se osećam lepo.' },
    { id: '5', author: 'Dragana Petrović', text: 'Najbolji frizerski salon u gradu. Osoblje je profesionalno i ljubazno. Za najbolju boju ili šišanje, ovo je pravo mesto.' },
    { id: '6', author: 'Davorka Dragić', text: 'Najbolji frizer, radi sve što možete zamisliti — zahvaljujući njemu imam dugu, zdravu i plavu kosu! Sve pohvale.' },
    { id: '7', author: 'Milena Kovač', text: 'Mesto gde se uvek vraćam sa osmehom i odlazim zadovoljna. Najbolji salon i najbolji tim. Njima poveravam negu kose već sedam godina.' },
    { id: '8', author: 'Slavica Puškar', text: 'Sjajan salon, odlična atmosfera i predivni profesionalni ljudi. Dolazim ovde već nekoliko godina — Dragan je najbolji frizer u gradu.' },
  ]);
}