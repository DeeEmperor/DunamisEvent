import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

import heroImage from '@assets/generated_images/luxury_wedding_table_setting.png';
import img1 from '@assets/generated_images/corporate_event_outdoor_setup.png';
import img2 from '@assets/generated_images/luxury_birthday_celebration_setup.png';
import img3 from '@assets/generated_images/wedding_ceremony_aisle_decoration.png';
import img4 from '@assets/generated_images/corporate_gala_dinner_setup.png';
import img5 from '@assets/generated_images/wedding_reception_hall_decoration.png';
import img6 from '@assets/generated_images/luxury_wedding_table_setting.png';

export default function Home() {
  const whatsappNumber = "2348012345678";
  const email = "info@dunamisevent.com";
  const location = "Lagos, Nigeria";
  const phone = "+234 801 234 5678";

  const portfolioImages = [
    { src: img1, alt: 'Corporate event outdoor setup', category: 'Corporate Event' },
    { src: img2, alt: 'Luxury birthday celebration', category: 'Birthday Celebration' },
    { src: img3, alt: 'Wedding ceremony decoration', category: 'Wedding Ceremony' },
    { src: img4, alt: 'Corporate gala dinner', category: 'Corporate Gala' },
    { src: img5, alt: 'Wedding reception hall', category: 'Wedding Reception' },
    { src: img6, alt: 'Luxury wedding table', category: 'Wedding Details' },
  ];

  return (
    <div className="min-h-screen">
      <Navbar whatsappNumber={whatsappNumber} />
      <Hero backgroundImage={heroImage} whatsappNumber={whatsappNumber} />
      <Services />
      <Portfolio images={portfolioImages} />
      <About />
      <Contact
        whatsappNumber={whatsappNumber}
        email={email}
        location={location}
        phone={phone}
      />
      <Footer
        whatsappNumber={whatsappNumber}
        instagramUrl="https://instagram.com/dunamisevent"
        facebookUrl="https://facebook.com/dunamisevent"
      />
    </div>
  );
}
