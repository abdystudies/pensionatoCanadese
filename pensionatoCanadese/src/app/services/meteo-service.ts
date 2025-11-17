// ...existing code...
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class MeteoService {
  constructor(private http: HttpClient) {}

  /**
   * Richiama l'API Weatherbit per la posizione indicata.
   * position può essere:
   * - "lat,lon"
   * - "Città" o "Città,Paese" (es. "Carnate,IT")
   * - CAP (es. "20121") o "CAP,Paese"
   */
  getMeteo(position?: string) {
    const base = 'https://api.weatherbit.io/v2.0/current';
    const key = environment.meteoKey;
    let url = `${base}?key=${key}&lang=it`;

    if (position && position.trim() !== '') {
      const trimmed = position.trim();

      // caso lat,lon
      const latlon = trimmed.match(/^\s*([-+]?\d+(\.\d+)?),\s*([-+]?\d+(\.\d+)?)\s*$/);
      if (latlon) {
        const lat = latlon[1];
        const lon = latlon[3];
        url += `&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`;
      } else {
        const parts = trimmed.split(',').map(p => p.trim()).filter(p => p.length > 0);
        const isPostal = (s: string) => /^\d{3,6}$/.test(s);

        if (parts.length > 1) {
          const first = parts[0];
          const second = parts[1];

          if (isPostal(first)) {
            url += `&postal_code=${encodeURIComponent(first)}&country=${encodeURIComponent(second)}`;
          } else {
            url += `&city=${encodeURIComponent(first)}&country=${encodeURIComponent(second)}`;
          }
        } else {
          if (isPostal(trimmed)) {
            url += `&postal_code=${encodeURIComponent(trimmed)}&country=IT`;
          } else {
            url += `&city=${encodeURIComponent(trimmed)}`;
          }
        }
      }
    }

    return this.http.get(url);
  }
}