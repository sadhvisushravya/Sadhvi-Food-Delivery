import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FaTimes } from 'react-icons/fa';

export const SidebarContainer = styled.aside`
  position: fixed;
  z-index: 999;
  top: 0;
  right: ${({ isOpen }) => (isOpen ? '0' : '-1000px')};
  width: 350px;
  height: 100%;
  background: #ffc500;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2rem;
  transition: 0.3s ease-in-out;
  @media screen and (max-width: 400px) {
    width: 100%;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 1.2rem;
  right: 1.5rem;
  background: transparent;
  border: none;
  color: #000;
  font-size: 2rem;
  cursor: pointer;
`;

export const CloseIcon = styled(FaTimes)``;

export const SidebarMenu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  text-align: center;
`;

export const SidebarLink = styled(Link)`
  font-size: 1.8rem;
  color: #000;
  transition: 0.2s ease-in-out;
  &:hover {
    color: #e31837;
  }
`;

export const SidebarButton = styled.button`
  background: none;
  border: none;
  font-size: 1.8rem;
  color: #000;
  cursor: pointer;
  transition: 0.2s ease-in-out;
  &:hover {
    color: #e31837;
  }
`;
