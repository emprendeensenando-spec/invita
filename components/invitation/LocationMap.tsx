import React from 'react';
import { motion } from 'framer-motion';

interface LocationMapProps {
  location: {
    title: string;
    address: string;
    mapsUrl: string;
  };
  eventDate: string;
}

const LocationMap: React.FC<LocationMapProps> = ({ location, eventDate }) => {
  const date = new Date(eventDate);
  const timeString = date.toLocaleTimeString('es-ES', {hour: 'numeric', minute:'2-digit', hour12: true});


  return (
    <motion.section 
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
    >
      <h2 className="font-display text-5xl md:text-7xl text-custom-gold-dark mb-4">{location.title}</h2>
      <p className="text-gray-600 mb-2">{location.address}</p>
       <p className="text-gray-600 mb-6 font-bold">{timeString}</p>
      
      <a 
        href={location.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block px-8 py-3 bg-purple-700 text-white rounded-md hover:bg-purple-800 transition-colors shadow-lg"
      >
        VER UBICACIÓN
      </a>
    </motion.section>
  );
};

export default LocationMap;