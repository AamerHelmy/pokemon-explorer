export function PokemonDetails({ pokemon }) {
    if (!pokemon) return '';

    // Helper to get stat value
    const getStat = (name) => pokemon.stats.find(s => s.stat.name === name)?.base_stat || 0;

    const renderStatBar = (label, value) => {
        const max = 150;
        const percentage = Math.min((value / max) * 100, 100);

        return /* html */`
            <div>
                <div class="flex justify-between text-sm mb-1">
                    <span class="text-gray-600 font-medium">${label}</span>
                    <span class="text-gray-600 font-medium">${value}</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                    <div class="bg-blue-500 h-2 rounded-l-full" style="width: ${percentage}%"></div>
                </div>
            </div>
        `;
    };

    return /* html */ `
      <div class="bg-white w-full">
        <!-- Header Gradient -->
        <div class="h-16 w-full bg-linear-90 from-pink-500 to-purple-600 relative">
            <div class="absolute top-2 right-4 text-white font-bold opacity-50 w-full text-center">#${String(pokemon.id).padStart(3, '0')}</div>
        </div>

        <div class="w-full mx-auto p-12 flex flex-col md:flex-row gap-12">
            
            <!-- Left Column: Image & Basic Info -->
            <div class="w-full md:w-2/5 flex flex-col items-center">
                <div class="flex items-center justify-center border-8 border-gray-50 rounded-full mb-6">
                    <div class="w-64 h-64 bg-gray-100 rounded-full flex items-center justify-center shadow-lg">
                    <img src="${pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default}" alt="${pokemon.name}" class="w-48 h-48 object-contain">
                    </div>
                </div>
                
                <div class="flex gap-2 mb-8">
                    ${pokemon.types.map(t => `
                        <span class="px-4 py-1 rounded-full bg-gray-200 text-gray-700 text-md font-medium capitalize">${t.type.name}</span>
                    `).join('')}
                </div>

                <div class="flex gap-4 w-full">
                    <div class="flex-1 bg-gray-100 shadow-inner rounded-lg p-4 text-center">
                        <div class="text-md text-gray-500 font-medium mb-1">Height</div>
                        <div class="text-xl font-medium text-gray-800">${pokemon.height} m</div>
                    </div>
                    <div class="flex-1 bg-gray-100 shadow-inner rounded-lg p-4 text-center">
                        <div class="text-md text-gray-500 font-medium mb-1">Weight</div>
                        <div class="text-xl font-medium text-gray-800">${pokemon.weight} kg</div>
                    </div>
                </div>
                
                 <div class="mt-6 text-center">
                    <div class="text-lg text-gray-500 font-medium mb-1">Base Experience</div>
                    <div class="text-2xl font-bold bg-linear-90 from-pink-500 to-purple-600 bg-clip-text text-transparent">${pokemon.base_experience} XP</div>
                </div>
            </div>

            <!-- Right Column: Stats -->
            <div class="flex-1">
                <h2 class="text-xl font-bold text-gray- mb-6">Base Stats</h2>
                
                <div class="space-y-4">
                    ${renderStatBar('Hp', getStat('hp'))}
                    ${renderStatBar('Attack', getStat('attack'))}
                    ${renderStatBar('Defense', getStat('defense'))}
                    ${renderStatBar('Special Attack', getStat('special-attack'))}
                    ${renderStatBar('Special Defense', getStat('special-defense'))}
                    ${renderStatBar('Speed', getStat('speed'))}
                </div>

                <h2 class="text-xl font-bold text-gray-800 mt-8 mb-4">Abilities</h2>
                <div class="flex flex-wrap gap-2">
                     ${pokemon.abilities.map(a => `
                        <span class="px-4 py-1 border-2 border-gray-300 rounded-full text-gray-800 text-md font-medium capitalize">${a.ability.name}</span>
                    `).join('')}
                </div>
            </div>
        </div>
      </div>
    `;
}
