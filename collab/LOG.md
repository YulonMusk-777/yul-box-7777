# 작업 로그 (LOG) — 내돈내산금지X

> 안티그래비티가 작업을 마칠 때마다 **맨 위에 새 기록**을 추가합니다.
> 커비가 검수한 뒤 `검수` 칸을 `완료`로 바꿉니다. 오래된 기록은 지우지 않습니다.

## 기록 형식

```markdown
## YYYY-MM-DD · 작업 ID · 한 줄 제목
- 담당: 안티그래비티
- 커밋: main `abc1234` / gh-pages `def5678`
- 변경 파일: index.html, sw.js
- 바뀐 내용: (나율 님이 읽을 말로 2~4줄)
- 테스트: (무엇을 어떻게 확인했는지, 확인 못 한 것은 '미확인')
- 검수: 검수 대기 → 완료 (커비, YYYY-MM-DD)
- 메모: (남은 이슈·다음 후보)
```

규칙:
- 새 기록은 이 형식 아래, 기존 기록 위에 넣는다.
- 실패했거나 되돌린 시도도 남긴다(같은 실수를 반복하지 않기 위해).
- 커밋 해시는 `git rev-parse --short HEAD` 값.

---

## 2026-12-06 · EXP-20261206-1 · 검색창 자동완성·새로고침 잔류 방지
- 담당: 안티그래비티
- 커밋: main `f20daf9` / gh-pages `d7834fb`
- 변경 파일: `index.html`, `sw.js`, `collab/WORKBOARD.md`, `collab/LOG.md`
- 바뀐 내용:
  - 상품명 검색창(`#searchInput`)에 모바일 브라우저나 삼성패스가 동기화 아이디를 자동완성으로 넣지 못하도록 검색 전용 속성과 자동완성 차단 속성을 적용했다.
  - 평소에는 검색창을 읽기 전용(`readonly`) 상태로 두었다가 손으로 누르거나 포커스할 때만 입력이 열리고, 빈 칸으로 빠져나오면 다시 잠기도록 바꿨다.
  - 앱이 처음 열릴 때와 150ms·500ms 뒤에 검색창이 직접 입력 중이 아니라면 검색어와 X 버튼을 자동으로 비우고 목록을 다시 그리도록 보완했고, `sw.js` 버전을 `v1.7.8`로 올려 배포했다.
- 테스트:
  - 헤드리스 Chrome(Playwright)에서 잠금 해제, `#searchInput` 속성·초기 `readonly` 상태, 비포커스 자동완성 유입 시 150ms·500ms 시점 자동 초기화, 사용자 직접 입력 중에는 유지, 포커스/블러/`clearSearch` 시 `readonly` 전환, 기록 추가·수정·상태 변경(되돌리기 토스트)·삭제·금액 계산(`3.3%`·`최종지출`)·목표 진행 바·탭 건수·전체 기간 토글·모바일(390px)/PC(1280px) 가로 넘침 없음·콘솔 오류 0건·`sw.js` `v1.7.8` 등록 확인.
  - GitHub Pages `gh-pages` (`d7834fb`) 빌드 `built` 확인 및 `main`/`gh-pages` 간 `index.html`·`sw.js` diff 0건 확인.
  - 실제 안드로이드 기기·삼성패스 환경에서의 자동완성 억제 여부: **미확인 (실기기 확인 필요)**.
- 검수: 검수 대기
- 메모: `type="search"` 전환 시 브라우저 기본 X 버튼이 커스텀 `✕` 버튼과 겹치지 않도록 `.search-input::-webkit-search-*` CSS로 기본 취소 버튼을 숨김.

## 2026-12-06 · AUDIT-001 · 협업 문서(GEMINI/WORKBOARD/HANDOFF)와 실제 코드 대조 점검
- 담당: 안티그래비티
- 커밋: main 기준 `24c9695` 점검 후 로그 기록 (앱 코드 `0392cde` / gh-pages `9f8ac53` 변동 없음)
- 변경 파일: `collab/LOG.md` (앱 코드·배포 파일 수정 없음)
- 바뀐 내용:
  - `GEMINI.md`, `collab/WORKBOARD.md`, `collab/HANDOFF.md`의 요약 내용을 실제 코드(`index.html`, `sw.js`, `manifest.webmanifest`, `gh-pages`)와 대조했다.
  - `WORKBOARD.md`의 현재 상태(라이브 주소, `sw.js` `v1.7.7`, `main`/`gh-pages` 앱 파일 동일, Pages `built`, 대기 작업 없음)는 실제와 모두 일치했다.
  - 문서 설명과 실제 코드(`index.html`)가 다른 항목을 확인해 아래 메모에 정리했다.
