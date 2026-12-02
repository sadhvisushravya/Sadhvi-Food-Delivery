import React from 'react';
import { useHistory } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import { Button, ButtonLink, OutlineLink, Title } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/menu';
import {
  Actions,
  Empty,
  Line,
  LineName,
  LinePrice,
  LineTotal,
  Lines,
  Quantity,
  RemoveButton,
  RoundButton,
  Summary,
  Thumb,
} from './pageElements';

const Cart = () => {
  const { lines, count, total, setQuantity, remove } = useCart();
  const { user } = useAuth();
  const history = useHistory();

  if (lines.length === 0) {
    return (
      <PageLayout>
        <Title>Your Cart</Title>
        <Empty>
          <p>Your cart is empty.</p>
          <ButtonLink to='/#menu'>Browse the menu</ButtonLink>
        </Empty>
      </PageLayout>
    );
  }

  // Logged-out visitors are sent to log in first and then brought back to checkout
  const checkout = () => history.push('/checkout');

  return (
    <PageLayout>
      <Title>Your Cart</Title>
      <Lines>
        {lines.map((line) => (
          <Line key={line.id}>
            <Thumb src={line.img} alt={line.alt} />
            <div>
              <LineName>{line.name}</LineName>
              <LinePrice>{formatPrice(line.price)} each</LinePrice>
            </div>
            <Quantity>
              <RoundButton
                type='button'
                aria-label={`Decrease quantity of ${line.name}`}
                onClick={() => setQuantity(line.id, line.quantity - 1)}
              >
                -
              </RoundButton>
              <span aria-live='polite'>{line.quantity}</span>
              <RoundButton
                type='button'
                aria-label={`Increase quantity of ${line.name}`}
                disabled={line.quantity >= 20}
                onClick={() => setQuantity(line.id, line.quantity + 1)}
              >
                +
              </RoundButton>
            </Quantity>
            <LineTotal>{formatPrice(line.lineTotal)}</LineTotal>
            <RemoveButton type='button' onClick={() => remove(line.id)}>
              Remove
            </RemoveButton>
          </Line>
        ))}
      </Lines>
      <Summary>
        <p>
          Total ({count} {count === 1 ? 'item' : 'items'}): {formatPrice(total)}
        </p>
        <Actions>
          <OutlineLink to='/#menu'>Add more items</OutlineLink>
          <Button type='button' onClick={checkout}>
            {user ? 'Checkout' : 'Login to checkout'}
          </Button>
        </Actions>
      </Summary>
    </PageLayout>
  );
};

export default Cart;
