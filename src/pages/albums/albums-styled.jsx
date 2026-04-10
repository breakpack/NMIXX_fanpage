import styled from 'styled-components'
import { Link } from 'react-router-dom'

export const FilterRow = styled.div`
  margin-top: 20px;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 10px;
`

export const FilterChip = styled.button`
  width: 100%;
  border: 1px solid ${({ $active }) => ($active ? '#ff5f79' : 'rgba(255, 255, 255, 0.2)')};
  background: ${({ $active }) => ($active ? 'rgba(230, 0, 35, 0.3)' : 'rgba(16, 23, 38, 0.65)')};
  color: ${({ $active }) => ($active ? '#fff7f8' : '#d9e3ff')};
  border-radius: 999px;
  padding: 10px 13px;
  font-size: 0.82rem;
  letter-spacing: 0.02em;
  font-weight: 600;
  cursor: pointer;
`

export const LoadingState = styled.p`
  margin-top: 22px;
  color: #dde4f8;
`

export const EmptyState = styled.p`
  margin-top: 22px;
  color: #d7deef;
`

export const AlbumMasonry = styled.div`
  --gutter: 10px;
  margin-top: 26px;
`

export const AlbumColumns = styled.div`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: var(--gutter);

  @media (max-width: 1280px) {
    --gutter: 8px;
  }

  @media (max-width: 900px) {
    --gutter: 7px;
  }

  @media (max-width: 560px) {
    --gutter: 6px;
  }
`

export const AlbumColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--gutter);
`

export const AlbumCard = styled.article`
  border-radius: 0;
  overflow: hidden;
  background: transparent;
  border: none;
`

export const AlbumCardLink = styled(Link)`
  display: block;
  color: inherit;
  text-decoration: none;
`

export const AlbumImage = styled.img`
  width: 100%;
  height: auto;
  display: block;
`

export const AlbumMember = styled.p`
  display: none;
`

export const AlbumCaption = styled.p`
  display: none;
`

export const FloatingCredit = styled.a`
  position: fixed;
  left: 18px;
  bottom: 18px;
  z-index: 30;
  text-decoration: none;
  border-radius: 999px;
  padding: 8px 12px;
  font-size: 0.75rem;
  color: #ebf1ff;
  background: rgba(8, 11, 20, 0.82);
  border: 1px solid rgba(171, 188, 230, 0.35);
  backdrop-filter: blur(8px);

  &:hover {
    background: rgba(16, 20, 34, 0.95);
  }
`
