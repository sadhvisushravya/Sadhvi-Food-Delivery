import React, { useState } from 'react';
import { Redirect, useLocation } from 'react-router-dom';
import PageLayout from '../components/PageLayout';
import { Button, Card, Field, Form, FormError, InlineLink, Muted, Title } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { errorMessage } from '../api';

const Login = () => {
  const { user, login } = useAuth();
  const location = useLocation();
  const from = (location.state && location.state.from && location.state.from.pathname) || '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (user) return <Redirect to={from} />;

  const onChange = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.email.trim() || !form.password) {
      setError('Enter your email and password.');
      return;
    }
    setBusy(true);
    try {
      await login(form.email.trim(), form.password);
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  };

  return (
    <PageLayout narrow>
      <Title>Welcome back</Title>
      <Card>
        <Form onSubmit={onSubmit} noValidate>
          {error && <FormError role='alert'>{error}</FormError>}
          <Field>
            <label htmlFor='email'>Email</label>
            <input
              id='email'
              name='email'
              type='email'
              autoComplete='email'
              value={form.email}
              onChange={onChange}
            />
          </Field>
          <Field>
            <label htmlFor='password'>Password</label>
            <input
              id='password'
              name='password'
              type='password'
              autoComplete='current-password'
              value={form.password}
              onChange={onChange}
            />
          </Field>
          <Button type='submit' disabled={busy}>
            {busy ? 'Logging in...' : 'Login'}
          </Button>
          <Muted>
            New here? <InlineLink to={{ pathname: '/signup', state: location.state }}>Create an account</InlineLink>
          </Muted>
        </Form>
      </Card>
    </PageLayout>
  );
};

export default Login;
