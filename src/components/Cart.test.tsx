import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Cart } from './Cart';

describe('Cart', () => {
  const mockItems = [
    {
      product: {
        id: '1',
        name: 'Helado de Vainilla',
        description: 'Un helado clásico',
        price: 5.99,
        image: '/images/vanilla.jpg',
        category: 'classic',
        available: true,
        flavors: ['vainilla']
      },
      quantity: 2
    }
  ];

  const defaultProps = {
    items: mockItems,
    onUpdateQuantity: vi.fn(),
    onRemoveItem: vi.fn(),
    onCheckout: vi.fn()
  };

  it('should show empty cart message when no items', () => {
    render(<Cart {...defaultProps} items={[]} />);
    expect(screen.getByText('Tu carrito está vacío')).toBeInTheDocument();
  });

  it('should calculate subtotal correctly', () => {
    render(<Cart {...defaultProps} />);
    // 2 items * $5.99 = $11.98
    expect(screen.getByText('$11.98')).toBeInTheDocument();
  });

  it('should calculate tax correctly', () => {
    render(<Cart {...defaultProps} />);
    // $11.98 * 0.10 = $1.20 (rounded)
    expect(screen.getByText('$1.20')).toBeInTheDocument();
  });

  it('should calculate total correctly', () => {
    render(<Cart {...defaultProps} />);
    // $11.98 + $1.20 = $13.18
    expect(screen.getByText('$13.18')).toBeInTheDocument();
  });

  it('should handle quantity increase correctly', () => {
    render(<Cart {...defaultProps} />);
    const plusButton = screen.getByRole('button', { name: /plus/i });
    fireEvent.click(plusButton);
    expect(defaultProps.onUpdateQuantity).toHaveBeenCalledWith('1', 3);
  });

  it('should handle quantity decrease correctly', () => {
    render(<Cart {...defaultProps} />);
    const minusButton = screen.getByRole('button', { name: /minus/i });
    fireEvent.click(minusButton);
    expect(defaultProps.onUpdateQuantity).toHaveBeenCalledWith('1', 1);
  });

  it('should disable minus button at quantity 1', () => {
    render(<Cart {...defaultProps} items={[{ ...mockItems[0], quantity: 1 }]} />);
    const minusButton = screen.getByRole('button', { name: /minus/i });
    expect(minusButton).toBeDisabled();
  });

  it('should call onRemoveItem when trash button is clicked', () => {
    render(<Cart {...defaultProps} />);
    const removeButton = screen.getByRole('button', { name: /trash/i });
    fireEvent.click(removeButton);
    expect(defaultProps.onRemoveItem).toHaveBeenCalledWith('1');
  });
});