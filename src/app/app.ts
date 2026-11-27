import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './features/hero/hero';
import { About } from './features/about/about';
import { Skills } from './features/skills/skills';
import { Experience } from './features/experience/experience';
import { Projects } from './features/projects/projects';
import {Certifications} from './features/certifications/certifications';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,
    Hero,
    About,
    Skills,
    Experience,
    Projects,
    Certifications,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jose-leal-portfolio');
}
