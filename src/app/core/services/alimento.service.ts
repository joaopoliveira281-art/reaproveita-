import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Alimento } from '../models/operacional.model';

// Endereço provisório da API. Quando o backend estiver definido, troque só esta linha.
const API_URL = 'http://localhost:8080/api';

@Injectable({ providedIn: 'root' })
export class AlimentoService {
  private http = inject(HttpClient);
  private url = `${API_URL}/alimentos`;

  listar(): Observable<Alimento[]> {
    return this.http.get<Alimento[]>(this.url);
  }

  criar(alimento: Omit<Alimento, 'id'>): Observable<Alimento> {
    return this.http.post<Alimento>(this.url, alimento);
  }

  atualizar(id: number, alimento: Omit<Alimento, 'id'>): Observable<Alimento> {
    return this.http.put<Alimento>(`${this.url}/${id}`, alimento);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}