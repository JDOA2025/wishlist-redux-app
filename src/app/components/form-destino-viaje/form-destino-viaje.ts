import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-destino-viaje',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './form-destino-viaje.html'
})
export class FormDestinoViajeComponent {

  @Output() onItemAdded = new EventEmitter<any>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      url: ['', [Validators.required, this.urlValidator]]
    });
  }

  urlValidator(control: any) {
    if (!control.value) return null;

    if (!control.value.includes('http')) {
      return { invalidUrl: true };
    }

    return null;
  }

  agregar() {
    if (this.form.valid) {
      this.onItemAdded.emit(this.form.value);
      this.form.reset();
    }
  }
}