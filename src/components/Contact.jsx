import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Building2 } from 'lucide-react';

export default function Contact() {
  return (
    <section id="kontakt" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-[#f57018]/10 text-[#f57018] text-sm font-medium mb-4">
            Wir freuen uns auf Sie
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            KONTAKT
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Haben Sie Fragen oder möchten Sie ein Projekt besprechen?
            Kontaktieren Sie uns - wir sind für Sie da!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl bg-[#f57018]/10 flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-[#f57018]" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">VIDAMA GmbH</h3>
                  <p className="text-gray-600">Digital Signage • Media • Software</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Adresse</p>
                    <p className="text-gray-600">Kleine Kirchenstraße 8</p>
                    <p className="text-gray-600">26122 Oldenburg</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Telefon</p>
                    <a
                      href="tel:+494413901290"
                      className="text-[#f57018] hover:underline"
                    >
                      +49 441 390 129-0
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">E-Mail</p>
                    <p className="text-gray-600">info@vidama.de</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4">Geschäftsführer</h4>
                <p className="text-gray-600">Andreas Bamberger, Joachim Bendt</p>
              </div>

              <a
                href="https://www.google.de/maps/dir//VIDAMA+GmbH,+Kleine+Kirchenstraße,+26122,+Oldenburg/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#f57018] text-white font-semibold rounded-full hover:bg-[#d45a0a] transition-colors"
              >
                <MapPin className="w-5 h-5" />
                Auf Karte anzeigen
              </a>
            </div>
          </motion.div>

          {/* Map / Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0f1a] rounded-3xl p-8 md:p-12 h-full flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-white mb-6">
                Handelsregister
              </h3>
              <div className="space-y-4 text-gray-300">
                <p><span className="text-gray-500">Amtsgericht:</span> Oldenburg</p>
                <p><span className="text-gray-500">HRB:</span> 203362</p>
                <p><span className="text-gray-500">USt-IdNr.:</span> DE265473885</p>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-700">
                <h4 className="text-xl font-bold text-white mb-4">Markenhinweis</h4>
                <p className="text-gray-400">
                  <span className="text-[#f57018] font-bold">VIDAMA®</span> und{' '}
                  <span className="text-[#f57018] font-bold">VIDITOR®</span> sind
                  eingetragene Marken der VIDAMA GmbH.
                </p>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-700">
                <h4 className="text-xl font-bold text-white mb-4">Sponsoring</h4>
                <p className="text-gray-400 mb-4">
                  Wir sind offizieller Sponsoringpartner der:
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="http://ewe-baskets.de/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
                  >
                    EWE Baskets Oldenburg
                  </a>
                  <a
                    href="http://www.vfl-oldenburg-handball.de/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors"
                  >
                    VfL Oldenburg
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
