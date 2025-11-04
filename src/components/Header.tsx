import { ShoppingCart, Heart, IceCream } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  onNavigate: (page: 'home' | 'cart' | 'favorites') => void;
  cartCount: number;
  favoritesCount: number;
  currentPage: string;
}

export function Header({ onNavigate, cartCount, favoritesCount, currentPage }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <IceCream className="w-8 h-8" />
            <h1>Heladería Delicia</h1>
          </div>
          
          <nav className="flex items-center gap-4">
            <Button
              variant={currentPage === 'home' ? 'secondary' : 'ghost'}
              onClick={() => onNavigate('home')}
              className="text-white hover:bg-white/20"
            >
              Inicio
            </Button>
            
            <Button
              variant={currentPage === 'favorites' ? 'secondary' : 'ghost'}
              onClick={() => onNavigate('favorites')}
              className="relative text-white hover:bg-white/20"
            >
              <Heart className="w-5 h-5" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </Button>
            
            <Button
              variant={currentPage === 'cart' ? 'secondary' : 'ghost'}
              onClick={() => onNavigate('cart')}
              className="relative text-white hover:bg-white/20"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
