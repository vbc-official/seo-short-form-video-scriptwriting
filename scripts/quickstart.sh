#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="317"
SKILL_SLUG="seo-short-form-video-scriptwriting"
REPO_URL="https://github.com/vbc-official/seo-short-form-video-scriptwriting.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Single Core Takeaway" "The one specific tip, myth-bust, mini-story, or product workflow the video will deliver."
  printf '  - %s: %s\n' "Target Viewer & Platform" "Audience persona and primary platform emphasis (TikTok, Reels, YouTube Shorts, or LinkedIn vertical)."
  printf '  - %s: %s\n' "Recording Format" "Talking head, screen-share + facecam, over-the-shoulder B-roll, or whiteboard/prop demo."
  printf '  - %s: %s\n' "Desired CTA" "Comment keyword, follow, link-in-bio resource, or zero-CTA pure awareness."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] 3 alternative 3-second hook variations (spoken + visual + on-screen text)."
  printf '%s\n' "2. [ ] Two-column production script with timecodes, visual cues, and spoken lines."
  printf '%s\n' "3. [ ] Read-aloud word-count and duration verification."
  printf '%s\n' "4. [ ] Post caption and cover-frame text."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
