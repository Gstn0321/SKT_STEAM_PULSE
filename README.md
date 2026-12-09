# STEAM PULSE v1.7

SKT T04 외부 공개 데이터 모니터링 대시보드.

- 결과물: https://steam-pulse.yhs09225.workers.dev
- PUBG 데이터 출처: https://api.steampowered.com/ISteamUserStats/GetNumberOfCurrentPlayers/v1/?appid=578080

## 배포
1. Cloudflare Worker를 생성하고 `worker.js` 전체를 편집기에 붙여 넣습니다.
2. D1 데이터베이스를 생성하고 Worker에 `DB`라는 이름으로 바인딩합니다.
3. Deploy를 실행합니다. 일별 테이블은 코드에서 생성합니다.

## 데이터 검증
한국 시간 기준 일별 접속자 수를 저장합니다. Steam 원본 관측 시각은 제공되지 않으므로 자체 수집 시각과 구분합니다. 공식 합성 fixture 검증은 실제 관측 기록 및 플랫폼 과정영수증을 대체하지 않습니다.

공개 저장소에는 실제 DB 데이터나 비밀키를 포함하지 않습니다.
