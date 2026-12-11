import { Routes } from '@angular/router';

export const routes: Routes = [

  // Página inicial
  {
    path: 'home',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.HomeComponent)
  },

  // Login
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },

  // Cadastro
  {
    path: 'cadastro',
    loadComponent: () =>
      import('./pages/auth/login/cadastro/cadastro')
        .then(m => m.Cadastro)
  },

  // Confirmar e-mail
  {
    path: 'confirmar-email',
    loadComponent: () =>
      import('./pages/confirmar-email/confirmar-email')
        .then(m => m.ConfirmarEmail)
  },

  // Selecionar contexto
  {
    path: 'selecionar-contexto',
    loadComponent: () =>
      import('./pages/organizacoes/selecionar-contexto/selecionar-contexto')
        .then(m => m.SelecionarContextoComponent)
  },

  // Instituição
  {
    path: 'instituicao',
    loadComponent: () =>
      import('./pages/instituicao/instituicao')
        .then(m => m.Instituicao)
  },

  // Administração
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin')
        .then(m => m.Admin)
  },

  // Status das organizações
  {
    path: 'status-organizacoes',
    loadComponent: () =>
      import('./pages/organizacoes/status-organizacoes/status-organizacoes')
        .then(m => m.StatusOrganizacoes)
  },

  {
    path: 'organizacoes/listar-estabelecimentos',
    loadComponent: () =>
      import('./pages/organizacoes/listar-estabelecimentos/listar-estabelecimentos')
        .then(m => m.ListarEstabelecimentos)
  },

  {
    path: 'organizacoes/cadastro-estabelecimento',
    loadComponent: () =>
      import('./pages/organizacoes/cadastro-estabelecimento/cadastro-estabelecimento')
        .then(m => m.CadastroEstabelecimento)
  },

  // ===== Módulo Operacional (Integrante 2) =====

  // Painel do funcionário (tela inicial do funcionário)
  {
    path: 'operacional',
    loadComponent: () =>
      import('./pages/operacional/painel-funcionario/painel-funcionario')
        .then(m => m.PainelFuncionario)
  },

  // Painel do gestor (tela inicial do gestor)
  {
    path: 'operacional/gestor',
    loadComponent: () =>
      import('./pages/operacional/painel-gestor/painel-gestor')
        .then(m => m.PainelGestor)
  },

  // Categorias
  {
    path: 'operacional/categorias',
    loadComponent: () =>
      import('./pages/operacional/categorias/categorias')
        .then(m => m.Categorias)
  },

  // Alimentos
  {
    path: 'operacional/alimentos',
    loadComponent: () =>
      import('./pages/operacional/alimentos/alimentos')
        .then(m => m.Alimentos)
  },

  // Produção
  {
    path: 'operacional/producao',
    loadComponent: () =>
      import('./pages/operacional/producao/producao')
        .then(m => m.Producao)
  },

  // Vendas
  {
    path: 'operacional/vendas',
    loadComponent: () =>
      import('./pages/operacional/vendas/vendas')
        .then(m => m.Vendas)
  },

  // Sobras
  {
    path: 'operacional/sobras',
    loadComponent: () =>
      import('./pages/operacional/sobras/sobras')
        .then(m => m.Sobras)
  },

  // Descartes
  {
    path: 'operacional/descartes',
    loadComponent: () =>
      import('./pages/operacional/descartes/descartes')
        .then(m => m.Descartes)
  },

  // Funcionários
  {
    path: 'operacional/funcionarios',
    loadComponent: () =>
      import('./pages/operacional/funcionarios/funcionarios')
        .then(m => m.Funcionarios)
  },

  // Convites
  {
    path: 'operacional/convites',
    loadComponent: () =>
      import('./pages/operacional/convites/convites')
        .then(m => m.Convites)
  },

  // Configurações do estabelecimento
  {
    path: 'operacional/configuracoes',
    loadComponent: () =>
      import('./pages/operacional/configuracoes/configuracoes')
        .then(m => m.Configuracoes)
  },
];