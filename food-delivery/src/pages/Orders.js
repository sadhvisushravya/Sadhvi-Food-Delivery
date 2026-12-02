import React, { useEffect, useState } from 'react';
import PageLayout from '../components/PageLayout';
import { ButtonLink, FormError, Muted, Title } from '../components/ui';
import { formatPrice } from '../data/menu';
import api, { errorMessage } from '../api';
import { Address, Divider, OrderCard, OrderHead, Status, SummaryRow, Empty } from './pageElements';

const Orders = () => {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    api
      .get('/orders')
      .then(({ data }) => {
        if (!cancelled) setOrders(data.result);
      })
      .catch((err) => {
        if (!cancelled) setError(errorMessage(err));
      });
    return () => {
      cancelled = true;
    };
  }, []);

  let content;
  if (error) {
    content = <FormError role='alert'>{error}</FormError>;
  } else if (orders === null) {
    content = <Muted>Loading your orders. The server may take up to a minute to wake up...</Muted>;
  } else if (orders.length === 0) {
    content = (
      <Empty>
        <p>You have not placed any orders yet.</p>
        <ButtonLink to='/#menu'>Browse the menu</ButtonLink>
      </Empty>
    );
  } else {
    content = orders.map((order) => (
      <OrderCard key={order.id}>
        <OrderHead>
          <span>{new Date(order.createdAt).toLocaleString('en-IN')}</span>
          <Status>{order.status}</Status>
        </OrderHead>
        <Divider />
        {order.items.map((item) => (
          <SummaryRow key={item.menuId}>
            <span>
              {item.name} x {item.quantity}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </SummaryRow>
        ))}
        <Divider />
        <SummaryRow>
          <strong>Total ({order.paymentMethod})</strong>
          <strong>{formatPrice(order.total)}</strong>
        </SummaryRow>
        <Address>
          Deliver to {order.address.fullName}, {order.address.line1}
          {order.address.landmark ? `, ${order.address.landmark}` : ''}, {order.address.city},{' '}
          {order.address.state} {order.address.pincode} | {order.address.phone}
        </Address>
      </OrderCard>
    ));
  }

  return (
    <PageLayout>
      <Title>My Orders</Title>
      {content}
    </PageLayout>
  );
};

export default Orders;
