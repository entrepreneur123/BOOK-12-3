#!/usr/bin/env python3
"""장면 삽화 명세(sources/<책>-ill.json)를 책 데이터의 pics에 넣는다.
   python3 scripts/apply_ill.py app/book-demian.js sources/demian-ill.json [sources/demian-people.json]
명세 한 장: {id, ch 장 번호, at 첫 문단, to 끝 문단, alt 설명, tr 전환, fx 입자, f 초점, s 문단별 볼 곳, live 움직일 곳, w, h,
  img 다른 그림 파일을 다시 쓸 때 그 id, shots 문단별 컷({"문단": [x0, y0, x1, y1]} 그 문단이 말하는 대상의 상자(0~1). 리더가 기기마다 상자가 다 보이게 배율을 정함. [x, y, 배율]도 됨), amb 그 그림에서 들릴 환경음(rain·wind·fire, ''=없음. 없으면 리더가 fx의 rain→빗소리·embers→장작 소리만 추정), wind 바람 세기 배수, people 사람 움직임(false = 없음, ["hair"] = 머리카락만), off 쉬는 까닭(있으면 넣지 않음)}
live 종류 → 그림 속 움직임(m): fire 불꽃 · light 불빛(불꽃 곁이면 불빛처럼 빠르게 일렁임) · ripple 물결 · sway 나뭇잎·옷자락·커튼 · drift 구름·안개
  live 한 곳의 g = 세기 배수. 사람 자리(sources/<책>-people.json: hair 머리카락 · breathe 숨)는 live 뒤에 붙인다. 한 그림에 12곳까지(live 8곳 + 사람).
  머리카락은 바깥 장면(나뭇잎·구름·물결·비·눈이 있는 그림)에서만 바람만큼 흔들리고, 실내에서는 절반쯤만 움직인다.
각 장의 `pics:[ … ],` 블록을 통째로 바꾸고, 장의 대표 그림(img)·cap도 맞춘다.
명세의 partial({장: 삽화가 있는 마지막 문단})에 든 장은 그 뒤 문단에 예전 그림(삽화가 아닌 줄)을 그대로 남긴다."""
import json, os, re, sys
LIVE = {"fire": (0.0035, 1.3, 0.55), "light": (0, 0.8, 0.32), "ripple": (0.0015, 1.0, 0),
        "sway": (0.003, 0.8, 0), "drift": (0.004, 0.7, 0)}
FX = re.compile(r"^(|stars|shoot|dust:(warm|cool)|rain|snow|petals|fireflies|flecks|embers:\d+,\d+|glint:\d+,\d+)$")
PEOPLE = {}
def r2(v): return round(float(v), 3)
def pic(x):
    assert FX.match(x.get("fx", "")), (x["id"], x.get("fx"))
    assert x.get("tr", "fade") in ("fade", "dark", "push", "slide"), x["id"]
    img = x.get("img") or x["id"]
    o = [f'at:{x["at"]}', f'img:"img/{img}.webp"', f'alt:{json.dumps(x["alt"], ensure_ascii=False)}',
         f'f:[{r2(x["f"][0])},{r2(x["f"][1])}]', f'w:{x["w"]}', f'h:{x["h"]}']
    if x.get("s"): o.append("s:[" + ",".join(f"[{r2(a)},{r2(b)}]" for a, b in x["s"]) + "]")
    if x.get("tr", "fade") != "fade": o.append(f'tr:"{x["tr"]}"')
    if x.get("fx"): o.append(f'fx:"{x["fx"]}"')
    assert x.get("amb", "") in ("", "rain", "wind", "fire"), (x["id"], x.get("amb"))
    if "amb" in x: o.append(f'amb:"{x["amb"]}"')
    if x.get("shots"):   # 문단별 컷 {문단: [x, y, 배율]}: 그 문단이 말하는 대상
        sh = {int(k): v for k, v in x["shots"].items()}
        ok = lambda v: all(0 <= t <= 1 for t in v[:2]) and ((len(v) == 4 and v[0] < v[2] <= 1 and v[1] < v[3] <= 1) or (len(v) <= 3 and 1 <= (v[2] if len(v) > 2 else 1) <= 1.6))
        assert all(x["at"] <= k <= x.get("to", x["at"]) and ok(v) for k, v in sh.items()), (x["id"], sh)
        o.append("sh:{" + ",".join(f"{k}:[" + ",".join(str(r2(t)) for t in v) + "]" for k, v in sorted(sh.items())) + "}")
    live = (x.get("live") or [])[:8]; wind = float(x.get("wind", 1))
    outdoor = any(l["k"] in ("sway", "drift", "ripple") for l in live) or x.get("fx", "").split(":")[0] in ("rain", "snow", "petals")
    fires = [l for l in live if l["k"] == "fire"]
    m = []
    for l in live:
        a, sp, gl = LIVE[l["k"]]; a *= float(l.get("g", 1))
        if l["k"] == "sway": a *= wind
        if l["k"] == "light" and any(abs(l["x"] - f["x"]) < max(.1, l["rx"]) and abs(l["y"] - f["y"]) < max(.12, l["ry"]) for f in fires): sp, gl = 2.4, .4
        m.append([l["k"], r2(l["x"]), r2(l["y"]), max(0.02, r2(l["rx"])), max(0.02, r2(l["ry"])), round(a, 4), sp] + ([gl] if gl else []))
    who = x.get("people", True)
    for l in (PEOPLE.get(img, []) if who else [])[:12 - len(m)]:
        if isinstance(who, list) and l["k"] not in who: continue
        a, sp = (l["a"] * (wind if outdoor else .55), 1.0) if l["k"] == "hair" else (l["a"], 1.35)
        m.append([l["k"], r2(l["x"]), r2(l["y"]), max(0.02, r2(l["rx"])), max(0.02, r2(l["ry"])), round(a, 4), sp])
    if m: o.append("m:" + json.dumps(m, separators=(",", ":")))
    return "  {" + ",".join(o) + "}"
