import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ProductCatalog } from './ProductCatalog';

describe('ProductCatalog', () => {
  const mockProducts = [
    {
      id: '1',
      name: 'Helado Clásico',
      description: 'Un helado clásico',
      price: 5.99,
      image: '/images/classic.jpg',
      category: 'classic',
      available: true,
      flavors: ['vainilla']
    },
    {
      id: '2',
      name: 'Helado Premium',
      description: 'Un helado premium',
      price: 7.99,
      image: '/images/premium.jpg',
      category: 'premium',
      available: true,
      flavors: ['chocolate']
    }
  ] as const;

  const defaultProps = {
    products: mockProducts,
    onAddToCart: vi.fn(),
    onToggleFavorite: vi.fn(),
    favorites: []
  };

  it('should show all products initially', () => {
    render(<ProductCatalog {...defaultProps} />);
    expect(screen.getByText('Helado Clásico')).toBeInTheDocument();
    expect(screen.getByText('Helado Premium')).toBeInTheDocument();
  });

  it('should filter products when selecting a category', () => {
    render(<ProductCatalog {...defaultProps} />);
    
    // Click en la categoría Premium
    fireEvent.click(screen.getByText('Premium'));
    
    // Solo debería mostrar el helado premium
    expect(screen.queryByText('Helado Clásico')).not.toBeInTheDocument();
    expect(screen.getByText('Helado Premium')).toBeInTheDocument();
  });

  it('should show all products when clicking "Todos" tab', () => {
    render(<ProductCatalog {...defaultProps} />);
    
    // Primero filtramos por Premium
    fireEvent.click(screen.getByText('Premium'));
    
    // Luego hacemos clic en Todos
    fireEvent.click(screen.getByText('Todos'));
    
    // Deberían mostrarse todos los productos
    expect(screen.getByText('Helado Clásico')).toBeInTheDocument();
    expect(screen.getByText('Helado Premium')).toBeInTheDocument();
  });

  it('should show message when no products in category', () => {
    render(
      <ProductCatalog 
        {...defaultProps} 
        products={[mockProducts[0]]} // Solo el helado clásico
      />
    );
    
    // Click en categoría Premium (que no tiene productos)
    fireEvent.click(screen.getByText('Premium'));
    
    expect(screen.getByText('No hay productos disponibles en esta categoría')).toBeInTheDocument();
  });

  it('should handle favorites correctly', () => {
    render(
      <ProductCatalog 
        {...defaultProps}
        favorites={['1']} // El helado clásico es favorito
      />
    );

    // El botón de favorito del helado clásico debería tener la clase correcta
    const buttons = screen.getAllByTestId('favorite-button');
    expect(buttons[0]).toHaveClass('bg-red-500');
    expect(buttons[1]).not.toHaveClass('bg-red-500');
  });
});