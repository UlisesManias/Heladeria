import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { OrderForm } from './OrderForm';

describe('OrderForm', () => {
  const defaultProps = {
    total: 29.99,
    onSubmit: vi.fn(),
    onCancel: vi.fn()
  };

  // Helper para llenar el formulario
  const fillForm = (overrides = {}) => {
    const validData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '1234567890',
      address: '123 Main St',
      city: 'Springfield',
      zipCode: '12345',
      cardNumber: '4111111111111111',
      cardExpiry: '12/25',
      cardCVV: '123',
      ...overrides
    };

    fireEvent.change(screen.getByLabelText(/nombre/i), { target: { value: validData.name } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: validData.email } });
    fireEvent.change(screen.getByLabelText(/teléfono/i), { target: { value: validData.phone } });
    fireEvent.change(screen.getByLabelText(/dirección/i), { target: { value: validData.address } });
    fireEvent.change(screen.getByLabelText(/ciudad/i), { target: { value: validData.city } });
    fireEvent.change(screen.getByLabelText(/código postal/i), { target: { value: validData.zipCode } });
    fireEvent.change(screen.getByLabelText(/número de tarjeta/i), { target: { value: validData.cardNumber } });
    fireEvent.change(screen.getByLabelText(/fecha de vencimiento/i), { target: { value: validData.cardExpiry } });
    fireEvent.change(screen.getByLabelText(/cvv/i), { target: { value: validData.cardCVV } });
  };

  it('should validate email format correctly', async () => {
    render(<OrderForm {...defaultProps} />);
    
    // Email inválido
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'invalid-email' } });
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    expect(await screen.findByText(/email inválido/i)).toBeInTheDocument();
    
    // Email válido
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'valid@email.com' } });
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    await waitFor(() => {
      expect(screen.queryByText(/email inválido/i)).not.toBeInTheDocument();
    });
  });

  it('should validate card number format correctly', async () => {
    render(<OrderForm {...defaultProps} />);
    
    // Número de tarjeta inválido (menos de 16 dígitos)
    fireEvent.change(screen.getByLabelText(/número de tarjeta/i), { target: { value: '411111111111' } });
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    expect(await screen.findByText(/número de tarjeta inválido/i)).toBeInTheDocument();
    
    // Número de tarjeta válido (16 dígitos)
    fireEvent.change(screen.getByLabelText(/número de tarjeta/i), { target: { value: '4111111111111111' } });
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    await waitFor(() => {
      expect(screen.queryByText(/número de tarjeta inválido/i)).not.toBeInTheDocument();
    });
  });

  it('should validate phone number correctly', async () => {
    render(<OrderForm {...defaultProps} />);
    
    // Teléfono con letras
    fireEvent.change(screen.getByLabelText(/teléfono/i), { target: { value: '123abc4567' } });
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    expect(await screen.findByText(/teléfono debe contener solo números/i)).toBeInTheDocument();
    
    // Teléfono válido
    fireEvent.change(screen.getByLabelText(/teléfono/i), { target: { value: '1234567890' } });
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    await waitFor(() => {
      expect(screen.queryByText(/teléfono debe contener solo números/i)).not.toBeInTheDocument();
    });
  });

  it('should validate zip code correctly', async () => {
    render(<OrderForm {...defaultProps} />);
    
    // Código postal con letras
    fireEvent.change(screen.getByLabelText(/código postal/i), { target: { value: '123ab' } });
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    expect(await screen.findByText(/código postal debe contener solo números/i)).toBeInTheDocument();
    
    // Código postal válido
    fireEvent.change(screen.getByLabelText(/código postal/i), { target: { value: '12345' } });
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    await waitFor(() => {
      expect(screen.queryByText(/código postal debe contener solo números/i)).not.toBeInTheDocument();
    });
  });

  it('should validate card expiry date is not in the past', async () => {
    render(<OrderForm {...defaultProps} />);
    
    // Fecha pasada
    fireEvent.change(screen.getByLabelText(/fecha de vencimiento/i), { target: { value: '01/20' } });
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    expect(await screen.findByText(/fecha de vencimiento no puede estar en el pasado/i)).toBeInTheDocument();
    
    // Fecha futura
    const nextYear = (new Date().getFullYear() + 1).toString().slice(-2);
    fireEvent.change(screen.getByLabelText(/fecha de vencimiento/i), { target: { value: `12/${nextYear}` } });
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    await waitFor(() => {
      expect(screen.queryByText(/fecha de vencimiento no puede estar en el pasado/i)).not.toBeInTheDocument();
    });
  });

  it('should submit form with valid data', async () => {
    render(<OrderForm {...defaultProps} />);
    
    fillForm();
    fireEvent.submit(screen.getByRole('button', { name: /realizar pedido/i }));
    
    await waitFor(() => {
      expect(defaultProps.onSubmit).toHaveBeenCalled();
    });
  });
});