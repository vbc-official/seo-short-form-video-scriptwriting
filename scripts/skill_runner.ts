import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
