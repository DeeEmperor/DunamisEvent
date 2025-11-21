import { motion } from 'framer-motion';
import { Award, Target, Star } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-background" data-testid="section-about">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-about-title">
            About Dunamis Event
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 100 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-primary mx-auto mb-12"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-muted-foreground leading-relaxed mb-8"
            data-testid="text-about-description"
          >
            Based in the heart of Lagos, Dunamis Event is your premier partner for creating extraordinary
            celebrations. We specialize in transforming visions into unforgettable experiences, combining
            impeccable attention to detail with sophisticated design and flawless execution.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-muted-foreground leading-relaxed mb-16"
          >
            From intimate gatherings to grand galas, our team brings years of expertise, creativity, and
            passion to every event. We believe that every celebration should be as unique as the people
            behind it, and we're dedicated to making your special moments truly exceptional.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { icon: Award, title: 'Excellence', description: 'Uncompromising quality in every detail' },
              { icon: Target, title: 'Precision', description: 'Flawless execution from start to finish' },
              { icon: Star, title: 'Innovation', description: 'Creative solutions for memorable events' },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                  className="flex flex-col items-center"
                  data-testid={`feature-${item.title.toLowerCase()}`}
                >
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-center">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mt-24" />
    </section>
  );
}
