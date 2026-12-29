const GUIDELINES = {
  "notice": "Illustrative reference compiled by AXIORETH; not an official UK SIU, ABI or regulatory guideline.",
  "source_context": [
    "Association of British Insurers (ABI): UK insurers detected £1.34 billion in fraudulent claims in 2025, up 14% on £1.18 billion in 2024; average detected scam approximately £14,300.",
    "LexisNexis (2023): 95% of 254 surveyed UK financial firms reported rising compliance screening costs."
  ],
  "siu_escalation_checklist": [
    { "id": "C1", "item": "Claim amount is at least 5× the batch median." },
    { "id": "C2", "item": "Claim reported 30 or more days after the incident (late report)." },
    { "id": "C3", "item": "Claimant has 2 or more prior claims." },
    { "id": "C4", "item": "High-value claim (for example a total loss) reported within 1 day of the incident, or shortly after the policy started." },
    { "id": "C5", "item": "A human SIU analyst reviews every escalated claim before any payout hold or denial; automated triage sets priority only." }
  ],
  "checklist_label": "AXIORETH illustrative escalation checklist (items C1-C5); a triage heuristic, not an official threshold.",
  "disclaimer": "Informational reference for triage prioritisation only; not legal or regulatory advice."
};
export function registerActions(actions) {
  actions.register({
    name: "get_siu_guidelines",
    description: "Read published UK insurance fraud statistics (ABI 2025, LexisNexis 2023) and AXIORETH's illustrative SIU escalation checklist, items C1-C5 (not an official UK SIU guideline).",
    effect: "read",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => GUIDELINES
  });
}
