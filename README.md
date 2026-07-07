# Fogos Águia - Frontend Web (`fogosaguia-web`)

Este módulo contém o frontend da plataforma **Fogos Águia**, uma aplicação web moderna desenvolvida com **Next.js 14+ (App Router)** e **TypeScript**. Ela engloba tanto a vitrine pública de produtos (catálogo e detalhes) quanto o painel administrativo de controle do lojista.

---

## Documentação Técnica

Para evitar duplicidade de informações e manter a documentação sempre organizada e modular, os detalhes técnicos foram separados nos seguintes documentos:

1. **[Arquitetura do Sistema (ARCHITECTURE.md)](docs/ARCHITECTURE.md)**
   * Estrutura física de diretórios baseada em recursos (`features/`).
   * Estratégia de renderização híbrida (SSR para o catálogo público e CSR para o painel privado).
   * Mapa de navegação e fluxos de tela.
   * Modelo de segurança e proteção de rotas `/admin/*` via Middleware do Next.js.
   * Comunicação centralizada com a API Backend.

2. **[Padrões de Projeto (DESIGN_PATTERNS.md)](docs/DESIGN_PATTERNS.md)**
   * Separação de responsabilidades utilizando o padrão *Container-Presenter*.
   * Encapsulamento de regras de negócios em *Custom Hooks* por feature.
   * Gerenciamento de estado global da sessão com *Zustand*.
   * Validação declarativa de formulários com *Zod* e *React Hook Form*.
   * Estilização isolada com *CSS Modules* e *Design Tokens* globais.
   * Padrão de camada de serviços (*Service Layer*) para chamadas HTTP.
   * Padrões de experiência de usuário (UX) como *Skeleton Screens* e sincronização de filtros via URL State.

3. **[Guia de Inicialização (GET_STARTED.md)](docs/GET_STARTED.md)**
   * Pré-requisitos para execução.
   * Instalação de dependências e configuração de variáveis de ambiente (`.env.local`).
   * Comandos para execução em modo de desenvolvimento, build e produção.

4. **[Guia de Testes (TESTING.md)](docs/TESTING.md)**
   * Estrutura e ferramentas de teste adotadas.
   * Como rodar testes unitários e de integração no frontend.

---

## Tecnologias Principais

* **Framework:** Next.js 14+ (App Router)
* **Linguagem:** TypeScript
* **Estilização:** Vanilla CSS + CSS Modules
* **Estado:** Zustand + React Context
* **Formulários:** React Hook Form + Zod
* **Chamadas API:** Axios / Fetch API
