#!/bin/bash
# 데미안 3판 적용: spec3 → demian-ill.json → 책 데이터. 사람 자리(sources/demian-people.json)는 아직 다시 그리지 않은 그림에만 쓴다.
set -e; cd "$(dirname "$0")/../../.."
python3 sources/ill/tools/demian_v3.py build
python3 - <<'PY'
import json,glob
new={x['id'] for f in glob.glob('sources/ill/spec3/dm[0-9][0-9].json') for x in json.load(open(f))}
P=json.load(open('sources/demian-people.json'));P['pics']={k:v for k,v in P['pics'].items() if k not in new}
json.dump(P,open('/tmp/demian-people-v2only.json','w'))
PY
python3 scripts/apply_ill.py app/book-demian.js sources/demian-ill.json /tmp/demian-people-v2only.json
