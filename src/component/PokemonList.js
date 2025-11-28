import { PokemonCard } from './PokemonCard.js';

export function PokemonList({ pokemons }) {
    return /* html */`
        <div class="grid grid-cols-1 p-8 sm:grid-cols-2 md:grid-cols-4 gap-16 w-full mb-4">
          ${pokemons.map(pokemon => PokemonCard({ pokemon })).join('')}
        </div>
    `;
}
