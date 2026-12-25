import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Rescate, RescateService } from '../../services/rescate';

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class Lista {
  @Input() rescates: Rescate[] = [];
  @Output() cambioRealizado = new EventEmitter<void>();

  constructor(private rescateService: RescateService) {}

  adoptar(id?: string) {
    if (!id) return;
    this.rescateService.actualizarEstado(id, 'Adoptado').subscribe(() => {
      this.cambioRealizado.emit();
    });
  }

  eliminar(id?: string) {
    if (!id) return;
    if (confirm('¿Seguro que deseas eliminar este registro?')) {
      this.rescateService.eliminarRescate(id).subscribe(() => {
        this.cambioRealizado.emit();
      });
    }
  }
}
