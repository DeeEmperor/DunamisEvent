import { motion } from 'framer-motion';
import { Heart, Building2, Cake, Sparkles, Users, Calculator } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const services = [
  {
    icon: Heart,
    title: 'Weddings',
    description: 'Exquisite wedding planning and coordination for your perfect day',
  },
  {
    icon: Building2,
    title: 'Corporate Events',
    description: 'Professional corporate gatherings, galas, and business celebrations',
  },
  {
    icon: Cake,
    title: 'Birthdays',
    description: 'Memorable birthday celebrations tailored to your unique style',
  },
  {
    icon: Sparkles,
    title: 'Decoration',
    description: 'Stunning event decor that transforms any venue into magic',
  },
  {
    icon: Users,
    title: 'Vendor Coordination',
    description: 'Seamless management of all your event vendors and suppliers',
  },
  {
    icon: Calculator,
    title: 'Budget Planning',
    description: 'Smart budget management to maximize value and minimize stress',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-background" data-testid="section-services">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-services-title">
            Our Services
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-primary mx-auto mb-6"
          />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive event solutions designed to bring your vision to life with elegance and precision
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                data-testid={`card-service-${service.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <Card className="group relative overflow-visible h-full hover-elevate active-elevate-2 transition-all duration-300 border-card-border">
                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/30 to-primary/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10"
                    initial={false}
                  />
                  <CardHeader className="space-y-4 p-8">
                    <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-serif text-foreground">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-base text-muted-foreground leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-24" />
    </section>
  );
}
