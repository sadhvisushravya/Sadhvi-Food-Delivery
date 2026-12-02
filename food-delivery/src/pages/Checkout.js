import React, { useState } from 'react';
import { Redirect, useHistory } from 'react-router-dom';
import Swal from 'sweetalert2';
import PageLayout from '../components/PageLayout';
import { Button, Field, Form, FormError, Row, Title } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/menu';
import api, { errorMessage } from '../api';
import {
  CheckoutLayout,
  Divider,
  PaymentBox,
  SummaryCard,
  SummaryRow,
} from './pageElements';

const validate = (form) => {
  const errors = {};
  if (form.fullName.trim().length < 2) errors.fullName = 'Enter your full name.';
  if (!/^\d{10}$/.test(form.phone.trim())) errors.phone = 'Enter a 10 digit mobile number.';
  if (form.line1.trim().length < 5) errors.line1 = 'Enter your delivery address.';
  if (form.city.trim().length < 2) errors.city = 'Enter your city.';
  if (form.state.trim().length < 2) errors.state = 'Enter your state.';
  if (!/^\d{6}$/.test(form.pincode.trim())) errors.pincode = 'Enter a 6 digit pin code.';
  return errors;
};

const Checkout = () => {
  const { user } = useAuth();
  const { lines, total, clear } = useCart();
  const history = useHistory();
  const [form, setForm] = useState({
    fullName: user ? user.name : '',
    phone: '',
    line1: '',
    landmark: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (lines.length === 0) return <Redirect to='/cart' />;

  const onChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      const { data } = await api.post('/orders', {
        items: lines.map((line) => ({ id: line.id, quantity: line.quantity })),
        address: form,
      });
      history.push('/orders');
      clear();
      Swal.fire({
        icon: 'success',
        title: 'Order placed!',
        text: `Your order of ${formatPrice(data.result.total)} will be delivered soon. Pay with cash on delivery.`,
      });
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  const field = (name, label, props = {}) => (
    <Field invalid={!!errors[name]}>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={form[name]} onChange={onChange} {...props} />
      {errors[name] && <small>{errors[name]}</small>}
    </Field>
  );

  return (
    <PageLayout>
      <Title>Checkout</Title>
      <CheckoutLayout>
        <Form onSubmit={onSubmit} noValidate>
          {error && <FormError role='alert'>{error}</FormError>}
          <Row>
            {field('fullName', 'Full name', { autoComplete: 'name' })}
            {field('phone', 'Mobile', { inputMode: 'numeric', maxLength: 10, autoComplete: 'tel' })}
          </Row>
          {field('line1', 'Address', { placeholder: 'House number, street', autoComplete: 'street-address' })}
          {field('landmark', 'Landmark (optional)')}
          <Row>
            {field('city', 'City', { autoComplete: 'address-level2' })}
            {field('state', 'State', { autoComplete: 'address-level1' })}
            {field('pincode', 'Pin code', { inputMode: 'numeric', maxLength: 6, autoComplete: 'postal-code' })}
          </Row>
          <PaymentBox>
            Payment: Cash on Delivery
            <small>Pay in cash when your order arrives.</small>
          </PaymentBox>
          <Button type='submit' disabled={busy}>
            {busy ? 'Placing order...' : `Place Order - ${formatPrice(total)}`}
          </Button>
        </Form>
        <SummaryCard>
          <h2>Order summary</h2>
          <Divider />
          {lines.map((line) => (
            <SummaryRow key={line.id}>
              <span>
                {line.name} x {line.quantity}
              </span>
              <span>{formatPrice(line.lineTotal)}</span>
            </SummaryRow>
          ))}
          <Divider />
          <SummaryRow>
            <strong>Total</strong>
            <strong>{formatPrice(total)}</strong>
          </SummaryRow>
        </SummaryCard>
      </CheckoutLayout>
    </PageLayout>
  );
};

export default Checkout;
