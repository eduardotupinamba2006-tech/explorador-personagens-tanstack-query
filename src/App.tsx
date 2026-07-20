import { useEffect, useState } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { fetchCharacters } from './api/rickAndMorty';
import { CharacterCard } from './components/CharacterCard';
import './App.css';

function App() {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);
    return () => clearTimeout(timeout);
  }, [search]);

  const { data, isPending, isError, isFetching, isPlaceholderData } = useQuery({
    queryKey: ['characters', page, debouncedSearch],
    queryFn: () => fetchCharacters(page, debouncedSearch),
    placeholderData: keepPreviousData,
    retry: 1,
  });

  return (
    <div className="page">
      <header>
        <h1>👽 Explorador de Personagens</h1>
        <p>
          Consumindo a API pública de <strong>Rick and Morty</strong> em tempo real, com{' '}
          <strong>TanStack Query</strong> + <strong>Axios</strong> para cache e gerenciamento de estado assíncrono.
        </p>
        <input
          type="text"
          placeholder="Buscar personagem (ex: Rick, Morty, Summer)..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </header>

      {isPending && <p className="status-msg">Carregando personagens...</p>}
      {isError && <p className="status-msg error">Nenhum personagem encontrado ou a API está indisponível.</p>}

      {data && (
        <>
          <div className={`character-grid ${isFetching ? 'is-fetching' : ''}`}>
            {data.results.map(character => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>

          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>← Anterior</button>
            <span>Página {page} de {data.info.pages}</span>
            <button
              disabled={!data.info.next || isPlaceholderData}
              onClick={() => setPage(p => p + 1)}
            >
              Próxima →
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
