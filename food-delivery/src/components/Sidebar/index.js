import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import {
  SidebarContainer,
  CloseButton,
  CloseIcon,
  SidebarMenu,
  SidebarLink,
  SidebarButton,
} from './SidebarElements';

const Sidebar = ({ isOpen, toggle }) => {
  const { user, logout } = useAuth();
  const { count } = useCart();

  return (
    <SidebarContainer isOpen={isOpen} onClick={toggle} aria-hidden={!isOpen}>
      <CloseButton type='button' onClick={toggle} aria-label='Close menu'>
        <CloseIcon />
      </CloseButton>
      <SidebarMenu>
        <SidebarLink to='/#menu'>Menu</SidebarLink>
        <SidebarLink to='/cart'>Cart{count > 0 ? ` (${count})` : ''}</SidebarLink>
        {user ? (
          <>
            <SidebarLink to='/orders'>My Orders</SidebarLink>
            <SidebarButton type='button' onClick={logout}>
              Logout
            </SidebarButton>
          </>
        ) : (
          <>
            <SidebarLink to='/login'>Login</SidebarLink>
            <SidebarLink to='/signup'>Sign Up</SidebarLink>
          </>
        )}
      </SidebarMenu>
    </SidebarContainer>
  );
};

export default Sidebar;
