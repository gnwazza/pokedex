import { BrowserRouter, Routes, Route } from 'react-router';
import { FavoritesProvider } from './context/FavoritesContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PokemonDetails from './pages/PokemonDetails';
import NotFound from './pages/NotFound';

function App() {
  return (
    <FavoritesProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-900 text-slate-100">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} /> {/* Strona 1 */}
            <Route path="/pokemon/:name" element={<PokemonDetails />} /> {/* Strona 2 */}
            <Route path="*" element={<NotFound />} /> {/* Strona 404 */}
          </Routes>
        </div>
      </BrowserRouter>
    </FavoritesProvider>
  );
}

export default App;