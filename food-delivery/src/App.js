import React, { useEffect } from 'react';
import { BrowserRouter as Router, Redirect, Route, Switch, useLocation } from 'react-router-dom';
import { GlobalStyle } from './globalStyles';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import PrivateRoute from './components/PrivateRoute';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import NotFound from './pages/NotFound';
import api from './api';

// Start at the top of each new page (links with a #section scroll to it instead)
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function App() {
  // The free server sleeps when idle; ping it now so it is awake by the time someone signs up
  useEffect(() => {
    api.get('/').catch(() => {});
  }, []);

  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <GlobalStyle />
          <ScrollToTop />
          <Switch>
            <Route path='/' exact component={Home} />
            <Route path='/login' component={Login} />
            <Route path='/signup' component={Signup} />
            <Route path='/cart' component={Cart} />
            <PrivateRoute path='/checkout' component={Checkout} />
            <PrivateRoute path='/orders' component={Orders} />
            <Redirect from='/s' to='/signup' />
            <Redirect from='/final' to='/checkout' />
            <Route component={NotFound} />
          </Switch>
          <Footer />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
