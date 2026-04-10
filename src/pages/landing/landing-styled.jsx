import { motion } from "motion/react";
import styled, { css, keyframes } from "styled-components";

const flipIn = keyframes`
    0% {
        opacity: 0;
        transform: perspective(1000px) rotateY(-90deg) translateY(22px);
    }

    100% {
        opacity: 1;
        transform: perspective(1000px) rotateY(0deg) translateY(0);
    }
`;

export const Wrapper = styled.div`
    @font-face {
        font-family: "NohHaeChan";
        src: url("https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_20-10@1.0/ROEHOE-CHAN.woff")
            format("woff");
        font-weight: normal;
        font-display: swap;
    }

    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100vw;

    overflow-x: hidden;

    background-color: black;
`;

export const Content = styled.div`
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    opacity: ${({ $isReady }) => ($isReady ? 1 : 0)};
    transition: opacity 0.25s ease;
    z-index: 200;
    pointer-events: none;

    & > * {
        pointer-events: auto;
    }
`;

export const HeroSection = styled.section`
    position: relative;
    width: 100vw;
    height: 100vh;

    display: flex;
    align-items: flex-end;
    justify-content: center;
`;

export const SecondSection = styled.section`
    width: 100vw;
    height: 300vh;

    position: relative;
    z-index: 100;

    background-color: black;
`;

export const SecondSectionInner = styled.div`
    position: ${({ $phase }) => ($phase === "active" ? "fixed" : "absolute")};
    top: ${({ $phase }) => ($phase === "after" ? "calc(100% - 100vh)" : "0")};
    left: 0;
    width: 100%;
    height: 100vh;
    z-index: 301;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;

    padding: 0 0 1% 0;

    & > * {
        position: relative;
        z-index: 1;
    }
`;

export const SecondSectionBackground = styled(motion.div)`
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background-image: ${({ $src }) =>
        `linear-gradient(
            180deg,
            rgba(9, 12, 22, 0.48) 0%,
            rgba(9, 12, 22, 0.6) 65%,
            rgba(9, 12, 22, 0.7) 100%
        ), url(${$src})`};
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    filter: ${({ $blurred }) =>
        $blurred ? "blur(18px) brightness(0.72)" : "blur(0) brightness(1)"};
    transform: ${({ $blurred }) => ($blurred ? "scale(1.06)" : "scale(1)")};
    transition:
        filter 0.32s ease,
        transform 0.32s ease;
`;

export const ActiveMemberNameWrapper = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 55%;

    display: flex;
    justify-content: center;
    align-items: center;
    pointer-events: none;
`;

export const ActiveMemberName = styled(motion.h2)`
    pointer-events: none;
    color: rgba(250, 253, 255, 0.95);
    font-family: "NohHaeChan", sans-serif;
    font-size: clamp(2.2rem, 5.4vw, 5.2rem);
    line-height: 1;
    letter-spacing: 0.03em;
    text-shadow:
        0 4px 12px rgba(0, 0, 0, 0.44),
        0 10px 26px rgba(0, 0, 0, 0.35);
`;

export const FloatingCardLayer = styled(motion.div)`
    position: absolute;
    inset: 0;
    z-index: 5;
    display: flex;
    justify-content: center;
    align-items: center;
    background: rgba(0, 0, 0, 0.26);
    backdrop-filter: blur(2px);
`;

export const FloatingCardDialog = styled(motion.div)`
    width: min(1140px, 92vw);
    display: grid;
    grid-template-columns: minmax(320px, 620px) minmax(220px, 1fr);
    gap: clamp(20px, 3vw, 48px);
    align-items: center;

    @media (max-width: 960px) {
        grid-template-columns: 1fr;
        width: min(560px, 92vw);
    }
`;

export const FloatingVisual = styled.div`
    position: relative;
    width: 100%;
    max-width: clamp(320px, 42vw, 620px);
    aspect-ratio: 1 / 1;

    @media (max-width: 960px) {
        max-width: 100%;
    }
