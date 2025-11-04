
# Heladería PWA con Errores

This is a code bundle for Heladería PWA con Errores. The original project is available at https://www.figma.com/design/AHgUgRdCiksVTiuj92TrkX/Helader%C3%ADa-PWA-con-Errores.

## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

## Testing

Para ejecutar los tests del proyecto, usa uno de los siguientes comandos:

```bash
# Ejecutar tests una vez
npm test

# Ejecutar tests en modo watch (útil durante el desarrollo)
npm run test:watch
```

### Stack de Testing

El proyecto usa:
- Vitest como test runner
- Testing Library para testing de componentes React
- Happy DOM como entorno de testing

### Errores Corregidos

1. Header.tsx:
   - ✅ El badge del carrito ya no se muestra cuando está vacío
   - 🐛 Error original: `cartCount >= 0` mostraba el badge siempre
   - ✅ Solución: Cambiado a `cartCount > 0`

2. ProductCard.tsx:
   - ✅ El badge "Agotado" se muestra correctamente solo cuando el producto NO está disponible
   - ✅ El botón "Agregar al carrito" se deshabilita para productos agotados
   - 🐛 Error original: Lógica invertida en `product.available` y faltaba `disabled` prop

3. ProductCatalog.tsx:
   - ✅ El tab "Todos" ahora muestra todos los productos correctamente
   - 🐛 Error original: Establecía 'classic' como categoría en lugar de 'all'

4. Cart.tsx:
   - ✅ El total ahora suma los impuestos correctamente
   - ✅ Los botones +/- funcionan en la dirección correcta
   - 🐛 Error original: Restaba impuestos y tenía la lógica de los botones invertida

5. OrderForm.tsx:
   - ✅ Validación de email corregida
   - ✅ Validación de número de tarjeta corregida
   - ✅ Validación de teléfono mejorada (solo números)
   - ✅ Validación de código postal mejorada (solo números)
   - ✅ Añadida validación de fecha de vencimiento en el pasado
   - 🐛 Errores originales: Lógicas invertidas y validaciones incompletas

6. App.tsx:
   - ✅ Mensajes toast corregidos para favoritos
   - ✅ Validación de cantidades negativas mejorada
   - ✅ Añadida validación de disponibilidad al cargar desde localStorage
   - 🐛 Errores originales: Mensajes invertidos y validaciones insuficientes

### Estructura de Tests

Los tests se encuentran junto a los componentes que prueban, con la extensión `.test.tsx`. Por ejemplo:
- `src/components/ProductCard.test.tsx` prueba `src/components/ProductCard.tsx`

### Escribir Nuevos Tests

Para escribir nuevos tests:
1. Crea un archivo con extensión `.test.tsx` junto al componente que quieres probar
2. Importa las utilidades necesarias:
   ```typescript
   import { render, screen, fireEvent } from '@testing-library/react';
   import { describe, it, expect, vi } from 'vitest';
   ```
3. Usa Testing Library para interactuar con los componentes
4. Usa los matchers de Vitest/Jest para las aserciones

### Ejemplos de Tests Implementados

1. Header.test.tsx:
   - Visibilidad del badge del carrito
   - Visibilidad del badge de favoritos
   - Navegación entre páginas

2. ProductCard.test.tsx:
   - Renderizado de información
   - Estado de productos agotados
   - Funcionalidad de favoritos
   - Botón de agregar al carrito

3. Cart.test.tsx:
   - Cálculos de totales
   - Funcionalidad de botones +/-
   - Eliminación de items

4. OrderForm.test.tsx:
   - Validaciones de campos
   - Formato de email
   - Validación de tarjeta
   - Fechas de vencimiento

5. App.test.tsx:
   - Persistencia en localStorage
   - Manejo de favoritos
   - Validaciones de cantidad