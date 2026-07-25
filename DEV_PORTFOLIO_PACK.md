# Jie — Moss Dev Portfolio Pack

## 1. Overview

I am a Financial Engineering student exploring the intersection of on-chain finance, risk analysis, AI-assisted development, and Web3 infrastructure.

During Monad Builder Camp Week 2, I progressed through four development stages:

1. running an official Moss transaction construction and simulation flow;
2. improving Moss contributor documentation;
3. developing a new query-only Protocol Adapter;
4. preparing to apply Moss to a Week 3 transaction-risk project.

This Portfolio Pack explains:

- what I planned to learn and build;
- what I actually completed;
- what evidence supports the work;
- what development role I can continue to undertake in Week 3.

---

## 2. Dev Plan

### Goal

Understand how Moss:

- represents protocol operations;
- constructs unsigned transactions;
- performs transaction simulation;
- exposes typed protocol methods;
- integrates new protocols through Adapters.

### Development path

~~~text
Understand Moss architecture
        ↓
Run an official example
        ↓
Verify unsigned transaction construction and simulation
        ↓
Make a focused documentation contribution
        ↓
Develop a complete Protocol Adapter
        ↓
Apply Moss to a transaction risk-analysis project
~~~

### Safety constraints

Throughout the work:

- no private key or seed phrase was used;
- no API key was committed;
- no real-fund transaction was submitted;
- transaction work was limited to queries, unsigned construction, simulation, and controlled testing;
- generated results were manually checked before being recorded as evidence, and controlled testing;
- generated results were manually checked before being recorded as evidence.

---

## 3. Project A — Moss Prototype Evidence

### Objective

Validate that I could run a real Moss workflow instead of only reading repository documentation.

### What I completed

I ran the official simple-flow WMON wrap path and verified that:

- Moss could load the required Protocol method;
- an unsigned transaction could be constructed;
- the transaction could be simulated;
- the flow completed without signing or broadcasting a transaction.

### Result

- Status: Completed
- Evidence commit: `53e1d00`
- Operation: WMON wrap
- Execution boundary: construct and simulate only
- Signing: Not performed
- Broadcasting: Not performed

### What I learned

This prototype clarified the separation between:

- protocol method discovery;
- typed parameters;
- unsigned transaction construction;
- simulation;
- signing;
- broadcasting.

It also established the technical base for using Moss as a simulation layer in a transaction risk-analysis product.

### Evidence

- Repository: `https://github.com/jzhao0/moss-learning-lab`
- Commit: `https://github.com/jzhao0/moss-learning-lab/commit/53e1d00`
- Execution evidence: preserved in the repository and terminal validation records

---

## 4. Project B — First Moss Documentation Contribution

### Objective

Make a small but real contribution to the upstream Moss repository and learn the complete open-source Pull Request workflow.

### Contribution

I added toolchain checks to the getting-started documentation so that new contributors can verify their local environment before continuing with setup.

### Pull Request

- PR: https://github.com/nishuzumi/moss/pull/133
- Title: `docs: add toolchain checks to getting started`
- Branch: `docs/getting-started-toolchain-checks`
- Commit: `dc0094a`
- Current status at publication: Open

### Development value

This contribution helped me practise:

- inspecting an unfamiliar monorepo;
- identifying a focused documentation issue;
- limiting the scope of a change;
- following the repository contribution workflow;
- creating a dedicated branch and commit;
- writing an upstream Pull Request description;
- distinguishing “PR submitted” from “PR merged”.

---

## 5. Project C — Nad.fun Lens Query Adapter

### Objective

Develop a complete Moss Protocol Adapter instead of modifying only documentation or example code.

### Pull Request

- PR: https://github.com/nishuzumi/moss/pull/134
- Title: `feat(protocols): add Nad.fun Lens query adapter`
- Commit: `20cd0b63a9694ed4171c0767285c2cfd8a840e12`
- Current status at publication: Open

### Implemented query methods

#### `quoteBuy`

Returns the router selected by Nad.fun Lens and the estimated token output for an exact MON input.

#### `quoteSell`

Returns the router selected by Nad.fun Lens and the estimated MON output for an exact token input.

#### `tokenStatus`

Returns:

- graduation status;
- lock status;
- bonding-curve progress.

### Technical scope

The first version is intentionally query-only.

It does not:

- approve tokens;
- sign transactions;
- send transactions;
- execute a buy or sell;
- use private keys;
- use real funds.

### ABI provenance

The Adapter uses the complete official Nad.fun `ILens.json` artifact.

The implementation includes:

- a pinned upstream Git commit;
- a SHA-256 digest;
- a verbatim source artifact;
- machine-readable provenance;
- deterministic TypeScript ABI generation;
- an upstream ABI update script;
- an independent Monadscan ABI cross-check test;
- direct-deployment and bytecode verification.

### Validation completed

- Adapter offline tests: 7 passed
- Live Monad mainnet test: passed
- MCP Server tests: 11 passed
- Package typecheck: passed
- Package build: passed
- Repository build: passed
- Repository typecheck: passed
- Repository lint: passed
- Repository offline tests: passed
- ABI deterministic regeneration: passed
- Secret hygiene scan: passed

### Live-query verification

The live Monad mainnet test verified:

- Monad chain ID 143;
- deployed Lens bytecode;
- deployed sample-token bytecode;
- a real `quoteBuy` read;
- a real `quoteSell` read;
- a real `tokenStatus` read;
- deployed bytecode at the Lens-selected router.

### Known pending check

The local keyed Monadscan Explorer cross-check was not executed because `MONADSCAN_API_KEY` was not stored in the terminal environment.

The test is included and intentionally reports the missing-key condition rather than silently recording a pass.

### Evidence

