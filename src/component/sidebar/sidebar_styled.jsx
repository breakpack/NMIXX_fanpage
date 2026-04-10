import { NavLink } from "react-router-dom";
import styled, { css, keyframes } from "styled-components";

const panelIn = keyframes`
    0% {
        transform: translateX(100%);
        opacity: 0;
    }

    100% {
        transform: translateX(0);
        opacity: 1;
    }
`;

const panelOut = keyframes`
    0% {
        transform: translateX(0);
        opacity: 1;
    }

    100% {
        transform: translateX(108%);
        opacity: 0;
    }
`;

const baseButton = css`
    position: fixed;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 54px;
    height: 54px;
    padding: 0;
    border: none;
    border-radius: 16px;

    background-color: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(12px);

    cursor: pointer;
    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;
`;

export const OpenButton = styled.button`
    ${baseButton};
    top: 28px;
    right: 28px;
    z-index: 320;
    opacity: ${({ $isOpen }) => ($isOpen ? 0 : 1)};
    pointer-events: ${({ $isOpen }) => ($isOpen ? "none" : "auto")};
    background-color: transparent;

    backdrop-filter: none;
    box-shadow: none;
    transform: rotate(180deg);
`;

const baseIcon = css`
    width: 24px;
    height: 24px;
    display: block;
`;

export const OpenIcon = styled.img`
    ${baseIcon};
    filter: ${({ $isDark }) =>
        $isDark
            ? "brightness(0) invert(1) drop-shadow(0 0 6px rgba(255, 255, 255, 0.45))"
            : "drop-shadow(0 0 6px rgba(0, 0, 0, 0.35))"};
`;

export const CloseIcon = styled.img`
    ${baseIcon};
    filter: brightness(0) invert(1)
        drop-shadow(0 0 10px rgba(255, 255, 255, 0.95))
        drop-shadow(0 0 22px rgba(255, 255, 255, 0.7));
`;

export const Wrapper = styled.aside`
    position: fixed;
    top: 0;
    right: 0;
    z-index: ${({ $isOpen }) => ($isOpen ? 500 : 200)};

    width: ${({ $isOpen }) => ($isOpen ? "320px" : "0")};
    height: 100vh;
    pointer-events: ${({ $isOpen }) => ($isOpen ? "auto" : "none")};
`;

export const Panel = styled.div`
    position: absolute;
    top: 0;
    right: 0;
    display: flex;
    z-index: ${({ $isOpen }) => ($isOpen ? 510 : 205)};
    align-items: center;

    width: 100%;
    height: 100%;
    padding: 92px 20px 40px;
    background-color: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(12px);
    box-shadow: -14px 0 30px rgba(0, 0, 0, 0.5);
    transform: translateX(108%);
    opacity: 0;
    pointer-events: auto;

    ${({ $isOpen }) =>
        $isOpen
            ? css`
                  animation: ${panelIn} 0.7s cubic-bezier(0.2, 0.8, 0.2, 1)
                      forwards;
              `
            : css`
                  animation: ${panelOut} 0.22s ease-in forwards;
              `}
`;

export const CloseButton = styled.button`
    ${baseButton};
    position: absolute;
    top: 28px;
    right: 20px;
    z-index: 520;
    background-color: transparent;
    backdrop-filter: none;
    box-shadow: none;
    pointer-events: auto;
`;

export const Menu = styled.nav`
    display: flex;
    flex-direction: column;
    width: 100%;
    gap: 12px;
`;

export const MenuItem = styled(NavLink)`
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 48px;
    padding: 10px 14px;

    color: white;
    font-size: 0.98rem;
    font-weight: 600;
    text-decoration: none;
    transition:
        background-color 0.2s ease,
        color 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        background-color: rgba(255, 255, 255, 0.1);
    }

    &.active {
        text-shadow: 0 0 7px white;
        &::after {
            content: "";
            position: absolute;
            bottom: -2px;
            left: 0;

            width: 100%;
            height: 2px;

            background-color: white;
            box-shadow: 0 0 10px white;
        }
    }
`;
