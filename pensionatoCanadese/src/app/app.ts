import { Component, signal } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { Pagina1 } from './pagina1/pagina1';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterModule, Pagina1],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('http');
}
