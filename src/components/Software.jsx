import { motion } from 'framer-motion';
import { Smartphone, Monitor, TabletSmartphone, Laptop } from 'lucide-react';

const platforms = [
  {
    icon: Smartphone,
    title: 'Apple iOS',
    description: 'Native iOS Apps für iPhone und iPad',
    color: '#007AFF',
  },
  {
    icon: Monitor,
    title: 'Apple macOS',
    description: 'Desktop-Anwendungen für Mac',
    color: '#6e6e73',
  },
  {
    icon: TabletSmartphone,
    title: 'Google Android',
    description: 'Android Apps für alle Geräte',
    color: '#3DDC84',
  },
  {
    icon: Laptop,
    title: 'Microsoft Windows',
    description: 'Windows Desktop-Software',
    color: '#0078D4',
  },
];

export default function Software() {
  return (
    <section id="software" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-600 text-sm font-medium mb-4">
            Maßgeschneiderte Lösungen
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            SOFTWARE
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Wir entwickeln individuelle Software für alle gängigen Betriebssysteme.
            Von der Konzeption bis zur Wartung begleiten wir Sie auf dem gesamten Weg.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group bg-gray-50 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300"
            >
              <div
                className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${platform.color}15` }}
              >
                <platform.icon
                  className="w-10 h-10"
                  style={{ color: platform.color }}
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {platform.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {platform.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* VIDITOR Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#f57018]/10 border border-[#f57018]/20">
            <span className="text-[#f57018] font-bold">VIDITOR®</span>
            <span className="text-gray-600">- Unsere eingetragene Software-Marke</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
