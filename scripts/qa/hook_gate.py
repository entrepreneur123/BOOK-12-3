#!/usr/bin/env python3
"""Claude Code 훅(PreToolUse·Bash): `git push` 전에 책 관문(book_gate.py --fast)을 돌려 어기면 푸시를 막는다.
배포(deploy_site.py)는 원문 대조까지 전부 다시 돈다. 예외는 sources/qa/gate.json에 이유·세션과 함께만."""
import json, os, re, subprocess, sys

try:
    cmd = json.load(sys.stdin).get('tool_input', {}).get('command', '')
except Exception:
    sys.exit(0)
if not re.search(r'(^|[;&|(\s])git(\s+-C\s+\S+)?\s+push\b', cmd):
    sys.exit(0)
# 훅은 명령 전체가 돌기 *전*의 저장소를 잰다 → 같은 명령 안에서 합치기·커밋·체크아웃 뒤에 푸시하면 재지 않은 것이 나간다(12-12 실제로 일어남)
pre = cmd[:re.search(r'git(\s+-C\s+\S+)?\s+push\b', cmd).start()]
if re.search(r'git(\s+-C\s+\S+)?\s+(merge|pull|commit|rebase|cherry-pick|checkout|reset|am|stash)\b', pre):
    sys.stderr.write('푸시를 합치기·커밋 같은 명령과 한 줄로 묶지 말 것: 훅은 명령이 돌기 전 상태를 재므로, '
                     'git push는 따로 실행해 합친 뒤의 상태로 관문을 다시 재게 한다.\n')
    sys.exit(2)
R = os.environ.get('CLAUDE_PROJECT_DIR') or os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
r = subprocess.run([sys.executable, f'{R}/scripts/qa/book_gate.py', '--fast'], capture_output=True, text=True, cwd=R)
if r.returncode:
    sys.stderr.write('책 관문(scripts/qa/book_gate.py)을 통과하지 못해 푸시를 막음. 고치거나, 지금 고치는 중이면 '
                     'sources/qa/gate.json waive에 [기준, 이유, 세션]을 적는다.\n' + r.stdout[-3000:] + r.stderr[-500:])
    sys.exit(2)
sys.exit(0)
