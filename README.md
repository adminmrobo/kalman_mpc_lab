# 주판봇의 초파리 추적 대작전 ③ — 지금은 어디, 다음은 어디로

흔들리는 레이더로 초파리를 쫓는 연구실 **팀 프로젝트 발표회**입니다. 칼만 팀(조수 하루·인턴 시아·미공개 X1)은 칼만 필터로 "지금 어디?"를, MPC 팀(인턴 모아·미공개 X2·X3)은 모델 예측 제어로 "다음은 어디로?"를 만듭니다. 채점은 주판봇(숫자 점수)과 초파리 연구원(검사 점수), 진행은 박사입니다.

- **바로 보기:** https://adminmrobo.github.io/kalman_mpc_lab/
- 앞 편: [추적 대작전 ①·②](https://adminmrobo.github.io/covariant_chase_lab/) (공변미분 · 추적 드론과 짐벌락)
- 글 · 안상선 ((주)M-Robo 대표) · Ahn Sangsun · 연구실 비전공자판 스킬(ai-lab-explainer-plain 1.6)

## 무엇을 배우나

| 단계 | 팀 | 내용 | 직접 해 보는 것 |
|---|---|---|---|
| ① 흔들리는 레이더 | 칼만 | 측정 잡음, 이동 평균의 늦음 | 잡음·평균 개수 손잡이, 오차 분포 막대, 급회전 |
| ② 두 숫자 섞기 | 칼만 | 분산으로 무게 정하기 = 칼만 이득 K | 종 모양 세 개, K 게이지, 20·22 → 21 |
| ③ 칼만 필터 완성 | 칼만 | 예측–갱신 반복, 자신감 P | 예측→갱신 고리 애니메이션, Q·R 튜닝, 95% 띠 |
| ④ 몇 수 앞 계산 | MPC | 울타리(제약) 안 최소 비용 계획 | 두 번 밟기 비용 색 지도, ★ 최적 (1, 0.67) 4.83 |
| ⑤ 한 수만 두고 다시 | MPC | 이동 구간 = 되먹임, 한쪽 바람의 남은 오차와 오프셋 없는 MPC | 매 초 다시 그려지는 계획, 바람, 내다보기 N, X1의 바람 추정 |
| ⑥ 합체 | 둘 다 | 칼만 추정 → MPC → 수레 | 레이더 그대로 vs 칼만 추정, 신호가 도는 고리 |
| 채점 발표 | — | 주판봇 별점 · 초파리 검사 3종 · 거미줄 그래프 | 맞혀 보기 후 결과 보기 |
| 마지막 장 · [실전 연습장](https://adminmrobo.github.io/kalman_mpc_lab/practice/) | — | 시멘트 가마(센서 믿음) · 드론(내다보기 N) · 태풍 관측 섞기(모델 의심 Q) | 현장 조건 손잡이, 내 결정, 성적표 4개, 결정별 비용 곡선, 미션 3개씩 |

모든 숫자는 시드를 고정한 설명용 모형의 계산값입니다. 손계산 예시는 페이지 안 계산과 같은 식으로 검산했습니다.

## 폴더

| 경로 | 내용 |
|---|---|
| `practice/index.html` | 마지막 장 실전 연습장 (가마·드론·태풍) |
| `index.html` | 본문 (단일 파일, 캐릭터 그림·지식 색인 내장). `tools/build_index.py`로 만든 결과물 |
| `src/` | 본문 조각(`body_*.html`), 계산(`sim.js`), 화면(`page.js`), 추가 스타일, 뽑아 둔 캐릭터 그림(`sprites.js`), 공용 모듈(`vendor/`) |
| `tools/build_index.py` | `src/` → `index.html` 빌드 (`--pack 경로`를 주면 캐릭터 팩에서 그림을 다시 뽑음) |
| `tools/kg_build.py` | 지식 색인·문헌·메타 → `data/` |
| `data/` | `kg.json`(노드·관계), `kg.jsonld`, `refs.json`(CSL-JSON), `meta.json` |
| `docs/IMG_03_kalman_mpc.md` | 표지·장면 이미지 명세서와 생성 프롬프트 (16비트 RPG 픽셀아트, 흰 배경) |
| `assets/img/` | 받은 그림을 `cover_01.webp`, `og_01.webp`, `sc_01~03.webp`로 넣는 자리 (없으면 픽셀 대체 그림) |
| `cover_manifest.json` | 표지 현황판(ahnboat_lab_cover_status) 연결 |

## 다시 만들기

```bash
python3 tools/kg_build.py
python3 tools/build_index.py          # 캐릭터 그림은 src/sprites.js 그대로
node -e "const S=require('./src/sim.js');console.log(S.score())"   # 채점 숫자 검산
```

## 바뀐 점

- v1.1 (2026-12-17): 페르소나 평가 반영 — ⑤ 한쪽 바람의 남은 오차 공개와 X1의 바람 추정(오프셋 없는 MPC), "한 번 계획" 정의와 레일 끝(±9 m), ③ 손계산 조건 버튼, ⑤ 속도 무게·⑥ 두 상태 칼만 설명, 모바일 그래프 글자 확대, ⑥ 울타리에 닿은 시간, 검사 ③ 재측정, X1·X2·X3 손잡이 표시, 강의자 메모, 실전 연습장
- v1.0 (2026-12-17): 첫 공개

## 출처

- 원자료 인포그래픽 「Kalman Filter vs. Model Predictive Control (MPC)」 (@eeanimation)
- Kalman, R. E. (1960). A New Approach to Linear Filtering and Prediction Problems. *Journal of Basic Engineering* 82(1), 35–45. doi:10.1115/1.3662552
- Rawlings, J. B., Mayne, D. Q., Diehl, M. M. (2017). *Model Predictive Control: Theory, Computation, and Design*, 2nd ed. Nob Hill Publishing
- Rao, C. V., Rawlings, J. B., Mayne, D. Q. (2003). Constrained state estimation for nonlinear discrete-time systems. *IEEE TAC* 48(2), 246–258

캐릭터 그림: adminmrobo/fruitfly-lab-expressions @ 86d04ac. 캐릭터 설정·그림은 저작권자 허락 없이 사용할 수 없습니다.
