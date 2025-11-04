import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { Cart, CartItem } from './components/Cart';
import { Favorites } from './components/Favorites';
import { OrderForm } from './components/OrderForm';
import { products } from './data/products';
import { Product } from './data/products';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

type Page = 'home' | 'cart' | 'favorites' | 'checkout';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    const savedFavorites = localStorage.getItem('favorites');
    
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      // Filtrar productos no disponibles
      const availableItems = parsedCart.filter((item: CartItem) => {
        const product = products.find(p => p.id === item.product.id);
        return product && product.available;
      });
      setCartItems(availableItems);
    }
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      
      if (existingItem) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      return [...prev, { product, quantity: 1 }];
    });
    
    toast.success(`${product.name} agregado al carrito`);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      handleRemoveItem(productId);
      return;
    }
    
    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
    toast.info('Producto eliminado del carrito');
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites(prev => {
      if (prev.includes(productId)) {
        toast.info('Eliminado de favoritos');
        return prev.filter(id => id !== productId);
      } else {
        toast.success('Agregado a favoritos');
        return [...prev, productId];
      }
    });
  };

  const handleCheckout = () => {
    setCurrentPage('checkout');
  };

  const handleOrderSubmit = () => {
    setCartItems([]);
    setCurrentPage('home');
  };

  const handleOrderCancel = () => {
    setCurrentPage('cart');
  };

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 
    0
  ) * 1.10;

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            products={products}
            onAddToCart={handleAddToCart}
            onToggleFavorite={handleToggleFavorite}
            favorites={favorites}
          />
        );
      case 'cart':
        return (
          <Cart 
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={handleCheckout}
          />
        );
      case 'favorites':
        return (
          <Favorites 
            products={products}
            favorites={favorites}
            onAddToCart={handleAddToCart}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'checkout':
        return (
          <OrderForm 
            total={cartTotal}
            onSubmit={handleOrderSubmit}
            onCancel={handleOrderCancel}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50">
      <Header 
        onNavigate={setCurrentPage}
        cartCount={cartItems.length}
        favoritesCount={favorites.length}
        currentPage={currentPage}
      />
      
      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>

      <footer className="bg-white border-t mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>© 2025 Heladería Delicia. Todos los derechos reservados.</p>
          <p className="mt-2">Síguenos en nuestras redes sociales</p>
        </div>
      </footer>

      <Toaster position="top-right" />
    </div>
  );
}
