"""index.html을 src/ 조각에서 만든다.
python3 tools/build_index.py [--pack 경로/sprites_96.js]
캐릭터 팩: adminmrobo/ahnboat_lab_explainer packs/character/character_pack/sprites_96.js (fruitfly-lab-expressions @ 86d04ac)
팩을 주지 않으면 이미 뽑아 둔 src/sprites.js를 그대로 쓴다."""
import json, os, re, sys, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = lambda *p: os.path.join(ROOT, "src", *p)
rd = lambda p: open(p, encoding="utf-8").read()

body = rd(S("body_top.html")) + rd(S("body_kf.html")) + rd(S("body_mpc.html"))
JS_KEYS = ["fly_point", "asst_report", "moa_report", "x3_hint", "asst_firm", "robo_calc", "doc_judge", "doc_magic", "robo_happy", "fly_arms", "fly_magnify"]

def pick_sprites(pack_path):
    s = rd(pack_path)
    m = re.search(r"var LAB_PACK=(\{.*\});?\s*$", s, re.S)
    P = json.loads(re.sub(r"([{,])\s*(size|commit|hidden|alias|facing|img)\s*:", r'\1"\2":', m.group(1)))
    want = set(JS_KEYS)
    for w, md in re.findall(r'data-who="(\w+)"[^>]*?data-mood="(\w+)"', body):
        want.add(f"{w}_{md}")
    for w in ["doc", "asst", "fly", "robo", "sia", "moa", "x1", "x2", "x3"]:
        want.add({"doc": "doc_front", "asst": "asst_smile", "fly": "fly_clip", "robo": "robo_smile"}.get(w, w + ("_hint" if w[0] == "x" else "_smile")))
    alias, img, miss = {}, {}, []
    for k in sorted(want):
        e = P["alias"].get(k, k)
        if e in P["img"]:
            img[e] = P["img"][e]
            if e != k: alias[k] = e
        else:
            miss.append(k)
    facing = {k: v for k, v in P.get("facing", {}).items() if k in img}
    kb = sum(len(v) for v in img.values()) * 3 / 4 / 1024
    js = (f"/* 캐릭터 팩 https://github.com/adminmrobo/fruitfly-lab-expressions @ {P['commit']}, 96px, {len(img)}장, {kb:.1f} KB */\n"
          f"var SPRITE={json.dumps(img, separators=(',', ':'))};\nvar SPRITE_ALIAS={json.dumps(alias, ensure_ascii=False)};\nvar SPRITE_FACING={json.dumps(facing)};\n")
    open(S("sprites.js"), "w", encoding="utf-8").write(js)
    print("sprites", len(img), f"{kb:.1f}KB", "missing(기본 표정으로 대신):", miss)

if "--pack" in sys.argv:
    pick_sprites(sys.argv[sys.argv.index("--pack") + 1])

kg = json.load(open(os.path.join(ROOT, "data", "kg.json"), encoding="utf-8"))
ld = json.load(open(os.path.join(ROOT, "data", "kg.jsonld"), encoding="utf-8"))
refs = json.load(open(os.path.join(ROOT, "data", "refs.json"), encoding="utf-8"))
meta = json.load(open(os.path.join(ROOT, "data", "meta.json"), encoding="utf-8"))
J = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")