`;

export const FloatingPaletteBoard = styled.div`
    position: absolute;
    top: 4.5%;
    left: -8%;
    width: 90%;
    height: 90%;
    border-radius: 0;
    background: ${({ $color }) => $color ?? "#bcc7d2"};
    opacity: 0.95;
    box-shadow: 0 12px 26px rgba(7, 12, 28, 0.16);
`;

export const FloatingCard = styled(motion.article)`
    position: absolute;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
    border-radius: 0;
    overflow: hidden;
    background: #fafafa;
    box-shadow:
        0 2px 3px hsl(0deg 0% 0% / 0.12),
        0 18px 40px hsl(0deg 0% 0% / 0.35);
`;

export const FloatingInfo = styled.aside`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 10px;
    color: #f7f9ff;
    text-align: left;

    @media (max-width: 960px) {
        align-items: flex-start;
    }
`;

export const FloatingInfoLabel = styled.span`
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    color: rgba(236, 241, 255, 0.72);
`;

export const FloatingInfoValue = styled.h3`
    margin: 0 0 12px;
    font-size: clamp(2.2rem, 5.4vw, 4.6rem);
    line-height: 0.92;
    font-weight: 800;
    letter-spacing: 0.02em;
`;

export const FloatingInfoSubValue = styled.p`
    margin: 0;
    font-size: clamp(1rem, 2vw, 1.25rem);
    font-weight: 600;
    letter-spacing: 0.04em;
    color: rgba(242, 246, 255, 0.94);
`;

export const SecondSectionHeader = styled(motion.div)`
    margin-top: 5%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    height: calc(100% - 800px);

    background-color: transparent;
`;

export const SecondSectionEyebrow = styled.span`
    display: inline-block;
    color: #4b5563;
    font-size: 0.88rem;
    font-weight: 700;
    letter-spacing: 0.14em;
`;

export const SecondSectionTitle = styled.h2`
    width: min(720px, 100%);

    align-items: center;

    color: #050816;
    font-size: clamp(2rem, 4vw, 4.4rem);
    line-height: 0.95;
    font-weight: 800;
`;

export const CardsViewport = styled.div`
    position: relative;
    overflow-x: hidden;
    overflow-y: hidden;

    display: flex;
    align-items: flex-end;

    width: 100vw;
    height: 100vh;

    padding-left: calc(
        50vw - clamp(420px, 38vw, 530px) / 2 + ${({ $leadingSpace }) =>
                `${$leadingSpace ?? 0}px`}
    );
    padding-right: calc(50vw - clamp(420px, 38vw, 530px) / 2);
`;

export const CardsTrack = styled(motion.div)`
    display: flex;
    align-items: stretch;
    gap: 28px;
    width: max-content;
    will-change: transform;
`;

export const MemberCardShell = styled(motion.div)`
    overflow: visible;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    position: relative;
    width: clamp(420px, 38vw, 530px);
    height: clamp(480px, 44vw, 600px);
    cursor: pointer;
`;

export const MemberCardPlate = styled.div`
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 260px;
    overflow: hidden;

    border-radius: 0 0 34px 34px;

    pointer-events: none;
`;

export const MemberCardGlow = styled.div`
    position: absolute;
    left: 0;
    right: 0;
    bottom: -10px;

    height: 226px;
    width: 100%;
    opacity: 0.98;

    clip-path: polygon(0 50%, 100% 0, 100% 100%, 0 100%);
    overflow: hidden;

    z-index: 200;
`;

export const MemberCardGlowBlur = styled.div`
    position: absolute;
    inset: 0;
    background-image: ${({ $src }) => `url(${$src})`};
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    filter: blur(34px) saturate(1.02);
    transform: scale(1.12);
    opacity: 0.82;
`;

export const MemberCard = styled(motion.article)`
    position: relative;
    width: 82%;
    height: 90%;
    border-radius: 38px;
    overflow: hidden;

    background: #fafafa;
    box-shadow:
        0 0 1px hsl(0deg 0% 0% / 0.03),
        0 6px 14px hsl(0deg 0% 0% / 0.035),
        0 16px 34px hsl(0deg 0% 0% / 0.05);
    transform-origin: 10% 60%;
