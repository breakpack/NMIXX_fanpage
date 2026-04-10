import styled from 'styled-components'

export const CalendarGrid = styled.div`
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 10px;
`

export const CalendarCell = styled.div`
  min-height: 100px;
  border-radius: 10px;
  padding: 10px;
  border: 1px solid rgba(255, 255, 255, 0.13);
  background: ${({ $today }) => ($today ? 'rgba(127, 94, 255, 0.4)' : 'rgba(255, 255, 255, 0.04)')};
`

export const EventChip = styled.span`
  display: inline-block;
  margin-top: 8px;
  font-size: 0.76rem;
  padding: 4px 8px;
  border-radius: 999px;
  background: rgba(77, 199, 255, 0.25);
`