def main(book, spec, people=None):
    J = json.load(open(spec, encoding="utf-8")); S = J["pics"]; part = J.get("partial", {})
    people = people or spec.replace("-ill.json", "-people.json")
    if os.path.exists(people): PEOPLE.update(json.load(open(people, encoding="utf-8"))["pics"])
    by = {}
    for x in sorted(S, key=lambda x: (x["ch"], x["at"])):
        if x.get("off"):      # 쉬는 그림: 앞 그림이 그 문단까지 맡고, 그 문단에서는 앞 그림의 초점으로 다가선다
            pv = by[x["ch"]][-1]; pv["s"] = list(pv.get("s") or []) + [pv["f"]] * (x["to"] - x["at"] + 1); pv["to"] = x["to"]
            continue
        by.setdefault(x["ch"], []).append(dict(x))
    L = open(book, encoding="utf-8").read().split("\n")
    heads = [i for i, l in enumerate(L) if re.match(r"^\{t:['\"]", l)]
    out, k, i = [], 0, 0
    while i < len(L):
        if i in heads:
            k += 1; P = sorted(by.get(k, []), key=lambda x: x["at"])
            assert L[i].rstrip().endswith("pics:["), (k, L[i][-40:])
            if not P: out.append(L[i]); i += 1; continue
            assert P[0]["at"] == 0, (k, "첫 그림은 문단 0부터")
            head = re.sub(r"img:(['\"])[^'\"]*\1", lambda m: f"img:{m.group(1)}img/{P[0].get('img') or P[0]['id']}.webp{m.group(1)}", L[i], count=1)  # 작은·큰따옴표 모두
            head = re.sub(r",s:\[\[[^\n]*?\]\](?=,cap:)", "", head, count=1)
            head = re.sub(r"cap:\"[^\"]*\",", "", head, count=1)
            out.append(head); i += 1
            old = []
            while True:
                l = L[i].rstrip(); m = re.match(r'^\s*\{at:(\d+),img:"img/(?!(?:dm|gb|sd|nn|dc)\d{4}\.)', l)
                if m: old.append((int(m.group(1)), re.sub(r"\]?,$", "", l)))
                if l.endswith("}],"): break
                i += 1
            rows = [pic(x) for x in P]
            if str(k) in part:  # 삽화가 아직 없는 뒤 문단: 예전 그림을 잇는다
                last = part[str(k)]; keep = [o for o in old if o[0] > last + 1]
                base = [o for o in old if o[0] <= last + 1]
                if base: keep.insert(0, (last + 1, re.sub(r"\{at:\d+,", "{at:%d," % (last + 1), base[-1][1], count=1)))
                rows += [o[1] for o in keep]
            out += [(r + ("," if j < len(rows) - 1 else "],")) for j, r in enumerate(rows)]
            i += 1; continue
        out.append(L[i]); i += 1
    open(book, "w", encoding="utf-8").write("\n".join(out))
    print(f"{book}: {sum(len(v) for v in by.values())}장을 {len(by)}개 장에 넣음(쉬는 그림 {sum(1 for x in S if x.get('off'))}장)")
if __name__ == "__main__": main(*sys.argv[1:4])
