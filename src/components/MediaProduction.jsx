import { motion } from 'framer-motion';
import { Layers, Box, Film, Palette, Disc3, Music } from 'lucide-react';

const services = [
  { icon: Layers, title: '2D- und 3D-Animationen' },
  { icon: Box, title: '3D-Renderings für Architektur und Konstruktion' },
  { icon: Film, title: 'Filmproduktion inkl. kompletter Post-Production' },
  { icon: Palette, title: 'Film- und Videoretusche' },
  { icon: Disc3, title: 'Anfertigung von Datenträgern sowie Datenwandlung' },
  { icon: Music, title: 'Audioproduktion' },
];

export default function MediaProduction() {
  return (
    <section id="media-production" className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(45deg, #f57018 25%, transparent 25%),
                           linear-gradient(-45deg, #f57018 25%, transparent 25%),
                           linear-gradient(45deg, transparent 75%, #f57018 75%),
                           linear-gradient(-45deg, transparent 75%, #f57018 75%)`,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-purple-500/20 text-purple-400 text-sm font-medium mb-4">
            Kreative Exzellenz
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            MEDIA PRODUCTION
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Wir produzieren mediale Inhalte in verschiedensten Formaten.
            Von der Konzeption bis zur Fertigstellung - alles aus einer Hand.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
                  {service.title}
                </h3>
              </div>

              {/* Decorative gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/5 group-hover:to-pink-500/5 transition-all duration-300 -z-10" />
            </motion.div>
          ))}
        </div>

        {/* Showreel CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20">
            <div className="text-left">
              <h4 className="text-xl font-bold text-white">VIDAMA Showreel</h4>
              <p className="text-gray-400">Sehen Sie unsere Arbeiten in Aktion</p>
            </div>
            <a
              href="https://vimeo.com/542568059"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
            >
              Showreel ansehen
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
