import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { analyzeRisk } from "../src/risk-engine.mjs";

async function loadScenario(name) {
  const url = new URL(`../scenarios/${name}.json`, import.meta.url);
  const raw = await readFile(url, "utf8");
  return JSON.parse(raw);
}

test("low-risk scenario remains LOW", async () => {
  const report = analyzeRisk(await loadScenario("low"));

  assert.equal(report.overallRisk, "LOW");
  assert.equal(report.hardStop, false);
  assert.equal(report.dataStatus, "COMPLETE");
});

test("moderate scenario produces MODERATE risk", async () => {
  const report = analyzeRisk(await loadScenario("moderate"));

  assert.equal(report.overallRisk, "MODERATE");
  assert.equal(report.hardStop, false);
  assert.equal(report.dataStatus, "COMPLETE");
});

test("failed simulation triggers HIGH risk and hard stop", async () => {
  const report = analyzeRisk(await loadScenario("stop"));

  assert.equal(report.overallRisk, "HIGH");
  assert.equal(report.hardStop, true);
  assert.equal(report.recommendation, "STOP");
  assert.equal(report.dimensions.transaction.level, "HIGH");
});

test("missing critical market data does not become LOW", async () => {
  const report = analyzeRisk(await loadScenario("missing-data"));

  assert.equal(report.overallRisk, "UNKNOWN");
  assert.equal(report.dataStatus, "INCOMPLETE");
  assert.ok(report.missingData.includes("market.priceImpactBps"));
});
