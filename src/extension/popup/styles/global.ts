import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    color: #051A2A;
    font-family: 'Outfit', sans-serif;
    box-sizing: border-box;
  }

  body {
    margin: 0px;
  }

  body::-webkit-scrollbar {
    width: 5px;
  }
   
  body::-webkit-scrollbar-track {
    background: #ddd;
  }
   
  body::-webkit-scrollbar-thumb {
    background: #F7552C; 
  }
`;
