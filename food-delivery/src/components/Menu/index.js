import React from 'react';
import Swal from 'sweetalert2';
import { useCart } from '../../context/CartContext';
import { CATEGORIES, MENU, formatPrice } from '../../data/menu';
import {
  MenuContainer,
  MenuInner,
  MenuHeading,
  CategoryHeading,
  Grid,
  Card,
  CardImg,
  CardBody,
  CardTitle,
  CardDesc,
  CardPrice,
  AddButton,
} from './MenuElements';

const toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 1500,
  timerProgressBar: true,
});

const Menu = () => {
  const { add } = useCart();

  const addToCart = (item) => {
    add(item.id);
    toast.fire({ icon: 'success', title: `${item.name} added to cart` });
  };

  return (
    <MenuContainer id='menu'>
      <MenuInner>
        <MenuHeading>Choose your Favorite</MenuHeading>
        {CATEGORIES.map((category) => (
          <div key={category}>
            <CategoryHeading>{category}</CategoryHeading>
            <Grid>
              {MENU.filter((item) => item.category === category).map((item) => (
                <Card key={item.id}>
                  <CardImg src={item.img} alt={item.alt} loading='lazy' />
                  <CardBody>
                    <CardTitle>{item.name}</CardTitle>
                    <CardDesc>{item.desc}</CardDesc>
                    <CardPrice>{formatPrice(item.price)}</CardPrice>
                    <AddButton type='button' onClick={() => addToCart(item)}>
                      Add to Cart
                    </AddButton>
                  </CardBody>
                </Card>
              ))}
            </Grid>
          </div>
        ))}
      </MenuInner>
    </MenuContainer>
  );
};

export default Menu;
