const API_URL = "https://pokeapi.co/api/v2/pokemon";

// list pokemons
export async function listPokemons(limit, offset) {
    try {
        const response = await fetch(`${API_URL}?limit=${limit}&offset=${offset}`);
        const data = await response.json();

        // Optimization: Construct details from URL instead of fetching each one
        const pokemons = data.results.map((pokemon) => {
            const id = pokemon.url.split('/').filter(Boolean).pop();
            return {
                name: pokemon.name,
                id: parseInt(id),
                sprites: {
                    front_default: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
                }
            };
        });

        return {
            results: pokemons,
            count: data.count
        };
    } catch (error) {
        console.error("Error fetching pokemons:", error);
        return { results: [], count: 0 };
    }
}

// get pokemon details
export async function getPokemonDetails(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching pokemon details:", error);
        return null;
    }
}
