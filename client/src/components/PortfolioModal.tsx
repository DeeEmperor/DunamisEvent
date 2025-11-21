import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect } from 'react';

interface PortfolioImage {
  src: string;
  alt: string;
  category: string;
}

interface PortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: PortfolioImage[];
  currentIndex: number;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export default function PortfolioModal({
  isOpen,
  onClose,
  images,
  currentIndex,
  onNavigate,
}: PortfolioModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNavigate]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const currentImage = images[currentIndex];
  const categoryImages = images.filter(img => img.category === currentImage?.category);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm"
          onClick={onClose}
          data-testid="portfolio-modal"
        >
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-6xl w-full"
            >
              <Button
                onClick={onClose}
                size="icon"
                variant="ghost"
                className="absolute -top-12 right-0 text-white hover:bg-white/10 z-10"
                data-testid="button-close-modal"
              >
                <X size={24} />
              </Button>

              <div className="relative bg-card rounded-lg overflow-hidden shadow-2xl">
                <div className="relative aspect-[4/3] bg-muted">
                  <img
                    src={currentImage.src}
                    alt={currentImage.alt}
                    className="w-full h-full object-cover"
                    data-testid="image-modal-current"
                  />
                  
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                    <p className="text-white text-xl font-medium mb-1" data-testid="text-modal-category">
                      {currentImage.category}
                    </p>
                    <p className="text-white/70 text-sm">
                      {categoryImages.length} {categoryImages.length === 1 ? 'image' : 'images'} in this category
                    </p>
                  </div>
                </div>

                {images.length > 1 && (
                  <>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('prev');
                      }}
                      size="icon"
                      variant="ghost"
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 bg-black/30 backdrop-blur-sm"
                      data-testid="button-prev-image"
                    >
                      <ChevronLeft size={32} />
                    </Button>

                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('next');
                      }}
                      size="icon"
                      variant="ghost"
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 bg-black/30 backdrop-blur-sm"
                      data-testid="button-next-image"
                    >
                      <ChevronRight size={32} />
                    </Button>
                  </>
                )}

                <div className="p-4 bg-card border-t border-border">
                  <div className="flex gap-2 overflow-x-auto">
                    {categoryImages.map((img, idx) => {
                      const actualIndex = images.findIndex(i => i.src === img.src);
                      return (
                        <button
                          key={idx}
                          onClick={() => {
                            const targetIndex = images.findIndex(i => i.src === img.src);
                            if (targetIndex !== currentIndex) {
                              const direction = targetIndex > currentIndex ? 'next' : 'prev';
                              const steps = Math.abs(targetIndex - currentIndex);
                              for (let i = 0; i < steps; i++) {
                                onNavigate(direction);
                              }
                            }
                          }}
                          className={`flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-all ${
                            actualIndex === currentIndex
                              ? 'border-primary ring-2 ring-primary/20'
                              : 'border-transparent hover:border-primary/50'
                          }`}
                          data-testid={`thumbnail-${idx}`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
