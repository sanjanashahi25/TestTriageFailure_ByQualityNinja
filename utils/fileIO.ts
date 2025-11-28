import * as fs from "fs";
import * as readline from "readline";
import path from "path";

export async function readJsonl(filepath: string): Promise<any[]> {
  const lines: any[] = [];
  const fileStream = fs.createReadStream(filepath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });
  for await (const line of rl) {
    if (line.trim()) {
      try {
        lines.push(JSON.parse(line));
      } catch {

      }
    }
  }
  return lines;
}

export async function writeJsonl(records: any[], filepath: string) {
  fs.mkdirSync(path.dirname(filepath), { recursive: true });
  const stream = fs.createWriteStream(filepath, { encoding: "utf-8" });
  for (const r of records) stream.write(JSON.stringify(r) + "\n");
  stream.end();
}
