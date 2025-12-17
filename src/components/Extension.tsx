import React from 'react';
import { motion } from 'framer-motion';

const Extension: React.FC = () => {
  return (
    <section
      id="extension"
      className="py-20 bg-gradient-to-br from-[#355E3B] via-[#4A90E2] to-[#7D7D7D] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Extension Chrome{' '}
                <span className="text-[#D2B48C]">révolutionnaire</span>
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Extrayez automatiquement les données de vos logiciels métiers
                (AC3, Modelo, Apimo) directement depuis votre navigateur. Plus
                besoin de saisie manuelle, tout est automatisé !
              </p>

              <div className="space-y-6">
                {[
                  {
                    title: 'Installation en 2 minutes',
                    description:
                      'Ajoutez l\'extension à Chrome et connectez-vous à votre compte',
                  },
                  {
                    title: 'Extraction en un clic',
                    description:
                      'Cliquez sur le bouton de l\'extension depuis votre logiciel métier',
                  },
                  {
                    title: 'Synchronisation automatique',
                    description:
                      'Vos données sont publiées instantanément sur la plateforme',
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-white/80">{feature.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="mt-8 bg-white text-[#355E3B] px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all"
              >
                Installer l&apos;extension
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl">
                <div className="bg-white rounded-lg p-6 shadow-xl">
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-32 bg-gradient-to-br from-[#4A90E2] to-[#355E3B] rounded-lg flex items-center justify-center mt-4">
                      <div className="text-white text-center">
                        <div className="text-4xl mb-2">🔌</div>
                        <div className="font-bold">Extension Immo Link</div>
                        <div className="text-sm mt-2">Données extraites !</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Extension;
