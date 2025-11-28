import dotenv from "dotenv";
import { SlackNotifier } from "./slackNotifier";
import { EmailNotifier } from "./emailNotifier";

dotenv.config();

export async function notifyDashboardSummary(summary: any) {
  console.log("🔹 Preparing Slack + Email message...");

  const text = `
📊 *Triage Summary*
Total Failures: ${summary.total}

*By Category:*
${Object.entries(summary.byCategory)
      .map(([k, v]) => `• ${k}: ${v}`)
      .join("\n")}

*By Module:*
${Object.entries(summary.byModule)
      .map(([k, v]) => `• ${k}: ${v}`)
      .join("\n")}
`;

  const slack = new SlackNotifier();
  const email = new EmailNotifier();

  console.log("📤 Sending Slack...");
  await slack.sendSummary(summary);

  console.log("📤 Sending Email...");
  await email.sendSummary(summary);

  console.log("✅ Notification process completed!");
}
