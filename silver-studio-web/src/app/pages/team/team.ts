import { Component, signal } from '@angular/core';
import { ScrollRevealDirective } from '../../core/scroll-reveal.directive';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
}

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './team.html',
  styleUrl: './team.css'
})
export class Team {
  members = signal<TeamMember[]>([]);
}