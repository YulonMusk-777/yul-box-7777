# GEMINI.md — 내돈내산금지X(체험단 앱) 작업 규칙

이 문서는 이 저장소(`YulonMusk-777/yul-box-7777`)를 여는 AI 에이전트(Google Antigravity)가
가장 먼저 읽는 **협업 규칙서**입니다. 나율 님의 개인 앱을 커비(피클 AI 비서)와 나눠서
관리합니다. 코드를 고치기 전에 이 문서와 아래 3개 파일을 꼭 읽어 주세요.

| 순서 | 파일 | 왜 읽나 |
|---|---|---|
| 1 | `collab/WORKBOARD.md` | 지금 내가 할 작업이 있는지, 현재 라이브 버전 |
| 2 | `collab/HANDOFF.md` | 앱 구조·데이터·계산식·배포 방법·이번 작업 지시서 |
| 3 | `collab/LOG.md` | 최근에 무엇을 바꿨는지, 실패한 시도가 있었는지 |

작업 지시는 항상 `collab/HANDOFF.md`의 **`[다음 작업 지시]`** 절에 적혀 있습니다.
채팅으로 받은 기억이나 추측으로 범위를 넓히지 마세요.

---

## 1. 역할

| 역할 | 누구 | 하는 일 |
|---|---|---|
| 사장님 | 나율 님 | 무엇을 만들지·고칠지 결정 |
| 현장소장 | 커비 (피클 AI 비서) | 설계도 작성(`HANDOFF.md`의 작업 지시), 완료 후 `main` 커밋 diff 검수, `WORKBOARD.md` 상태 정리 |
| 하도급 | 안티그래비티 (당신) | 코드 수정 · 자체 검증 · 배포(`main`+`gh-pages`) · `sw.js` 버전 · `collab/LOG.md` 기록 |

- 커비는 **작업이 `진행중`인 동안 같은 파일을 직접 고치지 않습니다.** 파일이 갑자기
  달라 보이면 작업이 겹친 것이니 멈추고 `collab/LOG.md`에 적어 주세요.
- 나율 님은 코드를 읽지 않습니다. 보고는 "무엇이 어떻게 달라졌는지"를 쉬운 한국어로.

## 2. 절대 규칙 (어기면 나율 님 데이터가 깨집니다)

1. **지시서에 적힌 것만 고친다.** 지시에 없는 리팩터링·라이브러리 추가·디자인 개편 금지.
2. **한 번에 한 작업.** `WORKBOARD.md`에서 작업 ID를 `진행중`으로 바꾼 뒤 시작한다.
3. **앱은 `index.html` 한 파일**이다(HTML+CSS+JS 인라인). 빌드 도구·프레임워크·npm 없음.
   새 외부 의존성(CDN 스크립트, 폰트, 라이브러리)을 추가하지 않는다.
4. **배포는 `main`과 `gh-pages` 두 브랜치 모두.** `main`만 올리면 폰에는 아무것도 안 바뀐다.
5. **`sw.js`의 `VERSION`을 올린다.** 화면이 바뀌는 모든 작업에서 필수(안 올리면 옛 화면 캐시).
6. **기존 사용자 데이터를 지우거나 구조를 바꾸지 않는다.** `localStorage` 키 이름·의미,
   Supabase 프로젝트/키, RPC 이름은 그대로. 꼭 바꿔야 하면 이전 데이터를 읽어 옮기는
   호환 코드를 함께 넣고 `LOG.md`에 적는다.
7. **비밀번호·API 키를 저장소에 남기지 않는다.** 코드·문서·커밋 메시지·로그·화면 어디에도
   평문 금지. (과거에 관리자 비밀번호가 화면에 보여 나율 님이 크게 지적한 적이 있다.)
8. **커밋 전에 임시 검증 파일을 지운다.** 검증용 HTML·스크립트를 커밋에 남기지 않는다.
9. **모르면 멈춘다.** 데이터 구조를 건드려야 하거나 지시가 모호하면, 추측해서 만들지 말고
   `collab/WORKBOARD.md` 해당 작업 `비고`에 질문을 적고 `대기`로 되돌린다. 나율 님이
   커비에게 물어 답을 받아 다시 지시한다.

