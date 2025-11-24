import { useContext } from 'react';
import { Link } from 'react-router';
import { FavoritesContext } from '../context/FavoritesContext';

const Navbar = () => {
  const { favorites } = useContext(FavoritesContext);

  return (
    <nav className="bg-red-600 p-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white tracking-wider">
          Pokédex
        </Link>
        <div className="text-white font-semibold">
          Favorites: <span className="bg-white text-red-600 px-2 py-1 rounded-full ml-1">{favorites.length}</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;