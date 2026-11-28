import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './features/hero/hero';
import { About } from './features/about/about';
import { Skills } from './features/skills/skills';
import { Experience } from './features/experience/experience';
import { Projects } from './features/projects/projects';
import {Certifications} from './features/certifications/certifications';
import {Contact} from './features/contact/contact';
import {Footer} from './layout/footer/footer';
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
    Contact,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jose-leal-portfolio');
}
