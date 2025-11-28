
import { readJsonl, writeJsonl } from "./fileIO";
import { trainRulesFromTrainingData } from "./training";
import { classifyFailure } from "./classify";
import { correlateWithHistoricalDefects } from "./correlate";
import { generateDashboard, printCorrelationSummary } from "./dashboard";

export async function runTriagePipeline(
  trainingPath: string,
  testPath: string,
) {
  console.log("🚀 Running full triage pipeline...");

  try {

    const training = await readJsonl(trainingPath);
    const tests = await readJsonl(testPath);

    if (!training?.length) {
      console.warn("⚠️ No training data found!");
    }
    if (!tests?.length) {
      console.warn("⚠️ No test failure data found!");
    }


    trainRulesFromTrainingData(training);
    const classified = tests.map(classifyFailure);


    const enriched = classified.map((r) =>
      correlateWithHistoricalDefects(r, "./src/data/historical_defects.jsonl"),
    );


    const outputPath = testPath.replace("test_failures", "triage_output");
    await writeJsonl(enriched, outputPath);
    console.log(`✅ Triage output written to: ${outputPath}`);


    printCorrelationSummary(enriched);
    const summary = generateDashboard(enriched);
    console.log("Triage Summary:", summary);

    return enriched;
  } catch (error) {
    console.error("❌ Triage pipeline failed:", error);
    throw error;
  }
}


export {
  readJsonl,
  writeJsonl,
  generateDashboard,
  correlateWithHistoricalDefects,
};
