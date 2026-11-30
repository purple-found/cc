# 프로젝트 작업 규칙 (CLASSICALENDER)

## 응답 언어
- 사용자에게는 항상 한국어로 답한다.

## 배포 / GitHub
- `git push`는 사용자가 명시적으로 요청할 때만 한다.
- 수정 후에는 먼저 로컬(`npm run dev` → http://localhost:3000/)에서 확인할 수 있게 하고, 푸시할지 사용자에게 묻는다.
- 푸시가 거절되면(원격에 새 커밋 있음) `git pull --rebase origin main` 후 다시 푸시한다.
- 매일 새벽 3시(KST) 자동 업데이트는 GitHub Actions(`.github/workflows/daily_kopis_sync.yml`)에서 실행되므로 로컬 PC 전원과 무관하다.

## 검증
- 별도의 "7-Gate" 검증 스크립트나 증빙 블록은 사용하지 않는다.
- 코드 수정 후 `npm run build`가 통과하는지 확인한다.
- 수집 스크립트를 고치면 `node --check scripts/daily_kopis_sync.cjs`로 구문을 확인한다.

## 공연 연주 프로그램(pieces) 데이터 규칙
- 수집 로직: `scripts/daily_kopis_sync.cjs` (KOPIS 소개글 → 상세페이지 → 포스터·전단 OCR → 투어 공연 공유 → 제목·소개글 매칭).
- 모든 곡목은 `작곡가: 곡명` 형식이어야 하며 작곡가가 빠진 곡목이 있으면 안 된다.
- 아티스트 소개, 해설 문장, 일정, 장소, 티켓, 출연진 명단, 악장·빠르기말만 있는 줄은 곡목에 넣지 않는다 (`isInvalidPieceNoise`).
- OCR로 깨진 작품번호(예: `BWV 5%` → `BWV 508`, `0다80` → `Op. 80`)는 복원하고, `%` 같은 이상한 기호가 남은 줄은 버린다.
- 주최 측이 곡목을 공개하지 않은 공연에는 곡목을 지어내지 않는다. 화면에는 "주최 측 세부 곡목 미공개 (공개 시 자동 업데이트)"로 표시된다.
- 곡목이 비어 있는 예정 공연은 매일 새벽 배치에서 KOPIS를 다시 조회한다(공연 14일 이내는 매일, 그 외는 3일마다).

## 데이터 수정 후 할 일
- `src/data/initialRealConcerts.js`를 고치면 `src/services/storageService.js`의 `CONCERTS_KEY` 버전을 1 올리고, 이전 버전 키 정리 범위도 함께 늘린다. 그래야 사용자 브라우저에 새 데이터가 바로 반영된다.
- OCR 결과와 상세 정보 캐시는 `scripts/kopis_all_details.json`에 저장되며 GitHub에도 함께 커밋한다.