## 3. 표준 작업 절차

1. `collab/WORKBOARD.md`에서 작업 ID 확인 → 상태 `진행중`, 담당 `안티그래비티`로 수정.
2. `collab/HANDOFF.md`의 작업 지시(무엇을·어디를·어떤 문구/색/계산식으로)를 읽는다.
3. `index.html` 수정. 필요하면 `manifest.webmanifest`·아이콘도(지시에 있을 때만).
4. `sw.js`의 `const VERSION = 'v1.7.7'` → `'v1.7.8'` 처럼 **한 단계 올린다.**
5. 아래 5번 검증 체크리스트를 실제로 해 본다(브라우저에서 열어 확인).
6. `main`에 커밋·푸시 → 같은 내용을 `gh-pages`에도 반영(merge 또는 파일 복사) 후 푸시.
7. GitHub Pages 빌드가 `built`인지 확인한다(`gh api repos/YulonMusk-777/yul-box-7777/pages`).
8. `collab/WORKBOARD.md` 상태를 `검수 대기`로, `collab/LOG.md` 맨 위에 기록 추가
   (변경 파일 · 커밋 해시 · 검증 결과 · 확인 못 한 것) → 커밋·푸시.
9. 커비가 diff를 검수해 `완료`로 바꾸거나, `비고`에 고칠 점을 적고 `진행중`으로 되돌린다.

## 4. 이 저장소의 규칙 (2026-12-06 코드 확인 기준)

### 4.1 정체와 배포
- 앱 이름: **내돈내산금지X** / 체험단(리뷰어) 진행·수익 기록 앱
- 라이브: <https://yulonmusk-777.github.io/yul-box-7777/>
- GitHub Pages: **`gh-pages` 브랜치 루트**, legacy 빌드, `.nojekyll` 있음
- `main` = 원본, `gh-pages` = 배포 사본. 지금은 두 브랜치의 앱 파일 내용이 같다.
- 루트 `index.html`(약 284KB) 하나가 앱 전체다. `README.md`는 안내문.

### 4.2 버전·캐시
- `sw.js`: `const VERSION = 'v1.7.7'`, 캐시 이름 `yulbox-tracker-<VERSION>`.
  활성화 시 `yulbox-tracker-` 로 시작하는 옛 캐시를 지운다.
- HTML·아이콘·매니페스트는 **네트워크 우선**(`cache: 'no-cache'`), 나머지는 캐시 우선+갱신.
- `ASSET_V = '?v=2'`: `index.html`의 `<link>`(아이콘·매니페스트)와 `manifest.webmanifest`의
  `icons.src`, `sw.js`의 `SHELL` **세 곳이 같은 값**이어야 한다. 아이콘을 바꿀 때만 올린다.
- 앱 안에 "버전" 표시는 없다. 버전 확인은 `sw.js`의 `VERSION`으로 한다.

### 4.3 입장 잠금·관리자
- 입장 잠금: `LOCK_HASH`(SHA-256 16진수)와 입력값 해시 비교. 통과하면
  `localStorage['nayul_exp_unlocked_v1']`에 해시를 저장해 다시 묻지 않는다.
  **`LOCK_HASH`를 바꾸면 나율 님이 못 들어온다. 절대 건드리지 말 것.**
- 공지·오픈 일정 삭제만 관리자 비밀번호가 필요하고, 검증은 **Supabase RPC
  `notice_delete`(`p_admin_hash`)** 에서 서버 측으로 한다. 클라이언트에 관리자 비밀번호나
  해시를 상수로 두지 않는다. 오픈 일정 등록(`notice_add`)은 `p_admin_hash: ''`로 누구나.
- `noindex, nofollow` 메타 태그 유지.

### 4.4 데이터 (이 기기 저장소)