- 테스트: 읽기 전용 코드·브랜치·GitHub Pages API 점검 완료(브라우저 실행 검증은 코드 수정 없음으로 미실시).
- 검수: 검수 대기
- 메모:
  - **[중요] 동기화 실패·오프라인 재시도 (`HANDOFF.md` 6절 vs `index.html` L3038-3104):** 문서에는 클라우드 최신본 읽기 실패 시 덮어쓰지 않고 재시도하며 오프라인 시 `8초 → 20초 → 60초 → 180초` 간격으로 재시도한다고 적혀 있으나, 실제 `saveVaultToCloud()`는 읽기 실패 시 경고 로그 후 로컬 내용으로 바로 `vault_save`를 시도하고, 오프라인 감지·백오프 타이머 재시도 코드는 구현되어 있지 않음(`cloudDirty = true` 표시만 유지).
  - **[중요] 삭제 되돌리기 토스트 및 표시 시간 (`GEMINI.md` 5절·`HANDOFF.md` 3절 vs `index.html` L2496, L4264-4313):** `showUndoToast` 기본 시간은 약 5초가 아니라 4초(`4000ms`)이며 상태 변경(`setItemStatus`)에만 적용됨. 기록 삭제(`deleteFromModal`)에는 되돌리기 토스트가 없고 확인 팝업 후 즉시 삭제됨.
  - **[중요·보안] 입장 잠금 비보안(HTTP) 폴백 (`GEMINI.md` 2절 7항·4.3절 vs `index.html` L3696-3702):** `crypto.subtle`이 없는 비보안 HTTP 폴백 분기(`unlockApp`)에 입장 비밀번호 4자리 평문 비교가 남아 있음(규칙에 따라 실제 숫자는 기록하지 않음).
  - **[중요] 플랫폼·쇼핑몰 삭제 UI 미구현 및 `prompt()` 사용 (`HANDOFF.md` 4.1절·8절, `GEMINI.md` 4.8절 vs `index.html` L2448, L3635, L3814-3846):** `deletedPlatforms`/`deletedMalls` 병합 구조는 있으나 UI에 플랫폼·쇼핑몰 삭제 기능이 없고(추가만 가능), 초기화 시 기본 쇼핑몰 8종(`DEFAULT_MALLS`)은 항상 다시 합쳐짐. 또한 `alert`/`confirm`은 자체 팝업을 쓰지만, 공지 삭제 비밀번호 입력(`deleteNotice`)과 플랫폼·쇼핑몰 추가(`addPlatform`, `addMall`) 3곳은 브라우저 기본 `prompt()`를 사용 중.
  - **검색 범위 (`HANDOFF.md` 3절 vs `index.html` L4040-4118):** 상태 탭 구분 없이 검색되지만 전체 기록이 아니라 현재 선택한 월(진행 중·리뷰 완료의 이전 달 이월 건 포함)과 플랫폼 필터 범위 안에서만 검색됨.
  - **`nayul_exp_goal_at_v1` 용도 (`GEMINI.md` 4.4절 vs `index.html` L2465, L2974-2977):** '전체 기간 목표 기준 시각'이 아니라 단일 기본 월 목표(`nayul_exp_goal_v1`)의 최종 변경 시각 병합용(현재 UI에서는 달별 목표 `monthlyGoals`만 수정).
  - **브랜드 로고 SVG 개수 (`GEMINI.md` 4.8절 vs `index.html` L4234-4253):** 15종이 아니라 16종(쇼핑몰 8종 + 기본 플랫폼 7종 + `리뷰플로우` 1종).
  - **AI 리뷰 초안 세부 동작 (`HANDOFF.md` 7절 vs `index.html` L4922, L4944, L5147, L5203):** 첨부 사진(최대 3장)은 전송 직후 폐기되지 않고 모달을 닫거나 다른 상품을 열거나 `[비우기]`를 누를 때까지 메모리에 유지됨. `reviewGuide`는 프롬프트에 최대 5,000자까지 넣지만 저장 시 3,000자로 잘림. `매번 다르게(random)` 톤은 `emoji`·`frank` 2종 중 랜덤 선택(`detail` 제외).
  - **기타 세부 차이:** (1) `index.html` 하단 `<script>`는 2개가 아니라 서비스워커 등록(`./sw.js?v=2`, L5387-5395) 포함 3개. (2) 공지 배너는 단순 최신 공지가 아니라 오픈 시각 지난 일정을 제외한 뒤 가장 임박한 오픈 일정을 우선 표시(L3497-3515). (3) 반응형 1열 기준은 767px 이하가 아니라 `@media (min-width: 820px)` 기준 819px 이하(`.undo-toast`는 821px). (4) 금액 요약 4칸 실제 화면 라벨은 `{N}월 총 상품 구매가` / `실구매가` / `쿠폰 · 경유 할인` / `3.3% 떼인 금액`. (5) `exportData()`/`importData()`/`deleteItem()`은 코드에 있으나 UI 미연결, `openModal()`에서 `fRefundDate` 초기화 누락, `README.md`는 localStorage 전용으로만 안내 중.

## 2026-12-06 · SETUP-001 · 안티그래비티 협업·인수인계 세팅
- 담당: 커비
- 커밋: main `04e684e`
- 변경 파일: `GEMINI.md`, `collab/WORKBOARD.md`, `collab/HANDOFF.md`, `collab/LOG.md` (앱 코드 변경 없음)
- 바뀐 내용:
  - 안티그래비티가 저장소를 열면 읽는 작업 규칙서 `GEMINI.md`를 만들었다.
  - 현황판(`WORKBOARD.md`)·인수인계서(`HANDOFF.md`)·결과 로그(`LOG.md`)를 `collab/`에 두었다.
  - 앱 구조·저장 키·계산식·동기화 병합 규칙·배포 절차를 실제 코드(2026-12-06, `0392cde`, sw v1.7.7)에서 확인해 적었다.
- 테스트: 파일 내용이 저장소 실제 코드와 맞는지 확인. 앱(`index.html`)·`gh-pages`는 건드리지 않아 라이브 변화 없음.
- 검수: 완료 (커비, 2026-12-06)
- 메모: 첫 실제 작업은 `HANDOFF.md`의 `[다음 작업 지시]`에 커비가 적는다.
