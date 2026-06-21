# 돈이돼지 안심 보상제 랜딩페이지

Next.js와 Tailwind CSS로 제작한 돈이돼지 안심 보상제 안내 페이지입니다.

## 구성

- 히어로: 안심 보상제 핵심 메시지와 보상제 전용 비주얼
- 현금 출금 안심보상제: 검토 흐름, 누락 보상, 송금 확인증 발급 수수료 안내
- 게임미션 안심보상제: 참여 기록 기준 검토 및 카카오 채널 안내 링크
- 유의사항: 검토 기준과 수수료 적용 조건

## 실행

```bash
pnpm dev
```

또는 사용 중인 패키지 매니저에 맞춰 실행합니다.

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`을 열면 됩니다.

## 주요 파일

- `app/page.tsx`: 랜딩페이지 전체 UI와 콘텐츠
- `app/layout.tsx`: 한국어 메타데이터
- `app/globals.css`: 전역 Tailwind 및 기본 색상
- `public/safe-reward-hero.png`: 히어로 비주얼 에셋
