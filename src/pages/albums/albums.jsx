import { useEffect, useMemo, useRef, useState } from 'react'
import { Linker } from '../../component/linker/linker'
import Sidebar from '../../component/sidebar/sidebar'
import { PageShell, PageTitle } from '../../component/page-shell'
import {
  AlbumCard,
  AlbumCardLink,
  AlbumCaption,
  AlbumColumn,
  AlbumColumns,
  AlbumImage,
  AlbumMasonry,
  AlbumMember,
  EmptyState,
  FilterChip,
  FilterRow,
  FloatingCredit,
  LoadingState,
} from './albums-styled'

const MANIFEST_URL = '/src/assets/crawl/manifest.json'
const MEMBER_ORDER = ['LILY', 'HAEWON', 'SULLYOON', 'BAE', 'JIWOO', 'KYUJIN']
const PAGE_SIZE = 60
const MIN_WIDTH = 264
const MIN_HEIGHT = 149
const BLOCKED_CAPTION_KEYWORDS = [
  '오늘의 엔믹스 덕질',
  '엔믹스 덕질:행복',
  '엔믹스 덕질 행복',
  '오늘의 덕질',
  '덕질:행복',
  '덕질 행복',
  '덕질일기',
  '일일',
  '채우기',
  '버블 답장',
  '답장 받았',
  '배경화면으로 하기좋은',
  '배경화면으로',
  '쉽고 편한 덕질일기',
  '주접짤',
]

function isBlockedBannerShape(width, height) {
  if (!width || !height) {
    return false
  }
  if ((width === 1200 && height === 630) || (width === 1072 && height === 560)) {
    return true
  }

  const ratio = width / height
  return width >= 1000 && width <= 1300 && height >= 520 && height <= 700 && ratio >= 1.82 && ratio <= 1.98
}

function isBlockedCaption(caption) {
  if (!caption) {
    return false
  }
  const lowered = caption.toLowerCase()
  return BLOCKED_CAPTION_KEYWORDS.some((keyword) => lowered.includes(keyword.toLowerCase()))
}

function getColumnCount(width) {
  if (width <= 560) {
    return 2
  }
  if (width <= 900) {
    return 3
  }
  if (width <= 1280) {
    return 4
  }
  return 6
}

