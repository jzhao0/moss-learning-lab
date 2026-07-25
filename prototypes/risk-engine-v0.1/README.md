# Moss Risk Engine CLI Prototype v0.1

## Purpose

This is an initial, runnable prototype for a Monad pre-transaction risk assistant.

It validates the core decision-layer flow:

~~~text
Protocol, transaction, market, and simulation input
        ↓
Explainable risk rules
        ↓
Dimension-level risk results
        ↓
Overall risk and hard-stop decision
~~~

The prototype does not sign or send transactions.

## What is currently implemented

- structured JSON input;
- Protocol Risk rules;
- Market Risk rules;
- Transaction Risk rules;
- Simulation Risk rules;
- hard-stop behavior for failed simulations and severe warnings;
- missing-data handling;
- explainable reasons;
- human-readable CLI output;
- structured JSON output;
- four automated tests;
- four demonstration scenarios.

## How to run

From this directory:

~~~text
npm test
npm run demo
npm run demo:all
~~~

No npm dependencies or installation step are required.

## Real implementation

The following parts are real and executable:

- Risk Engine data structure;
- deterministic risk rules;
- hard-stop conditions;
- missing-data behavior;
- explanation generation;
- CLI;
- test cases;
- demo output.

## Mock implementation

The following inputs are currently Mock:

- Moss Simulation response;
- Kuru transaction data;
- market price impact;
- configured slippage;
- transaction-size-to-liquidity ratio;
- protocol research fields.

These inputs will be replaced with validated Moss, protocol, backend, and research data after the team freezes the Mini Demo scope.

## Safety boundary

The prototype:

- does not request a private key;
- does not request a seed phrase;
- does not sign transactions;
- does not broadcast transactions;
- does not use real funds;
- does not provide investment advice.

## Known issues

1. Moss is not yet connected to the CLI.
2. Kuru remains a candidate protocol until the team confirms the scope.
3. Input thresholds are prototype rules and require team review.
4. No frontend or wallet connection is included.
5. Real market and protocol data are not yet connected.
6. The current output is intended for technical validation and user testing.

## Next development step

After the team meeting:

1. confirm the real protocol and transaction action;
2. run a Moss technical Spike;
3. map real Moss output into the current input schema;
4. review thresholds with Research and Product members;
5. expose the report through a backend API;
6. connect the result to the frontend Demo.
