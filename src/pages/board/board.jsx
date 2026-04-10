import { PageDescription, PageShell, PageTitle } from '../../component/page-shell'
import { BoardRow, BoardTable } from './board-styled'

const posts = [
  { id: 101, title: '컴백 쇼케이스 떼창 가이드', author: '관리자' },
  { id: 100, title: '팬아트 이벤트 안내', author: '운영팀' },
  { id: 99, title: '응원봉 연동 질문 모음', author: 'NSWER' },
]

export function BoardPage() {
  return (
    <PageShell>
      <PageTitle>게시판</PageTitle>
      <PageDescription>공지, 자유글, Q&A 탭을 확장할 수 있는 게시판 기본 구조입니다.</PageDescription>

      <BoardTable>
        <BoardRow $head>
          <strong>No.</strong>
          <strong>제목</strong>
          <strong>작성자</strong>
        </BoardRow>
        {posts.map((post) => (
          <BoardRow key={post.id}>
            <span>{post.id}</span>
            <span>{post.title}</span>
            <span>{post.author}</span>
          </BoardRow>
        ))}
      </BoardTable>
    </PageShell>
  )
}
