import { createContext, useState } from 'react';

export const FavoritesContext = createContext({favorites:[], toggleFavorite: ()=>{}, isFavorite: false});

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (pokemon) => {
    setFavorites((prev) => {
      const exists = prev.find((p) => p.name === pokemon.name);
      if (exists) {
        return prev.filter((p) => p.name !== pokemon.name);
      }
      return [...prev, pokemon];
    });
  };

  const isFavorite = (name) => favorites.some((p) => p.name === name);

  return (
    <FavoritesContext value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext>
  );
};
