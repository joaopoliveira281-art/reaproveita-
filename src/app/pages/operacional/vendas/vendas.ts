import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Alimento, RegistroVenda } from '../../../core/models/operacional.model';
import { AlimentoService } from '../../../core/services/alimento.service';
import { VendaService } from '../../../core/services/venda.service';

@Component({
  selector: 'app-vendas',
  imports: [ReactiveFormsModule],
  templateUrl: './vendas.html',
  styleUrl: './vendas.css',
})
export class Vendas implements OnInit {
  private fb = inject(FormBuilder);
  private vendaService = inject(VendaService);
  private alimentoService = inject(AlimentoService);

  registros = signal<RegistroVenda[]>([]);
  alimentos = signal<Alimento[]>([]);
  carregando = signal(false);
  erro = signal('');
  editandoId = signal<number | null>(null);

  // Data de hoje no formato AAAA-MM-DD, no horário do seu computador
  private hoje(): string {
    const d = new Date();
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const dia = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mes}-${dia}`;
  }

  form = this.fb.nonNullable.group({
    alimentoId: [0, [Validators.min(1)]],
    quantidade: [0, [Validators.required, Validators.min(0.01)]],
    data: [this.hoje(), [Validators.required]],
  });

  // Acompanha o que a pessoa digita no formulário
  private valoresForm = toSignal(this.form.valueChanges, {
    initialValue: this.form.getRawValue(),
  });

  // Valor total = preço do alimento escolhido x quantidade
  valorCalculado = computed(() => {
    const v = this.valoresForm();
    const alimento = this.alimentos().find((a) => a.id === v.alimentoId);
    if (!alimento || !v.quantidade) {
      return 0;
    }
    return alimento.precoUnitario * v.quantidade;
  });

  ngOnInit(): void {
    this.carregarAlimentos();
    this.carregar();
  }

  carregarAlimentos(): void {
    this.alimentoService.listar().subscribe({
      next: (lista) => this.alimentos.set(lista),
      error: () => this.erro.set('Não foi possível carregar os alimentos.'),
    });
  }

  carregar(): void {
    this.carregando.set(true);
    this.erro.set('');
    this.vendaService.listar().subscribe({
      next: (lista) => {
        this.registros.set(lista);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set('Não foi possível carregar as vendas.');
        this.carregando.set(false);
      },
    });
  }

  nomeAlimento(id: number): string {
    return this.alimentos().find((a) => a.id === id)?.nome ?? '-';
  }

  unidadeAlimento(id: number): string {
    return this.alimentos().find((a) => a.id === id)?.unidadeMedida ?? '';
  }

  salvar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Junta os dados do formulário com o valor total calculado
    const dados = { ...this.form.getRawValue(), valorTotal: this.valorCalculado() };
    const id = this.editandoId();

    const chamada = id === null
      ? this.vendaService.criar(dados)
      : this.vendaService.atualizar(id, dados);

    chamada.subscribe({
      next: () => {
        this.cancelarEdicao();
        this.carregar();
      },
      error: () => this.erro.set('Não foi possível salvar a venda.'),
    });
  }

  editar(registro: RegistroVenda): void {
    this.editandoId.set(registro.id);
    this.form.setValue({
      alimentoId: registro.alimentoId,
      quantidade: registro.quantidade,
      data: registro.data,
    });
  }

  cancelarEdicao(): void {
    this.editandoId.set(null);
    this.form.reset({ alimentoId: 0, quantidade: 0, data: this.hoje() });
  }

  excluir(registro: RegistroVenda): void {
    if (!confirm('Excluir esta venda?')) {
      return;
    }
    this.vendaService.excluir(registro.id).subscribe({
      next: () => this.carregar(),
      error: () => this.erro.set('Não foi possível excluir a venda.'),
    });
  }
}