# Scripting 30-60s Vertical Videos with Strong Visual Hooks (Viết kịch bản video dọc 30-60 giây với Hook hình ảnh ấn tượng)

> **Category / Danh mục:** SEO, Content & Copywriting | **Repository:** `vbc-official/seo-short-form-video-scriptwriting` | **License:** MIT

- **EN:** Writes punchy 30-to-60-second vertical video scripts for TikTok, Instagram Reels, and YouTube Shorts with paired visual hooks, retention pattern interrupts, and concise payoffs.
- **VI:** **Viết kịch bản video dọc 30-60 giây với Hook hình ảnh ấn tượng** - Soạn kịch bản video dọc ngắn gọn 30-60 giây cho TikTok, Instagram Reels và YouTube Shorts kèm hook thị giác, điểm ngắt giữ chân người xem và phần kết súc tích.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Scripting 30-60s Vertical Videos with Strong Visual Hooks** (**Viết kịch bản video dọc 30-60 giây với Hook hình ảnh ấn tượng**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Scripting short-form educational, product-demo, or founder-led videos for TikTok, Reels, and YouTube Shorts.
- Fixing videos that lose 60%+ of viewers in the first 3 seconds.
- Turning a complex blog post or feature release into a tight, watchable 45-second story.
- Creating repeatable short-form content batches for creators or B2B social teams.

**Sample Prompts (EN / VI):**
- *"Use `seo-short-form-video-scriptwriting` to execute Scripting 30-60s Vertical Videos with Strong Visual Hooks for my current project."*
- *"Áp dụng skill `seo-short-form-video-scriptwriting` (Viết kịch bản video dọc 30-60 giây với Hook hình ảnh ấn tượng) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Scripting 30-60s Vertical Videos with Strong Visual Hooks."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- The first 3 seconds decide everything: pair a spoken hook with an immediate visual hook (on-screen text + motion/prop/cut).
- Cut all warm-up greetings ('Hey guys, today I want to talk about...'); start mid-tension or mid-insight.
- Respect spoken pacing (~130-150 words per minute): a 45-second script is roughly 95-115 spoken words.
- Write in two columns (Visual/On-Screen Text vs. Spoken Audio) so editors and talent execute cleanly.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Single Core Takeaway** | The one specific tip, myth-bust, mini-story, or product workflow the video will deliver. |
| **Target Viewer & Platform** | Audience persona and primary platform emphasis (TikTok, Reels, YouTube Shorts, or LinkedIn vertical). |
| **Recording Format** | Talking head, screen-share + facecam, over-the-shoulder B-roll, or whiteboard/prop demo. |
| **Desired CTA** | Comment keyword, follow, link-in-bio resource, or zero-CTA pure awareness. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Single Core Takeaway": "<The one specific tip, myth-bust, mini-story, or >",
  "Target Viewer & Platform": "<Audience persona and primary platform emphasis (>",
  "Recording Format": "<Talking head, screen-share + facecam, over-the-s>",
  "Desired CTA": "<Comment keyword, follow, link-in-bio resource, o>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Craft 3 Hook Options (0-3 Seconds)
  - Write 3 distinct opening hooks (Contrarian, Specific Mistake, or Immediate Result) under 10 words each.
  - Pair each spoken hook with a 3-5 word on-screen text headline and a visual action (zoom, prop, screen reveal).

### Step 2: Structure the Tension and Payoff Body (3-40 Seconds)
  - Script tight, conversational sentences with pattern interrupts (B-roll cut, screen zoom, numbered overlay) every 4-6 seconds.
  - Eliminate filler words and ensure every line advances the single payoff.

### Step 3: Write a Crisp Ending and Loop/CTA (40-55 Seconds)
  - Deliver the final takeaway cleanly without trailing off into 'So yeah, hope that helped'.
  - Add a 1-sentence CTA or seamless loop back to the opening premise.

### Step 4: Format into Two-Column Production Script
  - Lay out Timecode | Visual & On-Screen Captions | Spoken Voiceover in a clean table.
  - Verify total word count fits the target runtime at ~2.3 words/second.

### Step 5: Add Caption & Thumbnail/Cover Frame
  - Write a short, keyword-aware post caption and 3-5 word cover-frame title for profile grid clarity.
  - Run a read-aloud timing check to catch tongue-twisters.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Word Budget: 30s = 65-75 words | 45s = 95-115 words | 60s = 130-150 words.
- 3-Second Rule: Spoken hook + visual change + on-screen text must all land before 0:03.
- Pattern Interrupt Cadence: Visual shift (angle, B-roll, graphic, or text) every 4-6 seconds.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Starting with 'Hey everyone, welcome back to my channel' and losing half the feed before the topic starts.
- [!] Cramming 4 separate tips into 45 seconds so none of them land clearly.
- [!] Writing stiff, essay-style prose that sounds unnatural when spoken aloud.

### Verification Checklist
- [ ] 3 alternative 3-second hook variations (spoken + visual + on-screen text).
- [ ] Two-column production script with timecodes, visual cues, and spoken lines.
- [ ] Read-aloud word-count and duration verification.
- [ ] Post caption and cover-frame text.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/seo-short-form-video-scriptwriting.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\seo-short-form-video-scriptwriting` (Windows) or `~/.gemini/config/plugins/seo-short-form-video-scriptwriting` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/seo-short-form-video-scriptwriting/` into `.agents/skills/seo-short-form-video-scriptwriting` or `.claude/skills/seo-short-form-video-scriptwriting`.

### Repository Layout / Cấu trúc tệp
```text
seo-short-form-video-scriptwriting/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/seo-short-form-video-scriptwriting/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
