import dotenv from "dotenv";
dotenv.config();

export const ENV = {
    SLACK_TOKEN: process.env.SLACK_TOKEN || "",
    CHANNEL_ID: process.env.CHANNEL_ID || "",
    SMTP_HOST: process.env.SMTP_HOST || "",
    SMTP_PORT: Number(process.env.SMTP_PORT) || 465,
    SMTP_USER: process.env.SMTP_USER || "",
    SMTP_PASS: process.env.SMTP_PASS || ""
};
