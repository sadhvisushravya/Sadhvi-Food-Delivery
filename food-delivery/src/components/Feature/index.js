import React from 'react';
import { useHistory } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FeatureContainer, FeatureButton } from './FeatureElements';

const FEATURED_ID = 'truffle-alfredo';

const Feature = () => {
  const { add } = useCart();
  const history = useHistory();

  const orderNow = () => {
    add(FEATURED_ID);
    history.push('/cart');
  };

  return (
    <FeatureContainer>
      <h1>Food of the Day</h1>
      <p>Truffle alfredo sauce topped with 24 carat gold dust.</p>
      <FeatureButton type='button' onClick={orderNow}>
        Order Now
      </FeatureButton>
    </FeatureContainer>
  );
};

export default Feature;
