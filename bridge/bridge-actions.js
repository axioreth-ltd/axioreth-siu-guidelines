const GUIDELINES = {
  "source_context": [
    "Association of British Insurers (ABI): UK insurers detected £1.34 billion in fraudulent claims in 2025, up 14% on £1.18 billion in 2024; average detected scam approximately £14,300.",
    "LexisNexis (2023): 95% of 254 surveyed UK financial firms reported rising compliance screening costs."
  ],
  "siu_escalation_checklist": [
    "Claim amount significantly above policy-category baseline (e.g. >4x robust spread above median).",
    "Unusually short or delayed reporting window combined with prior claim history.",
    "Requires human SIU analyst review before any payout hold or denial; automated triage flags priority only."
  ],
  "disclaimer": "Informational reference for triage prioritisation only; not legal or regulatory advice."
};
export function registerActions(actions) {
  actions.register({
    name: "get_siu_guidelines",
    description: "Read verified UK insurance fraud statistics (ABI 2025, LexisNexis 2023) and standard SIU triage escalation checklists.",
    effect: "read",
    allowedCallers: ["https://axioreth-ltd.github.io", "http://127.0.0.1:18450", "http://localhost:18450"],
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => GUIDELINES
  });
}
