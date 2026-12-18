**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 주판봇의 초파리 추적 대작전 ③ — 지금은 어디, 다음은 어디로

흔들리는 레이더로 초파리를 쫓는 연구실 **팀 프로젝트 발표회**입니다. 칼만 팀(조수 하루·인턴 시아·미공개 X1)은 칼만 필터로 "지금 어디?"를, MPC 팀(인턴 모아·미공개 X2·X3)은 모델 예측 제어로 "다음은 어디로?"를 만듭니다. 채점은 주판봇(숫자 점수)과 초파리 연구원(검사 점수), 진행은 박사입니다.

- **바로 보기:** https://adminmrobo.github.io/kalman_mpc_lab/
- 앞 편: [추적 대작전 ①·②](https://adminmrobo.github.io/covariant_chase_lab/) (공변미분 · 추적 드론과 짐벌락)
- 글 · 안상선 ((주)M-Robo 대표) · Ahn Sangsun · 연구실 비전공자판 스킬(ai-lab-explainer-plain 1.6)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/kalman_mpc_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/kalman_mpc_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/kalman_mpc_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/kalman_mpc_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/kalman_mpc_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/kalman_mpc_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/kalman_mpc_lab/index.vi.html) |
<!-- /i18n:langtable -->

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

---

<a id="en"></a>

# Stalking the Fruit Fly with AbaBot Part ③ — Where Now, Where Next

This is a lab **team project presentation** on chasing a fruit fly with a jittery radar. The Kalman team (Assistant Haru, Intern Sia, Secret X1) builds "where now?" with a Kalman filter, and the MPC team (Intern Moa, Secret X2, X3) builds "where next?" with model predictive control. Scoring is by AbaBot (numeric score) and the Fruit Fly Researcher (inspection score), with the Doctor as host.