TITLE = meta["title"]
URL = meta["url"]
head = f"""<!DOCTYPE html><html lang="ko"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{TITLE}</title>
<meta name="description" content="흔들리는 레이더로 초파리를 쫓는 연구실 팀 프로젝트: 칼만 팀은 칼만 필터로 '지금 어디?', MPC 팀은 모델 예측 제어로 '다음은 어디로?'. 애니메이션 시뮬레이터 6개와 대시보드로 직접 돌려 봅니다.">
<meta name="ahnboat:skill" content="ai-lab-explainer-plain 1.6">
<meta name="ahnboat:skill" content="ai-lab-extend 1.3">
<meta property="og:title" content="주판봇의 초파리 추적 대작전 ③ 칼만 필터와 MPC">
<meta property="og:description" content="지금은 어디, 다음은 어디로? 두 팀이 만든 칼만 필터와 모델 예측 제어를 직접 돌려 보세요.">
<meta property="og:type" content="article">
<meta property="og:url" content="{URL}">
<meta property="og:image" content="{URL}assets/img/og_01.webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">
<!-- lab-kg:head -->
<meta name="citation_title" content="{TITLE}">
<meta name="dc.title" content="{TITLE}">
<meta name="dc.date" content="{meta['date']}">
<meta name="dc.language" content="ko">
<meta name="dc.type" content="InteractiveResource">
<meta name="citation_author" content="안상선">
<meta name="dcterms.isPartOf" content="{meta['series']}">
<meta name="dc.source" content="doi:10.1115/1.3662552">
<!-- /lab-kg:head -->
<!-- px-fix v1 --><style id="px-fix">img{{image-rendering:auto!important}}</style><script id="px-fix-js">{rd(S('vendor','px_fix.js'))}</script><!-- /px-fix -->
<style>
{rd(S('vendor','base.css'))}
{rd(S('extra.css'))}
</style>
</head>
"""

kgbody = f"""
<!-- lab-kg:body -->
<section class="kgx kgx-sec" id="kg"><div class="kgx-wrap">
<h2>지식 색인 — 이 페이지에서 찾아보기</h2>
<p class="kgx-sub">이 페이지에 나온 개념, 방법, 한계, 주장, 실험, 열린 질문을 한곳에 모았다. 검색하고, 항목을 눌러 이웃 관계를 보고, "설명 보러 가기"로 본문에 돌아간다.</p>
<div id="kg-mount"></div>
</div></section>
<section class="kgx kgx-sec" id="export"><div class="kgx-wrap">
<h2>온톨로지·서지 꾸러미 — 이 페이지의 지식을 가져가기</h2>
<p class="kgx-sub">지식 색인을 출처와 함께 파일로 내려받는다. Zotero(BibTeX·RIS), Protégé(Turtle), Neo4j·Gephi(CSV), 여러 페이지 합치기(kg.json)에 쓴다.</p>
<div id="export-mount"></div>
</div></section>
<script type="application/json" id="kg-raw">{J(kg)}</script>
<script type="application/ld+json" id="kg-ld">{J(ld)}</script>
<script type="application/json" id="refs-csl">{J(refs)}</script>
<script type="application/json" id="page-meta">{J(meta)}</script>
<!-- /lab-kg:body -->
"""

