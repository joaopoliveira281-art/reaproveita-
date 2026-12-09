import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Categoria } from '../models/operacional.model';

// Endereço provisório da API. Quando o backend estiver definido, troque só esta linha.
const API_URL = 'http://localhost:8080/api';

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private http = inject(HttpClient);
  private url = `${API_URL}/categorias`;

  // Busca todas as categorias
  listar(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.url);
  }

  // Cria uma categoria nova (ainda não tem id, quem cria o id é a API)
  criar(categoria: Omit<Categoria, 'id'>): Observable<Categoria> {
    return this.http.post<Categoria>(this.url, categoria);
  }

  // Atualiza uma categoria que já existe
  atualizar(id: number, categoria: Omit<Categoria, 'id'>): Observable<Categoria> {
    return this.http.put<Categoria>(`${this.url}/${id}`, categoria);
  }

  // Exclui uma categoria
  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}