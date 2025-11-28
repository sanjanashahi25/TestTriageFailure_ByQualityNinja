# 🧠 Intelligent Triage Failure Solution

A complete, end-to-end **AI-powered triage automation system** that analyzes, classifies, and reports on test failures.  
It uses machine learning models to interpret JSONL-based test results, automatically categorizes failure causes, correlates them with historical Jira tickets, and provides detailed triage reports with one-click automation for Slack and Email notifications.

---

## 🚀 Overview

Manual triage of test failures is slow, repetitive, and error-prone.  
**Triage Failure Solution** leverages data-driven intelligence to:

- Parse and analyze large-scale **JSONL test result logs**
- **Classify** failures using training data and learned patterns
- Provide **reasoning** behind every classification
- Generate **auto-filled JSONL outputs** for test results
- Create **triage dashboards and reports**
- Correlate failures with **historical Jira defects**
- Notify teams via **Slack, Email**, or trigger **one-click automation**

---

## ✨ Key Features

| Feature                          | Description                                                                          |
| -------------------------------- | ------------------------------------------------------------------------------------ |
| 🧠 **Failure Classification**    | Uses ML/NLP models trained on JSONL data to categorize new failures                  |
| 🔍 **Reasoning Engine**          | Generates natural-language explanations for each classification                      |
| 📊 **JSONL Output Updater**      | Writes predictions, reasoning, and linked defects back into the test JSONL           |
| 📈 **Triage Dashboard**          | Summarizes classifications, trends, and recurring issues visually                    |
| 🔗 **Jira Correlation**          | Matches new failures to historical Jira tickets for faster root cause identification |
| 📬 **Slack & Email Integration** | Sends alerts, reports, and triage summaries automatically                            |
| ⚙️ **One-Click Automation**      | Supports quick actions like ticket creation or rerun triggers from dashboard         |
| 🔒 **Data-Driven Reliability**   | Continuously learns from new failure data to improve accuracy                        |

---

## 🧱 System Architecture

test-triage-failure-solution/
├── allure-report/ # Generated HTML reports
├── allure-results/ # Raw Playwright test result data
├── node_modules/ # Project dependencies
├── reports/ # Custom reports or summaries
├── src/
│ ├── data/ # Configuration and data files
│ ├── emailNotifier.ts # Handles email notifications
│ ├── emailTemplate.ts # Email message templates
│ ├── notifyDashboard.ts # Pushes data to dashboards
│ ├── server.ts # Main entry point for notification service
│ ├── slackNotifier.ts # Sends Slack alerts
│ ├── teamEmails.ts # Maps failures to responsible teams
│ └── utils/ # Helper functions and utilities
├── test-results/ # Stores test run outputs
├── tests/ # Playwright test scripts
├── .env # Environment configuration file
├── package.json # Node.js configuration
├── playwright.config.ts # Playwright configuration
├── tsconfig.json # TypeScript configuration
└── README.md

## Reporting & Execution Commands

Run Playwright Tests:
npx playwright test --reporter=line,allure-playwright

Generate Allure Report:
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report

Run Triage Analysis (Classification + Reasoning):
npm run triage

Generate Triage Dashboard:
npm run report

Correlate Failures with Jira Defects:
npm run correlate

Send Slack Notifications:
npm run notify:slack

Send Email Summary:
npm run notify:email

One-Click End-to-End Automation:
npm run triage:auto
