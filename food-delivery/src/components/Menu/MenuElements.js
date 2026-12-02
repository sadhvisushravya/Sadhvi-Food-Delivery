import styled from 'styled-components';

export const MenuContainer = styled.section`
  background: #150f0f;
  color: #fff;
  padding: 5rem 1.5rem;
`;

export const MenuInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export const MenuHeading = styled.h1`
  font-size: clamp(2rem, 4vw, 3rem);
  text-align: center;
  margin-bottom: 3rem;
`;

export const CategoryHeading = styled.h2`
  font-size: 2.2rem;
  color: #ffc500;
  margin: 0 0 2rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #3a2e2e;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 3rem 2.5rem;
  margin-bottom: 4rem;
`;

export const Card = styled.article`
  display: flex;
  flex-direction: column;
  line-height: 1.5;
`;

export const CardImg = styled.img`
  width: 100%;
  height: 280px;
  object-fit: cover;
  box-shadow: 8px 8px #fdc500;
  margin-bottom: 1.5rem;
`;

export const CardBody = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.8rem;
`;

export const CardTitle = styled.h3`
  font-weight: 400;
  font-size: 1.8rem;
`;

export const CardDesc = styled.p`
  flex: 1;
  color: #d8cccc;
  font-size: 1.15rem;
`;

export const CardPrice = styled.p`
  font-size: 2rem;
`;

export const AddButton = styled.button`
  font-size: 1.2rem;
  padding: 0.7rem 3rem;
  border: none;
  background: #e31837;
  color: #fff;
  cursor: pointer;
  transition: 0.2s ease-out;
  &:hover {
    background: #ffc500;
    color: #000;
  }
`;
