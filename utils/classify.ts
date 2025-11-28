import { DEFAULT_RULES } from "./training";

function ruleConfidence(label: string) {
  return ["Authentication Failure", "Database", "Timeout"].includes(label)
    ? 0.95
    : 0.8;
}

export function classifyFailure(record: any) {
  const msg = [
    record.error_message || "",
    record.logs || "",
    record.stack_trace || "",
    record.status || "",
  ].join(" ");

  for (const [re, label] of DEFAULT_RULES) {
    if (re.test(msg)) {
      return {
        ...record,
        category: label,
        confidence: ruleConfidence(label),
        reasoning: `Classified as ${label} via ${re}`,
      };
    }
  }

  if (/assert/i.test(msg))
    return { ...record, category: "Assertion Failure", confidence: 0.6 };
  if (/timeout/i.test(msg))
    return { ...record, category: "Timeout", confidence: 0.6 };
  return { ...record, category: "Other", confidence: 0.4 };
}