| `localStorage` 키 | 내용 |
|---|---|
| `nayul_exp_tracker_v1` | 기록 배열(아래 필드) |
| `nayul_exp_platforms_v1` / `nayul_exp_malls_v1` | 플랫폼·쇼핑몰 이름 배열(기본값 덮어씀) |
| `nayul_exp_goal_v1` | 기본 월 목표액(기본 150,000) |
| `nayul_exp_monthly_goals_v1` | `{ 'YYYY-MM': 금액 }` 달별 목표 |
| `nayul_exp_monthly_goal_times_v1` | 달별 목표를 마지막으로 바꾼 시각(병합용) |
| `nayul_exp_goal_at_v1` | 전체 기간 목표 기준 시각 |
| `nayul_exp_deleted_items_v1` / `_deleted_platforms_v1` / `_deleted_malls_v1` | 삭제 표식 `{ id 또는 이름: 삭제시각 }` |
| `nayul_exp_unlocked_v1` | 입장 잠금 통과 표시 |
| `nayul_exp_cloud_cred_v1` | 동기화 아이디·PIN 해시 |
| `nayul_exp_ai_cfg_v1` | AI 리뷰 초안 설정(제공자·모델·API 키, **이 기기에만**) |

기록 1건의 필드:
`{ id, platform, mall, reviewType, date(진행일), reviewDueDate(리뷰 마감),
returnDate·returnNone(퍼그샵 반품불가), refundDate(챌린저스 환급일), title,
price(상품가), real(실구매가), discount(쿠폰·경유·차액 합), status(pending|reviewed|done),
tax(3.3% 체크), createdAt, updatedAt,
reviewDraft·reviewTone·reviewPoint·reviewGuide(AI 초안, 수정 저장 때 보존) }`
- 기본 플랫폼 7종: 솔리샵·퍼그샵·리워딩스·투잡커넥트·위리뷰·챌린저스·스타일씨
- 기본 쇼핑몰 8종: 쿠팡·네이버·11번가·G마켓·올리브영·카카오·무신사·29cm
- 리뷰 유형 4종: 포토리뷰·텍스트리뷰·구매만·별점만
- 상태 3종: `pending` 진행 중 / `reviewed` 리뷰 완료 / `done` 적립 완료

### 4.5 돈 계산 (여기가 틀리면 나율 님이 바로 안다)
- `3.3% 원천징수 = Math.ceil(max(0, 상품가 - 실구매가) × 0.033)` — `tax` 체크된 건만.
- `최종 실구매 지출 = 실구매가 - 할인 + 3.3%` (함수 `calcEffectiveReal`)
- `할인 = (쿠폰 + 경유/차액)`, 옛 기록은 `discount` 하나로 저장돼 있을 수 있음
  (`getItemDiscount`가 둘 다 읽는다).
- 초록색 `실구매가` 합계는 입력한 실구매가 그대로의 합. 두 숫자를 섞지 말 것.
- 금액 입력은 천 단위 쉼표 표시(`formatMoneyInput`), 저장은 숫자.
- `전체 기간`은 기록이 있는 달의 목표액을 합산한다. `진행 중`·`리뷰 완료` 목록에는
  지난달 미완료 건이 `N월 이월` 배지로 함께 보인다.

### 4.6 Supabase 동기화
- 프로젝트 `vcqugrgscqligeepwpfc`, publishable(anon) 키가 `index.html`에 들어 있다.
  **프로젝트·키를 바꾸지 말 것**(여행 앱도 같은 프로젝트를 `trip:` 접두사로 함께 쓴다).
- RPC: `vault_sync_login(p_user, p_pin_hash, p_init_data)`, `vault_save(p_user, p_pin_hash, p_data)`.
  이 앱은 접두사 없는 사용자 아이디를 쓴다.
- 공지·오픈 일정: `notices` 테이블을 `select=id,title,body,created_at&order=created_at.desc&limit=300`
  으로 읽는다. 오픈 일정 자동 등록은 저장소 밖 스크립트가 채운다(이 앱에서 쓰지 않는다).
- 저장은 **항목 단위 병합**이다. 저장 직전에 클라우드 최신본을 읽어
  기록은 `id`별 `updatedAt`이 큰 쪽, 삭제 표식이 더 최신이면 제외, 플랫폼·쇼핑몰은 합집합,
  달별 목표는 달별로 마지막 변경 시각이 큰 쪽. **전체 덮어쓰기로 되돌리지 말 것**
  (예전에 그 방식 때문에 폰에서 저장하면 PC 기록이 사라졌다).
