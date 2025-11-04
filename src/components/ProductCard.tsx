import { Heart, ShoppingCart } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Product } from '../data/products';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  isFavorite: boolean;
}

export function ProductCard({ product, onAddToCart, onToggleFavorite, isFavorite }: ProductCardProps) {
  const categoryColors = {
    classic: 'bg-blue-500',
    premium: 'bg-purple-500',
    vegan: 'bg-green-500',
    sorbet: 'bg-orange-500',
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <ImageWithFallback 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover"
        />
        <Button
          variant="ghost"
          size="icon"
          data-testid="favorite-button"
          className={`absolute top-2 right-2 rounded-full ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/80'}`}
          onClick={() => onToggleFavorite(product.id)}
        >
          <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
        </Button>
        {!product.available && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Badge variant="destructive">Agotado</Badge>
          </div>
        )}
      </div>
      
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3>{product.name}</h3>
          <Badge className={categoryColors[product.category]}>
            {product.category}
          </Badge>
        </div>
        <p className="text-gray-600 mb-3">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-pink-600">${product.price.toFixed(2)}</span>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full bg-gradient-to-r from-pink-500 to-purple-600"
          onClick={() => onAddToCart(product)}
          disabled={!product.available}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Agregar al carrito
        </Button>
      </CardFooter>
    </Card>
  );
}
