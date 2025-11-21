import Portfolio from '../Portfolio';
import img1 from '@assets/generated_images/corporate_event_outdoor_setup.png';
import img2 from '@assets/generated_images/luxury_birthday_celebration_setup.png';
import img3 from '@assets/generated_images/wedding_ceremony_aisle_decoration.png';
import img4 from '@assets/generated_images/corporate_gala_dinner_setup.png';
import img5 from '@assets/generated_images/wedding_reception_hall_decoration.png';
import img6 from '@assets/generated_images/luxury_wedding_table_setting.png';

export default function PortfolioExample() {
  const images = [
    { src: img1, alt: 'Corporate event outdoor setup', category: 'Corporate Event' },
    { src: img2, alt: 'Luxury birthday celebration', category: 'Birthday Celebration' },
    { src: img3, alt: 'Wedding ceremony decoration', category: 'Wedding Ceremony' },
    { src: img4, alt: 'Corporate gala dinner', category: 'Corporate Gala' },
    { src: img5, alt: 'Wedding reception hall', category: 'Wedding Reception' },
    { src: img6, alt: 'Luxury wedding table', category: 'Wedding Details' },
  ];

  return <Portfolio images={images} />;
}
