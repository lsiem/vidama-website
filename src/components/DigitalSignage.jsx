import { motion } from 'framer-motion';
import { Monitor, Store, Building2, Hospital, Check } from 'lucide-react';

const useCases = [
  { icon: Store, title: 'Instore TV im Point of Sale' },
  { icon: Building2, title: 'Bankfilialen und Versicherungsagenturen' },
  { icon: Monitor, title: 'Aufenthaltsräume und Wartezonen' },
  { icon: Hospital, title: 'Arztpraxen, Krankenhäuser, Behörden' },
];

const benefits = [
  'Erwecken Sie mehr Kundenaufmerksamkeit',
  'Schalten Sie zeit- und zielgruppenorientierte Werbung',
  'Flexiblere Handhabung gegenüber Printmedien',
  'Zeitnahe Umsetzung von Werbekampagnen',
];

export default function DigitalSignage() {
  return (
    <section id="digital-signage" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#f57018]/10 text-[#f57018] text-sm font-medium mb-4">
            Unsere Kernkompetenz
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            DIGITAL SIGNAGE
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Digital Signage ist eine digitale Beschilderung als Kombination von Monitoren,
            PC-Systemen, einer Netzwerkanbindung und einer Management-Software. Mit Digital
            Signage lassen sich animierte Informationen und Werbeaussagen zeitgemäß darstellen.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Use Cases */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Einsatzbereiche
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {useCases.map((useCase, index) => (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-[#f57018]/5 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#f57018]/10 flex items-center justify-center shrink-0 group-hover:bg-[#f57018]/20 transition-colors">
                    <useCase.icon className="w-6 h-6 text-[#f57018]" />
                  </div>
                  <span className="font-medium text-gray-900">{useCase.title}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] rounded-3xl p-8 md:p-12"
          >
            <h3 className="text-2xl font-bold text-white mb-8">
              Ihre Vorteile
            </h3>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-8 h-8 rounded-full bg-[#f57018] flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-gray-300">{benefit}</span>
                </motion.div>
              ))}
            </div>

            <p className="mt-8 text-gray-400 leading-relaxed">
              Mit unserer langjährigen Erfahrung und unserem Know-How rüsten wir Sie
              mit modernster Werbetechnik aus. Inhalte können sogar mit einer Touch-Funktion
              interaktiv vom Kunden bedient werden.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
