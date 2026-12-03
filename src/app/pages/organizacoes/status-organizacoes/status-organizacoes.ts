import { Component } from '@angular/core';

interface Organizacao {
  nome: string;
  status: 'Aprovada' | 'Pendente' | 'Recusada';
  itensDoados: number;
}

@Component({
  imports: [],
  selector: 'app-status-organizacoes',
  styleUrl: './status-organizacoes.css',
  templateUrl: './status-organizacoes.html',
})
export class StatusOrganizacoes {
  organizacoes: Organizacao[] = [
    { nome: 'Instituto Esperança', status: 'Aprovada', itensDoados: 120 },
    { nome: 'Casa do Bem', status: 'Pendente', itensDoados: 0 },
    { nome: 'Amigos da Escola', status: 'Aprovada', itensDoados: 75 },
    { nome: 'Projeto Renascer', status: 'Recusada', itensDoados: 0 },
  ];

  get totalAprovadas(): number {
    return this.organizacoes.filter(o => o.status === 'Aprovada').length;
  }

  get totalPendentes(): number {
    return this.organizacoes.filter(o => o.status === 'Pendente').length;
  }

  get totalItensDoados(): number {
    return this.organizacoes.reduce((soma, o) => soma + o.itensDoados, 0);
  }
}