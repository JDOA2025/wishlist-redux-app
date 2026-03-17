import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormDestinoViajeComponent } from '../form-destino-viaje/form-destino-viaje';
import { DestinoViajeComponent } from '../destino-viaje/destino-viaje';


@Component({
  selector: 'app-lista-destinos',
  standalone: true,
  imports: [
    CommonModule,
    FormDestinoViajeComponent,
    DestinoViajeComponent 
  ],
  templateUrl: './lista-destinos.html'
})
export class ListaDestinosComponent {

  destinos: any[] = [];

  agregarDestino(destino: any) {
    this.destinos.push(destino);
  }
}