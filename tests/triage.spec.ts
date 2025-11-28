import { test, expect } from "@playwright/test";
import { runTriagePipeline } from "../utils/triagePipeline";
import { SlackNotifier } from "../utils/slackNotifier";
import { EmailNotifier } from "../utils/emailNotifier";

test("🧩 End-to-End Triage with One-Click Automation", async () => {
  console.log("🚀 Starting Unified Triage + One-Click Flow...\n");

  const trainingDataPath = "./src/data/training_data.jsonl";
  const testFailuresPath = "./src/data/test_failures.jsonl";

  const enriched = await runTriagePipeline(trainingDataPath, testFailuresPath);
  expect(enriched).toBeTruthy();

  // ---- SAFER SUMMARY OBJECT WITH TYPES ----
  const summary: {
    total: number;
    byCategory: Record<string, number>;
    byModule: Record<string, number>;
  } = {
    total: enriched.length,
    byCategory: {},
    byModule: {},
  };

  // ---- ERROR-PROOF COUNTING ----
  for (const r of enriched) {
    const cat = r.category ?? "Unknown";
    const mod = r.module ?? "Unknown";

    summary.byCategory[cat] = (summary.byCategory[cat] || 0) + 1;
    summary.byModule[mod] = (summary.byModule[mod] || 0) + 1;
  }

  // ---- SEPARATE NOTIFIERS ----
  const slackNotifier = new SlackNotifier();
  const emailNotifier = new EmailNotifier();

  console.log("📣 Sending Slack Notification...");
  await slackNotifier.sendSummary(summary);

  console.log("📧 Sending Email Notification...");
  await emailNotifier.sendSummary(summary);

  console.log("\n🌈 Unified triage + automation flow completed successfully!\n");
});
