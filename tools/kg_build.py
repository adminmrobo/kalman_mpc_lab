"""지식 색인(kg.json)·문헌(refs.json)·메타(meta.json)를 만든다. python3 tools/kg_build.py"""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = "03_kalman_mpc"
DATE = "2026-12-17"

def node(id, typ, ko, en, anchor, level=2, cov="explained", fam="control", dom=("math", "stats"), d=None, src=None, conf="high"):
    n = {"id": id, "type": typ, "label": {"ko": ko, "en": en}, "page": PAGE, "anchor": anchor, "level": level,
         "status": "known", "confidence": conf, "coverage": cov, "family": fam, "match": [], "domain": list(dom)}
    if d: n["definition"] = {"ko": d}
    if src: n["source"] = src
    return n

N = [
 # 주제 (뼈대)
 {"id": "lab:topic/state-estimation", "type": "Topic", "label": {"ko": "상태 추정", "en": "State estimation"}, "page": PAGE, "anchor": "#kg", "domain": ["stats", "math"], "status": "known", "confidence": "high", "level": 3, "via": "author-draft-2026-12-17"},
 {"id": "lab:topic/optimal-control", "type": "Topic", "label": {"ko": "최적 제어", "en": "Optimal control"}, "page": PAGE, "anchor": "#kg", "domain": ["math"], "status": "known", "confidence": "high", "level": 3, "via": "author-draft-2026-12-17"},
 # 개념
 node("lab:concept/measurement-noise", "Concept", "측정 잡음", "Measurement noise", "#lv1", 1, d="측정값이 진짜 값 주변에서 매번 다르게 튀는 몫. z = x + v, v의 분산 R."),
 node("lab:concept/moving-average", "Concept", "이동 평균", "Moving average", "#lv1", 1, d="최근 숫자 몇 개의 평균. 흔들림은 줄지만 변화를 늦게 따라간다."),
 node("lab:concept/state-estimation", "Concept", "상태 추정", "State estimation", "#lv1", 2, d="직접 못 보는 진짜 상태를 흔들리는 측정으로 맞히는 일."),
 node("lab:concept/variance", "Concept", "분산", "Variance", "#map", 1, cov="mentioned", fam="statistics", d="숫자들이 평균에서 퍼진 정도. P·Q·R이 모두 분산."),
 node("lab:concept/kalman-gain", "Concept", "칼만 이득", "Kalman gain", "#lv2", 2, d="레이더 쪽으로 옮겨 갈 비율. K = P⁻ ÷ (P⁻ + R)."),
 node("lab:concept/gaussian-fusion", "Concept", "정규분포 섞기", "Fusion of Gaussian estimates", "#lv2", 2, fam="statistics", d="두 정규분포를 곱하면 다시 정규분포. 가운데 = 분산의 역수로 가중한 평균, 분산은 둘 중 작은 쪽보다 작아짐."),
 node("lab:concept/kalman-filter", "Concept", "칼만 필터", "Kalman filter", "#lv3", 3, d="예측(모델)과 갱신(측정을 K만큼 섞기)을 반복하며 추정값과 불확실성 P를 함께 계산하는 재귀 추정."),
 node("lab:concept/predict-update", "Concept", "예측–갱신 반복", "Predict–update recursion", "#lv3", 2, d="x̂⁻ = Ax̂ + Bu, P⁻ = APAᵀ + Q 다음 K·x̂·P 갱신 세 줄."),
 node("lab:concept/process-noise", "Concept", "공정 잡음 Q", "Process noise covariance Q", "#lv3", 2, d="모델이 틀릴 수 있는 정도. 0으로 적으면 자신만만하게 틀린다."),
 node("lab:concept/error-covariance", "Concept", "오차 공분산 P", "Error covariance P", "#lv3", 2, d="추정이 스스로 매긴 불확실성. 띠 안에 진짜가 드는 비율로 확인한다."),
 node("lab:concept/mpc", "Concept", "모델 예측 제어", "Model predictive control", "#lv4", 3, fam="optimization", d="모델로 N걸음 앞까지 계산해 제약 안 최소 비용 계획을 고르고 첫 수만 실행한 뒤 다시 계산하는 제어."),
 node("lab:concept/constraint", "Concept", "제약 (울타리)", "Constraint", "#lv4", 2, fam="optimization", d="넘으면 안 되는 한계. 페달 −1~+1처럼 계산 안에 직접 넣는다."),
 node("lab:concept/finite-horizon-cost", "Concept", "유한 구간 비용", "Finite-horizon cost", "#lv4", 2, fam="optimization", d="N걸음 동안 (빗나간 거리² + λ × 페달²)을 더한 값."),
 node("lab:concept/quadratic-programming", "Concept", "이차 계획법", "Quadratic programming", "#lv4", 3, cov="mentioned", fam="optimization", d="비용이 이차식, 제약이 일차식인 최적화."),
 node("lab:concept/receding-horizon", "Concept", "이동 구간", "Receding horizon", "#lv5", 3, fam="optimization", d="내다보는 구간이 시간과 함께 밀려간다. 매 초 첫 수만 쓰고 다시 계산."),
 node("lab:concept/feedback", "Concept", "되먹임", "Feedback", "#lv5", 2, d="새 측정을 다음 계산에 다시 넣는 것. 바람 같은 방해에 버티게 한다."),
 node("lab:concept/offset-free-mpc", "Concept", "오프셋 없는 MPC", "Offset-free MPC", "#lv5", 3, fam="optimization", d="모델에 없는 일정한 방해를 추정기로 추정해 모델에 넣어, 목표에서 비켜 선 채 멈추는 남은 오차를 없애는 방법."),
 node("lab:concept/soft-sensor", "Concept", "소프트센서", "Soft sensor", "#export", 3, cov="mentioned", d="직접 못 재는 값(가마 안 온도 등)을 다른 측정값으로 계산해 주는 추정 장치."),
 node("lab:concept/estimator-controller", "Concept", "추정기 + 제어기 연결", "Estimator–controller loop", "#lv6", 3, d="센서 → 칼만 필터 → MPC → 대상 → 센서로 도는 고리."),
 node("lab:concept/constant-velocity-model", "Concept", "위치·속도 두 상태 모델", "Constant-velocity model", "#lv6", 3, d="상태 [위치, 속도], A = [[1,1],[0,1]]. 칼만 필터를 2×2 행렬로 계산."),
 node("lab:concept/separation-principle", "Concept", "분리 원리", "Separation principle", "#lv6", 3, d="선형·정규분포 잡음·제약 없음이면 추정과 제어를 따로 최적으로 설계해 붙여도 전체가 최적(LQG)."),
 node("lab:concept/lqr", "Concept", "LQR", "Linear-quadratic regulator", "#sum", 3, cov="mentioned", fam="optimization", d="제약 없는 선형 시스템의 이차 비용 최적 제어. 칼만 필터와 수식 구조가 쌍대."),
 node("lab:concept/mhe", "Concept", "이동 구간 추정", "Moving horizon estimation", "#sum", 4, cov="mentioned", d="최근 구간의 측정으로 최적화를 풀어 상태를 추정. 제약을 다룰 수 있는 추정판 MPC."),
 node("lab:concept/data-assimilation", "Concept", "자료 동화", "Data assimilation", "#sum", 4, cov="mentioned", d="관측을 예보 계산에 섞는 일. 앙상블 칼만 필터를 쓴다."),
 # 방법
 node("lab:method/projected-coordinate-descent", "Method", "사영 좌표 하강", "Projected coordinate descent", "#lv5", 3, cov="mentioned", fam="optimization", d="한 변수씩 비용을 줄이고 울타리 밖이면 테두리로 되돌리는 계산. 이 페이지 MPC 계산기."),
 node("lab:method/reinforcement-learning", "Method", "강화학습", "Reinforcement learning", "#sum", 3, cov="mentioned", fam="ml", dom=("ai",)),
 # 한계
 node("lab:limitation/ma-lag", "Limitation", "이동 평균은 변화에 늦는다", "Moving average lags", "#lv1"),
 node("lab:limitation/q-zero-overconfident", "Limitation", "Q를 작게 적으면 자신만만하게 틀린다", "Underestimated Q gives overconfident errors", "#lv3"),
 node("lab:limitation/open-loop-drift", "Limitation", "한 번 계획은 방해에 밀린다", "Open-loop plan drifts under disturbance", "#lv5"),
 node("lab:limitation/steady-offset", "Limitation", "한쪽 방해에는 MPC도 비켜 선다", "Steady-state offset under biased disturbance", "#lv5"),
 node("lab:limitation/no-optimality-with-constraints", "Limitation", "제약이 있으면 분리 최적 보장 없음", "No separation guarantee with constraints", "#lv6"),
 # 주장
 node("lab:claim/fuse-20-22", "Claim", "예측 20(분산 4)과 측정 22(분산 4)를 섞으면 21, 분산 2", "Fusion example 20 and 22 gives 21", "#lv2", d="K = 0.5. 측정 분산 1이면 21.6, 분산 0.8."),
 node("lab:claim/steady-gain", "Claim", "Q = 1, R = 4이면 칼만 이득이 약 0.39에 머문다", "Steady-state gain about 0.39", "#lv3"),
 node("lab:claim/box-optimum-483", "Claim", "두 번 밟기 울타리 안 최적 (1, 0.67), 비용 4.83", "Constrained optimum cost 4.83", "#lv4", d="울타리 없으면 (1.76, −0.35), 3.18."),
 node("lab:claim/kf-dual-regulator", "Claim", "필터링 문제는 잡음 없는 조절 문제의 쌍대", "Filtering is dual to the noise-free regulator", "#sum", src=[{"ref": "kalman1960new", "loc": "초록"}]),
 node("lab:claim/kf-min-variance", "Claim", "선형·정규분포에서 칼만 필터는 최소 분산 추정", "Kalman filter is minimum-variance for linear-Gaussian", "#lv3", src=[{"ref": "kalman1960new", "loc": ""}]),
 node("lab:claim/combo-cuts-jitter", "Claim", "칼만 추정을 넣으면 페달 흔들림이 크게 준다 (모형)", "Kalman input reduces actuator jitter (toy model)", "#lv6", conf="medium"),
 # 실험
 node("lab:sim/p03-radar", "Simulation", "실험 ① 흔들리는 레이더", "Noisy radar and moving average", "#lv1"),
 node("lab:sim/p03-fuse", "Simulation", "실험 ② 두 숫자 섞기", "Gaussian fusion", "#lv2"),
 node("lab:sim/p03-kf", "Simulation", "실험 ③ 칼만 팀 결과물", "Kalman filter loop", "#lv3"),
 node("lab:sim/p03-costmap", "Simulation", "실험 ④ 두 번 밟기 비용 지도", "Two-step cost map", "#lv4"),
 node("lab:sim/p03-mpc", "Simulation", "실험 ⑤ MPC 팀 결과물", "Receding-horizon MPC", "#lv5"),
 node("lab:sim/p03-combo", "Simulation", "실험 ⑥ 합체 시뮬레이터", "Kalman + MPC loop", "#lv6"),
 {"id": "lab:sim/p03-practice-kiln", "type": "Simulation", "label": {"ko": "실전 연습장 · 시멘트 가마", "en": "Practice: cement kiln"}, "page": "03_kalman_mpc/practice", "anchor": "practice/#가마", "level": 3, "status": "known", "confidence": "high", "coverage": "explained", "match": [], "domain": ["math", "stats"]},
 {"id": "lab:sim/p03-practice-drone", "type": "Simulation", "label": {"ko": "실전 연습장 · 드론 제자리 비행", "en": "Practice: drone hover"}, "page": "03_kalman_mpc/practice", "anchor": "practice/#드론", "level": 3, "status": "known", "confidence": "high", "coverage": "explained", "match": [], "domain": ["math", "stats"]},
 {"id": "lab:sim/p03-practice-typhoon", "type": "Simulation", "label": {"ko": "실전 연습장 · 태풍 관측 섞기", "en": "Practice: typhoon data assimilation"}, "page": "03_kalman_mpc/practice", "anchor": "practice/#태풍", "level": 3, "status": "known", "confidence": "high", "coverage": "explained", "match": [], "domain": ["math", "stats"]},
 # 질문
 node("lab:question/tune-q-online", "Question", "Q·R을 현장에서 스스로 맞추게 할 수 있을까", "Can Q and R be tuned online", "#lv6", 4, cov="mentioned", conf="medium"),
]
quiz = [("lv1", 1, "이동 평균 손계산", "lab:concept/moving-average"), ("lv1", 2, "평균의 늦음", "lab:limitation/ma-lag"),
        ("lv2", 1, "칼만 이득으로 섞기", "lab:concept/kalman-gain"), ("lv2", 2, "K가 작아지는 조건", "lab:concept/kalman-gain"),
        ("lv3", 1, "예측–갱신 첫 줄", "lab:concept/predict-update"), ("lv3", 2, "Q = 0의 결과", "lab:concept/process-noise"),
        ("lv4", 1, "두 번 밟기 비용", "lab:concept/finite-horizon-cost"), ("lv4", 2, "울타리 테두리 최적", "lab:concept/constraint"),
        ("lv5", 1, "첫 수만 쓰기", "lab:concept/receding-horizon"), ("lv5", 2, "한 번 계획의 약점", "lab:concept/feedback"),
        ("lv6", 1, "흔들리는 목표와 페달", "lab:concept/estimator-controller"), ("lv6", 2, "분리 원리 조건", "lab:concept/separation-principle")]
