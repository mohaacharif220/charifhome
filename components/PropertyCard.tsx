
import React from 'react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const formattedPrice = new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  }).format(property.price);

  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden aspect-[4/5] mb-4">
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-[10px] uppercase tracking-widest font-semibold">
          {property.category}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-xs uppercase tracking-widest text-stone-500">{property.location}</p>
        <h3 className="font-serif text-xl group-hover:text-stone-600 transition-colors">{property.title}</h3>
        <div className="flex gap-4 text-xs text-stone-500 pt-1">
          <span>{property.bedrooms} hab.</span>
          <span>{property.bathrooms} baños</span>
          <span>{property.area} m²</span>
        </div>
        <p className="text-lg font-medium pt-2">{formattedPrice}{property.category === 'Alquiler' ? '/mes' : ''}</p>
      </div>
    </div>
  );
};
