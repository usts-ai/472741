import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      icon: '🔌',
      title: 'Extension Chrome',
      description:
        'Extraction automatique des données depuis AC3, Modelo et Apimo en un seul clic',
      color: 'from-[#4A90E2] to-[#355E3B]',
    },
    {
      icon: '🔍',
      title: 'Recherche multicritères',
      description:
        'Trouvez rapidement le bien idéal grâce à notre moteur de recherche avancé',
      color: 'from-[#7D7D7D] to-[#4A90E2]',
    },
    {
      icon: '📱',
      title: 'Interface responsive',
      description:
        'Accédez à votre plateforme depuis n\'importe quel appareil, partout et à tout moment',
      color: 'from-[#355E3B] to-[#D2B48C]',
    },
    {
      icon: '🔐',
      title: 'Sécurité renforcée',
      description:
        'Authentification sécurisée avec JWT et OAuth2 pour protéger vos données',
      color: 'from-[#D2B48C] to-[#7D7D7D]',
    },
    {
      icon: '⚡',
      title: 'Synchronisation temps réel',
      description:
        'Mise à jour automatique des données entre la plateforme et vos logiciels métiers',
      color: 'from-[#4A90E2] to-[#7D7D7D]',
    },
    {
      icon: '📊',
      title: 'Tableau de bord',
      description:
        'Suivez vos statistiques et gérez efficacement votre portefeuille immobilier',
      color: 'from-[#355E3B] to-[#4A90E2]',
    },
  ];

  return (
    <section
      id="fonctionnalites"
      className="py-20 bg-gradient-to-b from-white to-gray-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-[#355E3B] mb-4">
            Fonctionnalités puissantes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tout ce dont vous avez besoin pour gérer efficacement votre activité
            immobilière
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border border-gray-100"
            >
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl mb-6 shadow-lg`}
              >
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#355E3B] mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
