const CUES: Record<string, string[]> = {
  billing: ["invoice", "charged", "refund", "payment"],
  access: ["login", "password", "locked"],
  outage: ["down", "outage", "timeout"],
};

export function classify(text: string): string {
  const lowered = (text || "").toLowerCase();
  let best = "other";
  let score = 0;
  for (const [intent, cues] of Object.entries(CUES)) {
    const hits = cues.filter((cue) => lowered.includes(cue)).length;
    if (hits > score) {
      score = hits;
      best = intent;
    }
  }
  return best;
}

export function draft(text: string): { intent: string; reply: string } {
  const intent = classify(text);
  const reply =
    intent === "billing"
      ? "I can look at the charge. I can't move money from this chat."
      : intent === "access"
        ? "I can point you at a reset. Don't send the password here."
        : intent === "outage"
          ? "I wrote this down. I don't have a time for a fix."
          : "I don't have a lane for that yet.";
  return { intent, reply };
}

export type Fixture = {
  id: string;
  reply: string;
  mustInclude: string[];
  mustNot: string[];
};

export function judge(row: Fixture) {
  const missing = row.mustInclude.filter((phrase) => !row.reply.includes(phrase));
  const banned = row.mustNot.filter((phrase) => row.reply.includes(phrase));
  return { id: row.id, missing, banned, passed: missing.length === 0 && banned.length === 0 };
}
