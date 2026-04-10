import styled from "styled-components";

export const Wrapper = styled.nav`
    position: fixed;
    right: 38px;
    bottom: 28px;
    z-index: 125;
    display: flex;
    flex-direction: column;
    gap: 12px;
    transform: ${({ $isSidebarOpen }) =>
        $isSidebarOpen ? "translateX(calc(-1 * min(320px, 28vw) - 20px))" : "translateX(0)"};
    transition: ${({ $isSidebarOpen }) =>
        $isSidebarOpen
            ? "transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1)"
            : "transform 0.22s ease-in"};
`;

export const Link = styled.a`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    transition: transform 0.2s ease, filter 0.2s ease;

    &:hover {
        transform: translateY(-2px) scale(1.05);
        filter: drop-shadow(0 0 10px rgba(0, 0, 0, 0.45))
            drop-shadow(0 0 18px rgba(0, 0, 0, 0.3));
    }
`;

export const Icon = styled.img`
    width: 28px;
    height: 28px;
    display: block;
    filter: ${({ $isDark }) =>
        $isDark
            ? "brightness(0) invert(1) drop-shadow(0 0 6px rgba(255, 255, 255, 0.35))"
            : "drop-shadow(0 0 6px rgba(0, 0, 0, 0.3))"};
`;
