import { motion } from 'framer-motion';
import { SiInstagram, SiWhatsapp, SiFacebook } from 'react-icons/si';

interface FooterProps {
  whatsappNumber?: string;
  instagramUrl?: string;
  facebookUrl?: string;
}

export default function Footer({
  whatsappNumber = "2348012345678",
  instagramUrl = "https://instagram.com/dunamisevent",
  facebookUrl = "https://facebook.com/dunamisevent"
}: FooterProps) {
  const socialLinks = [
    {
      name: 'Instagram',
      icon: SiInstagram,
      url: instagramUrl,
      testId: 'link-social-instagram',
    },
    {
      name: 'WhatsApp',
      icon: SiWhatsapp,
      url: `https://wa.me/${whatsappNumber}`,
      testId: 'link-social-whatsapp',
    },
    {
      name: 'Facebook',
      icon: SiFacebook,
      url: facebookUrl,
      testId: 'link-social-facebook',
    },
  ];

  return (
    <footer className="bg-background border-t border-border py-12" data-testid="footer">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h3 className="font-serif text-2xl font-bold text-foreground mb-2">
              Dunamis <span className="text-primary">Event</span>
            </h3>
            <p className="text-muted-foreground text-sm">Premium Event Planning in Lagos</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-6"
          >
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                  data-testid={social.testId}
                  aria-label={social.name}
                >
                  <Icon size={20} />
                </motion.a>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent"
          />

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-muted-foreground text-sm"
            data-testid="text-copyright"
          >
            © 2025 Dunamis Event. All rights reserved.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
