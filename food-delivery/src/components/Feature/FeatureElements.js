import styled from 'styled-components';
import featureImage from '../../images/feature.jpg';

export const FeatureContainer = styled.section`
  background: linear-gradient(to right, rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.2)),
    url(${featureImage});
  min-height: 420px;
  background-position: center;
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #fff;
  text-align: center;
  padding: 3rem 1rem;
  h1 {
    font-size: clamp(2.5rem, 5vw, 4.5rem);
  }
  p {
    margin-bottom: 1.5rem;
    font-size: clamp(1.2rem, 3vw, 2rem);
  }
`;

export const FeatureButton = styled.button`
  font-size: 1.4rem;
  padding: 0.6rem 3rem;
  border: none;
  background: #ffc500;
  color: #000;
  cursor: pointer;
  transition: 0.2s ease-out;
  &:hover {
    color: #fff;
    background: #e31837;
  }
`;
