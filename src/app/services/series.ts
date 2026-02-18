
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SeriesService {
  // Inyectamos HttpClient para poder hacer peticiones 
  private http = inject(HttpClient);
  private url = 'https://peticiones.online/api/series';

  // Método para obtener todas las series (GET) 
  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.url);
  }

  // Método para crear una serie (POST)
  create(serie: any): Observable<any> {
    return this.http.post<any>(this.url, serie);
  }
}
