#!/usr/bin/env python3
"""Python runner and input validator for seo-short-form-video-scriptwriting."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "317",
  "slug": "seo-short-form-video-scriptwriting",
  "title": "Scripting 30-60s Vertical Videos with Strong Visual Hooks",
  "description": "Writes punchy 30-to-60-second vertical video scripts for TikTok, Instagram Reels, and YouTube Shorts with paired visual hooks, retention pattern interrupts, and concise payoffs.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Single Core Takeaway",
      "detail": "The one specific tip, myth-bust, mini-story, or product workflow the video will deliver."
    },
    {
      "field": "Target Viewer & Platform",
      "detail": "Audience persona and primary platform emphasis (TikTok, Reels, YouTube Shorts, or LinkedIn vertical)."
    },
    {
      "field": "Recording Format",
      "detail": "Talking head, screen-share + facecam, over-the-shoulder B-roll, or whiteboard/prop demo."
    },
    {
      "field": "Desired CTA",
      "detail": "Comment keyword, follow, link-in-bio resource, or zero-CTA pure awareness."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Craft 3 Hook Options (0-3 Seconds)",
      "actions": [
        "Write 3 distinct opening hooks (Contrarian, Specific Mistake, or Immediate Result) under 10 words each.",
        "Pair each spoken hook with a 3-5 word on-screen text headline and a visual action (zoom, prop, screen reveal)."
      ]
    },
    {
      "stepTitle": "Structure the Tension and Payoff Body (3-40 Seconds)",
      "actions": [
        "Script tight, conversational sentences with pattern interrupts (B-roll cut, screen zoom, numbered overlay) every 4-6 seconds.",
        "Eliminate filler words and ensure every line advances the single payoff."
      ]
    },
    {
      "stepTitle": "Write a Crisp Ending and Loop/CTA (40-55 Seconds)",
      "actions": [
        "Deliver the final takeaway cleanly without trailing off into 'So yeah, hope that helped'.",
        "Add a 1-sentence CTA or seamless loop back to the opening premise."
      ]
    },
    {
      "stepTitle": "Format into Two-Column Production Script",
      "actions": [
        "Lay out Timecode | Visual & On-Screen Captions | Spoken Voiceover in a clean table.",
        "Verify total word count fits the target runtime at ~2.3 words/second."
      ]
    },
    {
      "stepTitle": "Add Caption & Thumbnail/Cover Frame",
      "actions": [
        "Write a short, keyword-aware post caption and 3-5 word cover-frame title for profile grid clarity.",
        "Run a read-aloud timing check to catch tongue-twisters."
      ]
    }
  ],
  "rules": [
    "Word Budget: 30s = 65-75 words | 45s = 95-115 words | 60s = 130-150 words.",
    "3-Second Rule: Spoken hook + visual change + on-screen text must all land before 0:03.",
    "Pattern Interrupt Cadence: Visual shift (angle, B-roll, graphic, or text) every 4-6 seconds."
  ],
  "pitfalls": [
    "Starting with 'Hey everyone, welcome back to my channel' and losing half the feed before the topic starts.",
    "Cramming 4 separate tips into 45 seconds so none of them land clearly.",
    "Writing stiff, essay-style prose that sounds unnatural when spoken aloud."
  ],
  "checklist": [
    "3 alternative 3-second hook variations (spoken + visual + on-screen text).",
    "Two-column production script with timecodes, visual cues, and spoken lines.",
    "Read-aloud word-count and duration verification.",
    "Post caption and cover-frame text."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
