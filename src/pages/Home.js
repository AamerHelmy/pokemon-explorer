import { listPokemons } from '../lib/api/pokemon.js';
import { PokemonList } from '../component/PokemonList.js';
import { Pagination } from '../component/Pagination.js';

export async function Home() {
    // State
    let offset = 0;
    const limit = 8;
    let pokemons = [];
    let totalCount = 0;

    const container = document.createElement('div');
    container.className = "min-h-screen bg-gray-100 font-sans";

    async function loadData() {
        const data = await listPokemons(limit, offset);
        pokemons = data.results;
        totalCount = data.count;
        render();
    }

    function render() {
        container.innerHTML = /* html */`
            <!-- Top Section: List -->
            <div class="bg-[#8fd59a] p-8 min-h-screen flex flex-col items-center justify-start relative">
                ${PokemonList({ pokemons })}
                ${Pagination({ offset, limit, totalCount })}
            </div>
        `;
    }

    // Event Listeners
    window.addEventListener('next-page', () => {
        if (offset + limit < totalCount) {
            offset += limit;
            loadData();
        }
    });

    window.addEventListener('prev-page', () => {
        if (offset > 0) {
            offset -= limit;
            loadData();
        }
    });

    window.addEventListener('change-page', (e) => {
        const page = e.detail;
        offset = (page - 1) * limit;
        loadData();
    });

    await loadData();
    return container;
}
