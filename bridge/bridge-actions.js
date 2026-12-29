const GUIDELINES = {
  "notice": "Illustrative reference compiled by AXIORETH; not an official UK SIU, ABI or regulatory guideline.",
  "source_context": [
    "Association of British Insurers (ABI): UK insurers detected £1.34 billion in fraudulent claims in 2025, up 14% on £1.18 billion in 2024; average detected scam approximately £14,300.",
    "LexisNexis (2023): 95% of 254 surveyed UK financial firms reported rising compliance screening costs."
  ],
  "siu_escalation_checklist": [
    "Illustrative AXIORETH heuristic: claim amount far above the batch median (about 4x the robust spread or more), matching the triage desk Escalate rule.",
    "Illustrative AXIORETH heuristic: elevated amount combined with prior-claim history (the desk sends these to Analyst Review).",
    "Requires human SIU analyst review before any payout hold or denial; automated triage flags priority only."
  ],
  "disclaimer": "Informational reference for triage prioritisation only; not legal or regulatory advice."
};
export function registerActions(actions) {
  actions.register({
    name: "get_siu_guidelines",
    description: "Read published UK insurance fraud statistics (ABI 2025, LexisNexis 2023) and AXIORETH's illustrative SIU triage escalation checklist (not an official UK SIU guideline).",
    effect: "read",
    allowedCallers: ["https://axioreth-ltd.github.io", "http://127.0.0.1:18450", "http://localhost:18450"],
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => GUIDELINES
  });
}
