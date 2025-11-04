import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardFooter } from './ui/card';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

interface OrderFormProps {
  total: number;
  onSubmit: () => void;
  onCancel: () => void;
}

export function OrderForm({ total, onSubmit, onCancel }: OrderFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCVV: '',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (formData.name.length < 3) {
      newErrors.name = 'El nombre debe tener al menos 3 caracteres';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    const phoneRegex = /^\d+$/;
    if (formData.phone.length < 10 || !phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Teléfono debe tener al menos 10 dígitos y contener solo números';
    }

    if (!formData.address) {
      newErrors.address = 'La dirección es requerida';
    }

    if (!formData.city) {
      newErrors.city = 'La ciudad es requerida';
    }

    const zipCodeRegex = /^\d+$/;
    if (formData.zipCode.length !== 5 || !zipCodeRegex.test(formData.zipCode)) {
      newErrors.zipCode = 'Código postal debe tener 5 dígitos y contener solo números';
    }

    if (formData.paymentMethod === 'card') {
      if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
        newErrors.cardNumber = 'Número de tarjeta debe tener 16 dígitos';
      }

      const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
      if (!expiryRegex.test(formData.cardExpiry)) {
        newErrors.cardExpiry = 'Formato MM/AA';
      } else {
        // Validar que la fecha no esté en el pasado
        const [month, year] = formData.cardExpiry.split('/');
        const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
        const today = new Date();
        
        if (expiryDate < today) {
          newErrors.cardExpiry = 'La fecha de vencimiento no puede estar en el pasado';
        }
      }

      if (formData.cardCVV.length !== 3) {
        newErrors.cardCVV = 'CVV debe tener 3 dígitos';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      toast.success('¡Pedido realizado con éxito!');
      setTimeout(() => {
        onSubmit();
      }, 1500);
    } else {
      toast.error('Por favor corrige los errores del formulario');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <h2>Finalizar Pedido</h2>
          <p className="text-gray-600">Total a pagar: ${total.toFixed(2)}</p>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <h3>Información Personal</h3>
              
              <div>
                <Label htmlFor="name">Nombre Completo *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Juan Pérez"
                />
                {errors.name && <p className="text-red-500 mt-1">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="juan@example.com"
                  />
                  {errors.email && <p className="text-red-500 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <Label htmlFor="phone">Teléfono *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="1234567890"
                  />
                  {errors.phone && <p className="text-red-500 mt-1">{errors.phone}</p>}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3>Dirección de Entrega</h3>
              
              <div>
                <Label htmlFor="address">Dirección *</Label>
                <Input
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Calle Principal 123"
                />
                {errors.address && <p className="text-red-500 mt-1">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="city">Ciudad *</Label>
                  <Input
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Madrid"
                  />
                  {errors.city && <p className="text-red-500 mt-1">{errors.city}</p>}
                </div>

                <div>
                  <Label htmlFor="zipCode">Código Postal *</Label>
                  <Input
                    id="zipCode"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleChange}
                    placeholder="28001"
                  />
                  {errors.zipCode && <p className="text-red-500 mt-1">{errors.zipCode}</p>}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3>Método de Pago</h3>
              
              <RadioGroup 
                value={formData.paymentMethod}
                onValueChange={(value) => setFormData(prev => ({ ...prev, paymentMethod: value }))}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card">Tarjeta de Crédito/Débito</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="cash" id="cash" />
                  <Label htmlFor="cash">Efectivo al Entregar</Label>
                </div>
              </RadioGroup>

              {formData.paymentMethod === 'card' && (
                <div className="space-y-4 mt-4">
                  <div>
                    <Label htmlFor="cardNumber">Número de Tarjeta *</Label>
                    <Input
                      id="cardNumber"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                    {errors.cardNumber && <p className="text-red-500 mt-1">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cardExpiry">Fecha de Vencimiento *</Label>
                      <Input
                        id="cardExpiry"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleChange}
                        placeholder="MM/AA"
                        maxLength={5}
                      />
                      {errors.cardExpiry && <p className="text-red-500 mt-1">{errors.cardExpiry}</p>}
                    </div>

                    <div>
                      <Label htmlFor="cardCVV">CVV *</Label>
                      <Input
                        id="cardCVV"
                        name="cardCVV"
                        type="password"
                        value={formData.cardCVV}
                        onChange={handleChange}
                        placeholder="123"
                        maxLength={3}
                      />
                      {errors.cardCVV && <p className="text-red-500 mt-1">{errors.cardCVV}</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div>
              <Label htmlFor="notes">Notas Especiales</Label>
              <Textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Instrucciones adicionales para la entrega..."
                rows={3}
              />
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex gap-4">
          <Button
            variant="outline"
            onClick={onCancel}
            className="flex-1"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600"
          >
            Confirmar Pedido
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
