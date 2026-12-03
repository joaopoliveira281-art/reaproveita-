import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-cadastro-instituicao',
  styleUrl: './cadastro-instituicao.css',
  templateUrl: './cadastro-instituicao.html',
})
export class CadastroInstituicao {
  instituicao = {
    nome: '',
    cnpj: '',
    tipo: '',
    email: '',
    telefone: '',
    responsavel: '',
    cep: '',
    rua: '',
    numero: '',
    bairro: '',
    cidade: '',
    estado: '',
  };

  cadastrar() {
    console.log('Instituição cadastrada:', this.instituicao);
  }
}