export function AlbumPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [manifest, setManifest] = useState({ members: {} })
  const [selectedMember, setSelectedMember] = useState('ALL')
  const [isLoading, setIsLoading] = useState(true)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [columnCount, setColumnCount] = useState(() =>
    typeof window === 'undefined' ? 6 : getColumnCount(window.innerWidth),
  )
  const sentinelRef = useRef(null)

  useEffect(() => {
    let alive = true

    const loadManifest = async () => {
      try {
        const response = await fetch(`${MANIFEST_URL}?t=${Date.now()}`, {
          cache: 'no-store',
        })

        if (!response.ok) {
          throw new Error(`manifest load failed: ${response.status}`)
        }

        const payload = await response.json()
        if (alive) {
          setManifest(payload)
        }
      } catch (_error) {
        if (alive) {
          setManifest({ members: {} })
        }
      } finally {
        if (alive) {
          setIsLoading(false)
        }
      }
    }

    loadManifest()

    return () => {
      alive = false
    }
  }, [])

  const members = useMemo(() => {
    const keys = Object.keys(manifest?.members || {})
    const ordered = MEMBER_ORDER.filter((member) => keys.includes(member))
    const extras = keys.filter((member) => !ordered.includes(member))
    return [...ordered, ...extras]
  }, [manifest])

  const photos = useMemo(() => {
    const rows = []
    const seen = new Set()
    for (const member of members) {
      const items = manifest?.members?.[member] || []
      for (const item of items) {
        const dedupeKey = `${item.postUrl || ''}|${item.fileId || ''}`
        if (seen.has(dedupeKey)) {
          continue
        }
        seen.add(dedupeKey)

        rows.push({
          ...item,
          member,
          key: `${member}:${item.fileId}:${item.postId || ''}`,
        })
      }
    }
    return rows.sort((a, b) => {
      const postA = a.postUrl || ''
      const postB = b.postUrl || ''
      if (postA !== postB) {
        return postB.localeCompare(postA)
      }

      const fileA = a.fileId || ''
      const fileB = b.fileId || ''
      return fileA.localeCompare(fileB)
    })
  }, [manifest, members])

  const filteredPhotos = useMemo(() => {
    const bySize = photos.filter((photo) => {
      if (isBlockedCaption(photo.caption || '')) {
        return false
      }
      const width = Number(photo.width || 0)
      const height = Number(photo.height || 0)
      if (!width || !height) {
        return true
      }
      return width >= MIN_WIDTH && height >= MIN_HEIGHT && !isBlockedBannerShape(width, height)
    })

    if (selectedMember === 'ALL') {
      return bySize
    }
    return bySize.filter((photo) => photo.member === selectedMember)
  }, [photos, selectedMember])

  useEffect(() => {
    const handleResize = () => {
      setColumnCount(getColumnCount(window.innerWidth))
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [selectedMember, filteredPhotos.length])

  useEffect(() => {
    const target = sentinelRef.current
    if (!target) {
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return
        }
        setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filteredPhotos.length))
      },
      { rootMargin: '600px 0px' },
    )
    observer.observe(target)

    return () => {
      observer.disconnect()
    }
  }, [filteredPhotos.length])

  const visiblePhotos = useMemo(
    () => filteredPhotos.slice(0, visibleCount),
    [filteredPhotos, visibleCount],
  )

  const photoColumns = useMemo(() => {
    const columns = Array.from({ length: columnCount }, () => [])
    visiblePhotos.forEach((photo, index) => {
      columns[index % columnCount].push(photo)
    })
    return columns
  }, [visiblePhotos, columnCount])

  return (
    <>
      <Sidebar isOpen={isSidebarOpen} onToggle={setIsSidebarOpen} isLightSection />
      <Linker isSidebarOpen={isSidebarOpen} isLightSection />
      <PageShell>
        <PageTitle>Albums</PageTitle>

      <FilterRow>
        <FilterChip
          type="button"
          onClick={() => setSelectedMember('ALL')}
          $active={selectedMember === 'ALL'}
        >
          ALL
        </FilterChip>
        {members.map((member) => (
          <FilterChip
            key={member}
            type="button"
            onClick={() => setSelectedMember(member)}
            $active={selectedMember === member}
          >
            {member}
          </FilterChip>
        ))}
      </FilterRow>

      {isLoading ? <LoadingState>Loading crawled images...</LoadingState> : null}

      {!isLoading && filteredPhotos.length === 0 ? (
        <EmptyState>
          아직 크롤링된 사진이 없습니다. <code>npm run dev</code> 실행 시 크롤러가 먼저 동작합니다.
        </EmptyState>
      ) : null}

      <AlbumMasonry>
        <AlbumColumns $columns={columnCount}>
          {photoColumns.map((column, columnIndex) => (
            <AlbumColumn key={`column-${columnIndex}`}>
              {column.map((photo) => (
                <AlbumCard key={photo.key}>
                  <AlbumCardLink to={`/albums/${photo.fileId}`}>
                    <AlbumImage
                      src={photo.imageUrl}
                      alt={photo.caption || `${photo.member} photo`}
                      loading="lazy"
                      decoding="async"
                      width={Number(photo.width || 0)}
                      height={Number(photo.height || 0)}
                    />
                    <AlbumMember>{photo.member}</AlbumMember>
                    {photo.caption ? <AlbumCaption>{photo.caption}</AlbumCaption> : null}
                  </AlbumCardLink>
                </AlbumCard>
              ))}
            </AlbumColumn>
          ))}
        </AlbumColumns>
        <div ref={sentinelRef} style={{ height: 1 }} />
      </AlbumMasonry>

        <FloatingCredit href="https://blip.kr/artists/NMIXX/gallery" target="_blank" rel="noreferrer">
          powered by blip.kr/artists/NMIXX/gallery
        </FloatingCredit>
      </PageShell>
    </>
  )
}
