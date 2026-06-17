# Changelog

Todas as mudanças relevantes deste projeto são documentadas neste arquivo.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

---

## [Unreleased] — Refatoração Clean Code

### Added

- `app/config/env.ts` — centraliza `API_URL` (única fonte de verdade para a URL da API)
- `app/lib/httpClient.ts` — implementação única de `getToken`, `saveToken`, `removeToken` e `authenticatedFetch`; elimina duplicação entre `apiService.ts` e `authService.ts`
- `app/lib/errorHandler.ts` — função `getDeleteErrorMessage(error, entity)` e constante `INTEGRITY_ERROR_FRAGMENT`; elimina string mágica `'400 - Erro de integridade'` espalhada nas páginas
- `app/types/models.ts` — interfaces `Feira`, `Evento`, `Feirante` e `ApiResponse<T>` compartilhadas; elimina redefinições dispersas em 5+ arquivos
- `app/components/Toast.tsx` + hook `useToast` — feedback visual de erros e sucesso; substitui `alert()` nativo
- `app/components/ConfirmDialog.tsx` + hook `useConfirm` — diálogo de confirmação em React; substitui `window.confirm()` nativo
- `app/hooks/useFeiras.ts` — encapsula estado e operações CRUD de feiras (fetch, add, update, remove)
- `app/hooks/useEventos.ts` — encapsula estado e operações CRUD de eventos por feira
- `app/hooks/useFeirantes.ts` — encapsula estado e operações CRUD de feirantes
- `app/pages/aut/components/FeirasTable.tsx` — tabela de feiras extraída de `feiras/page.tsx`
- `app/pages/aut/components/EventosTable.tsx` — tabela de eventos extraída de `eventos/page.tsx`
- `app/pages/aut/components/FeirantesTable.tsx` — tabela de feirantes extraída de `feirantes/page.tsx`
- `app/pages/aut/components/FeiraSelector.tsx` — seletor de feira extraído de `eventos/page.tsx`
- `feiranteservice.ts`: funções `updateFeirante(id, data)` e `deleteFeirante(id)` que não existiam
- Suite de testes (`__tests__/`) com Jest + ts-jest + mocks; 4 arquivos, 22 casos, ~62% de cobertura de statements (focada nas camadas `lib/` e `eventoservice`)
- `.prettierrc` — configuração de formatação automática com Prettier
- `eslint-config-prettier` — integração ESLint + Prettier sem conflitos
- Scripts `format`, `format:check`, `test` e `test:coverage` em `package.json`
- **Git pre-commit hook** via Husky + lint-staged: roda `eslint --fix` e `prettier --write` automaticamente em todo arquivo `.ts`/`.tsx` antes de cada commit
- `REFATORACAO.md` — documentação detalhada do antes/depois de cada code smell

### Fixed

- `addEvento` em `eventoservice.ts` agora retorna o `id` real vindo da API em vez de `Date.now()`, corrigindo falhas ao excluir eventos logo após criá-los
- `handleEdit` e `handleDelete` de `FeirantesPage` implementados (estavam completamente vazios — botões visíveis sem funcionalidade)
- Resposta vazia (ex.: `DELETE` sem corpo) deixou de lançar erro `"Resposta não é JSON."` — `authenticatedFetch` retorna `null` nesses casos

### Changed

- `app/pages/aut/api/user/apiService.ts` reduzido a um re-export de `authenticatedFetch` de `httpClient`
- `app/hooks/authService.ts` refatorado para reutilizar `saveToken`, `getToken` e `removeToken` de `httpClient`; `logoutUser` passa a usar `removeToken()` em vez de manipular o cookie diretamente
- `app/api/user/api.ts` passou a importar `API_URL` de `config/env` e `Feira`/`Evento` de `types/models`
- `eventoservice.ts`, `feiranteservice.ts` e `feiraservice.ts` passaram a importar tipos de `types/models`
- `ModalAdicionarFeirante` ganhou suporte a modo edição (prop `feirante?`) e state unificado em um único objeto `form`
- Páginas `feiras/page.tsx`, `eventos/page.tsx` e `feirantes/page.tsx` refatoradas para usar hooks + subcomponentes; reduzidas de ~160 para ~70 linhas
- `.eslintrc.json` estendido com `prettier` e regra `no-console: warn`

### Removed

- Implementações duplicadas de `getToken` e declarações duplicadas de `API_URL`/`API_BASE_URL`
- Redefinições locais de `Feira`, `Evento` e `Feirante` em cada arquivo de página e serviço
- Botão "Selecionar Feira" com `onClick={() => console.log(...)}` em `eventos/page.tsx` (dead code)
- Chamadas a `alert()` e `window.confirm()` substituídas por componentes React reutilizáveis
- Blocos `try/catch + console.error` repetidos individualmente em cada serviço

---

[Unreleased]: https://github.com/pauloFrancisconi/cleancode-refactor-feiras/compare/original...main
