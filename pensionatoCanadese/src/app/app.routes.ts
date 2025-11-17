import { Routes } from '@angular/router';
import { Pagina1 } from './pagina1/pagina1';

export const routes: Routes = [
    {path: '', redirectTo: 'pagina1', pathMatch: 'full'},
    {path: 'pagina1', component: Pagina1},
  { path: '**', redirectTo: 'pagina1' },
];
