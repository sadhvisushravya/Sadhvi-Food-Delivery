import React from 'react';
import Navbar from '../Navbar';
import { HeroContainer, HeroItems, HeroH1, HeroP, HeroBtn } from './HeroElements';

const Hero = () => {
  return (
    <HeroContainer>
      <Navbar overlay />
      <HeroItems>
        <HeroH1>Bliss on a Plate, Blessed to taste</HeroH1>
        <HeroP>Delivery in 30 minutes</HeroP>
        <HeroBtn to='/#menu'>View Menu</HeroBtn>
      </HeroItems>
    </HeroContainer>
  );
};

export default Hero;
