import { PageDescription, PageShell, PageTitle } from '../../component/page-shell'
import { CalendarCell, CalendarGrid, EventChip } from './schedule-styled'

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function SchedulePage() {
  return (
    <PageShell>
      <PageTitle>스케줄 캘린더</PageTitle>
      <PageDescription>달력 라이브러리로 교체하기 전 연결 가능한 기본 캘린더 레이아웃입니다.</PageDescription>

      <CalendarGrid>
        {days.map((day) => (
          <CalendarCell key={day} as="strong">
            {day}
          </CalendarCell>
        ))}

        {Array.from({ length: 35 }).map((_, index) => (
          <CalendarCell key={index} $today={index === 13}>
            {index + 1}
            {index === 13 && <EventChip>컴백 쇼케이스</EventChip>}
          </CalendarCell>
        ))}
      </CalendarGrid>
    </PageShell>
  )
}
