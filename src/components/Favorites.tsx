import { Heart } from 'lucide-react';
import { Product } from '../data/products';
import { ProductCard } from './ProductCard';

interface FavoritesProps {
  products: Product[];
  favorites: string[];
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
}

export function Favorites({ products, favorites, onAddToCart, onToggleFavorite }: FavoritesProps) {
  const favoriteProducts = products.filter(p => favorites.includes(p.id));

  if (favoriteProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 space-y-4">
        <Heart className="w-24 h-24 text-gray-300" />
        <h2>No tienes favoritos aún</h2>
        <p className="text-gray-600">Marca tus helados favoritos con ❤️</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2>Mis Favoritos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {favoriteProducts.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onToggleFavorite={onToggleFavorite}
            isFavorite={true}
          />
        ))}
      </div>
    </div>
  );
}
