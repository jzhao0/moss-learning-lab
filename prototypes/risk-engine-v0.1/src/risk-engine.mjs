const RISK_RANK = {
  LOW: 0,
  MODERATE: 1,
  ELEVATED: 2,
  HIGH: 3,
};

const KNOWN_LEVELS = Object.keys(RISK_RANK);

function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

function pointsToLevel(points) {
  if (points <= 0) return "LOW";
  if (points <= 2) return "MODERATE";
  if (points <= 3) return "ELEVATED";
  return "HIGH";
}

function highestKnownLevel(levels) {
  return levels
    .filter((level) => KNOWN_LEVELS.includes(level))
    .sort((a, b) => RISK_RANK[b] - RISK_RANK[a])[0] ?? "LOW";
}

function addMissing(missingData, field) {
  if (!missingData.includes(field)) {
    missingData.push(field);
  }
}

function analyzeProtocol(protocol, missingData) {
  let points = 0;
  const reasons = [];
  let knownFields = 0;

  if (protocol.auditStatus === "audited") {
    knownFields += 1;
    reasons.push("Protocol audit status is recorded as audited.");
  } else if (protocol.auditStatus === "unaudited") {
    knownFields += 1;
    points += 3;
    reasons.push("Protocol is recorded as unaudited.");
  } else if (protocol.auditStatus === "unknown") {
    knownFields += 1;
    points += 1;
    reasons.push("Protocol audit status is unknown.");
  } else {
    addMissing(missingData, "protocol.auditStatus");
  }

  if (protocol.isOpenSource === true) {
    knownFields += 1;
    reasons.push("Protocol contracts are recorded as open source.");
  } else if (protocol.isOpenSource === false) {
    knownFields += 1;
    points += 2;
    reasons.push("Protocol contracts are recorded as closed source.");
  } else {
    addMissing(missingData, "protocol.isOpenSource");
  }

  if (protocol.adminRisk === "low") {
    knownFields += 1;
    reasons.push("Administrative-control risk is recorded as low.");
  } else if (protocol.adminRisk === "medium") {
    knownFields += 1;
    points += 1;
    reasons.push("Administrative-control risk is recorded as medium.");
  } else if (protocol.adminRisk === "high") {
    knownFields += 1;
    points += 3;
    reasons.push("Administrative-control risk is recorded as high.");
  } else if (protocol.adminRisk === "unknown") {
    knownFields += 1;
    points += 1;
    reasons.push("Administrative-control risk is unknown.");
  } else {
    addMissing(missingData, "protocol.adminRisk");
  }

  return {
    level: knownFields === 0 ? "UNKNOWN" : pointsToLevel(points),
    points,
    reasons,
  };
}

function analyzeMarket(market, missingData) {
  let points = 0;
  const reasons = [];
  let unknown = false;

  if (!isFiniteNumber(market.priceImpactBps)) {
    addMissing(missingData, "market.priceImpactBps");
    unknown = true;
  } else if (market.priceImpactBps <= 50) {
    reasons.push(`Price impact is ${market.priceImpactBps} bps.`);
  } else if (market.priceImpactBps <= 200) {
    points += 1;
    reasons.push(`Price impact is moderate at ${market.priceImpactBps} bps.`);
  } else if (market.priceImpactBps <= 500) {
    points += 2;
    reasons.push(`Price impact is elevated at ${market.priceImpactBps} bps.`);
  } else {
    points += 4;
    reasons.push(`Price impact is high at ${market.priceImpactBps} bps.`);
  }

  if (!isFiniteNumber(market.slippageBps)) {
    addMissing(missingData, "market.slippageBps");
    unknown = true;
  } else if (market.slippageBps <= 50) {
    reasons.push(`Configured slippage is ${market.slippageBps} bps.`);
  } else if (market.slippageBps <= 100) {
    points += 1;
    reasons.push(`Configured slippage is moderate at ${market.slippageBps} bps.`);
  } else if (market.slippageBps <= 300) {
    points += 2;
    reasons.push(`Configured slippage is elevated at ${market.slippageBps} bps.`);
  } else {
    points += 4;
    reasons.push(`Configured slippage is high at ${market.slippageBps} bps.`);
  }

  return {
    level: unknown ? "UNKNOWN" : pointsToLevel(points),
    points,
    reasons,
  };
}

