import styled from 'styled-components'

export const GalleryGrid = styled.div`
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

export const GalleryItem = styled.div`
  height: 160px;
  border-radius: 12px;
  background: linear-gradient(120deg, rgba(77, 199, 255, 0.25), rgba(127, 94, 255, 0.35));
  border: 1px solid rgba(255, 255, 255, 0.2);
`
