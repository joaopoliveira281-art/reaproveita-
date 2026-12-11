import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ConfiguracaoEstabelecimento } from '../models/operacional.model';

// Endereço provisório da API. Quando o backend estiver definido, troque só esta linha.
const API_URL = 'http://localhost:8080/api';

@Injectable({ providedIn: 'root' })
export class ConfiguracaoService {
  private http = inject(HttpClient);
  private url = `${API_URL}/estabelecimento/configuracoes`;

  // Busca as configurações atuais do estabelecimento
  obter(): Observable<ConfiguracaoEstabelecimento> {
    return this.http.get<ConfiguracaoEstabelecimento>(this.url);
  }

  // Salva as configurações alteradas
  salvar(config: ConfiguracaoEstabelecimento): Observable<ConfiguracaoEstabelecimento> {
    return this.http.put<ConfiguracaoEstabelecimento>(this.url, config);
  }
}