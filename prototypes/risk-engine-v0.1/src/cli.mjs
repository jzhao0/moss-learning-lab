import { readFile } from "node:fs/promises";
import process from "node:process";
import { analyzeRisk } from "./risk-engine.mjs";

const inputPath = process.argv[2];

if (!inputPath) {
  console.error("Usage: node src/cli.mjs <scenario.json>");
  process.exit(1);
}

let input;

try {
  const raw = await readFile(inputPath, "utf8");
  input = JSON.parse(raw);
} catch (error) {
  console.error(`Failed to read scenario: ${error.message}`);
  process.exit(1);
}

let report;

try {
  report = analyzeRisk(input);
} catch (error) {
  console.error(`Risk analysis failed: ${error.message}`);
  process.exit(1);
}

console.log("Moss Risk Engine Prototype v0.1");
console.log("--------------------------------");
console.log(`Protocol: ${report.protocol}`);
console.log(`Action: ${report.action}`);
console.log(`Input mode: ${report.sourceMode}`);
console.log(`Overall risk: ${report.overallRisk}`);
console.log(`Hard stop: ${report.hardStop}`);
console.log(`Recommendation: ${report.recommendation}`);
console.log(`Data status: ${report.dataStatus}`);

if (report.missingData.length > 0) {
  console.log(`Missing data: ${report.missingData.join(", ")}`);
}

console.log("");
console.log("Dimension results:");

for (const [name, dimension] of Object.entries(report.dimensions)) {
  console.log(`- ${name}: ${dimension.level}`);

  for (const reason of dimension.reasons) {
    console.log(`  • ${reason}`);
  }
}

console.log("");
console.log("Structured JSON:");
console.log(JSON.stringify(report, null, 2));