E = []
def e(s, p, o, a): E.append({"s": s, "p": "lab:" + p, "o": o, "anchor": a, "confidence": "high"})
for lv, i, ko, tgt in quiz:
    qid = f"lab:quiz/p03-{lv}-{i}"
    N.append(node(qid, "QuizItem", ko, ko, "#" + lv))
    e(qid, "assesses", tgt, "#" + lv)
for c in ["measurement-noise", "moving-average", "state-estimation", "kalman-gain", "gaussian-fusion", "kalman-filter", "predict-update", "process-noise", "error-covariance", "constant-velocity-model", "mhe", "data-assimilation"]:
    e("lab:concept/" + c, "broader", "lab:topic/state-estimation", "#map")
for c in ["mpc", "constraint", "finite-horizon-cost", "quadratic-programming", "receding-horizon", "feedback", "lqr", "separation-principle", "estimator-controller"]:
    e("lab:concept/" + c, "broader", "lab:topic/optimal-control", "#map")
e("lab:concept/variance", "broader", "lab:topic/probability-statistics", "#map")
e("lab:concept/quadratic-programming", "broader", "lab:topic/calculus-optimization-math", "#lv4")
for a, b, anc in [("measurement-noise", "moving-average", "#lv1"), ("variance", "kalman-gain", "#lv2"), ("kalman-gain", "kalman-filter", "#lv3"),
                  ("predict-update", "kalman-filter", "#lv3"), ("finite-horizon-cost", "mpc", "#lv4"), ("constraint", "mpc", "#lv4"),
                  ("mpc", "receding-horizon", "#lv5"), ("kalman-filter", "estimator-controller", "#lv6"), ("mpc", "estimator-controller", "#lv6")]:
    e("lab:concept/" + a, "prerequisiteOf", "lab:concept/" + b, anc)
