import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ProductCard } from './ProductCard';

describe('ProductCard', () => {
  const mockProduct = {
    id: '1',
    name: 'Helado de Vainilla',
    description: 'Helado cremoso de vainilla',
    price: 5.99,
    category: 'classic' as const,
    image: '/images/vanilla.jpg',
    available: true,
    flavors: ['vainilla'],
  };

  const mockProps = {
    product: mockProduct,
    onAddToCart: vi.fn(),
    onToggleFavorite: vi.fn(),
    isFavorite: false,
  };

  it('renders product information correctly', () => {
    render(<ProductCard {...mockProps} />);
    
    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.description)).toBeInTheDocument();
    expect(screen.getByText(`$${mockProduct.price.toFixed(2)}`)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.category)).toBeInTheDocument();
  });

  it('calls onAddToCart when add to cart button is clicked', () => {
    render(<ProductCard {...mockProps} />);
    
    const addToCartButton = screen.getByText('Agregar al carrito');
    fireEvent.click(addToCartButton);
    
    expect(mockProps.onAddToCart).toHaveBeenCalledWith(mockProduct);
  });

  it('calls onToggleFavorite when favorite button is clicked', () => {
    render(<ProductCard {...mockProps} />);
    
    const favoriteButton = screen.getByTestId('favorite-button');
    fireEvent.click(favoriteButton);
    
    expect(mockProps.onToggleFavorite).toHaveBeenCalledWith(mockProduct.id);
  });

  it('shows different styles when product is favorite', () => {
    render(<ProductCard {...mockProps} isFavorite={true} />);
    
    const favoriteButton = screen.getByTestId('favorite-button');
    expect(favoriteButton).toHaveClass('bg-red-500');
  });

  // Tests para los errores detectados
  it('should show "Agotado" badge only when product is NOT available', () => {
    // Test con producto no disponible
    render(<ProductCard {...mockProps} product={{ ...mockProduct, available: false }} />);
    expect(screen.getByText('Agotado')).toBeInTheDocument();

    // Test con producto disponible
    render(<ProductCard {...mockProps} product={{ ...mockProduct, available: true }} />);
    expect(screen.queryByText('Agotado')).not.toBeInTheDocument();
  });

  it('should disable "Agregar al carrito" button when product is not available', () => {
    // Test con producto no disponible
    render(<ProductCard {...mockProps} product={{ ...mockProduct, available: false }} />);
    const addButton = screen.getByText('Agregar al carrito');
    expect(addButton).toBeDisabled();

    // Test con producto disponible
    render(<ProductCard {...mockProps} product={{ ...mockProduct, available: true }} />);
    const enabledButton = screen.getByText('Agregar al carrito');
    expect(enabledButton).not.toBeDisabled();
  });
});