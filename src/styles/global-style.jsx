import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: 'KblJumpExtended';
    src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/2601-5@1.0/KBLJump_EB_ExtendedTTF.woff2') format('woff2');
    font-weight: normal;
    font-display: swap;
  }

  :root {
    font-family: 'Pretendard', 'Noto Sans KR', system-ui, -apple-system, sans-serif;
    color: black;
    background: #ffffff;
  }

  * {
    box-sizing: border-box;
  }

  html,
  body{
    margin: 0;
    padding: 0;
  }
`;