for a, b, anc in [("process-noise", "kalman-filter", "#lv3"), ("error-covariance", "kalman-filter", "#lv3"), ("quadratic-programming", "mpc", "#lv4"), ("constant-velocity-model", "kalman-filter", "#lv6")]:
    e("lab:concept/" + a, "partOf", "lab:concept/" + b, anc)
e("lab:concept/moving-average", "hasLimitation", "lab:limitation/ma-lag", "#lv1")
e("lab:limitation/ma-lag", "addressedBy", "lab:concept/kalman-gain", "#lv2")
e("lab:concept/process-noise", "hasLimitation", "lab:limitation/q-zero-overconfident", "#lv3")
e("lab:concept/finite-horizon-cost", "hasLimitation", "lab:limitation/open-loop-drift", "#lv5")
e("lab:limitation/open-loop-drift", "addressedBy", "lab:concept/receding-horizon", "#lv5")
e("lab:concept/separation-principle", "hasLimitation", "lab:limitation/no-optimality-with-constraints", "#lv6")
e("lab:concept/kalman-filter", "contrastsWith", "lab:concept/mpc", "#sum")
e("lab:concept/kalman-filter", "contrastsWith", "lab:concept/lqr", "#sum")
e("lab:concept/mhe", "contrastsWith", "lab:concept/mpc", "#sum")
e("lab:method/reinforcement-learning", "contrastsWith", "lab:concept/mpc", "#sum")
e("lab:concept/data-assimilation", "relatedTo", "lab:concept/kalman-filter", "#sum")
e("lab:concept/gaussian-fusion", "analogyOf", "lab:concept/kalman-gain", "#lv2")
e("lab:method/projected-coordinate-descent", "partOf", "lab:concept/mpc", "#lv5")
for cl, tgt, a in [("fuse-20-22", "kalman-gain", "#lv2"), ("steady-gain", "kalman-filter", "#lv3"), ("box-optimum-483", "constraint", "#lv4"),
                   ("kf-dual-regulator", "lqr", "#sum"), ("kf-min-variance", "kalman-filter", "#lv3"), ("combo-cuts-jitter", "estimator-controller", "#lv6")]:
    e("lab:claim/" + cl, "supports", "lab:concept/" + tgt, a)
