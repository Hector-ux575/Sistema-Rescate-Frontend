import { Component, OnInit } from '@angular/core';
import { Rescate, RescateService } from '../../services/rescate';
import { Formulario } from '../formulario/formulario';
import { Lista } from '../lista/lista';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [Formulario, Lista],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  rescates: Rescate[] = [];

  constructor(private rescateService: RescateService) {}

  ngOnInit(): void {
    this.cargarRescates();
  }

  cargarRescates() {
    this.rescateService.getRescates().subscribe({
      next: (datos) => (this.rescates = datos),
      error: (err) => console.error('Error al cargar:', err),
    });
  }

  get totalRescates(): number {
    return this.rescates.length;
  }

  get adoptados(): number {
    return this.rescates.filter((r) => r.estado === 'Adoptado').length;
  }

  get enEvaluacion(): number {
    return this.rescates.filter((r) => r.estado !== 'Adoptado').length;
  }
}
