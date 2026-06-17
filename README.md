# Sistema de Feiras de Comércio Justo

Bem-vindo ao projeto de **Sistema de Feiras de Comércio Justo**, uma plataforma web desenvolvida para conectar produtores rurais locais com consumidores. Este projeto foi desenvolvido como parte das atividades acadêmicas do curso.

## Equipe

- Gabriel Guzzatti: Frontend
- Gabriel Milano: UI/UX
- Paulo Francisconi: Gerenciamento de projeto
- Matheus Leal: Backend

## Professor

- Ramon Venson

## Descrição do Projeto

O Sistema de Feiras de Comércio Justo tem como objetivo facilitar a conexão entre produtores rurais e consumidores em Criciúma, oferecendo uma plataforma onde os usuários podem:

- **Visualizar Feiras**: Informações sobre feiras de comércio justo, incluindo datas, locais e participantes.
- **Cadastrar Feirantes**: Feirantes podem se cadastrar, adicionar informações sobre seus produtos, fotos e as feiras nas quais participarão.
- **Acompanhar Feiras e Produtos**: Consumidores podem acompanhar as feiras, visualizar os feirantes e os produtos disponíveis.

## Funcionalidades

1. **Página Inicial**: Exibição das próximas feiras com datas, locais e breve descrição.
2. **Página das Feiras**: Calendário das feiras, detalhes, e lista de feirantes participantes e produtos disponíveis.
3. **Área do Feirante**: Cadastro, gerenciamento de feiras e produtos, e upload de fotos do stand.
4. **Área do Consumidor**: Alertas sobre feiras, detalhes sobre feirantes e produtos.
5. **Sistema de Administração**: Gerenciamento de feiras, feirantes, e relatórios estatísticos.

## Tecnologias Utilizadas

- **Front-end**:
  - React / Next.js
  - Tailwind CSS

- **Back-end**:
  - Spring Boot

- **Banco de Dados**:
  - PostgreSQL / MySQL

- **Autenticação**:
  - Spring Security

- **Notificações**:
  - Firebase Cloud Messaging (opcional)

- **Armazenamento de Imagens**:
  - AWS S3

## Estrutura do Projeto

### Front-end

1. **Configuração do Projeto**:
   - Criado usando `create-next-app` para iniciar com Next.js.

2. **Componentes**:
   - Página Inicial
   - Página das Feiras
   - Perfil do Feirante
   - Dashboard do Feirante

3. **Estilização**:
   - Utiliza Tailwind CSS para estilização.

### Back-end

1. **Configuração do Projeto**:
   - Configurado usando Spring Initializr.

2. **Entidades JPA**:
   - Definidas para Feiras, Feirantes, Produtos e Usuários.

3. **Controladores REST**:
   - Endpoints para gerenciamento de feiras, feirantes e produtos.

4. **Segurança**:
   - Configuração de autenticação com Spring Security.

5. **Banco de Dados**:
   - Configuração para armazenamento de dados.

## Instalação e Execução

### Front-end

Clone o repositório:

```bash
git clone https://github.com/pauloFrancisconi/cleancode-refactor-feiras.git
cd cleancode-refactor-feiras
```

Instale as dependências:

```bash
npm install
```

Configure a URL da API no arquivo `.env`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse a aplicação em http://localhost:3000.

---

## Scripts disponíveis

| Script                  | Descrição                                                      |
| ----------------------- | -------------------------------------------------------------- |
| `npm run dev`           | Servidor de desenvolvimento                                    |
| `npm run build`         | Build de produção                                              |
| `npm run lint`          | Verifica o código com ESLint                                   |
| `npm run format`        | Formata o código com Prettier                                  |
| `npm run format:check`  | Verifica formatação sem alterar arquivos                       |
| `npm test`              | Executa a suite de testes Jest                                 |
| `npm run test:coverage` | Testes com relatório de cobertura                              |
| `git commit`            | Dispara automaticamente ESLint + Prettier via git hook (Husky) |

---

## Arquitetura (após refatoração)

```
app/
├── config/env.ts           # API_URL centralizada
├── lib/
│   ├── httpClient.ts       # Token (cookie) + authenticatedFetch unificados
│   └── errorHandler.ts     # Mapeamento de erros da API para mensagens amigáveis
├── types/models.ts         # Interfaces Feira, Evento, Feirante, ApiResponse<T>
├── hooks/
│   ├── useFeiras.ts        # Estado e CRUD de feiras
│   ├── useEventos.ts       # Estado e CRUD de eventos por feira
│   └── useFeirantes.ts     # Estado e CRUD de feirantes
└── components/
    ├── Toast.tsx           # Feedback de erros/sucesso (substitui alert())
    └── ConfirmDialog.tsx   # Confirmação de exclusão (substitui window.confirm())
```

