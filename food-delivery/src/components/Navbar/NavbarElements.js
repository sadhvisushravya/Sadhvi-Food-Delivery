import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const Nav = styled.nav`
  position: ${({ overlay }) => (overlay ? 'absolute' : 'relative')};
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  background: ${({ overlay }) => (overlay ? 'transparent' : '#150f0f')};
  color: #fff;
  @media screen and (max-width: 500px) {
    padding: 0 1rem;
  }
`;

export const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 2.2rem;
  font-weight: 700;
  white-space: nowrap;
  img {
    width: 40px;
    height: 40px;
  }
  @media screen and (max-width: 500px) {
    font-size: 1.7rem;
    img {
      width: 32px;
      height: 32px;
    }
  }
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  font-size: 1.5rem;
`;

export const TextLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  @media screen and (max-width: 768px) {
    display: none;
  }
`;

export const NavItem = styled(Link)`
  transition: 0.2s ease-out;
  &:hover {
    color: #ffc500;
  }
`;

export const LinkButton = styled.button`
  background: none;
  border: none;
  color: inherit;
  font-size: inherit;
  cursor: pointer;
  transition: 0.2s ease-out;
  &:hover {
    color: #ffc500;
  }
`;

export const Greeting = styled.span`
  color: #ffc500;
`;

export const CartLink = styled(Link)`
  position: relative;
  display: flex;
  align-items: center;
  font-size: 1.9rem;
  transition: 0.2s ease-out;
  &:hover {
    color: #ffc500;
  }
`;

export const Badge = styled.span`
  position: absolute;
  top: -10px;
  right: -12px;
  min-width: 22px;
  height: 22px;
  padding: 0 5px;
  border-radius: 11px;
  background: #e31837;
  color: #fff;
  font-size: 1rem;
  line-height: 22px;
  text-align: center;
`;

export const MenuToggle = styled.button`
  display: none;
  background: none;
  border: none;
  color: #fff;
  font-size: 1.9rem;
  cursor: pointer;
  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
  }
`;
