import { useState } from 'react';
import PortfolioModal from '../PortfolioModal';
import { Button } from '@/components/ui/button';
import img1 from '@assets/generated_images/corporate_event_outdoor_setup.png';
import img2 from '@assets/generated_images/luxury_birthday_celebration_setup.png';
import img3 from '@assets/generated_images/wedding_ceremony_aisle_decoration.png';

export default function PortfolioModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    { src: img1, alt: 'Corporate event', category: 'Corporate Event' },
    { src: img2, alt: 'Birthday celebration', category: 'Birthday Celebration' },
    { src: img3, alt: 'Wedding ceremony', category: 'Wedding Ceremony' },
  ];

  const handleNavigate = (direction: 'prev' | 'next') => {
    setCurrentIndex(prev => 
      direction === 'next' 
        ? (prev + 1) % images.length 
        : (prev - 1 + images.length) % images.length
    );
  };

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)}>Open Portfolio Modal</Button>
      <PortfolioModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        images={images}
        currentIndex={currentIndex}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