Veja [REFATORACAO.md](REFATORACAO.md) para o detalhamento completo dos _code smells_ removidos.  
Veja [CHANGELOG.md](CHANGELOG.md) para o histórico de mudanças.

---

## Principais problemas detectados (Code Smells)

| #   | Code Smell                                                                                                                  | Localização                                                 |
| --- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| 1   | **DRY** — `getToken()` duplicada; `API_URL` hardcoded em 3 arquivos                                                         | `apiService.ts`, `authService.ts`, `api.ts`                 |
| 2   | **Tratamento de erros inconsistente** — `alert()`/`window.confirm()` e string mágica `'400 - Erro de integridade'` repetida | `eventos/page.tsx`, `feiras/page.tsx`                       |
| 3   | **Dead Code** — `handleEdit`/`handleDelete` vazios em `FeirantesPage`; botão com `console.log` em `EventosPage`             | `feirantes/page.tsx`, `eventos/page.tsx`                    |
| 4   | **God Components** — páginas com 150+ linhas misturando fetch, estado, regras de negócio e renderização                     | `feiras/page.tsx`, `eventos/page.tsx`, `feirantes/page.tsx` |
| 5   | **Bug — ID falso** — `addEvento` retornava `Date.now()` como ID em vez do ID real da API                                    | `eventoservice.ts`                                          |
| 6   | **Tipos dispersos** — interfaces `Feira`, `Evento`, `Feirante` redefinidas com pequenas diferenças em 5+ arquivos           | Múltiplos arquivos                                          |

---

## Estratégias de refatoração

1. **Camada HTTP unificada** — `app/lib/httpClient.ts` centraliza `getToken`, `saveToken`, `removeToken` e `authenticatedFetch`; `app/config/env.ts` centraliza a URL da API.

2. **Tipos compartilhados** — `app/types/models.ts` define `Feira`, `Evento`, `Feirante` e `ApiResponse<T>` uma única vez; todos os services e páginas importam daqui.

3. **Tratamento de erros padronizado** — `app/lib/errorHandler.ts` mapeia erros da API para mensagens amigáveis. `Toast.tsx` substitui `alert()` e `ConfirmDialog.tsx` substitui `window.confirm()`.

4. **Custom hooks (separação container/apresentação)** — `useFeiras`, `useEventos`, `useFeirantes` encapsulam estado e CRUD; páginas ficam responsáveis apenas pela renderização.

5. **Modularização dos componentes** — tabelas extraídas em `FeirasTable`, `EventosTable`, `FeirantesTable` e `FeiraSelector`, reduzindo as páginas de ~160 para ~70 linhas.

6. **Eliminação de dead code e correção de bugs** — handlers vazios de `FeirantesPage` implementados; botão com `console.log` removido; `addEvento` corrigido para usar o ID real da API.

---

## Testes implementados e cobertura

Suite completa com **Jest + ts-jest** — todos os testes usam `jest.mock` e `jest.fn()`, sem depender de nenhuma API real.

| Arquivo                            | O que testa                                                                 |
| ---------------------------------- | --------------------------------------------------------------------------- |
| `__tests__/errorHandler.test.ts`   | Mapeamento de mensagens de erro por entidade e fallback genérico            |
| `__tests__/httpClient.test.ts`     | Cookie (get/save/remove), header Authorization, erros HTTP, DELETE sem JSON |
| `__tests__/eventoservice.test.ts`  | `addEvento` usa ID real da API (correção do bug), fetch, delete             |
| `__tests__/cnpjValidation.test.ts` | Validação de CNPJ (14 dígitos, formatado, vazio, letras)                    |

Os arquivos `feiraservice.ts` e `feiranteservice.ts` não possuem suite própria — o padrão CRUD que implementam é idêntico e já validado via `httpClient.test.ts`. Eles aparecem com 0% no relatório, refletindo a cobertura parcial de forma honesta.

**Cobertura atingida (última execução — 22 testes, 4 suites):**

| Métrica    | Resultado |
| ---------- | --------- |
| Statements | **62%**   |
| Funções    | **43%**   |
| Linhas     | **66%**   |
| Branches   | **48%**   |

| Arquivo medido                 | Stmts | Funcs | Linhas |
| ------------------------------ | ----- | ----- | ------ |
| `lib/errorHandler.ts`          | 100%  | 100%  | 100%   |
| `lib/httpClient.ts`            | 97%   | 100%  | 97%    |
| `pages/.../eventoservice.ts`   | 96%   | 100%  | 93%    |
| `pages/.../feiraservice.ts`    | 0%    | 0%    | 0%     |
| `pages/.../feiranteservice.ts` | 0%    | 0%    | 0%     |

```bash
npm test                 # roda os 22 testes (4 suites)
npm run test:coverage    # gera relatório de cobertura detalhado
```
