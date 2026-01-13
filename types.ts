
export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  category: 'Venta' | 'Alquiler';
  featured: boolean;
}

export type FilterType = 'Todos' | 'Venta' | 'Alquiler';