foot = """<footer id="foot"><div class="wrap">
<h3>출처</h3>
<div class="tw"><table class="tb"><thead><tr><th>번호</th><th>내용</th><th>출처</th></tr></thead><tbody>
<tr><td>[1]</td><td>칼만 필터 예측·갱신 식, MPC 최적화 문제 형태, KF·MPC 비교표와 "함께 쓰기" 구조</td><td>원자료 인포그래픽 「Kalman Filter vs. Model Predictive Control (MPC)」 (@eeanimation)</td></tr>
<tr><td>[2]</td><td>칼만 필터의 원 논문. 필터링 문제와 잡음 없는 조절 문제(LQR)의 쌍대성</td><td>Kalman, R. E. (1960). A New Approach to Linear Filtering and Prediction Problems. <i>Journal of Basic Engineering</i> 82(1), 35–45. doi:10.1115/1.3662552</td></tr>
<tr><td>[3]</td><td>모델 예측 제어의 이동 구간·제약 최적화, 추정과 제어의 연결</td><td>Rawlings, J. B., Mayne, D. Q., Diehl, M. M. (2017). <i>Model Predictive Control: Theory, Computation, and Design</i>, 2nd ed. Nob Hill Publishing</td></tr>
<tr><td>[4]</td><td>이동 구간 추정(MHE) — 제약을 다루는 추정</td><td>Rao, C. V., Rawlings, J. B., Mayne, D. Q. (2003). Constrained state estimation for nonlinear discrete-time systems. <i>IEEE Transactions on Automatic Control</i> 48(2), 246–258</td></tr>
</tbody></table></div>
<h3>원자료와 다른 점·예시값</h3>
<ul><li>원자료의 다섯 식은 행렬(A, B, H, P)로 적혀 있습니다. 이 페이지 ①~③은 A = 1, Bu = 1 m, H = 1인 숫자 하나짜리로, ⑥은 위치·속도 두 상태(2×2)로 바꿔 계산합니다.</li>
<li>원자료의 MPC 비용은 상태 x와 목표 r의 차이입니다. 이 페이지는 수레 위치만 목표와 비교하고, ⑤·⑥에는 속도를 조금 아끼는 무게 0.3을 더했습니다.</li>
<li>모든 시뮬레이션(초파리 움직임, 레이더 잡음, 바람)은 시드를 고정한 설명용 모형이며 실제 데이터가 아닙니다. 채점 숫자도 이 모형의 계산값입니다.</li>
<li>MPC 계산은 사영 좌표 하강(한 변수씩 줄이고 울타리 밖이면 테두리로)으로 풉니다. 실제 제품은 전용 이차 계획법 계산기를 씁니다.</li></ul>
<p>앞 편: <a href="https://adminmrobo.github.io/covariant_chase_lab/">추적 대작전 ①·②</a></p>
<p>글 · 안상선 (<a href="https://adminmrobo.github.io/who_am_i/who_am_i.html">https://adminmrobo.github.io/who_am_i/who_am_i.html</a>) · (주)M-Robo 대표</p>
<p>캐릭터 그림: adminmrobo/fruitfly-lab-expressions @ 86d04ac. 캐릭터 설정·그림은 저작권자 허락 없이 사용할 수 없습니다.</p>
</div></footer>
<div id="tip" role="tooltip"></div>
<div id="study" aria-live="polite"><span id="studyTxt">읽은 곳 0% · 퀴즈 0/12</span><button id="glossBtn" aria-pressed="true">밑줄: 켬</button></div>
"""

out = (head + body + kgbody + foot +
       "<script>\n" + rd(S("sprites.js")) + "</script>\n<script>\n" + rd(S("sim.js")) + "</script>\n<script>\n" + rd(S("page.js")) + "</script>\n"
       "<!-- lab-kg:script -->\n<script>" + rd(S("vendor", "kg_module.js")) + "</script>\n<!-- /lab-kg:script -->\n</body></html>\n")
open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8").write(out)
print("index.html", f"{len(out.encode('utf-8'))/1024:.0f} KB")

# ── 실전 연습장 ──
phead = head.replace(f"<title>{TITLE}</title>", "<title>실전 연습장 — 추적 대작전 ③ 칼만 필터와 MPC</title>")
phead = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="칼만 필터와 MPC를 시멘트 가마, 드론 제자리 비행, 태풍 관측 섞기에서 직접 운영해 보는 실전 연습장.">', phead)
phead = phead.replace(f'content="{URL}"', f'content="{URL}practice/"').replace(f'content="{TITLE}"', 'content="실전 연습장 — 추적 대작전 ③"')
pout = (phead + rd(S("practice_body.html")) + "<script>\n" + rd(S("sprites.js")) + "</script>\n<script>\n" + rd(S("sim.js")) + "</script>\n<script>\n" + rd(S("practice_sim.js")) + "</script>\n<script>\n" + rd(S("practice.js")) + "</script>\n</body></html>\n")
os.makedirs(os.path.join(ROOT, "practice"), exist_ok=True)
open(os.path.join(ROOT, "practice", "index.html"), "w", encoding="utf-8").write(pout)
print("practice/index.html", f"{len(pout.encode('utf-8'))/1024:.0f} KB")
