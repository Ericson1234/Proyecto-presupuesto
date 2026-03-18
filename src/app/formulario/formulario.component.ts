import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EgresoService } from '../egreso/egreso.service';
import { IngresoService } from '../ingreso/ingreso.service';
import { Ingreso } from '../ingreso/ingreso.model';
import { Egreso } from '../egreso/egreso.model';

@Component({
  selector: 'app-formulario',
  imports: [CommonModule, FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css',
})
export class FormularioComponent {
  tipo: string = 'ingresoOperacion';
  //Definimos los input del formulario
  descripcionInput: string | null = null;
  valorInput: number | null = null;

  constructor(private ingresoService: IngresoService, private egresoService: EgresoService) { }

  tipoOperacion(evento: Event) {
    const elementoSelect = evento.target as HTMLSelectElement;
    this.tipo = elementoSelect.value;
  }

  agregarValor() {
    if (this.descripcionInput !== null && this.valorInput !== null) {
      if (this.tipo === 'ingresoOperacion') {
        this.ingresoService.ingresos.push(
          new Ingreso(this.descripcionInput, this.valorInput)
        );
      }
      else {
        this.egresoService.egresos.push(
          new Egreso(this.descripcionInput, this.valorInput)
        );
      }
    }
    else {
      console.log('Introdcue valores en descripción y valor válido.');
    }
    //Limpiamos el formulario
    this.descripcionInput = null;
    this.valorInput = null;
  }
}