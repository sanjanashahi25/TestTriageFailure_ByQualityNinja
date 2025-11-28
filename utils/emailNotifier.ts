import nodemailer from "nodemailer";
import { TEAM_EMAILS } from "./teamEmails";


export class EmailNotifier {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendSummary(summary: any) {
    const mailOptions = {
      from: `"Triage Bot" <${process.env.SMTP_USER}>`,
      to: TEAM_EMAILS.join(","),   
      subject: "Automated Triage Summary",
      html: `
        <h2>Triage Summary</h2>
        <p><b>Total:</b> ${summary.total}</p>
        <p><b>By Category:</b> <pre>${JSON.stringify(summary.byCategory, null, 2)}</pre></p>
        <p><b>By Module:</b> <pre>${JSON.stringify(summary.byModule, null, 2)}</pre></p>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log("✅ Email notification sent!");
    } catch (err) {
      console.error("❌ Email send failed:", err);
    }
  }
}
