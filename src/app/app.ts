import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './features/hero/hero';
import { About } from './features/about/about';
import { Skills } from './features/skills/skills';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,
    Hero,
    About,
    Skills
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jose-leal-portfolio');
}
