#!/usr/bin/env python3
"""장면 삽화 명세(sources/<책>-ill.json)를 책 데이터의 pics에 넣는다.
   python3 scripts/apply_ill.py app/book-demian.js sources/demian-ill.json
명세 한 장: {id, ch 장 번호, at 첫 문단, to 끝 문단, alt 설명, tr 전환, fx 입자, f 초점, s 문단별 볼 곳, live 움직일 곳, w, h, off 쉬는 까닭(있으면 넣지 않음)}
live 종류 → 그림 속 움직임(m): fire 불꽃 · light 불빛 · ripple 물결 · sway 흔들림 · drift 구름·안개
각 장의 `pics:[ … ],` 블록을 통째로 바꾸고, 장의 대표 그림(img)·cap도 맞춘다.
명세의 partial({장: 삽화가 있는 마지막 문단})에 든 장은 그 뒤 문단에 예전 그림(삽화가 아닌 줄)을 그대로 남긴다."""
import json, re, sys
LIVE = {"fire": (0.0035, 1.3, 0.55), "light": (0, 0.8, 0.32), "ripple": (0.0015, 1.0, 0),
        "sway": (0.003, 0.8, 0), "drift": (0.004, 0.7, 0)}
FX = re.compile(r"^(|stars|shoot|dust:(warm|cool)|rain|snow|petals|fireflies|flecks|embers:\d+,\d+|glint:\d+,\d+)$")
def r2(v): return round(float(v), 3)
def pic(x):
    assert FX.match(x.get("fx", "")), (x["id"], x.get("fx"))
    assert x.get("tr", "fade") in ("fade", "dark", "push", "slide"), x["id"]
    o = [f'at:{x["at"]}', f'img:"img/{x["id"]}.webp"', f'alt:{json.dumps(x["alt"], ensure_ascii=False)}',
         f'f:[{r2(x["f"][0])},{r2(x["f"][1])}]', f'w:{x["w"]}', f'h:{x["h"]}']
    if x.get("s"): o.append("s:[" + ",".join(f"[{r2(a)},{r2(b)}]" for a, b in x["s"]) + "]")
    if x.get("tr", "fade") != "fade": o.append(f'tr:"{x["tr"]}"')
    if x.get("fx"): o.append(f'fx:"{x["fx"]}"')
    m = []
    for l in (x.get("live") or [])[:6]:
        a, sp, gl = LIVE[l["k"]]
        m.append([l["k"], r2(l["x"]), r2(l["y"]), max(0.02, r2(l["rx"])), max(0.02, r2(l["ry"])), a, sp] + ([gl] if gl else []))
    if m: o.append("m:" + json.dumps(m, separators=(",", ":")))
    return "  {" + ",".join(o) + "}"
def main(book, spec):
    J = json.load(open(spec, encoding="utf-8")); S = J["pics"]; part = J.get("partial", {})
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
            head = re.sub(r"img:'[^']*'", f"img:'img/{P[0]['id']}.webp'", L[i], count=1)
            head = re.sub(r",s:\[\[[^\n]*?\]\](?=,cap:)", "", head, count=1)
            head = re.sub(r"cap:\"[^\"]*\",", "", head, count=1)
            out.append(head); i += 1
            old = []
            while True:
                l = L[i].rstrip(); m = re.match(r'^\s*\{at:(\d+),img:"img/(?!(?:dm|gb)\d{4}\.)', l)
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
if __name__ == "__main__": main(*sys.argv[1:3])
