# Explorador de Personagens — TanStack Query + Axios

Explorador de personagens que consome a **API pública real** do [Rick and Morty](https://rickandmortyapi.com/) (não é dado mockado), usando **Axios** para as requisições HTTP e **TanStack Query** para cache, paginação e estados de carregamento/erro.

## Como funciona

- **`rickAndMorty.ts`** cria uma instância do Axios com `baseURL` fixa e uma função `fetchCharacters(page, name)` que monta a query string (`?page=1&name=rick`).
- **`useQuery`** (TanStack Query) recebe uma `queryKey: ['characters', page, debouncedSearch]` — sempre que `page` ou `debouncedSearch` mudam, uma key diferente é gerada e o TanStack Query decide sozinho se busca dados novos ou reaproveita algo já em cache (por padrão, o resultado de uma busca já feita fica em cache por 5 minutos).
- **`placeholderData: keepPreviousData`** mantém a página anterior visível (com leve opacidade) enquanto a próxima página carrega, evitando a tela "piscar" para um estado vazio a cada nova busca.
- Os estados `isPending`, `isError` e `isFetching` vêm prontos do hook — não é preciso um `useState` manual para "carregando" ou "erro": o TanStack Query gerencia esse ciclo de vida da requisição inteiro.
- A busca usa **debounce manual** (`setTimeout` de 500ms dentro de um `useEffect`): o valor digitado só vira uma nova `queryKey` (e dispara uma requisição real) depois que o usuário para de digitar por meio segundo.

## Funcionalidades
- Busca por nome de personagem (com debounce)
- Paginação (avança/volta páginas reais da API)
- Cache automático — voltar para uma página já visitada não refaz a requisição
- Estados de carregamento e erro tratados

## Tecnologias
- React + TypeScript
- TanStack Query (`@tanstack/react-query`)
- Axios
- API pública: [rickandmortyapi.com](https://rickandmortyapi.com/)

## Como rodar
```bash
npm install
npm run dev
```
Requer conexão com internet, pois os dados vêm de uma API pública real.
