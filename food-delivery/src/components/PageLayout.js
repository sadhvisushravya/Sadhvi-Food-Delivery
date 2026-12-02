import React from 'react';
import Navbar from './Navbar';
import { Page, Container } from './ui';

const PageLayout = ({ narrow, children }) => (
  <>
    <Navbar />
    <Page>
      <Container narrow={narrow}>{children}</Container>
    </Page>
  </>
);

export default PageLayout;
