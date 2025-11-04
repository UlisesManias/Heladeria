import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import App from './App';

// Mock localStorage
const mockLocalStorage = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  clear: vi.fn()
};
Object.defineProperty(window, 'localStorage', { value: mockLocalStorage });

describe('App', () => {
  beforeEach(() => {
    mockLocalStorage.getItem.mockReset();
    mockLocalStorage.setItem.mockReset();
  });

  it('should load cart and favorites from localStorage', () => {
    const mockCart = [{ product: { id: '1', name: 'Test Product' }, quantity: 1 }];
    const mockFavorites = ['1'];

    mockLocalStorage.getItem
      .mockReturnValueOnce(JSON.stringify(mockCart))
      .mockReturnValueOnce(JSON.stringify(mockFavorites));

    render(<App />);

    expect(mockLocalStorage.getItem).toHaveBeenCalledWith('cart');
    expect(mockLocalStorage.getItem).toHaveBeenCalledWith('favorites');
  });

  it('should validate product availability when loading from localStorage', () => {
    const mockCart = [
      { 
        product: { 
          id: '1', 
          name: 'Test Product',
          available: false 
        }, 
        quantity: 1 
      }
    ];

    mockLocalStorage.getItem
      .mockReturnValueOnce(JSON.stringify(mockCart))
      .mockReturnValueOnce('[]');

    render(<App />);

    // Verificar que no se muestre el producto no disponible
    expect(screen.queryByText('Test Product')).not.toBeInTheDocument();
  });

  it('should not accept negative or zero quantities', () => {
    render(<App />);
    
    // Intentar establecer cantidad negativa
    act(() => {
      const app = screen.getByTestId('app');
      fireEvent(app, new CustomEvent('updateQuantity', { 
        detail: { productId: '1', quantity: -1 } 
      }));
    });

    // Verificar que el item haya sido eliminado
    expect(screen.queryByText('Producto eliminado del carrito')).toBeInTheDocument();
  });

  it('should show correct toast messages for favorites', () => {
    render(<App />);

    // Simular toggle de favorito
    act(() => {
      const app = screen.getByTestId('app');
      fireEvent(app, new CustomEvent('toggleFavorite', { 
        detail: { productId: '1' } 
      }));
    });

    // Al agregar debería mostrar "Agregado a favoritos"
    expect(screen.getByText('Agregado a favoritos')).toBeInTheDocument();

    // Al quitar debería mostrar "Eliminado de favoritos"
    act(() => {
      const app = screen.getByTestId('app');
      fireEvent(app, new CustomEvent('toggleFavorite', { 
        detail: { productId: '1' } 
      }));
    });

    expect(screen.getByText('Eliminado de favoritos')).toBeInTheDocument();
  });

  it('should persist cart and favorites to localStorage', () => {
    render(<App />);

    // Simular cambios en el carrito
    act(() => {
      const app = screen.getByTestId('app');
      fireEvent(app, new CustomEvent('addToCart', { 
        detail: { product: { id: '1', name: 'Test Product' } } 
      }));
    });

    expect(mockLocalStorage.setItem).toHaveBeenCalledWith('cart', expect.any(String));

    // Simular cambios en favoritos
    act(() => {
      const app = screen.getByTestId('app');
      fireEvent(app, new CustomEvent('toggleFavorite', { 
        detail: { productId: '1' } 
      }));
    });

    expect(mockLocalStorage.setItem).toHaveBeenCalledWith('favorites', expect.any(String));
  });
});