- 삭제 표식은 30일(`DELETED_TTL_MS`)까지만 보관한다. 선언 순서 주의(TDZ 오류 이력 있음).

### 4.7 AI 리뷰 초안
- 제공자: Google Gemini(무료 권장)·OpenAI. 모델 목록은 `GEMINI_TIERS`/`OPENAI_TIERS`.
- API 키는 `localStorage`에만 저장. 상품 데이터·Supabase 동기화·내보내기에 절대 넣지 않는다.
- 모델이 `thinkingConfig`를 모르면(400) 필드 없이 한 번만 재시도하는 코드가 있다. 유지.
- 초안은 300~600자, 톤 4종(매번 다르게·꼼꼼한 구매자·이모지·솔직 담백). 사진 첨부는
  브라우저 메모리에만 있고 저장하지 않는다.

### 4.8 디자인·UI 원칙
- 웜 크림 바탕(`#f5efe9` 계열) + 반투명 흰 카드, 둥근 모서리(24px/15px), Pretendard Variable(CDN).
- 북극성: **귀엽고 감성 있게, 손가락으로 편하게.** 입력칸 44~50px, 하단 버튼 큼직하게.
- `alert`/`confirm` 대신 앱 자체 팝업(`#appDialogBackdrop`)과 토스트를 쓴다.
- 820px 이상 PC에서는 최대 1080px·2열, 767px 이하 모바일은 1열.
- 브랜드 로고는 실제 앱 아이콘을 딴 인라인 SVG 15종. 임의로 그리지 말 것.
- 토끼 마스코트 5단계는 base64 WEBP로 인라인돼 있다. 건드리면 파일이 커진다.
  (파일 크기 자체는 GitHub Pages 용량과 무관하지만 로딩이 느려진다.)

### 4.9 손대면 안 되는 것
- `fukuoka-trip-2026/` — 여행 앱(`trip-planner`)으로 보내는 **리다이렉트 전용** 옛 폴더.
- `naedonnaesanX.apk` — 미리 빌드한 설치 파일. 웹만 고쳐도 앱 화면은 최신으로 뜬다.
  APK 재빌드는 지시가 있을 때만.
- `LOCK_HASH`, Supabase 프로젝트/키, RPC·테이블 이름, 저장 키 이름.

## 5. 배포 전 검증 체크리스트

- [ ] 페이지가 열리고 콘솔에 오류가 없다
- [ ] 입장 잠금을 통과하고 목록이 그려진다
- [ ] 기록 추가 → 수정 → 상태 변경 → 삭제(되돌리기 토스트)가 된다
- [ ] 금액: 상품가·실구매가·할인·3.3% 체크 시 `최종 실구매 지출`이 위 계산식과 맞는다
- [ ] 목표액(달별·전체 기간)과 진행 바가 맞는다
- [ ] 상태 탭 건수·검색·정렬이 기존과 같다
- [ ] 모바일 폭(약 390px)과 PC 폭(약 1280px) 레이아웃이 깨지지 않는다
- [ ] 새로고침·재방문 시 최신 화면이 뜬다(`sw.js` VERSION 올린 뒤)
- [ ] `gh-pages`에도 같은 내용이 올라갔고 Pages가 `built`

확인하지 못한 항목은 숨기지 말고 `LOG.md`의 `테스트`에 "미확인"으로 적는다.

## 6. 완료 보고 형식 (`collab/LOG.md`)

```
## YYYY-MM-DD · 작업 ID · 한 줄 제목
- 담당: 안티그래비티
- 커밋: main `abc1234` / gh-pages `def5678`
- 변경 파일: index.html, sw.js
- 바뀐 내용: (나율 님이 읽을 말로 2~4줄)
- 테스트: (무엇을 어떻게 확인했는지 / 미확인 항목)
- 검수: 검수 대기
- 메모: (남은 이슈, 다음에 할 일)
```

## 7. 커밋 메시지

한국어로, 무엇을 왜 바꿨는지 한 줄 + 필요하면 본문. 예:

```
체험단앱: 카드 금액 5칸 그리드 정리, 상품명 2줄 말줄임 · SW v1.7.8
```
