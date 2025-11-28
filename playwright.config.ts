import { defineConfig } from "@playwright/test";
require("dotenv").config();


export default defineConfig({
  testMatch: ["tests/triage.spec.ts"],
  reporter: [["list"], ["allure-playwright"]],
  use: {
    trace: "on-first-retry",
  },
});
