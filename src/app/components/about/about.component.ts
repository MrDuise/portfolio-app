import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  skills = [
   'C#', 'Java', '.NET', 'SpringBoot', 'JavaScript', 'TypeScript', 'Angular', 'React', 'Node.js',
    'TypeScript', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker',
    'Git', 'REST APIs', 'GraphQL', 'Agile', 'TDD'
  ];

  scrollToExperence() {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
  }
}