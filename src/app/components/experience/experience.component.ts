import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Experience } from '../../models/project.model';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  experience: Experience[] = [
    {
      position: 'Software Development Engineer I',
      company: 'Kinective',
      startDate: 'May 2023',
      endDate: 'October 2024',
      description: 'Built responsive web applications using Angular and .NET Core.',
      technologies: ['Angular', 'C#', '.NET Core', 'SQL Server', 'Azure']
    },
    {
      position: 'Software Development Engineer Intern',
      company: 'Kinective',
      startDate: 'Nov 2022',
      endDate: 'April 2023',
      description: 'Developed RESTful APIs and integrated third-party services.',
      technologies: ['JavaScript', 'Node.js', 'MongoDB', 'React', 'Git']
    }
  ];

  scrollToProjects() {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  }
}