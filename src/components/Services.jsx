import { motion } from 'framer-motion';
import { Tv, Video, Cog } from 'lucide-react';

const services = [
  {
    icon: Tv,
    title: 'Digital Signage',
    description: 'Digitale Beschilderung als Kombination von Monitoren, PC-Systemen, Netzwerkanbindung und Management-Software für zeitgemäße, animierte Informationen und Werbung.',
    href: '#digital-signage',
    color: '#f57018',
  },
  {
    icon: Video,
    title: 'Media Production',
    description: 'Professionelle Medienproduktion inkl. 2D/3D-Animationen, Filmproduktion, Post-Production, Renderings und Audioproduktion.',
    href: '#media-production',
    color: '#8b5cf6',
  },
  {
    icon: Cog,
    title: 'Software',
    description: 'Individuelle Softwareentwicklung für iOS, macOS, Android und Windows. Maßgeschneiderte Lösungen für Ihre Anforderungen.',
    href: '#software',
    color: '#06b6d4',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Services() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            UNSERE LEISTUNGEN
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Von Digital Signage über Medienproduktion bis zur Softwareentwicklung -
            wir bieten Ihnen maßgeschneiderte Lösungen aus einer Hand.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.a
              key={service.title}
              href={service.href}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${service.color}15` }}
              >
                <service.icon
                  size={32}
                  style={{ color: service.color }}
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#f57018] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 flex items-center text-[#f57018] font-medium">
                <span>Mehr erfahren</span>
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
