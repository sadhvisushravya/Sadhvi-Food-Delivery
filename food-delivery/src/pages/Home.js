import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Feature from '../components/Feature';
import Menu from '../components/Menu';

const Home = () => {
  const { hash } = useLocation();

  // Links like /#menu need help scrolling to their section
  useEffect(() => {
    if (hash) {
      const section = document.getElementById(hash.slice(1));
      if (section) section.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <Feature />
      <Menu />
    </>
  );
};

export default Home;