- **View now:** https://adminmrobo.github.io/kalman_mpc_lab/index.en.html
- Previous parts: [Tracking Operation ①·②](https://adminmrobo.github.io/covariant_chase_lab/) (covariant derivative · tracking drone and gimbal lock)
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · Ahn Sangsun · Non-specialist lab skill (ai-lab-explainer-plain 1.6)

## Language

This series is available in the Korean original and 6 foreign-language editions.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on your first visit to the Korean page, if your browser language is supported, you are moved to that language edition. If you enter through a translated address, it opens as is.
- Add `?lang=en` (or similar) to the end of the address to open that language directly.
- Language edition files are named `name.language-code.html`.

<!-- i18n:langtable -->
| Language | File name | View now |
|---|---|---|
| 한국어 | `index.html` | [View now](https://adminmrobo.github.io/kalman_mpc_lab/index.html) |
| English | `index.en.html` | [View now](https://adminmrobo.github.io/kalman_mpc_lab/index.en.html) |
| 中文 | `index.zh.html` | [View now](https://adminmrobo.github.io/kalman_mpc_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [View now](https://adminmrobo.github.io/kalman_mpc_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [View now](https://adminmrobo.github.io/kalman_mpc_lab/index.uz.html) |
| Русский | `index.ru.html` | [View now](https://adminmrobo.github.io/kalman_mpc_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [View now](https://adminmrobo.github.io/kalman_mpc_lab/index.vi.html) |
<!-- /i18n:langtable -->

## What you learn

| Step | Team | Content | What you do yourself |
|---|---|---|---|
| ① Jittery radar | Kalman | Measurement noise, the lag of a moving average | Noise and averaging-count handles, error distribution bars, sharp turns |
| ② Blending two numbers | Kalman | Setting weights by variance = Kalman gain K | Three bell curves, a K gauge, 20 and 22 → 21 |
| ③ Completing the Kalman filter | Kalman | Repeated predict–update, confidence P | Predict→update loop animation, Q·R tuning, 95% band |
| ④ Calculating several moves ahead | MPC | Minimum-cost plan inside a fence (constraint) | Cost color map for two pushes, ★ optimum (1, 0.67) 4.83 |
| ⑤ Take one move and recompute | MPC | Moving horizon = feedback, the remaining error of one-sided wind, and offset-free MPC | A plan redrawn every second, wind, look-ahead N, X1's wind estimate |
| ⑥ Combining | Both | Kalman estimate → MPC → cart | Raw radar vs Kalman estimate, a loop where the signal circulates |
| Scored presentation | — | AbaBot star rating · three fruit-fly inspections · spider-web graph | After the quiz, view results |
| Final chapter · [practice lab](https://adminmrobo.github.io/kalman_mpc_lab/practice/) | — | Cement kiln (sensor trust) · drone (look-ahead N) · typhoon observation blend (model doubt Q) | Field-condition handles, your decisions, four report-card scores, cost curves per decision, three missions each |

All numbers are computed values from explanatory models with fixed seeds. The hand-calculation examples were checked with the same formulas used in the page calculations.

## Folder

| Path | Content |
|---|---|
| `practice/index.html` | Final chapter practice lab (kiln, drone, typhoon) |
| `index.html` | Main text (single file, with character illustrations and an embedded knowledge index). Output of `tools/build_index.py` |
| `src/` | Main-text fragments (`body_*.html`), calculations (`sim.js`), display (`page.js`), extra styles, extracted character illustrations (`sprites.js`), shared modules (`vendor/`) |
| `tools/build_index.py` | `src/` → `index.html` build (passing `--pack path` re-extracts illustrations from the character pack) |
| `tools/kg_build.py` | Knowledge index, literature, and metadata → `data/` |
| `data/` | `kg.json` (nodes and relations), `kg.jsonld`, `refs.json` (CSL-JSON), `meta.json` |
| `docs/IMG_03_kalman_mpc.md` | Spec and generation prompts for cover and scene images (16-bit RPG pixel art, white background) |
| `assets/img/` | Place for the received images as `cover_01.webp`, `og_01.webp`, `sc_01~03.webp` (pixel placeholders if absent) |
| `cover_manifest.json` | Linked to the cover status board (ahnboat_lab_cover_status) |

## How to rebuild

```bash
python3 tools/kg_build.py
python3 tools/build_index.py          # 캐릭터 그림은 src/sprites.js 그대로
node -e "const S=require('./src/sim.js');console.log(S.score())"   # 채점 숫자 검산
```

## What changed

- v1.1 (2026-12-17): Reflects persona reviews — ⑤ shows the remaining error from one-sided wind and X1's wind estimate (offset-free MPC), defines "one plan" and the rail end (±9 m), ③ hand-calculation condition button, ⑤ speed weight and ⑥ two-state Kalman explanation, larger graph text on mobile, ⑥ time at fence limit, inspection ③ re-measurement, X1·X2·X3 handle labels, instructor notes, practice lab
- v1.0 (2026-12-17): First release

## Sources

- Original infographic "Kalman Filter vs. Model Predictive Control (MPC)" (@eeanimation)
- Kalman, R. E. (1960). A New Approach to Linear Filtering and Prediction Problems. *Journal of Basic Engineering* 82(1), 35–45. doi:10.1115/1.3662552
- Rawlings, J. B., Mayne, D. Q., Diehl, M. M. (2017). *Model Predictive Control: Theory, Computation, and Design*, 2nd ed. Nob Hill Publishing
- Rao, C. V., Rawlings, J. B., Mayne, D. Q. (2003). Constrained state estimation for nonlinear discrete-time systems. *IEEE TAC* 48(2), 246–258

Character illustrations: adminmrobo/fruitfly-lab-expressions @ 86d04ac. Character designs and illustrations may not be used without permission from the copyright holder.

---

<a id="zh"></a>

# 周判宝的果蝇追踪大作战③ — 现在在哪，下一步去哪

这是用抖动的雷达追踪果蝇的实验室**团队项目发布会**。卡尔曼组（助手 Haru、实习生西娅、未公开 X1）用卡尔曼滤波器回答“现在在哪？”，MPC 组（实习生茉雅、未公开 X2·X3）用模型预测控制回答“下一步去哪？”。评分由周判宝（数字分）和果蝇研究员（检验分）负责，主持是博士。

- **直接查看：** https://adminmrobo.github.io/kalman_mpc_lab/index.zh.html
- 上一篇：[追踪大作战①·②](https://adminmrobo.github.io/covariant_chase_lab/)（协变微分 · 追踪无人机与万向节锁）
- 文：安相善（(株)M-Robo CEO）· Ahn Sangsun · 实验室非专业人士版技能（ai-lab-explainer-plain 1.6）

## 语言

本系列可以用韩语原版和6种外语版阅读。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次访问韩语页面时，如果浏览器语言为支持的语言，会切换到该语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 之类即可直接以该语言打开。
- 语言版文件名为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/kalman_mpc_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/kalman_mpc_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/kalman_mpc_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/kalman_mpc_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/kalman_mpc_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/kalman_mpc_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/kalman_mpc_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 学什么

| 阶段 | 小组 | 内容 | 亲自尝试的内容 |
|---|---|---|---|
| ① 抖动的雷达 | 卡尔曼 | 测量噪声，移动平均的滞后 | 噪声·平均个数把手、误差分布柱状图、急转弯 |
| ② 混合两个数字 | 卡尔曼 | 用方差决定权重 = 卡尔曼增益 K | 三个钟形曲线、K 仪表、20·22 → 21 |
| ③ 卡尔曼滤波器完成 | 卡尔曼 | 预测–更新反复，自信度 P | 预测→更新循环动画，Q·R 调参，95% 带 |
| ④ 提前数步计算 | MPC | 围栏（约束）内的最小成本计划 | 两次踩踏的成本颜色图，★ 最优 (1, 0.67) 4.83 |
| ⑤ 只走一步后重新计算 | MPC | 移动区间 = 反馈，一侧风的剩余误差与无偏移 MPC | 每秒重新绘制的计划、风、前瞻步数 N、X1 的风估计 |
| ⑥ 合体 | 两者都要 | 卡尔曼估计 → MPC → 小车 | 原样雷达 vs 卡尔曼估计，信号循环的回路 |
| 评分发布 | — | 周判宝星级 · 果蝇检验三项 · 蛛网图 | 答完测验后查看结果 |
| 最后一章 · [实战练习场](https://adminmrobo.github.io/kalman_mpc_lab/practice/) | — | 水泥窑（传感器信任度）· 无人机（前瞻步数 N）· 台风观测融合（模型怀疑度 Q） | 现场条件把手、你的决定、4 项成绩单、各决定的成本曲线、每个 3 个任务 |

所有数字都是固定随机种子的说明用模型的计算值。手算示例已按页面内的同一公式复核。

## 文件夹

| 路径 | 内容 |
|---|---|
| `practice/index.html` | 最后一章 实战练习场（窑·无人机·台风） |
| `index.html` | 正文（单文件，内置角色图与知识索引）。由 `tools/build_index.py` 生成的产物 |
| `src/` | 正文片段（`body_*.html`）、计算（`sim.js`）、界面（`page.js`）、附加样式、提取的角色图（`sprites.js`）、公共模块（`vendor/`） |
| `tools/build_index.py` | `src/` → `index.html` 构建（指定 `--pack 路径` 时从角色包重新提取图片） |
| `tools/kg_build.py` | 知识索引·文献·元数据 → `data/` |
| `data/` | `kg.json`（节点·关系）、`kg.jsonld`、`refs.json`（CSL-JSON）、`meta.json` |
| `docs/IMG_03_kalman_mpc.md` | 封面·场景图像说明书与生成提示词（16 位 RPG 像素风，白色背景） |
| `assets/img/` | 放置收到的图片 `cover_01.webp`、`og_01.webp`、`sc_01~03.webp` 的位置（没有则使用像素替代图） |
| `cover_manifest.json` | 连接封面状态表（ahnboat_lab_cover_status） |

## 重新生成

```bash
python3 tools/kg_build.py
python3 tools/build_index.py          # 캐릭터 그림은 src/sprites.js 그대로
node -e "const S=require('./src/sim.js');console.log(S.score())"   # 채점 숫자 검산
```

## 变更点

- v1.1 (2026-12-17)：根据角色评审修改 — ⑤ 公开一侧风的剩余误差与 X1 的风估计（无偏移 MPC），“一次计划”定义与轨道末端（±9 m），③ 手算条件按钮，⑤ 速度权重·⑥ 双状态卡尔曼说明，移动端图表文字放大，⑥ 围栏触及时间，检验 ③ 重新测量，X1·X2·X3 把手标注，讲师备注，实战练习场
- v1.0 (2026-12-17)：首次公开

## 出处

- 原始信息图「Kalman Filter vs. Model Predictive Control (MPC)」(@eeanimation)
- Kalman, R. E. (1960). A New Approach to Linear Filtering and Prediction Problems. *Journal of Basic Engineering* 82(1), 35–45. doi:10.1115/1.3662552
- Rawlings, J. B., Mayne, D. Q., Diehl, M. M. (2017). *Model Predictive Control: Theory, Computation, and Design*, 2nd ed. Nob Hill Publishing
- Rao, C. V., Rawlings, J. B., Mayne, D. Q. (2003). Constrained state estimation for nonlinear discrete-time systems. *IEEE TAC* 48(2), 246–258

角色图：adminmrobo/fruitfly-lab-expressions @ 86d04ac。角色设定与图片未经版权所有者许可不得使用。

---

<a id="ja"></a>

# ショウジョウバエ追跡大作戦 ③ — 今どこか、次はどこへ

揺れるレーダーでショウジョウバエを追う研究室の**チーム発表会**です。カルマンチーム（助手のハル・インターンのシア・未公開 X1）はカルマンフィルタで「今どこ？」を、MPC チーム（インターンのモア・未公開 X2・X3）はモデル予測制御で「次はどこへ？」を作ります。採点はアバボット（数字のスコア）とショウジョウバエ研究員（検査のスコア）、進行は博士です。

- **すぐ見る：** https://adminmrobo.github.io/kalman_mpc_lab/index.ja.html
- 前編： [追跡大作戦 ①・②](https://adminmrobo.github.io/covariant_chase_lab/)（共変微分 · 追跡ドローンとジンバルロック）
- 文 · 安尚善（(株)M-Robo 代表） · Ahn Sangsun · 研究室の非専門家向けスキル（ai-lab-explainer-plain 1.6）

## 言語

このシリーズは韓国語の原本と外国語版 6 つで見られます。

- 選び方： 画面最上部のメニューの 🌐 言語選択ボックス、または右下の 🌐 バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え： 韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合、その言語版に移動します。翻訳版のアドレスから入った場合はそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/kalman_mpc_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/kalman_mpc_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/kalman_mpc_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/kalman_mpc_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/kalman_mpc_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/kalman_mpc_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/kalman_mpc_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 何を学ぶか

| 段階 | チーム | 内容 | 自分で試すこと |
|---|---|---|---|
| ① 揺れるレーダー | カルマン | 測定のノイズ、移動平均の遅れ | ノイズ・平均の個数のつまみ、誤差分布の棒グラフ、急旋回 |
| ② 2 つの数字を混ぜる | カルマン | 分散で重みを決める = カルマンゲイン K | 釣り鐘の曲線 3 つ、K のゲージ、20・22 → 21 |
| ③ カルマンフィルタの完成 | カルマン | 予測と更新の繰り返し、自信 P | 予測→更新のループのアニメーション、Q・R の調整、95% の帯 |
| ④ 数手先を計算 | MPC | 柵（制約）の中で最小費用の計画 | 2 回踏む費用の色地図、★ 最適 (1, 0.67) 4.83 |
| ⑤ 一手だけ打って計算し直す | MPC | 移動区間 = フィードバック、片側の風の残りの誤差とオフセットのない MPC | 毎秒描き直される計画、風、先読み N、X1 の風の推定 |
| ⑥ 合体 | 両方 | カルマンの推定 → MPC → 台車 | レーダーそのまま vs カルマンの推定、信号が巡るループ |
| 採点発表 | — | アバボットの星評価 · ショウジョウバエの検査 3 種 · くもの巣グラフ | 当ててから結果を見る |
| 最後の章 · [実践演習場](https://adminmrobo.github.io/kalman_mpc_lab/practice/) | — | セメント窯（センサーへの信頼） · ドローン（先読み N） · 台風の観測混合（モデルへの疑い Q） | 現場条件のつまみ、あなたの決定、成績表 4 つ、決定ごとの費用曲線、ミッションを 3 つずつ |

すべての数字は、乱数の種を固定した説明用モデルの計算値です。手計算の例は、ページ内の計算と同じ式で検算しました。

## フォルダ

| 経路 | 内容 |
|---|---|
| `practice/index.html` | 最後の章 実践演習場（窯・ドローン・台風） |
| `index.html` | 本編（単一ファイル、キャラクターの絵・知識索引を内蔵）。`tools/build_index.py` で作られる成果物 |
| `src/` | 本編の断片（`body_*.html`）、計算（`sim.js`）、画面（`page.js`）、追加のスタイル、抜き出したキャラクターの絵（`sprites.js`）、共通モジュール（`vendor/`） |
| `tools/build_index.py` | `src/` → `index.html` のビルド（`--pack パス` を指定するとキャラクターパックから絵を抜き出し直す） |
| `tools/kg_build.py` | 知識索引・文献・メタ → `data/` |
| `data/` | `kg.json`（ノード・関係）、`kg.jsonld`、`refs.json`（CSL-JSON）、`meta.json` |
| `docs/IMG_03_kalman_mpc.md` | 表紙・場面の画像の仕様書と生成プロンプト（16 ビットの RPG ドット絵、白背景） |
| `assets/img/` | 受け取った絵を `cover_01.webp`、`og_01.webp`、`sc_01~03.webp` として入れる場所（なければドット絵の代替画像） |
| `cover_manifest.json` | 表紙の進捗ボード（ahnboat_lab_cover_status）と連携 |

## 作り直し方

```bash
python3 tools/kg_build.py
python3 tools/build_index.py          # 캐릭터 그림은 src/sprites.js 그대로
node -e "const S=require('./src/sim.js');console.log(S.score())"   # 채점 숫자 검산
```

## 変更点

- v1.1（2026-12-17）：ペルソナ評価を反映 — ⑤ 片側の風の残りの誤差の公開と X1 の風の推定（オフセットのない MPC）、「一度立てた計画」の定義とレールの端（±9 m）、③ 手計算の条件ボタン、⑤ 速度の重み・⑥ 2 状態カルマンの説明、モバイルでのグラフ文字の拡大、⑥ 柵に達した時間、検査 ③ の再測定、X1・X2・X3 のつまみ表示、講師メモ、実践演習場
- v1.0（2026-12-17）：初公開

## 出典

- 原典のインフォグラフィック「Kalman Filter vs. Model Predictive Control (MPC)」（@eeanimation）
- Kalman, R. E. (1960). A New Approach to Linear Filtering and Prediction Problems. *Journal of Basic Engineering* 82(1), 35–45. doi:10.1115/1.3662552
- Rawlings, J. B., Mayne, D. Q., Diehl, M. M. (2017). *Model Predictive Control: Theory, Computation, and Design*, 2nd ed. Nob Hill Publishing
- Rao, C. V., Rawlings, J. B., Mayne, D. Q. (2003). Constrained state estimation for nonlinear discrete-time systems. *IEEE TAC* 48(2), 246–258

キャラクターの絵：adminmrobo/fruitfly-lab-expressions @ 86d04ac。キャラクターの設定・絵は著作権者の許諾なく使用できません。

---

<a id="uz"></a>

# AbaBot — Ta’qib katta operatsiyasi ③ — hozir qayerda, keyin qayerga

Bu **jamoa loyihasi taqdimoti**: radar tebranayotganda meva pashshasini quvish laboratoriyasi. Kalman jamoasi (yordamchi Haru, stajyor Sia, sir X1) Kalman filtri bilan “hozir qayerda?” ni, MPC jamoasi (stajyor Moa, sir X2 va X3) model bashoratli boshqaruv bilan “keyin qayerga?” ni yaratadi. Baholashni AbaBot (raqamli ball) va Pashsha tadqiqotchisi (tekshiruv ball) qiladi, boshqaruvchi Doktor.

- **Bevosita koʻrish:** https://adminmrobo.github.io/kalman_mpc_lab/index.uz.html
- Oldingi qism: [Ta’qib katta operatsiyasi ①·②](https://adminmrobo.github.io/covariant_chase_lab/) (kovariant hosila · taqib drони va gimbal qulfi)
- Matn · Ahn Sangsun (M-Robo kompaniyasi rahbari) · Ahn Sangsun · Laboratoriyaga aloqasi yo‘q kishilar uchun ko‘nikma (ai-lab-explainer-plain 1.6)

## Til

Bu seriya koreys asl nusxasi va 6 ta chet el tilidagi variantda koʻriladi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlagichidan yoki pastki oʻng burchakdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreyscha sahifaga birinchi kirganda brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi variantga oʻtadi. Tarjima manzili bilan kirsangiz, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tildagi fayl nomi `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Bevosita koʻrish |
|---|---|---|
| 한국어 | `index.html` | [Bevosita koʻrish](https://adminmrobo.github.io/kalman_mpc_lab/index.html) |
| English | `index.en.html` | [Bevosita koʻrish](https://adminmrobo.github.io/kalman_mpc_lab/index.en.html) |
| 中文 | `index.zh.html` | [Bevosita koʻrish](https://adminmrobo.github.io/kalman_mpc_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Bevosita koʻrish](https://adminmrobo.github.io/kalman_mpc_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Bevosita koʻrish](https://adminmrobo.github.io/kalman_mpc_lab/index.uz.html) |
| Русский | `index.ru.html` | [Bevosita koʻrish](https://adminmrobo.github.io/kalman_mpc_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Bevosita koʻrish](https://adminmrobo.github.io/kalman_mpc_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Nimani oʻrganamiz

| Bosqich | Jamoa | Mazmun | Oʻzingiz bajaradigan ish |
|---|---|---|---|
| ① Tebranuvchi radar | Kalman | Oʻlchov shovqini, oʻrtacha qiymatning kechikishi | Shovqin va oʻrtacha soni tugmalari, xato taqsimoti ustunlari, keskin burilish |
| ② Ikki raqamni aralashtirish | Kalman | Dispersiya bilan vaznni belgilash = Kalman kuchaytirishi K | Uch qoʻngʻiroq egri chizigʻi, K oʻlchagich, 20·22 → 21 |
| ③ Kalman filtrini yakunlash | Kalman | Bashorat–yangilash takrori, ishonch P | Bashorat→yangilash halqasi animatsiyasi, Q·R sozlash, 95% oraliq |
| ④ Bir necha yurish oldindan hisoblash | MPC | Chegara (cheklov) ichidagi minimal xarajat rejasi | Ikki marta bosish xarajat rangli xaritasi, ★ optimum (1, 0.67) 4.83 |
| ⑤ Faqat bitta yurishni qoldirib, qayta hisoblash | MPC | Surish oraligʻi = fikr-mulohaza, bir tomonli shamolning qolgan xatosi va ofsetsiz MPC | Har soniyada qayta chiziladigan reja, shamol, oldinga qarash N, X1 ning shamolni baholashi |
| ⑥ Birlashtirish | Ikkalasi | Kalman taxmini → MPC → aravacha | Radar oʻzicha va Kalman taxmini, signal aylanadigan halqa |
| Baholash taqdimoti | — | AbaBot yulduz bahosi · Pashsha tekshiruvi 3 ta · oʻrgimchak toʻri grafigi | Test ishlab koʻring, keyin natijani koʻring |
| Soʻngi bob · [Amaliyot maydoni](https://adminmrobo.github.io/kalman_mpc_lab/practice/) | — | Sement pechi (datchikka ishonch) · dron (oldinga qarash N) · tayfun kuzatuvini aralashtirish (model shubhasi Q) | Dala shartlari tugmalari, sizning qaroringiz, 4 ta natija jadvali, qarorga qarab xarajat egri chizigʻi, har biri uchun 3 ta missiya |

Barcha raqamlar tasodifiy urugʻi belgilangan tushuntirish modelining hisob natijalari. Qoʻlda hisoblash misollari sahifadagi hisob bilan bir xil formulada tekshirilgan.

## Papka

| Yoʻl | Mazmun |
|---|---|
| `practice/index.html` | Soʻngi bob amaliyot maydoni (pech·dron·tayfun) |
| `index.html` | Asosiy matn (yagona fayl, qahramon rasmlari va bilimlar indeksi ichida). `tools/build_index.py` bilan yasalgan natija |
| `src/` | Asosiy matn boʻlaklari (`body_*.html`), hisob (`sim.js`), ekran (`page.js`), qoʻshimcha uslublar, ajratib olingan qahramon rasmlari (`sprites.js`), umumiy modullar (`vendor/`) |
| `tools/build_index.py` | `src/` → `index.html` yigʻish (`--pack yoʻl` berilsa, rasmlar qahramon paketidan qayta ajratiladi) |
| `tools/kg_build.py` | Bilimlar indeksi·adabiyot·meta → `data/` |
| `data/` | `kg.json` (tugunlar, bogʻlanishlar), `kg.jsonld`, `refs.json` (CSL-JSON), `meta.json` |
| `docs/IMG_03_kalman_mpc.md` | Muqova va sahna tasvirlarining tavsifi va yaratish promptlari (16 bitli RPG piksel-art, oq fon) |
| `assets/img/` | Olingan rasmlarni `cover_01.webp`, `og_01.webp`, `sc_01~03.webp` nomlari bilan qoʻyish joyi (boʻlmasa piksel oʻrnini bosuvchi rasm) |
| `cover_manifest.json` | Muqova holati taxtasi (ahnboat_lab_cover_status) bilan bogʻlanish |

## Qayta yaratish

```bash
python3 tools/kg_build.py
python3 tools/build_index.py          # 캐릭터 그림은 src/sprites.js 그대로
node -e "const S=require('./src/sim.js');console.log(S.score())"   # 채점 숫자 검산
```

## Oʻzgarishlar

- v1.1 (2026-12-17): persona baholari aks ettirildi — ⑤ bir tomonli shamolning qolgan xatosi oshkor qilindi va X1 ning shamol bahosi (ofsetsiz MPC), “bir marta reja” taʼrifi va relsning chekkasi (±9 m), ③ qoʻlda hisoblash shart tugmasi, ⑤ tezlik ogʻirligi va ⑥ ikki holatli Kalman tushuntirishi, mobil grafik matnini kattalashtirish, ⑥ chegaraga yetgan vaqt, tekshiruv ③ qayta oʻlchash, X1·X2·X3 dastalarini koʻrsatish, oʻqituvchi eslatmasi, amaliyot maydoni
- v1.0 (2026-12-17): birinchi nashr

## Manba

- Manba infografikasi “Kalman Filter vs. Model Predictive Control (MPC)” (@eeanimation)
- Kalman, R. E. (1960). A New Approach to Linear Filtering and Prediction Problems. *Journal of Basic Engineering* 82(1), 35–45. doi:10.1115/1.3662552
- Rawlings, J. B., Mayne, D. Q., Diehl, M. M. (2017). *Model Predictive Control: Theory, Computation, and Design*, 2nd ed. Nob Hill Publishing
- Rao, C. V., Rawlings, J. B., Mayne, D. Q. (2003). Constrained state estimation for nonlinear discrete-time systems. *IEEE TAC* 48(2), 246–258

Qahramon rasmlari: adminmrobo/fruitfly-lab-expressions @ 86d04ac. Qahramon tavsifi va rasmlaridan mualliflik huquqi egasining ruxsatisiz foydalanish mumkin emas.

---

<a id="ru"></a>

# Операция «Погоня» ③ АбаБота — где сейчас, куда дальше

**Командная презентация** в лаборатории: охота на мушку с помощью колеблющегося радара. Команда Калмана (ассистент Хару, стажёрка Сия, Секрет X1) строит «где сейчас?» с помощью фильтра Калмана, команда MPC (стажёрка Моа, Секрет X2·X3) — «куда дальше?» с помощью предиктивного управления. Оценивают АбаБот (числовые баллы) и Исследователь-дрозофила (проверки), ведёт Доктор.

- **Смотреть здесь:** https://adminmrobo.github.io/kalman_mpc_lab/index.ru.html
- Предыдущие части: [Операция «Погоня» ①·②](https://adminmrobo.github.io/covariant_chase_lab/) (ковариантная производная · дрон-преследователь и шарнирный замок)
- Текст · Ahn Sangsun (генеральный директор M-Robo) · Ahn Sangsun · навык для не-исследователей ai-lab-explainer-plain 1.6

## Язык

Эта серия доступна в корейском оригинале и в шести переводах.

- Как выбрать: в верхнем меню выберите поле 🌐 Язык или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереход: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующий перевод. Если вы открыли адрес перевода, он открывается как есть.
- Чтобы сразу открыть нужный язык, добавьте в конец адреса, например, `?lang=en`.
- Файлы переводов имеют вид `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Смотреть |
|---|---|---|
| 한국어 | `index.html` | [Смотреть](https://adminmrobo.github.io/kalman_mpc_lab/index.html) |
| English | `index.en.html` | [Смотреть](https://adminmrobo.github.io/kalman_mpc_lab/index.en.html) |
| 中文 | `index.zh.html` | [Смотреть](https://adminmrobo.github.io/kalman_mpc_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Смотреть](https://adminmrobo.github.io/kalman_mpc_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Смотреть](https://adminmrobo.github.io/kalman_mpc_lab/index.uz.html) |
| Русский | `index.ru.html` | [Смотреть](https://adminmrobo.github.io/kalman_mpc_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Смотреть](https://adminmrobo.github.io/kalman_mpc_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Чему вы научитесь

| Этап | Команда | Содержание | Что делаем сами |
|---|---|---|---|
| ① Колеблющийся радар | Калман | Шум измерений, запаздывание скользящего среднего | Ручки шума и числа усреднения, столбики распределения ошибок, резкий поворот |
| ② Смешать два числа | Калман | Вес по дисперсиям = коэффициент Калмана K | Три колоколообразные кривые, шкала K, 20·22 → 21 |
| ③ Завершить фильтр Калмана | Калман | Повторение прогноза и обновления, уверенность P | Анимация цикла прогноз→обновление, настройка Q·R, полоса 95% |
| ④ Расчёт на несколько ходов вперёд | MPC | Минимальная стоимость внутри ограничения (ограничение) | Цветовая карта стоимости двух нажатий, ★ оптимум (1, 0.67) 4.83 |
| ⑤ Сделать один ход и пересчитать | MPC | Отрезок перемещения = обратная связь, остаточная ошибка одностороннего ветра и MPC без смещения | План, перерисовываемый каждую секунду, ветер, горизонт N, оценка ветра X1 |
| ⑥ Объединение | Оба | Оценка Калмана → MPC → тележка | Радар как есть против оценки Калмана, петля сигнала |
| Защита оценок | — | Звёзды АбаБота · три проверки дрозофилы · паутинная диаграмма | Посмотрите результаты после проверки знаний |
| Последняя глава · [Практикум](https://adminmrobo.github.io/kalman_mpc_lab/practice/) | — | Цементная печь (доверие к датчику) · дрон (горизонт N) · смешивание данных о тайфуне (сомнение Q) | Ручки условий объекта, ваше решение, 4 показателя, кривые стоимости по решениям, по 3 миссии |

Все числа — расчёты учебной модели с фиксированным seed. Ручные примеры проверены по тем же формулам, что и на странице.

## Папка

| Путь | Содержание |
|---|---|
| `practice/index.html` | Последняя глава — практикум (печь, дрон, тайфун) |
| `index.html` | Основная часть (один файл, с иллюстрациями персонажей и встроенным индексом знаний). Результат `tools/build_index.py` |
| `src/` | Фрагменты тела (`body_*.html`), расчёты (`sim.js`), экран (`page.js`), дополнительные стили, извлечённые иллюстрации персонажей (`sprites.js`), общие модули (`vendor/`) |
| `tools/build_index.py` | Сборка `src/` → `index.html` (при указании `--pack путь` иллюстрации заново извлекаются из пака персонажей) |
| `tools/kg_build.py` | Индекс знаний, литература, метаданные → `data/` |
| `data/` | `kg.json` (узлы, связи), `kg.jsonld`, `refs.json` (CSL-JSON), `meta.json` |
| `docs/IMG_03_kalman_mpc.md` | Спецификация изображений обложки и сцен и промпты для генерации (пиксель-арт 16-бит, белый фон) |
| `assets/img/` | Место для файлов `cover_01.webp`, `og_01.webp`, `sc_01~03.webp` (без них — заглушки в пиксельном стиле) |
| `cover_manifest.json` | Подключение панели статуса обложек (ahnboat_lab_cover_status) |

## Как пересобрать

```bash
python3 tools/kg_build.py
python3 tools/build_index.py          # 캐릭터 그림은 src/sprites.js 그대로
node -e "const S=require('./src/sim.js');console.log(S.score())"   # 채점 숫자 검산
```

## Что изменилось

- v1.1 (2026-12-17): учтены оценки персон — в ⑤ раскрыта остаточная ошибка одностороннего ветра и оценка ветра X1 (MPC без смещения), определение «одного плана» и конец рельса (±9 м), в ③ кнопка условий ручного расчёта, в ⑤ пояснение веса скорости и в ⑥ пояснение Калмана для двух состояний, увеличенные подписи графиков на мобильных, в ⑥ время у ограничения, в проверке ③ повторное измерение, отображение ручек X1·X2·X3, заметки для ведущего, практикум
- v1.0 (2026-12-17): первая публикация

## Источник

- Исходная инфографика «Kalman Filter vs. Model Predictive Control (MPC)» (@eeanimation)
- Kalman, R. E. (1960). A New Approach to Linear Filtering and Prediction Problems. *Journal of Basic Engineering* 82(1), 35–45. doi:10.1115/1.3662552
- Rawlings, J. B., Mayne, D. Q., Diehl, M. M. (2017). *Model Predictive Control: Theory, Computation, and Design*, 2nd ed. Nob Hill Publishing
- Rao, C. V., Rawlings, J. B., Mayne, D. Q. (2003). Constrained state estimation for nonlinear discrete-time systems. *IEEE TAC* 48(2), 246–258

Иллюстрации персонажей: adminmrobo/fruitfly-lab-expressions @ 86d04ac. Описания и иллюстрации персонажей нельзя использовать без разрешения правообладателя.

---

<a id="vi"></a>

# Chiến dịch truy đuổi ③ của AbaBot — Bây giờ ở đâu, tiếp theo đi đâu

Đây là **buổi thuyết trình đồ án nhóm** về việc đuổi theo ruồi giấm bằng radar dao động trong phòng thí nghiệm. Đội Kalman (Trợ lý Haru, thực tập sinh Sia, X1 chưa công bố) tạo "bây giờ ở đâu?" bằng lọc Kalman, đội MPC (thực tập sinh Moa, X2·X3 chưa công bố) tạo "tiếp theo đi đâu?" bằng điều khiển mô hình dự đoán. Chấm điểm là AbaBot (điểm số) và Nhà nghiên cứu Ruồi giấm (điểm kiểm tra), dẫn chương trình là Tiến sĩ.

- **Xem ngay:** https://adminmrobo.github.io/kalman_mpc_lab/index.vi.html
- Phần trước: [Chiến dịch truy đuổi ①·②](https://adminmrobo.github.io/covariant_chase_lab/) (đạo hàm hiệp biến · drone truy đuổi và khóa Gimbal)
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · Ahn Sangsun · Kỹ năng bản người không chuyên nghiên cứu (ai-lab-explainer-plain 1.6)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản ngoại ngữ.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ trên menu đầu trang hoặc biểu ngữ 🌐 góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: lần đầu vào trang tiếng Hàn, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/kalman_mpc_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/kalman_mpc_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/kalman_mpc_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/kalman_mpc_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/kalman_mpc_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/kalman_mpc_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/kalman_mpc_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Bạn sẽ học gì

| Bước | Đội | Nội dung | Việc làm trực tiếp |
|---|---|---|---|
| ① Radar dao động | Kalman | Nhiễu đo, độ trễ của trung bình động | Núm nhiễu·số trung bình, thanh phân bố sai số, cua gấp |
| ② Trộn hai con số | Kalman | Quyết định trọng số theo phương sai = hệ số Kalman K | Ba đường chuông, đồng hồ K, 20·22 → 21 |
| ③ Hoàn thiện lọc Kalman | Kalman | Lặp dự đoán–cập nhật, độ tự tin P | Hoạt ảnh vòng dự đoán→cập nhật, chỉnh Q·R, dải 95% |
| ④ Tính trước vài nước | MPC | Kế hoạch chi phí tối thiểu trong rào (ràng buộc) | Bản đồ màu chi phí hai lần đạp, ★ tối ưu (1, 0.67) 4.83 |
| ⑤ Chỉ đi một nước rồi tính lại | MPC | Đoạn di chuyển = phản hồi, sai số còn lại của gió một phía và MPC không sai lệch | Kế hoạch vẽ lại mỗi giây, gió, số bước nhìn trước N, ước lượng gió của X1 |
| ⑥ Ghép | Cả hai | Ước lượng Kalman → MPC → xe | Radar nguyên bản vs ước lượng Kalman, vòng tín hiệu xoay |
| Chấm điểm và thuyết trình | — | Sao đánh giá của AbaBot · ba kiểm tra ruồi giấm · biểu đồ mạng nhện | Sau khi trả lời câu đố hãy xem kết quả |
| Chương cuối · [Phòng thực hành](https://adminmrobo.github.io/kalman_mpc_lab/practice/) | — | Lò xi măng (tin cảm biến) · Drone (số bước N) · Trộn quan trắc bão (nghi ngờ mô hình Q) | Núm điều kiện hiện trường, lựa chọn của bạn, 4 bảng điểm, đường cong chi phí cho từng quyết định, mỗi bài 3 nhiệm vụ |

Mọi con số là kết quả tính toán của mô hình minh họa có cố định hạt giống. Ví dụ tính tay đã được kiểm tra bằng cùng công thức như trong trang.

## Thư mục

| Đường dẫn | Nội dung |
|---|---|
| `practice/index.html` | Chương cuối Phòng thực hành (lò, drone, bão) |
| `index.html` | Bản chính (một tệp, có hình nhân vật và chỉ mục tri thức nhúng). Sản phẩm của `tools/build_index.py` |
| `src/` | Các đoạn nội dung (`body_*.html`), tính toán (`sim.js`), màn hình (`page.js`), kiểu bổ sung, hình nhân vật đã trích (`sprites.js`), module dùng chung (`vendor/`) |
| `tools/build_index.py` | `src/` → build `index.html` (truyền `--pack đường_dẫn` để trích lại hình từ gói nhân vật) |
| `tools/kg_build.py` | Chỉ mục tri thức·tài liệu·siêu dữ liệu → `data/` |
| `data/` | `kg.json` (nút·quan hệ), `kg.jsonld`, `refs.json` (CSL-JSON), `meta.json` |
| `docs/IMG_03_kalman_mpc.md` | Bản đặc tả và prompt tạo hình bìa·cảnh (pixel art RPG 16-bit, nền trắng) |
| `assets/img/` | Chỗ đặt hình đã nhận thành `cover_01.webp`, `og_01.webp`, `sc_01~03.webp` (không có thì dùng hình pixel thay thế) |
| `cover_manifest.json` | Kết nối bảng trạng thái bìa (ahnboat_lab_cover_status) |

## Làm lại

```bash
python3 tools/kg_build.py
python3 tools/build_index.py          # 캐릭터 그림은 src/sprites.js 그대로
node -e "const S=require('./src/sim.js');console.log(S.score())"   # 채점 숫자 검산
```

## Thay đổi

- v1.1 (2026-12-17): phản ánh đánh giá persona — ⑤ công khai sai số còn lại của gió một phía và ước lượng gió của X1 (MPC không sai lệch), định nghĩa "một kế hoạch" và giới hạn đường ray (±9 m), ③ nút điều kiện tính tay, trọng số tốc độ của ⑤ và giải thích Kalman hai trạng thái của ⑥, phóng to chữ đồ thị trên di động, thời gian chạm rào ở ⑥, đo lại ở kiểm tra ③, hiển thị núm X1·X2·X3, ghi chú cho giảng viên, phòng thực hành
- v1.0 (2026-12-17): công bố lần đầu

## Nguồn

- Infographic gốc「Kalman Filter vs. Model Predictive Control (MPC)」 (@eeanimation)
- Kalman, R. E. (1960). A New Approach to Linear Filtering and Prediction Problems. *Journal of Basic Engineering* 82(1), 35–45. doi:10.1115/1.3662552
- Rawlings, J. B., Mayne, D. Q., Diehl, M. M. (2017). *Model Predictive Control: Theory, Computation, and Design*, 2nd ed. Nob Hill Publishing
- Rao, C. V., Rawlings, J. B., Mayne, D. Q. (2003). Constrained state estimation for nonlinear discrete-time systems. *IEEE TAC* 48(2), 246–258

Hình nhân vật: adminmrobo/fruitfly-lab-expressions @ 86d04ac. Thiết lập và hình nhân vật thuộc bản quyền của tác giả, không được dùng khi chưa được phép.
