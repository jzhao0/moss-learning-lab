# AGENTS.md — 轻量学习实验

- 本仓库是学习记录与小型实验，不需要引入生产级治理框架。
- 简单文字、样式、按钮、旋钮改动：直接修改、查看结果、结束；不新增 CI、探针、冒烟套件、夹具或交接文档。
- 涉及合约、钱包或链上交互时，保留私钥安全与测试网/真实资产的权限边界；不因学习实验自动授权资金操作。
- 优先复用现有 Moss/Monad 工具，只验证本次真正修改的行为。

## Parallel development and CI discipline

- Feature development can proceed alongside independent code/performance review. Before incorporating a fix, inspect current branch/HEAD, local modifications and open PRs; a remote commit or Draft PR is not automatically present in a local checkout. Preserve other work: no unrequested reset, force-push, overwrite or automatic merge.
- Prefer focused local tests and run GitHub-hosted Actions only when meaningful for the change and current billing/runner conditions. A skipped or unrun workflow is never PASS; temporary manual CI is not a permanent ban.
- Keep this public repository's own licensing, privacy, security, publication and product requirements authoritative. Never import private cross-repository audit files or private user data into this repository. Do not add an orchestration or CI framework for routine changes.
