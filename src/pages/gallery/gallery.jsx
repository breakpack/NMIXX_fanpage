import { PageDescription, PageShell, PageTitle } from '../../component/page-shell'
import { GalleryGrid, GalleryItem } from './gallery-styled'

export function GalleryPage() {
  return (
    <PageShell>
      <PageTitle>갤러리</PageTitle>
      <PageDescription>이미지 API를 연결하기 좋은 카드형 갤러리 레이아웃입니다.</PageDescription>
      <GalleryGrid>
        {Array.from({ length: 9 }).map((_, index) => (
          <GalleryItem key={index} />
        ))}
      </GalleryGrid>
    </PageShell>
  )
}
