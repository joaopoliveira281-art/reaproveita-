import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-cadastro-estabelecimento',
  styleUrl: './cadastro-estabelecimento.css',
  templateUrl: './cadastro-estabelecimento.html',
})
export class CadastroEstabelecimento {
  estabelecimento = {
    nome: '',
    cnpj: '',
    tipo: '',
    descricao: '',
    email: '',
    telefone: '',
    responsavel: '',
    cep: '',
    rua: '',
    numero: '',
    bairro: '',
    cidade: '',
    estado: '',
    complemento: '',
  };

  cadastrar() {
    console.log('Estabelecimento cadastrado:', this.estabelecimento);
  }
}