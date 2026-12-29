// Cross-site bridge copy of the SIU reference actions (called by linked agentic sites).
const GUIDELINES = {
  "notice": "Illustrative reference compiled by AXIORETH; not an official UK SIU, ABI or regulatory guideline.",
  "source_context": [
    "Association of British Insurers (ABI): UK insurers detected £1.34 billion in fraudulent claims in 2025, up 14% on £1.18 billion in 2024; average detected scam approximately £14,300.",
    "LexisNexis (2023): 95% of 254 surveyed UK financial firms reported rising compliance screening costs."
  ],
  "siu_escalation_checklist": [
    "C1: Claim amount is at least 5x the batch median.",
    "C2: Claim reported 30 or more days after the incident (late report).",
    "C3: Claimant has 2 or more prior claims.",
    "C4: High-value claim (for example a total loss) reported within 1 day of the incident, or shortly after the policy started.",
    "C5: A human SIU analyst reviews every escalated claim before any payout hold or denial; automated triage sets priority only."
  ],
  "reply_format": "Quote each checklist line verbatim, exactly as written above, including its C-number. Do not paraphrase, renumber or summarise the items.",
  "checklist_label": "AXIORETH illustrative escalation checklist (items C1-C5); a triage heuristic, not an official threshold.",
  "disclaimer": "Informational reference for triage prioritisation only; not legal or regulatory advice."
};
export function registerActions(actions) {
  actions.register({
    name: "get_siu_guidelines",
    description: "Read published UK insurance fraud statistics (ABI 2025, LexisNexis 2023) and AXIORETH's illustrative SIU escalation checklist, items C1-C5 (not an official UK SIU guideline).",
    effect: "read",
    availability: "bridge",
    allowedCallers: ["https://axioreth-ltd.github.io", "http://127.0.0.1:18450", "http://localhost:18450"],
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => GUIDELINES
  });
}