e("lab:claim/kf-dual-regulator", "assertedIn", "lab:work/kalman1960new", "#export")
e("lab:claim/kf-min-variance", "assertedIn", "lab:work/kalman1960new", "#export")
for c, s, a in [("measurement-noise", "radar", "#lv1"), ("kalman-gain", "fuse", "#lv2"), ("kalman-filter", "kf", "#lv3"), ("constraint", "costmap", "#lv4"), ("receding-horizon", "mpc", "#lv5"), ("estimator-controller", "combo", "#lv6")]:
    e("lab:concept/" + c, "demonstratedBy", "lab:sim/p03-" + s, a)
e("lab:concept/process-noise", "raises", "lab:question/tune-q-online", "#lv6")
e("lab:concept/mpc", "hasLimitation", "lab:limitation/steady-offset", "#lv5")
e("lab:limitation/steady-offset", "addressedBy", "lab:concept/offset-free-mpc", "#lv5")
e("lab:concept/offset-free-mpc", "partOf", "lab:concept/mpc", "#lv5")
e("lab:concept/offset-free-mpc", "relatedTo", "lab:concept/kalman-filter", "#lv5")
e("lab:concept/offset-free-mpc", "broader", "lab:topic/optimal-control", "#lv5")
e("lab:concept/soft-sensor", "relatedTo", "lab:concept/state-estimation", "#sum")
e("lab:concept/soft-sensor", "demonstratedBy", "lab:sim/p03-practice-kiln", "#sum")
e("lab:concept/receding-horizon", "demonstratedBy", "lab:sim/p03-practice-drone", "#sum")
e("lab:concept/data-assimilation", "demonstratedBy", "lab:sim/p03-practice-typhoon", "#sum")

