import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';

export const Page = styled.main`
  background: #150f0f;
  color: #fff;
  min-height: 70vh;
  padding: 3rem 1.5rem 5rem;
`;

export const Container = styled.div`
  max-width: ${({ narrow }) => (narrow ? '520px' : '1100px')};
  margin: 0 auto;
`;

export const Title = styled.h1`
  font-size: clamp(2rem, 5vw, 3rem);
  margin-bottom: 2rem;
  text-align: center;
`;

const buttonStyles = css`
  display: inline-block;
  font-size: 1.2rem;
  padding: 0.8rem 2rem;
  border: none;
  background: #e31837;
  color: #fff;
  text-align: center;
  cursor: pointer;
  transition: 0.2s ease-out;
  &:hover:not(:disabled) {
    background: #ffc500;
    color: #000;
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Button = styled.button`
  ${buttonStyles}
`;

export const ButtonLink = styled(Link)`
  ${buttonStyles}
`;

export const OutlineLink = styled(Link)`
  ${buttonStyles}
  background: transparent;
  border: 2px solid #ffc500;
  color: #ffc500;
`;

export const Card = styled.div`
  background: #221a1a;
  padding: 2rem;
  box-shadow: 8px 8px #fdc500;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  flex: 1;
  label {
    font-size: 1.2rem;
  }
  input {
    padding: 0.7rem 0.8rem;
    font-size: 1.1rem;
    background: #fff;
    color: #000;
    border: 2px solid ${({ invalid }) => (invalid ? '#ff5b6e' : 'transparent')};
    outline: none;
  }
  input:focus {
    border-color: #ffc500;
  }
  small {
    color: #ff8a98;
    font-size: 1.05rem;
  }
`;

export const Row = styled.div`
  display: flex;
  gap: 1rem;
  @media screen and (max-width: 600px) {
    flex-direction: column;
  }
`;

export const FormError = styled.p`
  background: rgba(227, 24, 55, 0.15);
  border: 1px solid #e31837;
  padding: 0.7rem 1rem;
  color: #ffb3bd;
  font-size: 1.15rem;
`;

export const Muted = styled.p`
  color: #c9bdbd;
  font-size: 1.15rem;
  text-align: center;
`;

export const InlineLink = styled(Link)`
  color: #ffc500;
  &:hover {
    text-decoration: underline;
  }
`;
