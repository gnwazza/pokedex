import { useEffect, useState } from 'react';
import { Link } from 'react-router';

const Home = () => {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        // Wymóg: Pobieranie danych z zewn. serwisu (fetch)
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50');
        const data = await response.json();
        
        const enhancedData = data.results.map((pokemon) => {
            const id = pokemon.url.split('/')[6];
            return { 
              ...pokemon, 
              id, 
              image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png` 
            };
        });

        setPokemonList(enhancedData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []); // Wymóg: useEffect

  if (loading) return <div className="text-center mt-10 text-xl">Loading Pokedex...</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {pokemonList.map((poke) => (
          <Link 
            to={`/pokemon/${poke.name}`} 
            key={poke.name}
            className="bg-slate-800 p-4 rounded-xl hover:bg-slate-700 transition-transform hover:scale-105 flex flex-col items-center shadow-md border border-slate-700"
          >
            <img src={poke.image} alt={poke.name} className="w-32 h-32 object-contain" />
            <h2 className="text-lg font-bold capitalize mt-2 text-white">{poke.name}</h2>
            <span className="text-slate-400 text-sm">#{poke.id}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;