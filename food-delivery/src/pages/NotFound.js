import React from 'react';
import PageLayout from '../components/PageLayout';
import { ButtonLink, Title } from '../components/ui';
import { Empty } from './pageElements';

const NotFound = () => (
  <PageLayout>
    <Title>Page not found</Title>
    <Empty>
      <p>We could not find that page.</p>
      <ButtonLink to='/'>Back to home</ButtonLink>
    </Empty>
  </PageLayout>
);

export default NotFound;
