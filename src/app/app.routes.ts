import { Routes } from '@angular/router';
import { ListaDestinosComponent } from './components/lista-destinos/lista-destinos'
import { DestinoDetalle } from './components/destino-detalle/destino-detalle';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: ListaDestinosComponent },
  { path: 'destino', component: DestinoDetalle }
];