- Pull Request: https://github.com/nishuzumi/moss/pull/134
- Commit: https://github.com/jzhao0/moss/commit/20cd0b63a9694ed4171c0767285c2cfd8a840e12
- Source package: https://github.com/jzhao0/moss/tree/feat/nadfun-lens-adapter/packages/protocols/nadfun
- Package README: https://github.com/jzhao0/moss/blob/feat/nadfun-lens-adapter/packages/protocols/nadfun/README.md

---

## 6. Code, Demo, and README Index

| Item | Type | Link |
|---|---|---|
| Moss learning lab | Repository | `https://github.com/jzhao0/moss-learning-lab` |
| Prototype Evidence | Commit | `https://github.com/jzhao0/moss-learning-lab/commit/53e1d00` |
| First Moss documentation contribution | Pull Request | https://github.com/nishuzumi/moss/pull/133 |
| Nad.fun Lens Adapter | Pull Request | https://github.com/nishuzumi/moss/pull/134 |
| Nad.fun source package | Code | https://github.com/jzhao0/moss/tree/feat/nadfun-lens-adapter/packages/protocols/nadfun |
| Nad.fun Adapter README | README | https://github.com/jzhao0/moss/blob/feat/nadfun-lens-adapter/packages/protocols/nadfun/README.md |

---

## 7. Running Evidence

### Moss prototype

The prototype evidence demonstrates:

- loading the official Moss flow;
- successful unsigned transaction construction;
- successful simulation;
- no signing;
- no transaction broadcasting.

Evidence is linked through the repository and commit listed above.

### Nad.fun Adapter

The preserved validation evidence demonstrates:

- all seven Adapter offline tests passing;
- a successful live Monad mainnet query test;
- all eleven MCP Server tests passing;
- package and repository build validation;
- PR #134 created in the official Moss repository.

---

## 8. AI Collaboration Log

### How AI assisted

AI was used to help with:

- breaking the work into auditable development stages;
- understanding the Moss repository structure and Adapter patterns;
- drafting initial implementation scaffolding;
- designing TypeScript and runtime tests;
- interpreting compiler, Vitest, and Biome failures;
- checking ABI provenance requirements;
- drafting documentation and Pull Request descriptions;
- maintaining a checklist of required evidence.

### What I completed and verified myself

I personally:

- selected the development scope;
- opened and inspected the repository;
- ran installation, build, test, lint, simulation, Git, and GitHub commands;
- checked the output after each stage;
- reviewed the Adapter methods and safety boundary;
- verified the ABI source commit and SHA-256;
- confirmed the live Monad mainnet results;
- created the commits and Pull Requests;
- ensured that no private key, seed phrase, API key, or real funds were used.

### Human-review principle

AI output was treated as a draft or hypothesis, not as proof.

A result was recorded as completed only after:

- the relevant command ran successfully;
- the output was inspected;
- the repository state was checked;
- the evidence was preserved.

---

## 9. Current Status and Limitations

1. Moss PR #133 status at publication: Open.
2. Nad.fun Adapter PR #134 status at publication: Open.
3. The local Monadscan keyed ABI cross-check remains pending because no API key is stored locally.
4. The Nad.fun Adapter is query-only and does not execute transactions.
5. The Prototype Evidence demonstrates one controlled Moss flow rather than a complete end-user application.
6. Additional screenshots can be attached to the course submission where required.
7. The Week 3 team has not yet frozen its final Risk Engine schema or Demo scope.

---

## 10. Week 3 Development Role

### Role

**Risk Engine / Moss**

### Work I can continue to own

#### Risk Data Schema

Define the structured input passed into the Risk Engine:

~~~json
{
  "protocol": {},
  "transaction": {},
  "market": {},
  "simulation": {}
}
~~~

#### Risk Rules

Convert research findings and simulation results into:

- thresholds;
- hard-stop conditions;
- risk levels;
- explanation messages;
- missing-data handling.

#### Moss Integration Contract

Confirm:

- the Moss action and input parameters;
- unsigned transaction construction;
- simulation output fields;
- which simulation fields are consumed by the Risk Engine;
- the JSON contract passed to the backend and frontend.

#### Testing and Evidence

Prepare and preserve:

- successful simulation cases;
- failed simulation cases;
- warning cases;
- different transaction-size cases;
- test logs;
- screenshots;
- commits;
- Pull Requests.

### Collaboration boundary

~~~text
Research members
→ provide protocol facts, data sources, and risk assumptions

Jie
→ convert these inputs into a Risk Engine schema,
  executable rules, Moss integration requirements,
  and test cases

Backend
→ expose the stable Moss and Risk Engine output through an API

Frontend
→ present the risk report and Demo flow
~~~

I do not assume sole responsibility for:

- the full backend;
- the frontend;
- wallet integration;
- deployment;
- all protocol research;
- the complete Demo or Pitch.

---

## 11. Current Summary

### What I wanted to do

Move from basic Monad contract interaction toward meaningful open-source and protocol-infrastructure development with Moss.

### What I actually completed

- ran an official Moss construction and simulation flow;
- created Prototype Evidence;
- submitted my first Moss documentation PR;
- developed and submitted a complete Nad.fun Query Adapter;
- added tests, live mainnet verification, ABI provenance, MCP integration, and documentation.

### What I can continue to do in Week 3

Act as the team’s Risk Engine / Moss developer by:

- defining data structures;
- implementing explainable risk rules;
- validating Moss simulation inputs and outputs;
- preparing technical tests and evidence.

---

## 12. Submission Information

- Builder: Jie
- GitHub: https://github.com/jzhao0
- Portfolio repository: `https://github.com/jzhao0/moss-learning-lab`
- Portfolio status: Ready for submission
- Week 3 role: Risk Engine / Moss
