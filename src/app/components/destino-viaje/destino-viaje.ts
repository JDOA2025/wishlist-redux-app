import { Component, Input, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-destino-viaje',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './destino-viaje.html'
})
export class DestinoViajeComponent {

  @Input() destino: any;

  @HostBinding('class') cssClass = 'card p-3 mb-3';

  voteUp() {
    this.destino.votes = (this.destino.votes || 0) + 1;
  }

  voteDown() {
    this.destino.votes = (this.destino.votes || 0) - 1;
  }
}