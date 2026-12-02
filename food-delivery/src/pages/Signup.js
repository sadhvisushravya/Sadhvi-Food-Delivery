import React, { useState } from 'react';
import { Redirect, useLocation } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import { Button, Card, Field, Form, FormError, InlineLink, Muted, Title } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { errorMessage } from '../api';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = ({ name, email, password }) => {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (password.length < 8) errors.password = 'Use at least 8 characters.';
  return errors;
};

const Signup = () => {
  const { user, signup } = useAuth();
  const location = useLocation();
  const from = (location.state && location.state.from && location.state.from.pathname) || '/';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Redirect to={from} />;

  const onChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setBusy(true);
    try {
      await signup(form.name.trim(), form.email.trim(), form.password);
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <PageLayout narrow>
      <Title>Create your account</Title>
      <Card>
        <Form onSubmit={onSubmit} noValidate>
          {error && <FormError role='alert'>{error}</FormError>}
          <Field invalid={!!errors.name}>
            <label htmlFor='name'>Name</label>
            <input
              id='name'
              name='name'
              type='text'
              autoComplete='name'
              value={form.name}
              onChange={onChange}
            />
            {errors.name && <small>{errors.name}</small>}
          </Field>
          <Field invalid={!!errors.email}>
            <label htmlFor='email'>Email</label>
            <input
              id='email'
              name='email'
              type='email'
              autoComplete='email'
              value={form.email}
              onChange={onChange}
            />
            {errors.email && <small>{errors.email}</small>}
          </Field>
          <Field invalid={!!errors.password}>
            <label htmlFor='password'>Password</label>
            <input
              id='password'
              name='password'
              type='password'
              autoComplete='new-password'
              placeholder='At least 8 characters'
              value={form.password}
              onChange={onChange}
            />
            {errors.password && <small>{errors.password}</small>}
          </Field>
          <Button type='submit' disabled={busy}>
            {busy ? 'Creating account...' : 'Sign Up'}
          </Button>
          <Muted>
            Already have an account? <InlineLink to={{ pathname: '/login', state: location.state }}>Login</InlineLink>
          </Muted>
        </Form>
      </Card>
    </PageLayout>
  );
};

export default Signup;
