import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Rescate {
  _id?: string;
  nombre: string;
  correo: string;
  tipo: string;
  fecha: string;
  descripcion: string;
  estado?: string;
}

@Injectable({
  providedIn: 'root',
})
export class RescateService {
  private apiUrl = 'https://sistema-rescate-api.onrender.com/api/rescates';

  constructor(private http: HttpClient) {}

  getRescates(): Observable<Rescate[]> {
    return this.http.get<Rescate[]>(this.apiUrl);
  }

  crearRescate(rescate: Rescate): Observable<Rescate> {
    return this.http.post<Rescate>(this.apiUrl, rescate);
  }

  actualizarEstado(id: string, estado: string): Observable<Rescate> {
    return this.http.put<Rescate>(`${this.apiUrl}/${id}`, { estado });
  }

  eliminarRescate(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
