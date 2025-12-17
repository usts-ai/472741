import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Properties from '../components/Properties';
import Extension from '../components/Extension';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Properties />
      <Extension />
      <Footer />
    </div>
  );
};

export default HomePage;
