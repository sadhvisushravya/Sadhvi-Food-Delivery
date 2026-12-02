import styled from 'styled-components';

export const Lines = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-bottom: 2rem;
`;

export const Line = styled.div`
  display: grid;
  grid-template-columns: 90px 1fr auto auto auto;
  align-items: center;
  gap: 1.2rem;
  background: #221a1a;
  padding: 1rem;
  @media screen and (max-width: 700px) {
    grid-template-columns: 70px 1fr auto;
    grid-template-areas:
      'img info remove'
      'img qty total';
    > :nth-child(1) {
      grid-area: img;
    }
    > :nth-child(2) {
      grid-area: info;
    }
    > :nth-child(3) {
      grid-area: qty;
    }
    > :nth-child(4) {
      grid-area: total;
      text-align: right;
    }
    > :nth-child(5) {
      grid-area: remove;
    }
  }
`;

export const Thumb = styled.img`
  width: 90px;
  height: 90px;
  object-fit: cover;
  @media screen and (max-width: 700px) {
    width: 70px;
    height: 70px;
  }
`;

export const LineName = styled.h3`
  font-weight: 400;
  font-size: 1.6rem;
`;

export const LinePrice = styled.p`
  color: #c9bdbd;
  font-size: 1.1rem;
`;

export const Quantity = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.4rem;
  span {
    min-width: 1.5rem;
    text-align: center;
  }
`;

export const RoundButton = styled.button`
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 50%;
  background: #ffc500;
  color: #000;
  font-size: 1.3rem;
  line-height: 1;
  cursor: pointer;
  transition: 0.2s ease-out;
  &:hover:not(:disabled) {
    background: #e31837;
    color: #fff;
  }
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const LineTotal = styled.p`
  font-size: 1.5rem;
  min-width: 90px;
  text-align: right;
`;

export const RemoveButton = styled.button`
  background: none;
  border: none;
  color: #ff8a98;
  font-size: 1.1rem;
  cursor: pointer;
  &:hover {
    text-decoration: underline;
  }
`;

export const Summary = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: flex-end;
  font-size: 1.8rem;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: flex-end;
`;

export const Empty = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding: 3rem 0;
  font-size: 1.5rem;
  text-align: center;
`;

export const CheckoutLayout = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 2.5rem;
  align-items: start;
  @media screen and (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;

export const SummaryCard = styled.div`
  background: #221a1a;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  font-size: 1.3rem;
`;

export const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid #3a2e2e;
`;

export const PaymentBox = styled.div`
  border: 2px solid #ffc500;
  padding: 0.8rem 1rem;
  font-size: 1.2rem;
  small {
    display: block;
    color: #c9bdbd;
    font-size: 1.05rem;
  }
`;

export const OrderCard = styled.article`
  background: #221a1a;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  font-size: 1.25rem;
`;

export const OrderHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const Status = styled.span`
  background: #ffc500;
  color: #000;
  padding: 0.1rem 0.8rem;
`;

export const Address = styled.p`
  color: #c9bdbd;
  font-size: 1.1rem;
`;
