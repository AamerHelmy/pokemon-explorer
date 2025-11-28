import { router } from '../lib/router.js';

/**
 * @param {Object} props
 * @param {import('../types/Pokemon').Pokemon} props.pokemon
 */
export function PokemonCard({ pokemon }) {
    return /* html */`
        <div onclick="window.dispatchEvent(new CustomEvent('navigate', { detail: '/pokemon?id=${pokemon.id}' }))" 
             class="bg-white rounded-md shadow-md p-2 flex flex-col items-center cursor-pointer transform transition hover:scale-105 select-none">

            <div class="bg-gray-200 mb-2 p-2 w-full">
                <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" class="w-full h-28 object-contain">
            </div>

            <div class="p-4 flex flex-col items-center h-28">

                <h3 class="text-2xl font-semibold capitalize text-gray-800">${pokemon.name}</h3>

            <p class="text-2xl font-semibold text-gray-700">${pokemon.id}</p>
            
            </div>
            
        </div>
    `;
}
