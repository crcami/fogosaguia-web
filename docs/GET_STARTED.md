# Guia de Inicialização (Get Started) - Frontend Web

Este documento descreve os passos necessários para configurar, instalar e executar o frontend do **Fogos Águia** localmente em sua máquina de desenvolvimento.

---

## Pré-requisitos

Certifique-se de ter instalado em sua máquina:

1. **Node.js** (versão 18.x ou superior recomendada, LTS).
2. **npm** (gerenciador de pacotes padrão do Node) ou **yarn**.
3. **API Backend rodando** (consulte a documentação do backend para inicializar o serviço na porta `8080`).

---

## Passo a Passo para Configuração Local

### Passo 1: Acessar a Pasta do Frontend
Abra o terminal na raiz do projeto e navegue até a pasta do frontend:
```bash
cd fogosaguia-web
```

### Passo 2: Instalar as Dependências
Execute o comando a seguir para instalar todos os pacotes necessários listados no `package.json`:
```bash
npm install
```
*(Ou `yarn install` se preferir).*

### Passo 3: Configurar as Variáveis de Ambiente
Crie um arquivo chamado `.env.local` na raiz da pasta `fogosaguia-web`. Este arquivo não é versionado por questões de segurança. Adicione as seguintes configurações de ambiente:

```env
# URL base para comunicação com a API REST backend
NEXT_PUBLIC_API_URL=http://localhost:8080

# URL de redirecionamento para o WhatsApp de vendas
NEXT_PUBLIC_WHATSAPP_PHONE=5511999999999
```

---

## Executando o Projeto

Você pode rodar a aplicação nos seguintes modos através de scripts do npm:

### 1. Modo de Desenvolvimento (Local)
Para iniciar o servidor local com hot-reload ativo (ideal para codificação):
```bash
npm run dev
```
Acesse o navegador no endereço: **[http://localhost:3000](http://localhost:3000)**.

### 2. Build de Produção
Para compilar e otimizar a aplicação para deploy em ambiente de produção:
```bash
npm run build
```
O Next.js criará uma pasta otimizada chamada `.next/` contendo os arquivos HTML estáticos, CSS minificado e bundles de JavaScript comprimidos.

### 3. Executar o Build de Produção Localmente
Após rodar o build, se quiser testar a performance e comportamento da aplicação exatamente como ela rodará em produção:
```bash
npm run start
```
A aplicação subirá na porta `3000`.

---

## Integração com o Backend

* A comunicação com a API backend configurada na porta `8080` ocorre de forma assíncrona.
* Certifique-se de que a API esteja ativa para que a vitrine de produtos renderize os itens salvos no banco de dados e para que a autenticação no painel `/admin` seja validada com sucesso.
