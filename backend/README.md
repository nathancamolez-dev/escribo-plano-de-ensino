# Gerador de Plano de Ensino

Este é o backend para o Gerador de Plano de Ensino, uma API construída com Fastify e TypeScript. Ele utiliza o Gemini-Flash para a geração de texto e o Supabase como banco de dados.

## Tecnologias Utilizadas

- **Framework:** [Fastify](https://www.fastify.io/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Geração de Texto:** [Google Gemini-Flash](https://deepmind.google/technologies/gemini/flash/)
- **Banco de Dados:** [Supabase](https://supabase.io/)
- **Validação de Schema:** [Zod](https://zod.dev/)
- **Executor de TypeScript:** [tsx](https://github.com/esbuild-kit/tsx)

## Como Rodar o Projeto

### Pré-requisitos

- Node.js (v18 ou superior)
- npm ou yarn

### Instalação

1. Clone o repositório:
   ```bash
   git clone <url-do-repositorio>
   ```
2. Navegue até o diretório do backend:
   ```bash
   cd backend
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```

### Configuração do Ambiente

1. Crie um arquivo `.env` na raiz do projeto, baseado no arquivo `.env.example` (se houver) ou adicione as seguintes variáveis:
   ```
   APP_URL=<url_do_frontend>
   SUPABASE_URL=<sua_url_supabase>
   SUPABASE_KEY=<sua_chave_supabase>
   GEMINI_API_KEY=<sua_chave_api_gemini>
   ```

### Rodando a Aplicação

Para iniciar o servidor em modo de desenvolvimento, execute o seguinte comando:

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3333`.

## Documentação da API

A documentação da API está disponível através do Swagger UI. Com o servidor rodando, acesse a seguinte URL no seu navegador:

[http://localhost:3333/docs](http://localhost:3333/docs)