REFS = [
 {"id": "eeanimation-kf-mpc", "type": "graphic", "title": "Kalman Filter vs. Model Predictive Control (MPC)", "author": [{"literal": "@eeanimation"}], "issued": {"date-parts": [[2026]]},
  "lab": {"work": "lab:work/eeanimation-kf-mpc", "role": "primary", "supports": [], "locs": [], "verified": {"title": True, "author": True, "year": False, "container": False, "pages": False, "doi": False}, "checkedBy": "사용자가 준 인포그래픽 이미지에서 옮김 (연도는 받은 해)", "checkedSource": "page"}},
 {"id": "kalman1960new", "type": "article-journal", "title": "A New Approach to Linear Filtering and Prediction Problems", "author": [{"family": "Kalman", "given": "Rudolph E."}], "issued": {"date-parts": [[1960]]},
  "container-title": "Journal of Basic Engineering", "volume": "82", "issue": "1", "page": "35-45", "DOI": "10.1115/1.3662552",
  "lab": {"work": "lab:work/kalman1960new", "role": "background", "supports": ["lab:claim/kf-dual-regulator", "lab:claim/kf-min-variance"], "locs": [], "verified": {"title": True, "author": True, "year": True, "container": True, "pages": True, "doi": True}, "checkedBy": "웹 검색으로 서지(BibSonomy·CiNii Crossref)와 대조 (2026-12-17)", "checkedSource": "web"}},
 {"id": "rawlings2017mpc", "type": "book", "title": "Model Predictive Control: Theory, Computation, and Design", "edition": "2", "author": [{"family": "Rawlings", "given": "James B."}, {"family": "Mayne", "given": "David Q."}, {"family": "Diehl", "given": "Moritz M."}], "issued": {"date-parts": [[2017]]},
  "publisher": "Nob Hill Publishing", "ISBN": "9780975937730",
  "lab": {"work": "lab:work/rawlings2017mpc", "role": "background", "supports": [], "locs": ["1~2장"], "verified": {"title": True, "author": True, "year": True, "container": False, "pages": False, "doi": False}, "checkedBy": "웹 검색으로 출판사 PDF 판권면·도서관 목록과 대조 (2026-12-17)", "checkedSource": "web"}},
 {"id": "rao2003mhe", "type": "article-journal", "title": "Constrained state estimation for nonlinear discrete-time systems: Stability and moving horizon approximations", "author": [{"family": "Rao", "given": "Christopher V."}, {"family": "Rawlings", "given": "James B."}, {"family": "Mayne", "given": "David Q."}], "issued": {"date-parts": [[2003]]},
  "container-title": "IEEE Transactions on Automatic Control", "volume": "48", "issue": "2", "page": "246-258",
  "lab": {"work": "lab:work/rao2003mhe", "role": "background", "supports": [], "locs": [], "verified": {"title": True, "author": True, "year": True, "container": True, "pages": True, "doi": False}, "checkedBy": "웹 검색으로 위스콘신대 저장소·BibBase 서지와 대조 (2026-12-17)", "checkedSource": "web"}},
]
for r in REFS:
    lab = r["lab"]
    N.append({"id": lab["work"], "type": "Work", "label": {"ko": r["title"][:60], "en": r["title"]}, "page": "03", "anchor": "#export", "level": 2, "status": "known", "confidence": "high", "coverage": "explained", "match": []})

