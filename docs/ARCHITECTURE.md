# Arquitetura do Sistema - Frontend Web (`fogosaguia-web`)

Este documento detalha a arquitetura técnica do frontend web do projeto **Fogos Aguia**, desenvolvido utilizando **Next.js 14+** com **TypeScript**. O principal objetivo e prover uma interface de alto desempenho, otimizada para SEO na vitrine publica, e altamente interativa no painel administrativo.

---

## 1. Visao Geral do Sistema

O frontend e a camada de apresentacao do sistema, responsavel por duas experiencias distintas:

* **Vitrine Publica:** Interface de catalogo de produtos otimizada para SEO e acessivel a qualquer visitante.
* **Painel Administrativo:** SPA (Single Page Application) privada para o lojista gerenciar o catalogo.

```mermaid
graph TD
    Visitor["Visitante / Cliente"] -->|HTTPS| PublicPages["Vitrine Publica - SSR/SSG"]
    Admin[Administrador] -->|HTTPS + JWT| AdminPanel["Painel Admin - CSR/SPA"]
    PublicPages -->|HTTPS / JSON| API["API Backend Spring Boot"]
    AdminPanel -->|"HTTPS / JSON + JWT"| API
```

---

## 2. Arquitetura Baseada em Recursos (Feature-Based Architecture)

O frontend adota uma **Arquitetura Baseada em Recursos (Feature-Based Architecture)**, onde o codigo e organizado por dominios de negocio. Essa abordagem maximiza o reuso de codigo, facilita a manutencao e permite que cada feature evolua de forma independente.

### Estrutura de Diretorios

```text
fogosaguia-web/
├── src/
│   ├── app/                          # Estrutura de roteamento do Next.js App Router
│   │   ├── (public)/                 # Grupo de rotas publicas (sem auth)
│   │   │   ├── page.tsx              # Pagina Inicial (Showcase)
│   │   │   ├── catalogo/             # Pagina de Catalogo com filtros
│   │   │   │   └── page.tsx
│   │   │   └── produto/[id]/         # Pagina de Detalhes do Produto
│   │   │       └── page.tsx
│   │   ├── admin/                    # Grupo de rotas privadas (auth obrigatoria)
│   │   │   ├── login/                # Pagina de Login do Administrador
│   │   │   │   └── page.tsx
│   │   │   ├── recuperar-senha/      # Pagina de Recuperacao de Senha
│   │   │   │   └── page.tsx
│   │   │   ├── reset-password/       # Pagina de Redefinicao de Senha (via Token)
│   │   │   │   └── page.tsx
│   │   │   ├── dashboard/            # Painel de Gestao de Produtos
│   │   │   │   └── page.tsx
│   │   │   └── produto/              # Formulario de Criacao e Edicao de Produto
│   │   │       ├── novo/page.tsx
│   │   │       └── [id]/editar/page.tsx
│   │   ├── layout.tsx                # Layout raiz global (fontes, providers)
│   │   └── not-found.tsx             # Pagina 404 customizada
│   │
│   ├── components/                   # Componentes globais reutilizaveis
│   │   ├── ui/                       # Primitivos de UI (Button, Input, Badge, Modal)
│   │   ├── layout/                   # Estrutura de pagina (Header, Footer, Sidebar)
│   │   └── feedback/                 # Estados de UI (Skeleton, ErrorMessage, Toast)
│   │
│   ├── features/                     # Modulos especificos de dominio de negocio
│   │   ├── auth/                     # Feature de Autenticacao
│   │   │   ├── components/           # LoginForm, ForgotPasswordForm, ResetPasswordForm
│   │   │   ├── hooks/                # useAuth, useSession
│   │   │   └── services/             # authService.ts
│   │   ├── products/                 # Feature de Produtos
│   │   │   ├── components/           # ProductCard, ProductGrid, ProductForm, ImageUploader
│   │   │   ├── hooks/                # useProductSearch, useProductMutations
│   │   │   └── services/             # productService.ts
│   │   └── categories/               # Feature de Categorias
│   │       ├── components/           # CategoryFilter, CategoryBadge
│   │       ├── hooks/                # useCategories
│   │       └── services/             # categoryService.ts
│   │
│   ├── hooks/                        # Hooks globais reutilizaveis
│   │   ├── useDebounce.ts            # Atraso em buscas por digitacao
│   │   └── useMediaQuery.ts          # Deteccao de breakpoints responsivos
│   │
│   ├── services/                     # Camada de comunicacao com a API
│   │   └── api.ts                    # Instancia configurada do fetch/axios com interceptors
│   │
│   ├── store/                        # Gerenciamento de estado global (Zustand)
│   │   └── authStore.ts              # Estado de sessao do administrador (token, usuario)
│   │
│   ├── styles/                       # Sistema de design global
│   │   ├── globals.css               # CSS Reset e estilos base
│   │   └── tokens.css                # Variaveis CSS de design tokens
│   │
│   ├── types/                        # Definicoes globais de TypeScript
│   │   ├── product.types.ts
│   │   ├── category.types.ts
│   │   └── auth.types.ts
│   │
│   └── middleware.ts                 # Middleware para protecao de rotas /admin/*
│
├── public/                           # Arquivos estaticos publicos (favicon, imagens)
├── .env.local                        # Variaveis de ambiente locais (nao versionado)
├── next.config.ts                    # Configuracao do Next.js
├── tsconfig.json                     # Configuracao do TypeScript
└── package.json                      # Dependencias e scripts do projeto
```

