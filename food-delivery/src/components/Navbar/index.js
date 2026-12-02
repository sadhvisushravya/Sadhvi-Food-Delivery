import React, { useState } from 'react';
import { FaBars, FaShoppingCart } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import Sidebar from '../Sidebar';
import {
  Nav,
  Brand,
  Right,
  TextLinks,
  NavItem,
  LinkButton,
  Greeting,
  CartLink,
  Badge,
  MenuToggle,
} from './NavbarElements';

const Navbar = ({ overlay }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const { count } = useCart();
  const toggle = () => setIsOpen((open) => !open);

  return (
    <>
      <Nav overlay={overlay}>
        <Brand to='/'>
          <img src={`${process.env.PUBLIC_URL}/logo192.png`} alt='' />
          The Food Cart
        </Brand>
        <Right>
          <TextLinks>
            <NavItem to='/#menu'>Menu</NavItem>
            {user ? (
              <>
                <NavItem to='/orders'>My Orders</NavItem>
                <Greeting>Hi, {user.name.split(' ')[0]}</Greeting>
                <LinkButton type='button' onClick={logout}>
                  Logout
                </LinkButton>
              </>
            ) : (
              <>
                <NavItem to='/login'>Login</NavItem>
                <NavItem to='/signup'>Sign Up</NavItem>
              </>
            )}
          </TextLinks>
          <CartLink to='/cart' aria-label={`Cart, ${count} items`}>
            <FaShoppingCart />
            {count > 0 && <Badge>{count}</Badge>}
          </CartLink>
          <MenuToggle type='button' onClick={toggle} aria-label='Open menu'>
            <FaBars />
          </MenuToggle>
        </Right>
      </Nav>
      <Sidebar isOpen={isOpen} toggle={toggle} />
    </>
  );
};

export default Navbar;
