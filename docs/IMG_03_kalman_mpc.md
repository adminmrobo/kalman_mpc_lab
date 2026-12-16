# 이미지 명세서 — 주판봇의 초파리 추적 대작전 ③ (kalman_mpc_lab)

## 1. 그림체와 고정 외형
- 그림체: **16비트 RPG 픽셀아트**, 흰 배경의 밝은 낮 연구실. 가로 1600 이상에서 직접 그린, 픽셀이 작고 촘촘한 16비트 픽셀아트(얼굴·손·소품이 세밀하게). 작은 격자로 그린 뒤 확대하지 않는다.
- 그림 안에 글자·숫자·로고를 넣지 않는다.
- 캐릭터 외형은 캐릭터 팩(CHAR_lab4 18-4)을 그대로 따른다. 참고 그림: fruitfly-lab-expressions 기본 표정 그림을 함께 올린다.
- 키 비율: 박사 1.00 · 하루 0.90 · 시아 0.88 · 모아 0.84 · 주판봇 0.72 · 초파리 0.41 · X1 0.85 · X2 0.95 · X3 0.60.
- 미공개 X1~X3: 남흑색 실루엣 + 흰 점 눈 + 포인트 색 소품 하나. 얼굴·성별·나이를 짐작하게 그리지 않는다.
- 박사·하루·시아·모아는 좌우 뒤집기 금지.

## 2. 필요한 그림 전체
| 키 | 판 | 크기 | 자리 | 상태 |
|---|---|---|---|---|
| cover_01 | 표지 | 1600×900 WebP (220 KB 이하) | 페이지 맨 위 `#cover` | 새로 그림 |
| og_01 | 공유 미리보기 | 1200×630 WebP | og:image | cover_01에서 자름 |
| sc_01 | 장면 | 1200×800 WebP (180 KB 이하) | ① 실험 앞 | 새로 그림 |
| sc_02 | 장면 | 1200×800 | ⑥ 실험 앞 | 새로 그림 |
| sc_03 | 장면 | 1200×800 | 채점 발표 뒤 | 새로 그림 |

받은 그림은 `assets/img/{키}.webp`로 넣으면 페이지가 자동으로 대체 그림 대신 띄운다.

## 3. 새로 그릴 그림 상세

### cover_01 — 표지 (16:9)
- 장면: 흰 연구실 안 긴 레일. 왼쪽에 흐릿한 레이더 화면(점들이 흩어진 초록 화면) 앞에서 하루가 점 하나를 손가락으로 짚고, 시아가 기록판을 들고, X1 실루엣이 손잡이를 돌린다(칼만 팀, 파란 리본 소품).
- 가운데: 모아가 계획표를 펼쳐 응원하고, X2(저울 소품)와 X3(작은 울타리 판 소품) 실루엣이 옆에 선다(MPC 팀, 보라 리본 소품). 레일 위 보라색 추적 수레가 달린다.
- 오른쪽 위: 초파리 연구원이 지그재그 점선을 그리며 날아 도망간다.
- 앞쪽 심사석: 주판봇이 주판과 별 다섯 개 팻말(글자 없음), 초파리 연구원 쪽에는 돋보기와 체크 목록 팻말(글자 없음). 가운데 박사가 진행 지휘봉을 든다.
- 분위기: 밝고 코믹한 팀 발표회.
- 프롬프트(영문): `Website top cover, 16:9, 1600x900, high-resolution 16-bit RPG pixel art drawn natively at large size with small dense pixels, bright white daytime lab. A long rail across the room with a small purple tracking cart. Left: a blurry green radar screen with scattered dots; pink-haired assistant with two buns points at one dot, black-haired intern in charcoal maid dress holds a clipboard, a dark navy silhouette with white dot eyes turns a knob (blue ribbon). Center: ash-beige haired intern in camel cardigan cheers with a plan sheet; two navy silhouettes beside her, one with a tiny balance scale, one with a small fence panel (purple ribbons). Upper right: a tiny fruit-fly researcher with blue helmet and red compound eyes flies away along a zigzag dotted path. Front judge desk: a beige boxy CRT robot with green screen face and abacus holding a five-star sign, the fruit-fly researcher's magnifier and checklist sign. The chibi doctor with teal square glasses and white streak conducts with a pointer. No text, no letters, no numbers in the image.`

### sc_01 — 레이더 앞 칼만 팀 (3:2)
- 시아가 레이더 숫자를 읽고, 하루가 받아 적고, X1이 잡음 손잡이를 만지작거린다. 뒤에서 초파리 연구원이 팔짱.
- 프롬프트: `16-bit RPG pixel art, 3:2 scene, 1200x800, white lab. Black-haired intern in charcoal maid dress reads a radar screen with jittery dots; pink-haired assistant writes on a tablet; a navy silhouette with white dot eyes fiddles with a big knob; small fruit-fly researcher with crossed arms in the back. No text.`

### sc_02 — 합체 (3:2)
- 하루와 모아가 굵은 케이블 두 끝을 이어 붙이고, 레일 위 보라 수레가 출발한다. 주판봇은 계산기를 두드리고, 초파리 연구원은 공중에서 팔짱.
- 프롬프트: `16-bit RPG pixel art, 3:2 scene, 1200x800. Pink-haired assistant and ash-beige haired intern plug two thick cables together; a purple cart starts moving on a rail; boxy beige CRT robot taps a calculator; tiny fruit-fly researcher hovers with crossed arms. Bright white lab. No text.`

### sc_03 — 채점 뒤 (3:2)
- 주판봇은 별을 세며 기뻐하고, 초파리 연구원은 체크 목록에 표시, 시아는 책상에 기대 졸고, 모아는 반짝이는 눈으로 손뼉.
- 프롬프트: `16-bit RPG pixel art, 3:2 scene, 1200x800. Happy boxy beige CRT robot counting stars, fruit-fly researcher ticking a checklist, black-haired maid intern dozing at a desk, ash-beige haired intern clapping with sparkling eyes. White lab. No text.`

## 4. 반영 절차
1. 표지를 먼저 받아 그림체를 확인한 뒤 나머지 장면 요청에 참고 그림으로 함께 올린다.
2. LANCZOS로 표지 1600×900(220 KB 이하), 장면 1200×800(180 KB 이하) WebP로 저장.
3. og_01은 표지에서 1200×630으로 잘라 저장.
4. `cover_manifest.json`의 해당 항목 status를 `ok`로 바꾼다.
