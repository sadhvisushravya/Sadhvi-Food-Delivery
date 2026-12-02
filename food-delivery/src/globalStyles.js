import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Nerko One', sans-serif;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    background: #150f0f;
    color: #fff;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  img {
    max-width: 100%;
  }
`;
