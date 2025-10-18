# Escribo - Gerador de Planos de Aula 📝

Bem-vindo ao Escribo! Este projeto foi criado para facilitar a vida de um educador, automatizando a criação de um plano de aula personalizado com o poder da inteligência artificial.

##  Sobre o Projeto

O Escribo é uma aplicação web completa, dividida em duas partes principais:

-   **`frontend`**: Uma interface moderna e intuitiva construída com Next.js, onde o usuário pode inserir o tema e os requisitos para gerar um novo plano de aula.
-   **`backend`**: Uma API robusta em Node.js com Fastify, responsável por processar as solicitações, se comunicar com a API do Google Gemini para gerar o conteúdo e gerenciar os dados.

##  Tecnologias Utilizadas

Este projeto utiliza tecnologias de ponta para garantir uma experiência de desenvolvimento e uso excepcionais.

| Frontend | Backend |
| :--- | :--- |
| [Next.js](https://nextjs.org/) | [Node.js](https://nodejs.org/en) |
| [React](https://react.dev/) | [Fastify](https://fastify.dev/) |
| [TypeScript](https://www.typescriptlang.org/) | [TypeScript](https://www.typescriptlang.org/) |
| [Tailwind CSS](https://tailwindcss.com/) | [Zod](https://zod.dev/) |
| [Shadcn/ui](https://ui.shadcn.com/) | [Swagger](https://swagger.io/) |
| | [Google Gemini](https://gemini.google.com/) |
| | [Supabase](https://supabase.io/) |

##  Como Começar

Cada parte da aplicação (`frontend` e `backend`) possui seu próprio `README.md` com um guia detalhado de instalação e execução.

-   **Para o Frontend:** Navegue até a pasta `frontend` e siga as instruções em seu [README.md](./frontend/README.md).
-   **Para o Backend:** Navegue até a pasta `backend` e siga as instruções em seu [README.md](./backend/README.md).

##  Decisão de Arquitetura e Desafio

A escolha das tecnologias foi pensada para otimizar a produtividade e a performance:

-   **Next.js (Frontend):** Optei pelo Next.js por sua excelente experiência de desenvolvimento, renderização otimizada (SSR/SSG) e ecossistema robusto, que facilitam a criação de interfaces ricas e performáticas.
-   **Fastify (Backend):** No backend, o Fastify foi escolhido por seu alto desempenho e baixo overhead. A integração nativa com Zod para validação de esquemas e a geração automática de documentação com Swagger agilizam o desenvolvimento e garantem a clareza da API.

A escolha do Gemini-flash como modelo de geração foi motivada pela sua eficiência em criação de respostas. Por ser um modelo que utliza a técnica de processo de pensamento ele consegue formular melhores respostas em um tempo menor.

O principal desafio técnico foi a integração com a API do Gemini, especificamente em como estruturar e processar os dados recebidos para formatá-los de maneira coesa e útil no plano de aula final. A escolha do modelo mais adequado e a manipulação das informações geradas foram pontos-chave superados durante o desenvolvimento.


