export const DEFAULT_RULES: Array<[RegExp, string]> = [
  [/exception|crash|unhandled|stack|error handler/i, "Backend Service Bug"],
  [
    /feature flag|config|environment|setting|misconfigured|parameter/i,
    "Configuration Error",
  ],
  [
    /auth|unauthorized|login|token|invalid credential|forbidden/i,
    "Authentication Failure",
  ],
  [
    /mismatch|schema|integrity|constraint|invalid record|data error/i,
    "Data Integrity Issue",
  ],
  [/stale|cache|refresh|outdated|sync issue/i, "Data Freshness Breach"],
  [/deadlock|concurrent|race|parallel|thread|sync/i, "Concurrency Bug"],
  [
    /timeout|timed out|connection timeout|wait exceeded/i,
    "Integration Timeout",
  ],
  [
    /dependency|external|third party|api failure|service down/i,
    "External Dependency Failure",
  ],
  [/unknown|unexpected/i, "Unknown"],
];

export function trainRulesFromTrainingData(trainingRecords: any[]) {
  const categoryPatterns: Record<string, Record<string, number>> = {};

  for (const rec of trainingRecords) {
    const category = (
      rec.category ||
      rec.label ||
      rec.issue_type ||
      "Unknown"
    ).trim();
    const text = [rec.error_message, rec.logs, rec.stack_trace, rec.module]
      .join(" ")
      .toLowerCase();

    const words = text.match(/[a-zA-Z]{4,}/g) || [];
    if (!categoryPatterns[category]) categoryPatterns[category] = {};
    for (const w of words) {
      categoryPatterns[category][w] = (categoryPatterns[category][w] || 0) + 1;
    }
  }

  const newRules: Array<[RegExp, string]> = [];
  for (const [category, wordsMap] of Object.entries(categoryPatterns)) {
    const topWords = Object.entries(wordsMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([w]) => w)
      .join("|");
    if (topWords) newRules.push([new RegExp(topWords, "i"), category]);
  }

  console.log(
    "🧠 Training data analyzed. Found categories:",
    Object.keys(categoryPatterns),
  );
  return newRules.length > 0 ? newRules : DEFAULT_RULES;
}
