# 원준희 프론트엔드 포트폴리오

HTML, CSS, JavaScript로 구성한 정적 사이트입니다. 별도 패키지 설치와 빌드 과정이 없습니다.

## 로컬 실행

저장소 루트에서 다음 명령을 실행한 뒤 [로컬 미리보기](http://127.0.0.1:8831/)를 엽니다.

```sh
python -m http.server 8831 --bind 127.0.0.1
```

## 콘텐츠와 미디어

- `js/portfolio-data.js`에 작업 정보를 등록합니다. 같은 프로젝트가 여러 분류에 속하면 `categories` 배열로 연결합니다. `id`는 프로젝트별 주소에 사용하므로 기존 값은 유지합니다.
- `thumbnail`, `image`, `screenshots`, `video`는 기존 자료를 가리킵니다. `preview`가 있으면 목록에서만 경량 이미지를 사용합니다. `img/thumbs/30.webp`는 공동구매 플랫폼의 실제 메인 시안을 사용했습니다.
- 프론트엔드 작업은 기본 선택 상태이고, `cardSummary`가 있는 공동구매 플랫폼을 대표 작업으로 표시합니다. `cardTitle`, `cardSkills`는 목록에 표시할 짧은 제목과 기술입니다.
- `js/common.js`에서 탭, 페이지 이동, 모달, 링크 복사와 사운드를 처리합니다. [공동구매 상세](http://127.0.0.1:8831/#project-30)처럼 직접 진입할 수 있습니다. 링크 복사에는 현재 호스트가 쓰이므로 로컬 주소는 다른 기기에서 사용할 수 없습니다.
- `video/won-motion.mp4`는 12초 무음 소개 영상입니다. `js/hero-film.js`는 화면에 보일 때 재생하며 동작 줄이기 또는 데이터 절약 설정에서는 포스터로 시작합니다.
- `audio/beyond-time.mp3`는 Radiant Reflexion Zone의 〈Beyond time〉 원본입니다. Sound를 누르면 음량 25%로 곡 전체를 반복 재생합니다. 프로젝트 상세를 열면 음악이 일시 정지됩니다.
- `js/motion.js`는 제목과 섹션 등장 효과를 처리합니다. 마우스 포인터는 `css/common.css`에서 `img/icon/cursor.svg`와 `img/icon/cursor-link.svg`를 사용합니다. About의 기술과 도구는 `index.html`의 `skillGroups` 목록에서 분야별로 관리합니다.
- `css/common.css`의 색상 변수와 반응형 규칙을 사용합니다. 영문 글꼴 Poetsen One은 `fonts/OFL-Poetsen.txt`와 함께 로컬에 포함합니다. 본문은 [Pretendard](https://github.com/orioncactus/pretendard) 웹폰트와 시스템 대체 글꼴을 사용합니다.

## 검토

- `node --check`로 `js/`의 스크립트 문법을 확인하고 `git diff --check`로 변경 내용을 점검합니다.
- 데스크톱과 모바일에서 소개 영상과 Sound의 재생·정지, 탭 좌우 이동, 페이지 전환, 모달 진입과 뒤로가기, Esc 닫기, 포커스 복귀, 이미지 바로가기와 About의 기술 목록을 확인합니다.
- 외부 서비스의 현재 화면은 프로젝트 당시와 다를 수 있습니다. 모두의 발주와 먹깨비 신문고는 테스트 데이터로 확인한 UI 흐름을 설명합니다.
