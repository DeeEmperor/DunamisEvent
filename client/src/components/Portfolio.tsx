import { motion } from 'framer-motion';
import { useState } from 'react';
import PortfolioModal from './PortfolioModal';

interface PortfolioImage {
  src: string;
  alt: string;
  category: string;
}

interface PortfolioProps {
  images: PortfolioImage[];
}

export default function Portfolio({ images }: PortfolioProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNavigate = (direction: 'prev' | 'next') => {
    if (selectedIndex === null) return;
    
    const newIndex = direction === 'next'
      ? (selectedIndex + 1) % images.length
      : (selectedIndex - 1 + images.length) % images.length;
    
    setSelectedIndex(newIndex);
  };

  return (
    <>
      <section id="portfolio" className="py-24 lg:py-32 bg-card" data-testid="section-portfolio">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-portfolio-title">
              Our Portfolio
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 100 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-1 bg-primary mx-auto mb-6"
            />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Click any image to explore our work in that category
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setSelectedIndex(index)}
                className="group relative overflow-hidden rounded-md aspect-[4/3] bg-muted shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                data-testid={`image-portfolio-${index}`}
              >
                <motion.img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: hoveredIndex === index ? 1.05 : 1,
                  }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{
                      y: hoveredIndex === index ? 0 : 20,
                      opacity: hoveredIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="text-white font-medium text-lg"
                  >
                    {image.category}
                  </motion.p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-24" />
      </section>

      <PortfolioModal
        isOpen={selectedIndex !== null}
        onClose={() => setSelectedIndex(null)}
        images={images}
        currentIndex={selectedIndex ?? 0}
        onNavigate={handleNavigate}
      />
    </>
  );
}
