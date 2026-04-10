import styled from 'styled-components'

export const BoardTable = styled.div`
  margin-top: 24px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
`

export const BoardRow = styled.div`
  display: grid;
  grid-template-columns: 90px 1fr 120px;
  gap: 12px;
  padding: 14px 16px;
  background: ${({ $head }) => ($head ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.03)')};
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`
