import fs from "fs";
import path from "path";


export function correlateWithHistoricalDefects(record, historicalPath) {
  try {
    const historical = readJsonlSync(historicalPath);


    const matches = historical.filter((h) => {
      const msg1 = (record.error_message || "").toLowerCase();
      const msg2 = (h.error_message || "").toLowerCase();


      const keywords = [
        "timeout",
        "auth",
        "config",
        "data",
        "gateway",
        "assertion",
        "dependency",
        "freshness",
        "integrity",
      ];
      const hasKeywordMatch = keywords.some(
        (k) => msg1.includes(k) && msg2.includes(k),
      );
      const partialMatch = msg1.includes(msg2) || msg2.includes(msg1);

      return hasKeywordMatch || partialMatch;
    });

    return {
      ...record,
      related_defects: matches.slice(0, 3),
      has_historical_match: matches.length > 0,
    };
  } catch (err) {
    console.error("❌ Error correlating defects:", err);
    return { ...record, related_defects: [], has_historical_match: false };
  }
}


function readJsonlSync(path) {
  const lines = fs.readFileSync(path, "utf-8").trim().split("\n");
  return lines.map((line) => JSON.parse(line));
}
