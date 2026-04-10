# NMIXX Fanpage

NMIXX를 주제로 만든 팬페이지 UI 프로토타입입니다.  
`React`, `Vite`, `react-router-dom`, `styled-components`를 사용해 여러 페이지를 라우팅하고, 각 화면을 독립적인 스타일 컴포넌트로 구성했습니다.

## 프로젝트 개요

현재 프로젝트는 실제 API 연동 전 단계의 프론트엔드 구조를 잡는 데 초점이 맞춰져 있습니다.

- 랜딩 페이지: 스크롤 반응형 오브젝트와 히어로 섹션 구현
- 앨범 페이지: 앨범 아카이브 카드 레이아웃 구성
- 갤러리 페이지: 이미지 데이터 연결 전용 그리드 UI 구성
- 게시판 페이지: 공지/자유글/Q&A로 확장 가능한 리스트 구조 구성
- 스케줄 페이지: 캘린더 라이브러리 연결 전 기본 캘린더 레이아웃 구성

## 기술 스택

- React 19
- Vite 8
- React Router DOM 7
- Styled Components 6
- ESLint 9

## 시작 방법

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

기본적으로 Vite 개발 서버가 실행되며, 터미널에 표시되는 로컬 주소에서 결과를 확인할 수 있습니다.

### 3. 프로덕션 빌드

```bash
npm run build
```

### 4. 빌드 결과 미리보기

```bash
npm run preview
```

### 5. 린트 실행

```bash
npm run lint
```

## 라우트 구성

| 경로 | 설명 |
| --- | --- |
| `/` | 메인 랜딩 페이지 |
| `/albums` | 앨범 카드 목록 페이지 |
| `/gallery` | 갤러리 그리드 페이지 |
| `/board` | 게시판 리스트 페이지 |
| `/schedule` | 스케줄 캘린더 페이지 |

모든 페이지는 `AppLayout` 내부에서 렌더링되며, 상단 고정 네비게이션을 공유합니다.

## 주요 구현 포인트

### 1. 공통 레이아웃

- `src/component/app-layout.jsx`
  - 상단 네비게이션과 메인 콘텐츠 영역을 담당합니다.
- `src/component/page-shell.jsx`
  - 내부 페이지에서 공통으로 쓰는 카드형 래퍼, 제목, 설명 스타일을 제공합니다.

### 2. 랜딩 페이지

- `src/pages/landing/landing.jsx`
  - `scroll` 이벤트를 구독해 `offsetY` 값을 갱신하고, 티저 카드에 패럴랙스 느낌의 움직임을 적용합니다.
- `src/pages/landing/landing-styled.jsx`
  - 히어로 섹션, 플로팅 오브, 스크롤 오브젝트 애니메이션을 정의합니다.

### 3. 섹션형 서브 페이지

- `albums`
  - 앨범 목록을 카드 형태로 보여주는 기본 구조입니다.
- `gallery`
  - 3열 반응형 갤러리 레이아웃입니다.
- `board`
  - 게시글 번호, 제목, 작성자를 표시하는 게시판형 리스트입니다.
- `schedule`
  - 요일 헤더와 날짜 셀로 구성된 달력 UI입니다.

## 디렉터리 구조

```text
src
├── component
│   ├── app-layout.jsx
│   └── page-shell.jsx
├── pages
│   ├── albums
│   ├── board
│   ├── gallery
│   ├── landing
│   └── schedule
├── styles
│   └── global-style.jsx
├── App.jsx
└── main.jsx
```

## 스타일 구조

- 전역 스타일은 `src/styles/global-style.jsx`에서 관리합니다.
- 페이지별 스타일은 각 페이지 폴더의 `*-styled.jsx` 파일로 분리되어 있습니다.
- 전체 톤은 다크 배경 위에 블루/퍼플 계열 그라디언트를 사용하는 방향으로 맞춰져 있습니다.

## 확장하기 좋은 지점

- `albums.jsx`: 실제 앨범 데이터 배열 또는 API 응답 연결
- `gallery.jsx`: 이미지 URL, 썸네일, 모달 뷰어 연결
- `board.jsx`: 카테고리 탭, 상세 페이지 라우팅, 검색/정렬 기능 추가
- `schedule.jsx`: 외부 캘린더 라이브러리 또는 일정 API 연결
- `landing.jsx`: 스크롤 애니메이션 요소 추가 및 섹션 확장

## 참고 사항

- 현재 데이터는 대부분 하드코딩된 샘플 데이터입니다.
- `dist/` 폴더는 빌드 결과물이므로 일반 개발 시에는 `src/` 기준으로 작업하면 됩니다.
- `src/App.css`, `src/index.css`, 일부 `src/assets/*` 파일은 현재 메인 렌더링 흐름에서 직접 사용되지 않습니다.
