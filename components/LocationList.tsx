import React from 'react'
import LocationCard from './LocationCard';
import { InferSelectModel } from "drizzle-orm";
import { locations } from '@/database/schema';

interface LocationListProps {
  title: string;
  locations: InferSelectModel<typeof locations>[]; // Veritabanı tipi
  containerClassName?: string;
}

const LocationList = ({ title, locations, containerClassName }: LocationListProps) => {
  return (
    <section className={containerClassName}>
      <h2 className="font-bebas-neue text-4xl text-light-100 mb-6">{title}</h2>

      <ul className="loc-list grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {locations.map((location) => (
          <LocationCard 
            key={location.id}
            id={location.id}
            title={location.title}
            image={location.imageUrl} />
        ))}
      </ul>
    </section>
  )
}

export default LocationList