---

## 3. Estrategia de Renderizacao Hibrida

O Next.js 14+ com App Router permite mesclar estrategias de renderizacao por rota, otimizando cada area do sistema para o seu caso de uso.

| Rota | Estrategia | Motivo |
|---|---|---|
| `/` Pagina Inicial | **SSR** | Dados dinamicos de promocoes, indexavel pelo Google |
| `/catalogo` | **SSR** | Filtros nos Query Params, resultados indexaveis |
| `/produto/[id]` | **SSR** | Dados do produto devem aparecer no Google |
| `/admin/*` | **CSR** | Area privada; prioriza experiencia SPA, sem necessidade de SEO |
| Categorias no Header | **SSG** | Lista estavavel, pode ser cacheada no build |

---

## 4. Mapa de Navegacao e Fluxo de Telas

```mermaid
stateDiagram-v2
    [*] --> Inicial : Acessa o site
    Inicial --> Busca : Clica em categoria ou pesquisa
    Busca --> Inicial : Volta / Limpa busca
    Busca --> Detalhes : Clica em um produto
    Inicial --> Detalhes : Clica em destaque/promocao
    Detalhes --> Busca : Clica na categoria do produto

    [*] --> AdminLogin : Acessa /admin
    AdminLogin --> RecuperarSenha : Esqueci minha senha
    RecuperarSenha --> AdminLogin : Apos envio do e-mail
    AdminLogin --> AdminDashboard : Login bem-sucedido
    AdminDashboard --> AdminProductForm : Novo / Editar Produto
    AdminProductForm --> AdminDashboard : Salvar / Cancelar
```

---

## 5. Seguranca e Protecao de Rotas

A protecao das rotas administrativas ocorre em duas camadas complementares:

### Camada 1: Middleware do Next.js (Servidor)

O arquivo `src/middleware.ts` intercepta todas as requisicoes para o grupo `/admin/*` **antes** de renderizar qualquer pagina. Verifica a presenca e validade do token JWT no cookie de sessao. Se invalido ou ausente, o usuario e redirecionado para `/admin/login`.

```text
Requisicao para /admin/dashboard
        |
middleware.ts verifica o cookie 'jwt_token'
        |
  [Token Valido]  -----  [Token Invalido / Ausente]
        |                         |
Continua a              Redireciona para /admin/login
renderizacao
```

### Camada 2: Store de Autenticacao (Cliente)

O `authStore.ts` (Zustand) gerencia o estado de sessao no lado cliente, garantindo que os componentes da area administrativa apenas sejam montados quando o estado autenticado estiver confirmado.

---

## 6. Comunicacao com a API Backend

Toda a comunicacao com a API e centralizada no arquivo `src/services/api.ts`. Ele configura uma instancia unica com a URL base da API e intercepta automaticamente todas as requisicoes para injetar o cabecalho `Authorization: Bearer <TOKEN>` nas chamadas autenticadas.

```mermaid
sequenceDiagram
    participant Component as Componente React
    participant Hook as "Custom Hook (ex: useProductSearch)"
    participant Service as productService.ts
    participant API as "api.ts (Interceptor)"
    participant Backend as "API Backend (Spring Boot)"

    Component->>Hook: Chama com parametros de busca
    Hook->>Service: Invoca funcao do servico
    Service->>API: Executa fetch/axios
    API->>API: Injeta headers Authorization e Content-Type
    API->>Backend: Requisicao HTTPS
    Backend-->>API: JSON Response
    API-->>Service: Dados tipados TypeScript
    Service-->>Hook: Retorna dados
    Hook-->>Component: Re-renderiza com novos dados
```
