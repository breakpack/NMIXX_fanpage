import styled from "styled-components";
import { Link } from "react-router-dom";

export const DetailShell = styled.section`
    border-radius: 0;
    padding: 20px;
    background: #ececec;
    border: 1px solid #dddddd;
    height: 100vh;
    box-sizing: border-box;
`;

export const DetailLayout = styled.div`
    display: grid;
    grid-template-columns: minmax(380px, 760px) minmax(300px, 1fr);
    gap: 16px;
    align-items: start;
    height: calc(100% - 2rem);
    overflow: hidden;

    @media (max-width: 1100px) {
        grid-template-columns: 1fr;
        height: auto;
        overflow: visible;
    }
`;

export const FocusPanel = styled.article`
    border-radius: 0;
    background: white;
    border: 1px solid #d6d6d6;
    padding: 14px 14px 18px;
    height: 100%;

    overflow: hidden;
    display: flex;
    flex-direction: column;
`;

export const FocusTopBar = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
`;

export const BackLink = styled(Link)`
    color: #1f1f1f;
    text-decoration: none;
    font-size: 1.2rem;
    line-height: 1;
    width: 36px;
    height: 36px;
    border-radius: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;

    &:hover {
        background: #f2f2f2;
    }
`;

export const TopActions = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const TopIcon = styled.button`
    width: 36px;
    height: 36px;
    border: none;
    border-radius: 0;
    background: #f3f3f3;
    color: #222;
    font-size: 0.9rem;
    cursor: default;
`;

export const SaveArea = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
`;

export const ProfileChip = styled.span`
    background: #f2f2f2;
    color: #222;
    border-radius: 0;
    padding: 8px 12px;
    font-size: 0.84rem;
    font-weight: 600;
`;

export const SaveButton = styled.a`
    background: #e60023;
    color: #fff;
    border-radius: 0;
    padding: 9px 15px;
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 700;
`;

export const FocusImageWrap = styled.div`
    overflow: hidden;
    border-radius: 0;
    background: #e9e9e9;
    flex: 1;
    min-height: 0;
`;

export const FocusImage = styled.img`
    width: 100%;
    height: 100%;
    max-height: none;
    object-fit: cover;
    display: block;
`;

export const FocusMeta = styled.div`
    padding: 12px 4px 2px;
`;

export const Member = styled.p`
    margin: 0;
    color: #4f4f4f;
    letter-spacing: 0.06em;
    font-size: 0.72rem;
`;

export const Caption = styled.p`
    margin: 8px 0 0;
    color: #151515;
    line-height: 1.5;
    font-size: 0.95rem;
`;

export const RightPanel = styled.aside`
    height: 100%;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding-right: 4px;

    @media (max-width: 1100px) {
        display: none;
    }
`;

export const RightMasonry = styled.div`
    column-count: 3;
    column-gap: 12px;
`;

export const RailCard = styled(Link)`
    display: block;
    text-decoration: none;
    overflow: hidden;
    margin-bottom: 12px;
    break-inside: avoid;
`;

export const RailImage = styled.img`
    width: 100%;
    height: auto;
    display: block;
    border-radius: 0;
`;

export const OriginLink = styled.a`
    display: inline-block;
    margin-top: 2px;
    color: #6b6b6b;
    text-decoration: none;
    font-size: 0.82rem;
`;

export const EmptyState = styled.div`
    margin-top: 16px;
    color: #4a4a4a;
`;

export const MobileGrid = styled.div`
    display: none;

    @media (max-width: 1100px) {
        margin-top: 12px;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
    }
`;
