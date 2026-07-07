# Guia de Testes (Testing Guide) - Frontend Web

Este documento descreve a estratégia de testes do frontend **fogosaguia-web**, as ferramentas recomendadas para o ecossistema React/Next.js e as instruções para rodar os testes.

---

## 🧪 Estratégia e Tecnologias de Teste

Para garantir a qualidade da interface e da lógica de negócio do cliente, adotamos três camadas de teste:

* **Jest + React Testing Library (RTL):** Para testes unitários de funções utilitárias/hooks e testes de integração de componentes visuais individuais (ex: verificar se o card de produto renderiza os preços e o botão do WhatsApp).
* **Playwright (ou Cypress):** Para testes de ponta a ponta (E2E) simulando a jornada completa do usuário no navegador (ex: fluxo de login do admin, criação de produto, e verificação se o produto aparece no catálogo público).
* **MSW (Mock Service Worker):** Utilizado para interceptar chamadas HTTP no nível de rede durante os testes, permitindo simular respostas da API de forma fidedigna.

---

## 🏃 Como Executar os Testes

Os scripts a seguir devem ser executados no terminal a partir da pasta `fogosaguia-web`:

### 1. Executar Testes Unitários e de Componentes (Jest)
```bash
npm run test
```
Para rodar os testes em modo assistido (*watch mode*), que reexecuta os testes automaticamente quando algum arquivo é alterado:
```bash
npm run test:watch
```

### 2. Verificar Cobertura de Testes
Para gerar o relatório completo indicando a porcentagem de linhas, funções e branches testados no projeto:
```bash
npm run test:coverage
```

### 3. Executar Testes E2E (Playwright)
Certifique-se de que o servidor de desenvolvimento esteja rodando (`npm run dev`) ou que o build de produção esteja ativo, e execute:
```bash
npm run test:e2e
```

---

## 📁 Estrutura de Testes Sugerida

Os arquivos de teste devem acompanhar o código nas pastas correspondentes utilizando a extensão `.test.tsx` ou `.spec.tsx`:

### 1. Testes de Componentes Visuais (Presenter/UI)
* **Local:** Junto do componente. Exemplo: `src/components/ui/Button.test.tsx`.
* **Escopo:** Garantir que o comportamento do componente responde a eventos de clique, hover e propriedades visuais.

### 2. Testes de Hooks Customizados (Business Logic)
* **Local:** Junto ao hook. Exemplo: `src/features/products/hooks/useProductSearch.test.ts`.
* **Escopo:** Validar a lógica de debounce, filtragem local e interação com os serviços de forma isolada usando `renderHook`.

### 3. Testes E2E de Fluxo Completo
* **Local:** Na pasta raiz `tests/e2e/`.
* **Escopo:** Simular cenários reais como:
  * O Administrador acessa `/admin/login`, insere credenciais incorretas e visualiza mensagem de erro.
  * O Administrador realiza login com sucesso, é redirecionado ao dashboard, cadastra um produto e valida se o produto aparece na listagem pública.
