// ...existing code...
import { Component } from '@angular/core';
import { MeteoService } from '../services/meteo-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pagina1',
  templateUrl: './pagina1.html',
  styleUrls: ['./pagina1.css'],
  imports: [CommonModule, FormsModule],
})
export class Pagina1 {
  position: string = '';
  meteo: any = null;
  error: string | null = null;

  constructor(private meteoService: MeteoService) {}

  searchMeteo(value?: string) {
    const pos = value !== undefined ? value : this.position;
    this.position = pos || '';
    this.meteo = null;
    this.error = null;

    if (!pos || pos.trim() === '') {
      this.error = 'Inserisci un CAP, una città o coordinate (lat,lon).';
      return;
    }

    this.meteoService.getMeteo(pos).subscribe({
      next: (res: any) => {
        const item = res?.data?.[0] ?? null;
        if (!item) {
          this.error = 'Nessun risultato trovato.';
          this.meteo = null;
          return;
        }
        this.meteo = item;
        this.error = null;
      },
      error: (err) => {
        console.error('Errore getMeteo', err);
        this.error = 'Errore nella richiesta meteo.';
        this.meteo = null;
      },
    });
  }
}