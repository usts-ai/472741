import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Properties: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('Tous');

  const filters = ['Tous', 'Appartement', 'Maison', 'Bureau', 'Local'];

  const properties = [
    {
      id: 1,
      type: 'Appartement',
      title: 'Appartement moderne centre-ville',
      location: 'Paris 15ème',
      price: '450 000 €',
      surface: '75 m²',
      rooms: '3 pièces',
      image:
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    },
    {
      id: 2,
      type: 'Maison',
      title: 'Villa avec jardin',
      location: 'Lyon, Rhône',
      price: '680 000 €',
      surface: '120 m²',
      rooms: '5 pièces',
      image:
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    },
    {
      id: 3,
      type: 'Bureau',
      title: 'Espace de coworking',
      location: 'Marseille 1er',
      price: '320 000 €',
      surface: '200 m²',
      rooms: 'Open space',
      image:
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    },
    {
      id: 4,
      type: 'Appartement',
      title: 'Loft design',
      location: 'Bordeaux',
      price: '520 000 €',
      surface: '95 m²',
      rooms: '4 pièces',
      image:
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    },
    {
      id: 5,
      type: 'Local',
      title: 'Local commercial',
      location: 'Toulouse',
      price: '280 000 €',
      surface: '150 m²',
      rooms: 'Commercial',
      image:
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80',
    },
    {
      id: 6,
      type: 'Maison',
      title: 'Maison de caractère',
      location: 'Nice',
      price: '890 000 €',
      surface: '180 m²',
      rooms: '6 pièces',
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    },
  ];

  const filteredProperties =
    selectedFilter === 'Tous'
      ? properties
      : properties.filter((p) => p.type === selectedFilter);

  return (
    <section id="biens" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-[#355E3B] mb-4">
            Découvrez nos biens
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Parcourez notre sélection de biens immobiliers exceptionnels
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedFilter === filter
                  ? 'bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#4A90E2] text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {property.type}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#355E3B] mb-2">
                    {property.title}
                  </h3>
                  <p className="text-gray-600 mb-4 flex items-center">
                    <svg
                      className="w-5 h-5 mr-2 text-[#4A90E2]"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {property.location}
                  </p>
                  <div className="flex justify-between items-center mb-4 text-sm text-gray-600">
                    <span>{property.surface}</span>
                    <span>{property.rooms}</span>
                  </div>
                  <div className="text-2xl font-bold text-[#355E3B]">
                    {property.price}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Properties;