KG = {"version": "1.1", "page": PAGE, "nodes": N, "edges": E,
      "topicLabels": {"lab:topic/state-estimation": "상태 추정", "lab:topic/optimal-control": "최적 제어", "lab:topic/probability-statistics": "확률·통계", "lab:topic/calculus-optimization-math": "미적분과 최적화 수학", "lab:area/math": "수학 기초"}}
TITLE = "주판봇의 초파리 추적 대작전 ③ — 지금은 어디, 다음은 어디로"
META = {"title": TITLE, "number": "03", "hasPart": ["practice/index.html"], "series": "주판봇의 초파리 추적 대작전",
        "about": ["lab:concept/kalman-filter", "lab:concept/mpc", "lab:concept/kalman-gain", "lab:concept/receding-horizon", "lab:concept/separation-principle"],
        "basedOn": ["eeanimation-kf-mpc", "kalman1960new", "rawlings2017mpc"], "educationalLevel": "입문",
        "creator": [{"name": "안상선", "role": "author"}], "contributor": [{"name": "AI 보조 제작", "role": "assistant"}],
        "date": DATE, "version": "1.1", "language": ["ko"], "license": "", "url": "https://adminmrobo.github.io/kalman_mpc_lab/",
        "registry": "KG_00_registry 0.3", "learningResourceType": "interactive explainer", "seeAlso": "https://adminmrobo.github.io/covariant_chase_lab/",
        "suggestedCitation": f"안상선 (2026). {TITLE}. 주판봇의 초파리 추적 대작전 03, v1.0."}

def jsonld():
    g = [{"@id": "urn:lab:page/03", "@type": ["schema:LearningResource", "schema:WebPage"], "schema:name": TITLE, "schema:inLanguage": ["ko"],
          "schema:dateCreated": DATE, "schema:version": "1.0", "dct:isPartOf": META["series"], "schema:about": [{"@id": a} for a in META["about"]],
          "schema:educationalLevel": "입문", "schema:learningResourceType": "interactive explainer",
          "dct:source": [{"@id": "lab:work/" + b} for b in META["basedOn"]]}]
    out = {}
    for ed in E: out.setdefault(ed["s"], []).append(ed)
    for n in N:
        o = {"@id": n["id"], "@type": ["lab:" + n["type"]] + (["skos:Concept"] if n["type"] in ("Concept", "Topic") else []),
             "skos:prefLabel": [{"@value": n["label"]["ko"], "@language": "ko"}, {"@value": n["label"]["en"], "@language": "en"}]}
        if n.get("definition"): o["skos:definition"] = [{"@value": n["definition"]["ko"], "@language": "ko"}]
        for k in ("level", "status", "confidence", "coverage", "family", "anchor"):
            if k in n: o["lab:" + k] = n[k]
        for ed in out.get(n["id"], []):
            o.setdefault(ed["p"], []).append({"@id": ed["o"]})
        g.append(o)
    return {"@context": {"@vocab": "urn:lab:", "lab": "urn:lab:", "skos": "http://www.w3.org/2004/02/skos/core#", "schema": "https://schema.org/", "dct": "http://purl.org/dc/terms/", "prov": "http://www.w3.org/ns/prov#", "rdfs": "http://www.w3.org/2000/01/rdf-schema#"}, "@graph": g}

if __name__ == "__main__":
    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    ids = {n["id"] for n in N}
    missing = sorted({x for ed in E for x in (ed["s"], ed["o"]) if x not in ids and not x.startswith("lab:topic/") and not x.startswith("lab:area/")})
    assert not missing, missing
    for name, obj in (("kg.json", KG), ("refs.json", REFS), ("meta.json", META), ("kg.jsonld", jsonld())):
        json.dump(obj, open(os.path.join(ROOT, "data", name), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("nodes", len(N), "edges", len(E), "refs", len(REFS))
