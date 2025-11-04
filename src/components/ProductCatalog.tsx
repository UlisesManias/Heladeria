import { useState } from 'react';
import { Product } from '../data/products';
import { ProductCard } from './ProductCard';
import { Button } from './ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';

interface ProductCatalogProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  favorites: string[];
}

export function ProductCatalog({ products, onAddToCart, onToggleFavorite, favorites }: ProductCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2>Nuestros Deliciosos Helados</h2>
        <p className="text-gray-600">
          Descubre nuestra selección de sabores artesanales
        </p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all" onClick={() => setSelectedCategory('all')}>
            Todos
          </TabsTrigger>
          <TabsTrigger value="classic" onClick={() => setSelectedCategory('classic')}>
            Clásicos
          </TabsTrigger>
          <TabsTrigger value="premium" onClick={() => setSelectedCategory('premium')}>
            Premium
          </TabsTrigger>
          <TabsTrigger value="vegan" onClick={() => setSelectedCategory('vegan')}>
            Veganos
          </TabsTrigger>
          <TabsTrigger value="sorbet" onClick={() => setSelectedCategory('sorbet')}>
            Sorbetes
          </TabsTrigger>
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onToggleFavorite={onToggleFavorite}
                isFavorite={favorites.includes(product.id)}
              />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No hay productos disponibles en esta categoría
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
