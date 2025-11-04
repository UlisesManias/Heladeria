export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'classic' | 'premium' | 'vegan' | 'sorbet';
  flavors: string[];
  available: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Chocolate Supremo',
    description: 'Helado de chocolate belga con trozos de chocolate',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    category: 'classic',
    flavors: ['chocolate'],
    available: true,
  },
  {
    id: '2',
    name: 'Vainilla Madagascar',
    description: 'Cremoso helado de vainilla natural',
    price: 4.00,
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400',
    category: 'classic',
    flavors: ['vainilla'],
    available: true,
  },
  {
    id: '3',
    name: 'Fresa Silvestre',
    description: 'Helado de fresas frescas con trozos de fruta',
    price: 4.50,
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400',
    category: 'classic',
    flavors: ['fresa'],
    available: true,
  },
  {
    id: '4',
    name: 'Pistache Premium',
    description: 'Helado de pistache auténtico importado',
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=400',
    category: 'premium',
    flavors: ['pistache'],
    available: true,
  },
  {
    id: '5',
    name: 'Mango Tropical',
    description: 'Sorbete refrescante de mango',
    price: 5.00,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
    category: 'sorbet',
    flavors: ['mango'],
    available: true,
  },
  {
    id: '6',
    name: 'Cookies & Cream',
    description: 'Vainilla con galletas Oreo trituradas',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400',
    category: 'premium',
    flavors: ['vainilla', 'chocolate'],
    available: true,
  },
  {
    id: '7',
    name: 'Limón Vegano',
    description: 'Helado vegano de limón con base de coco',
    price: 5.00,
    image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400',
    category: 'vegan',
    flavors: ['limón'],
    available: false,
  },
  {
    id: '8',
    name: 'Dulce de Leche',
    description: 'Helado argentino con dulce de leche casero',
    price: 5.50,
    image: 'https://images.unsplash.com/photo-1516118412156-6174af5df6aa?w=400',
    category: 'premium',
    flavors: ['dulce de leche'],
    available: true,
  },
];
