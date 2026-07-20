import type { Character } from '../api/rickAndMorty';

const STATUS_COLOR: Record<Character['status'], string> = {
  Alive: '#2ecc71',
  Dead: '#ff6b6b',
  unknown: '#999',
};

export function CharacterCard({ character }: { character: Character }) {
  return (
    <div className="character-card">
      <img src={character.image} alt={character.name} loading="lazy" />
      <div className="character-info">
        <strong>{character.name}</strong>
        <div className="character-status">
          <span className="status-dot" style={{ background: STATUS_COLOR[character.status] }} />
          {character.status} · {character.species}
        </div>
        <span className="character-location">📍 {character.location.name}</span>
      </div>
    </div>
  );
}
