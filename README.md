![Bawky Studio](public/bawky.svg)

# Bawky Studio 웹사이트

Bawky Studio는 아늑한 서사형 경험을 만드는 소규모 인디 팀입니다.  
링크 : https://www.bawkystudio.com/en/main

## 하이라이트
- `next-intl` 기반 한·영 이중 언어 경험
- 정적 타입 데이터 정의에서 바로 불러오는 게임/이벤트 페이지로 빠른 반복
- IP를 강조하는 영상 히어로 섹션과 플레이 영상 임베드
- 팀 소개, 이벤트/데브로그, 연락 섹션을 하나의 코드베이스로 운영

## 기술 스택
- React 19 + Next.js 15(App Router)
- Tailwind CSS v4 디자인 토큰 + `globals.css` 사용자 정의 스타일
- `src/app/[locale]` 라우팅에서 동작하는 `next-intl`
- Vercel 중심 SSR/엣지 친화 배포 구성
- TypeScript 우선 컴포넌트, ESLint 9, PostCSS/Tailwind 파이프라인

## 프로젝트 구조
```
├─ components/         // Shared UI: Navbar, Footer, CTA button
├─ public/             // Artwork, gameplay captures, videos
├─ src/app/            // App Router pages & layouts (per-locale)
│  ├─ [locale]/main    // Landing experience
│  ├─ [locale]/games   // Game pages
│  ├─ [locale]/devlog  // Devlog list, posts and local editor
│  ├─ [locale]/events  // Past and upcoming events
│  └─ [locale]/about   // Team
├─ src/locales/        // All page text, in Korean, English and Japanese
├─ src/i18n/           // Routing + request helpers
```

## 개발로그 쓰기
글은 `content/devlog/*.md`, 이미지는 `public/images/devlog/`에 저장됩니다.

1. 개발 서버를 켜고 http://localhost:3000/ko/devlog 에서 **글쓰기**를 누릅니다.
2. 저장하면 위 폴더에 파일이 생깁니다. 커밋하고 배포하면 누구나 읽을 수 있습니다.

글쓰기, 고치기, 삭제는 개발 서버를 켠 PC의 localhost에서만 되고, 배포된 사이트에는 버튼과 API가 열리지 않습니다.
번역은 글쓰기 화면의 **English**, **Japanese** 탭에서 쓰고, 같은 이름의 `.en.md`, `.ja.md` 파일에 제목과 본문만 저장됩니다. 번역이 없는 글은 영어, 일본어 사이트에서도 한국어로 보입니다.
카테고리와 글쓴이 목록은 `src/lib/devlogTypes.ts`에서 바꿉니다.

## 라이선스
© Bawky Studio. All rights reserved. 