`;

export const memberCardVariants = {
    offscreen: {
        y: 300,
        rotate: 0,
    },
    onscreen: (index = 0) => ({
        y: 50,
        rotate: -8,
        transition: {
            type: "spring",
            bounce: 0.4,
            duration: 0.8,
            delay: index * 0.08,
        },
    }),
};

export const MemberMeta = styled.span`
    color: #6b7280;
    font-size: 0.88rem;
    font-weight: 700;
    letter-spacing: 0.12em;
`;

export const MemberPhotoFrame = styled.div`
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: inherit;
    background: linear-gradient(180deg, #f1f5f9 0%, #dbe4f2 100%);

    &::after {
        content: "";
        position: absolute;
        inset: auto 0 0 0;
        height: 28%;
        background: linear-gradient(
            180deg,
            rgba(6, 9, 21, 0) 0%,
            rgba(6, 9, 21, 0.62) 100%
        );
    }
`;

export const MemberPhoto = styled.img`
    width: 100%;
    height: 100%;

    object-fit: cover;
    object-position: ${({ $objectPosition }) => $objectPosition ?? "center"};
    display: block;
`;

export const MemberName = styled.h3`
    position: absolute;
    left: 24px;
    right: 24px;
    bottom: 22px;
    z-index: 1;
    margin: 0;
    color: white;
    font-size: clamp(2.2rem, 3.6vw, 3.4rem);
    line-height: 0.88;
    font-weight: 900;
    text-align: left;
    text-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
`;

export const Video = styled.video`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 0;
    opacity: ${({ $isReady }) => ($isReady ? 1 : 0)};
    transition: opacity 0.25s ease;
`;

export const Image = styled.img`
    position: absolute;
    bottom: 0;
    width: min(90vw, calc(100vh * 1280 / 719));
    height: auto;
    max-height: 100vh;
    z-index: 109;
    opacity: ${({ $isReady }) => ($isReady ? 1 : 0)};
    transform: translate(
        ${({ $offsetX }) => $offsetX}px,
        ${({ $offsetY }) => $offsetY}px
    );
    transition:
        opacity 0.25s ease,
        transform 0.18s ease-out;
    will-change: transform;
`;

export const LogoBackdrop = styled.div`
    position: fixed;
    top: 50%;
    left: 50%;
    width: min(100vw, calc(100vh * 600 / 248));
    height: auto;
    aspect-ratio: 600 / 248;
    transform: translate(
            calc(-50% + (${({ $progress }) => $progress} * -43vw)),
            calc(-50% + (${({ $progress }) => $progress} * -44vh))
        )
        scale(calc(1 - (${({ $progress }) => $progress} * 0.94)));
    transform-origin: center center;
    z-index: 105;

    display: flex;
    justify-content: center;
    align-items: center;

    padding: 0;
    opacity: ${({ $isReady }) => ($isReady ? 1 : 0)};
    transition:
        opacity 0.25s ease,
        transform 0.12s linear;

    pointer-events: none;
`;

export const LogoSlice = styled.div`
    position: relative;
    width: 20%;
    height: 100%;
    overflow: hidden;
    transform-origin: center center;
    opacity: 0;

    ${({ $delay }) => css`
        animation: ${flipIn} 0.9s ${$delay}s cubic-bezier(0.2, 0.8, 0.2, 1)
            forwards;
    `}/* background-color:blue; */
`;

export const LogoPiece = styled.img`
    position: absolute;
    top: 0;
    left: 0;
    inset: 0 auto 0 0;
    width: 500%;
    height: 100%;
    max-width: none;
    transform: translateX(calc(var(--slice-index) * -20%));
    object-fit: contain;
    filter: ${({ $isDark }) => ($isDark ? "brightness(0) invert(1)" : "none")};
`;

export const Title = styled.h1`
    position: fixed;
    left: 28px;
    bottom: 0;
    z-index: 120;
    margin: 5% 0;
    color: white;
    font-family: "KblJumpExtended", sans-serif;
    font-size: clamp(2.2rem, 5vw, 4.8rem);
    line-height: 0.9;
    letter-spacing: 0.02em;
    text-transform: none;
`;
