import React from 'react';
import HeroSection from './HeroSection';
import FeaturedProducts from './FeaturedProducts';
import CategoriesSection from './CategoriesSection';
import BannerSection from './BannerSection';
import NewsletterSection from './NewsletterSection';
import Layout from '../../components/layout';

const Home = () => {
  return (
    <Layout>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <BannerSection />
      <NewsletterSection />
    </Layout>
  );
};

export default Home;