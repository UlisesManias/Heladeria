import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  const defaultProps = {
    onNavigate: vi.fn(),
    cartCount: 0,
    favoritesCount: 0,
    currentPage: 'home'
  };

  it('should not show cart badge when cart is empty', () => {
    render(<Header {...defaultProps} cartCount={0} />);
    const cartBadge = screen.queryByText('0');
    expect(cartBadge).not.toBeInTheDocument();
  });

  it('should show cart badge when cart has items', () => {
    render(<Header {...defaultProps} cartCount={2} />);
    const cartBadge = screen.getByText('2');
    expect(cartBadge).toBeInTheDocument();
  });

  it('should not show favorites badge when no favorites', () => {
    render(<Header {...defaultProps} favoritesCount={0} />);
    const favBadge = screen.queryByText('0');
    expect(favBadge).not.toBeInTheDocument();
  });

  it('should show favorites badge when has favorites', () => {
    render(<Header {...defaultProps} favoritesCount={3} />);
    const favBadge = screen.getByText('3');
    expect(favBadge).toBeInTheDocument();
  });

  it('should navigate when clicking buttons', () => {
    render(<Header {...defaultProps} />);
    
    fireEvent.click(screen.getByText('Inicio'));
    expect(defaultProps.onNavigate).toHaveBeenCalledWith('home');

    fireEvent.click(screen.getByRole('button', { name: /heart/i }));
    expect(defaultProps.onNavigate).toHaveBeenCalledWith('favorites');

    fireEvent.click(screen.getByRole('button', { name: /cart/i }));
    expect(defaultProps.onNavigate).toHaveBeenCalledWith('cart');
  });

  it('should highlight current page button', () => {
    render(<Header {...defaultProps} currentPage="cart" />);
    
    const cartButton = screen.getByRole('button', { name: /cart/i });
    expect(cartButton).toHaveClass('secondary');
    
    const homeButton = screen.getByText('Inicio');
    expect(homeButton).not.toHaveClass('secondary');
  });
});