function analyzeTransaction(transaction, missingData) {
  let points = 0;
  const reasons = [];

  if (!isFiniteNumber(transaction.sizeToLiquidityBps)) {
    addMissing(missingData, "transaction.sizeToLiquidityBps");

    return {
      level: "UNKNOWN",
      points,
      reasons: [
        "Transaction-size-to-liquidity ratio is unavailable.",
      ],
    };
  }

  const ratio = transaction.sizeToLiquidityBps;

  if (ratio <= 10) {
    reasons.push(`Trade size is ${ratio} bps of available liquidity.`);
  } else if (ratio <= 50) {
    points += 1;
    reasons.push(`Trade size is moderate at ${ratio} bps of liquidity.`);
  } else if (ratio <= 150) {
    points += 2;
    reasons.push(`Trade size is elevated at ${ratio} bps of liquidity.`);
  } else {
    points += 4;
    reasons.push(`Trade size is high at ${ratio} bps of liquidity.`);
  }

  return {
    level: pointsToLevel(points),
    points,
    reasons,
  };
}

function analyzeSimulation(simulation, missingData) {
  let points = 0;
  let hardStop = false;
  const reasons = [];

  if (typeof simulation.success !== "boolean") {
    addMissing(missingData, "simulation.success");

    return {
      level: "UNKNOWN",
      points,
      hardStop,
      reasons: ["Simulation success status is unavailable."],
    };
  }

  if (!simulation.success) {
    hardStop = true;
    points += 6;
    reasons.push("Simulation failed.");
  } else {
    reasons.push("Simulation completed successfully.");
  }

  const warnings = Array.isArray(simulation.warnings)
    ? simulation.warnings
    : [];

  for (const warning of warnings) {
    const severity = String(warning?.severity ?? "unknown").toLowerCase();
    const message = String(warning?.message ?? "Unspecified warning");

    if (severity === "high" || severity === "critical") {
      hardStop = true;
      points += 5;
      reasons.push(`High-severity warning: ${message}`);
    } else if (severity === "medium") {
      points += 2;
      reasons.push(`Medium-severity warning: ${message}`);
    } else if (severity === "low") {
      points += 1;
      reasons.push(`Low-severity warning: ${message}`);
    } else {
      points += 1;
      reasons.push(`Unclassified warning: ${message}`);
    }
  }

  return {
    level: hardStop ? "HIGH" : pointsToLevel(points),
    points,
    hardStop,
    reasons,
  };
}

export function analyzeRisk(input) {
  if (input === null || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("Risk input must be a JSON object.");
  }

  const missingData = [];

  const protocol = analyzeProtocol(input.protocol ?? {}, missingData);
  const market = analyzeMarket(input.market ?? {}, missingData);
  const transaction = analyzeTransaction(
    input.transaction ?? {},
    missingData,
  );
  const simulation = analyzeSimulation(
    input.simulation ?? {},
    missingData,
  );

  const dimensions = {
    protocol,
    market,
    transaction,
    simulation,
  };

  const dimensionLevels = Object.values(dimensions).map(
    (dimension) => dimension.level,
  );

  const highestKnown = highestKnownLevel(dimensionLevels);
  const hasUnknown = dimensionLevels.includes("UNKNOWN");
  const hardStop = simulation.hardStop;

  let overallRisk;

  if (hardStop) {
    overallRisk = "HIGH";
  } else if (
    highestKnown === "HIGH" ||
    highestKnown === "ELEVATED"
  ) {
    overallRisk = highestKnown;
  } else if (hasUnknown) {
    overallRisk = "UNKNOWN";
  } else {
    overallRisk = highestKnown;
  }

  const recommendation = hardStop
    ? "STOP"
    : overallRisk === "UNKNOWN"
      ? "INSUFFICIENT_DATA"
      : overallRisk === "ELEVATED" || overallRisk === "HIGH"
        ? "REVIEW_REQUIRED"
        : "REVIEW_AND_CONFIRM";

  return {
    engineVersion: "0.1.0",
    project: "Monad pre-transaction risk assistant",
    protocol: input.protocol?.name ?? "Unknown protocol",
    action: input.transaction?.action ?? "Unknown action",
    sourceMode: input.meta?.sourceMode ?? "unspecified",
    overallRisk,
    hardStop,
    recommendation,
    dataStatus: missingData.length === 0 ? "COMPLETE" : "INCOMPLETE",
    missingData,
    dimensions,
    disclaimer:
      "Prototype risk output for testing only; not investment advice.",
  };
}
