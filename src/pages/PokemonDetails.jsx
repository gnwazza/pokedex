import { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { FavoritesContext } from '../context/FavoritesContext';

const PokemonDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if (!res.ok) throw new Error('Not found');
        const data = await res.json();
        setPokemon(data);
      } catch (error) {
        navigate('/404'); // Obsługa błędnych linków
      }
    };

    fetchDetails();
  }, [name, navigate]);

  if (!pokemon) return <div className="text-center mt-10">Loading details...</div>;

  const isFav = isFavorite(pokemon.name);

  return (
    <div className="container mx-auto p-4 flex justify-center">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl max-w-lg w-full border border-slate-700">
        
        <div className="flex justify-between items-center mb-4">
             <h1 className="text-4xl font-bold capitalize text-white">{pokemon.name}</h1>
             <button 
                onClick={() => toggleFavorite({ name: pokemon.name })}
                className={`px-4 py-2 rounded-lg font-bold transition-colors cursor-pointer ${
                    isFav ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-slate-600 hover:bg-slate-500 text-gray-200'
                }`}
             >
                {isFav ? '❤️ Favorite' : '🤍 Add to Fav'}
             </button>
        </div>

        <div className="flex justify-center bg-slate-700/50 rounded-full p-6 mb-6">
            <img 
              src={pokemon.sprites.other['official-artwork'].front_default} 
              alt={pokemon.name} 
              className="w-64 h-64 object-contain drop-shadow-xl"
            />
        </div>

        {/* ... (pozostałe szczegóły) ... */}
      </div>
    </div>
  );
};

export default PokemonDetails;