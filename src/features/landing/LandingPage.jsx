import React from 'react';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProductGrid from './components/ProductGrid';
import PromoBanner from './components/PromoBanner';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-[1440px] mx-auto px-4 md:px-8 py-6 space-y-16">
        <Hero />
        <Categories />
        <ProductGrid />
        <PromoBanner />
        <Footer />
      </main>
    </div>
  );
};

export default LandingPage;
