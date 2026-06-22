import { MapPin, Bed, Bath, Square } from 'lucide-react';
import { Property } from '../lib/siteContent';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-primary/8 shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-accent/50 transition-all duration-300 cursor-pointer overflow-hidden">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Type Badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-block text-xs uppercase font-medium px-3 py-1 rounded-full text-white ${
              property.type === 'sale' ? 'bg-primary' : 'bg-success'
            }`}
          >
            {property.type === 'sale' ? 'For Sale' : 'For Rent'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        {/* Title */}
        <h3 className="text-xl font-semibold text-text line-clamp-1 group-hover:text-accent transition-colors duration-200">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-muted">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <p className="text-sm">{property.location}</p>
        </div>

        {/* Features */}
        {(property.beds || property.baths || property.sqm) && (
          <div className="flex items-center gap-4 text-sm text-muted pt-2 border-t border-gray-100">
            {property.beds && (
              <div className="flex items-center gap-1.5">
                <Bed className="w-4 h-4" />
                <span>{property.beds}</span>
              </div>
            )}
            {property.baths && (
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4" />
                <span>{property.baths}</span>
              </div>
            )}
            {property.sqm && (
              <div className="flex items-center gap-1.5">
                <Square className="w-4 h-4" />
                <span>{property.sqm}m²</span>
              </div>
            )}
          </div>
        )}

        {/* Price */}
        <div className="pt-2">
          <p className="text-2xl font-serif font-bold text-primary">
            {property.price}
          </p>
        </div>
      </div>
    </div>
  );
}
