import axios from "axios";

export class SlackNotifier {
  private token: string;
  private channel: string;

  constructor() {
    this.token = process.env.SLACK_TOKEN || "";
    this.channel = process.env.CHANNEL_ID || "";

    if (!this.token) console.error("❌ SLACK_TOKEN missing in .env");
    if (!this.channel) console.error("❌ CHANNEL_ID missing in .env");
  }

  async sendSummary(summary: any) {
    try {
      const text = `📣 *Triage Summary*\n
*Total*: ${summary.total}
*By Category*: ${JSON.stringify(summary.byCategory, null, 2)}
*By Module*: ${JSON.stringify(summary.byModule, null, 2)}
      `;

      await axios.post(
        "https://slack.com/api/chat.postMessage",
        {
          channel: this.channel,
          text,
        },
        {
          headers: {
            Authorization: `Bearer ${this.token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("✅ Slack notification sent!");
    } catch (err) {
      console.error("❌ Slack send failed:", err);
    }
  }
}
