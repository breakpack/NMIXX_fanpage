import styled, { keyframes } from "styled-components";

export const float = keyframes`
  0%{
    height: 100%;
  }
  100%{
    height: 0%;
  }
`;

export const Wrapper = styled.div`
    display: flex;
    width: ${(props) => props.$width};
    height: ${(props) => props.$height};
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

export const Logo = styled.img`
    z-index: 4;
    display: block;
    position: absolute;
    inset: 0 auto 0 0;
    width: 500%;
    height: 100%;
    max-width: none;
    transform: translateX(calc(var(--slice-index) * -20%));
`;

export const LogoWrapper = styled.div`
    display: flex;
    width: 100%;
    height: 100%;
    flex-direction: row;
    gap: 0;
    justify-content: center;
    align-items: center;
`;

export const PerletterAnimaterWreapper = styled.div`
    z-index: 3;
    width: 20%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    position: relative;
    overflow: hidden;
`;

export const LetterAnimater = styled.div`
    z-index: 2;
    background-color: white;
    width: 100%;
    height: 100%;

    animation: ${float} 1s ${(props) => props.latency} ease-in forwards;
`;
