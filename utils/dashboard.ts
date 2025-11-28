export function generateDashboard(records: any[]) {
  const total = records.length;
  const byCategory: Record<string, number> = {};
  const byModule: Record<string, number> = {};
  for (const r of records) {
    byCategory[r.category || "Other"] =
      (byCategory[r.category || "Other"] || 0) + 1;
    byModule[r.module || "Unknown"] =
      (byModule[r.module || "Unknown"] || 0) + 1;
  }
  return { total, byCategory, byModule };
}

export function printCorrelationSummary(records: any[]) {
  const correlatedCount = records.filter((r) => r.has_historical_match).length;
  const percent = ((correlatedCount / records.length) * 100).toFixed(1);
  console.log("📊 Correlated Defects Summary:");
  console.log(
    `   Total Correlated: ${correlatedCount} / ${records.length} (${percent}%)`,
  );
}
