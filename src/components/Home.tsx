import { Product } from '../data/products';
import { ProductCatalog } from './ProductCatalog';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomeProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  favorites: string[];
}

export function Home({ products, onAddToCart, onToggleFavorite, favorites }: HomeProps) {
  return (
    <div className="space-y-12">
      <section className="relative h-96 rounded-xl overflow-hidden">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=1200"
          alt="Delicious ice cream"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/80 to-purple-600/80 flex items-center justify-center text-white">
          <div className="text-center space-y-4">
            <h1 className="text-white">Los Mejores Helados Artesanales</h1>
            <p className="text-white">
              Descubre sabores únicos hechos con ingredientes naturales
            </p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center p-6 bg-pink-50 rounded-lg">
          <div className="text-pink-600 mb-2">🍦</div>
          <h3>100% Artesanal</h3>
          <p className="text-gray-600">
            Elaborados diariamente con recetas tradicionales
          </p>
        </div>
        <div className="text-center p-6 bg-purple-50 rounded-lg">
          <div className="text-purple-600 mb-2">🌱</div>
          <h3>Ingredientes Naturales</h3>
          <p className="text-gray-600">
            Sin conservantes ni colorantes artificiales
          </p>
        </div>
        <div className="text-center p-6 bg-blue-50 rounded-lg">
          <div className="text-blue-600 mb-2">🚚</div>
          <h3>Entrega Rápida</h3>
          <p className="text-gray-600">
            Recibe tu pedido en menos de 30 minutos
          </p>
        </div>
      </section>

      <ProductCatalog 
        products={products}
        onAddToCart={onAddToCart}
        onToggleFavorite={onToggleFavorite}
        favorites={favorites}
      />
    </div>
  );
}
