import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Rescate, RescateService } from '../../services/rescate';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})
export class Formulario {
  @Output() rescateCreado = new EventEmitter<void>();

  nuevoRescate: Rescate = {
    nombre: '',
    correo: '',
    tipo: 'canino',
    fecha: '',
    descripcion: '',
  };

  constructor(private rescateService: RescateService) {}

  enviarFormulario() {
    this.rescateService.crearRescate(this.nuevoRescate).subscribe({
      next: () => {
        alert('¡Rescate reportado con éxito!');
        this.nuevoRescate = { nombre: '', correo: '', tipo: 'canino', fecha: '', descripcion: '' };
        this.rescateCreado.emit();
      },
      error: (err) => console.error('Error al reportar:', err),
    });
  }
}
