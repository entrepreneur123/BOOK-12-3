#!/bin/bash
# 시험 APK 설치 시험 — adb에 연결된 에뮬레이터·기기에서(2026-12-17 사용자: “설치가 안돼”).
#   ① 새로 설치          → Success
#   ② 앞 판 위에 덮어 설치  → Success, 앱 안의 자료가 남아야 한다(같은 서명 열쇠)
#   ③ 옛 열쇠 판(0.1) 위에  → INSTALL_FAILED_UPDATE_INCOMPATIBLE(알고 있는 한계: 그 기기는 한 번 지우고 깔아야 한다)
# 쓰는 법: scripts/qa/apk_install.sh [새 APK] [앞 판 APK]
#   새 APK를 안 주면 android/dist/의 것, 앞 판을 안 주면 저장소 역사에서 가장 최근에 지운 dist APK를 꺼낸다.
# 이 작업 환경의 에뮬레이터(KVM 없음, 소프트웨어로 돌아 부팅 5분쯤):
#   ANDROID_I_WANT_MY_TCG=yes emulator -avd <이름> -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -accel off
#   화면을 찍으려면 adb root 뒤 setprop debug.hwui.drawing_enabled 1 (aosp_atd 그림은 기본이 그리기 끔 → 검은 화면)
set -u
R=$(cd "$(dirname "$0")/../.." && pwd); PKG=app.semper.reader
ADB=${ADB:-$(command -v adb || echo /opt/android-sdk/platform-tools/adb)}
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
NEW=${1:-$(ls "$R"/android/dist/semper-*.apk 2>/dev/null | tail -1)}
[ -f "$NEW" ] || { echo "새 APK가 없음"; exit 2; }
PREV=${2:-}
if [ -z "$PREV" ]; then   # 가장 최근에 지운 dist APK = 앞 판
  read -r C F < <(git -C "$R" log --diff-filter=D --name-only --format=%h -- 'android/dist/*.apk' | awk 'NF' | paste - - | head -1)
  [ -n "${C:-}" ] && git -C "$R" show "$C^:$F" > "$T/prev.apk" && PREV="$T/prev.apk"
fi
OLD="$T/old.apk"; git -C "$R" show 1c3352a:android/dist/semper-0.1-test.apk > "$OLD" 2>/dev/null || OLD=
[ "$($ADB get-state 2>/dev/null)" = device ] || { echo "adb에 연결된 기기가 없음"; exit 2; }
bad=0; ok() { printf '✓ %s\n' "$1"; }; no() { printf '✗ %s\n' "$1"; bad=$((bad + 1)); }
ver() { $ADB shell dumpsys package $PKG | grep -o 'versionName=[^ ]*' | head -1 | tr -d '\r'; }
inst() { $ADB install "$@" 2>&1 | tr -d '\r' | awk 'NF' | tail -1; }   # 실패하면 끝에 빈 줄이 붙는다

echo "기기: 안드로이드 $($ADB shell getprop ro.build.version.release | tr -d '\r') · 새 APK $(basename "$NEW") · 서명 $(python3 "$R/scripts/apk.py" cert "$NEW" | awk '{print substr($2,1,16)}')…"
$ADB uninstall $PKG >/dev/null 2>&1
o=$(inst "$NEW"); if [ "$o" = Success ]; then ok "① 새로 설치 ($(ver))"; else no "① 새로 설치: $o"; fi
if [ -n "$PREV" ]; then
  $ADB uninstall $PKG >/dev/null 2>&1
  o=$(inst "$PREV"); pv=$(ver)
  $ADB shell "run-as $PKG sh -c 'echo kept > mark.txt'" >/dev/null 2>&1
  o2=$(inst -r "$NEW"); m=$($ADB shell "run-as $PKG cat mark.txt" 2>/dev/null | tr -d '\r')
  if [ "$o" = Success ] && [ "$o2" = Success ] && [ "$m" = kept ]; then ok "② 앞 판($pv) 위에 덮어 설치 → $(ver), 앱 자료 남음"; else no "② 앞 판 위에: 앞 판 [$o] 새 판 [$o2] 자료 [$m]"; fi
else
  echo "· ② 앞 판 APK를 찾지 못해 건너뜀"
fi
if [ -n "$OLD" ]; then
  $ADB uninstall $PKG >/dev/null 2>&1
  inst "$OLD" >/dev/null; o=$(inst -r "$NEW")
  case "$o" in *INSTALL_FAILED_UPDATE_INCOMPATIBLE*) ok "③ 옛 열쇠 판(0.1) 위에는 거절됨(서명 다름 — 지우고 깔아야 함)";; *) no "③ 옛 열쇠 판 위에: $o";; esac
  $ADB uninstall $PKG >/dev/null 2>&1
  o=$(inst "$NEW"); if [ "$o" = Success ]; then ok "   지운 뒤에는 설치됨 ($(ver))"; else no "   지운 뒤에도: $o"; fi
fi
echo "설치 시험: 어김 $bad"; exit $((bad > 0))
