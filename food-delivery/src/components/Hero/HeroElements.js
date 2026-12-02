import styled from 'styled-components';
import { Link } from 'react-router-dom';
import heroImage from '../../images/hero.jpg';

export const HeroContainer = styled.section`
  position: relative;
  background: linear-gradient(to right, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.15)),
    url(${heroImage});
  height: 100vh;
  min-height: 560px;
  background-position: center;
  background-size: cover;
  display: flex;
  align-items: center;
  padding: 80px calc((100vw - 1300px) / 2) 0;
`;

export const HeroItems = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0 2rem;
  max-width: 700px;
  color: #fff;
  text-transform: uppercase;
  @media screen and (max-width: 650px) {
    max-width: 100%;
  }
`;

export const HeroH1 = styled.h1`
  font-size: clamp(2.2rem, 7vw, 4rem);
  line-height: 1.1;
  margin-bottom: 1.5rem;
  letter-spacing: 3px;
  box-shadow: 3px 5px #e9ba23;
  padding-right: 1rem;
`;

export const HeroP = styled.p`
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  margin-bottom: 2rem;
`;

export const HeroBtn = styled(Link)`
  font-size: 1.5rem;
  padding: 0.8rem 3rem;
  background: #e31837;
  color: #fff;
  transition: 0.2s ease-out;
  &:hover {
    background: #ffc500;
    color: #000;
  }
`;
