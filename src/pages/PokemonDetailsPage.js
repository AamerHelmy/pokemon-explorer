import { PokemonDetails } from '../component/PokemonDetails.js';
import { getPokemonDetails } from '../lib/api/pokemon.js';
import { router } from '../lib/router.js';

export async function PokemonDetailsPage() {
    const params = router.getParams();
    const id = parseInt(params.id);

    const container = document.createElement('div');
    container.className = "min-h-screen bg-gray-100 font-sans";

    async function loadData() {
        try {
            const pokemon = await getPokemonDetails(id);
            render(pokemon);
        } catch (error) {
            container.innerHTML = /* html */`<div class="p-8 text-center text-red-500">Pokemon not found</div>`;
        }
    }

    function render(pokemon) {
        container.innerHTML = /* html */`
            <div class="bg-white min-h-screen">
                <div class="p-4">
                    <button onclick="window.dispatchEvent(new CustomEvent('navigate', { detail: '/' }))" 
                            class="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition select-none">
                        &larr; Back to List
                    </button>
                </div>
                ${PokemonDetails({ pokemon })}
            </div>
        `;
    }

    await loadData();
    return container;
}
