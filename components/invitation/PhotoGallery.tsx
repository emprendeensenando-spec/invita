
import React from 'react';
import { motion } from 'framer-motion';

interface PhotoGalleryProps {
  photos: string[];
  layout: 'grid' | 'carousel' | 'masonry' | 'stacked-circles';
}

const StackedCirclesGallery: React.FC<{ photos: string[] }> = ({ photos }) => (
    <div className="flex flex-col items-center space-y-8">
        {photos.map((photo, index) => (
            <motion.div
                key={index}
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2"
                style={{ background: 'linear-gradient(45deg, #fde7b4, #e6b8a2)' }}
                 initial={{ opacity: 0, y: 50, scale:0.8 }}
                 whileInView={{ opacity: 1, y: 0, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8, delay: index * 0.2 }}
            >
                <div className="w-full h-full rounded-full overflow-hidden shadow-lg">
                    <img
                        src={photo}
                        alt={`Gallery ${index + 1}`}
                        className="w-full h-full object-cover"
                    />
                </div>
            </motion.div>
        ))}
    </div>
);


// Basic Carousel for fallback
const CarouselGallery: React.FC<{ photos: string[] }> = ({ photos }) => {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const handleNext = () => setCurrentIndex((p) => (p + 1) % photos.length);
    const handlePrev = () => setCurrentIndex((p) => (p - 1 + photos.length) % photos.length);

    return (
        <div className="relative max-w-3xl mx-auto">
            <div className="aspect-w-4 aspect-h-3 rounded-lg overflow-hidden shadow-lg relative bg-gray-200">
                <img src={photos[currentIndex]} alt="gallery" className="w-full h-full object-cover" />
            </div>
            <button onClick={handlePrev}>Prev</button>
            <button onClick={handleNext}>Next</button>
        </div>
    );
};

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ photos, layout }) => {
  const validPhotos = photos.filter(p => p && p.trim() !== '');

  if (!validPhotos || validPhotos.length === 0) {
      return null;
  }

  const renderGallery = () => {
      switch (layout) {
          case 'stacked-circles':
              return <StackedCirclesGallery photos={validPhotos} />;
          case 'carousel':
          default:
              return <CarouselGallery photos={validPhotos} />;
      }
  };

  return (
    <section className="text-center">
      <h2 className="font-display text-5xl md:text-7xl text-custom-gold-dark mb-12">Galería de Fotos</h2>
      {renderGallery()}
    </section>
  );
};

export default PhotoGallery;
