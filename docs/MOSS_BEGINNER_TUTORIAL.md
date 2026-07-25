# Moss 新手入门指南：从环境配置到跑通第一笔模拟交易

本教程面向第一次接触 Moss、Monad 或 AI Agent 链上交互的开发者。

完成本教程后，你将能够：

- Fork 并 Clone Moss 仓库；
- 配置官方仓库为 `upstream`；
- 安装项目依赖；
- 完成 Build、Typecheck、Lint 和离线测试；
- 运行官方 `simple-flow` 示例；
- 查看未签名交易的模拟结果；
- 理解 `discover → load → action → simulate`；
- 处理常见安装问题；
- 保存一份可以公开验证的实践证据。

Moss 官方仓库：

https://github.com/nishuzumi/moss

> 本教程根据我的真实运行过程整理。Moss 仍在持续开发，具体命令和支持范围应以官方仓库最新 README、`package.json` 和示例代码为准。

---

## 1. Moss 是什么

我对 Moss 的理解是：

> Moss 是连接 AI Agent 与 Monad 链上协议的一层标准化能力框架。

它把协议交互封装为 Agent 可以发现和调用的 Capability，并通过统一流程完成：

```text
discover → load → action → simulate
```

四个步骤分别代表：

- `discover`：发现可以使用的协议能力；
- `load`：读取能力的参数、说明和风险信息；
- `action`：构造未签名交易；
- `simulate`：在用户签名前模拟交易并解释结果。

Moss 不替用户保存私钥，也不负责签名和广播交易。

---

## 2. 本次实操环境

我实际跑通时使用：

```text
Node.js v24.14.0
pnpm 11.10.0
Git 2.54.0
```

先在终端检查环境：

```bash
node -v
pnpm -v
git --version
```

如果某个命令不存在，应先完成对应工具安装，再继续操作。

---

## 3. Fork Moss 仓库

打开 Moss 官方仓库：

https://github.com/nishuzumi/moss

点击 GitHub 页面右上角的 `Fork`，将仓库 Fork 到自己的 GitHub 账号。

Fork 的作用是：

- 保留一份个人仓库；
- 可以创建自己的分支；
- 可以提交修改；
- 后续可以向官方仓库发起 Pull Request。

---

## 4. Clone 自己的 Fork

将下面的用户名替换为自己的 GitHub 用户名：

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/moss.git
cd moss
```

例如，我的用户名是 `jzhao0`，对应命令为：

```bash
git clone https://github.com/jzhao0/moss.git
cd moss
```

检查当前远程仓库：

```bash
git remote -v
```

此时通常只有 `origin`，指向自己的 Fork。

---

## 5. 配置官方 upstream

将 Moss 官方仓库添加为 `upstream`：

```bash
git remote add upstream https://github.com/nishuzumi/moss.git
git remote -v
```

正常情况下会看到：

```text
origin    https://github.com/YOUR_GITHUB_USERNAME/moss.git
upstream  https://github.com/nishuzumi/moss.git
```

其中：

- `origin`：自己的 Fork；
- `upstream`：Moss 官方仓库。

以后获取官方更新时，可以运行：

```bash
git fetch upstream
```

---

## 6. 阅读项目配置

安装依赖前，先检查仓库结构和项目脚本：

```bash
ls
cat package.json
```

重点关注：

- `packageManager`；
- `engines`；
- `scripts`；
- Workspace 结构；
- README 中的环境要求。

这一步可以避免直接运行错误的包管理器或错误的脚本。

---

## 7. 安装依赖

优先根据锁文件安装：

```bash
pnpm install --frozen-lockfile
```

`--frozen-lockfile` 会要求实际安装结果与仓库中的锁文件一致，适合复现官方项目环境。

安装成功后，终端会返回正常命令提示符。

---

## 8. 依赖下载超时的处理

我第一次安装时遇到过依赖请求超时。主要表现为安装长时间没有完成，或者出现网络请求失败。

可以降低并发，并增加重试次数和超时时间：

```bash
pnpm config set network-concurrency 4
pnpm config set fetch-retries 5
pnpm config set fetch-retry-mintimeout 20000
pnpm config set fetch-retry-maxtimeout 120000
pnpm config set fetch-timeout 120000
```

然后重新执行：

```bash
pnpm install --frozen-lockfile
```

遇到失败时，建议保存：

- 完整错误日志；
- 使用的命令；
- Node 和 pnpm 版本；
- 修复方法；
- 重新运行后的结果。

不要只根据第一次网络超时，就判断项目代码无法运行。

---

## 9. 完成基础验证

依赖安装完成后，先验证官方项目本身是否正常，不要立即修改代码。

### 9.1 Build

```bash
pnpm build
```

Build 用于确认 Workspace 中各个 Package 能否正常构建。

### 9.2 Typecheck

```bash
pnpm typecheck
```

Typecheck 用于发现 TypeScript 类型问题。

### 9.3 Lint

```bash
pnpm lint
```

Lint 用于检查代码规范和静态问题。

### 9.4 Offline Tests

```bash
pnpm test:offline
```

离线测试不需要签名或发送真实交易，适合第一次验证环境。

建议按以下顺序执行：

```text
install
→ build
→ typecheck
→ lint
→ test:offline
```

如果其中某一步失败，应先定位并记录问题，不要直接跳到最后一步。

---

## 10. 运行官方 simple-flow 示例

基础验证通过后，运行 WMON wrap 示例：

```bash
pnpm --filter @themoss/example-simple-flow wrap
```

该示例会展示 Moss 的核心流程：

```text
1. discover
2. load
3. action
4. simulate
```

运行这一步不需要向项目提供：

- 私钥；
- 助记词；
- 真实资产；
- 钱包签名。

它构造并模拟的是未签名交易。

---

## 11. 查看模拟结果

我实际运行的示例目标是：

> 构造一笔将 `1.5 MON` 包装为 WMON 的未签名交易，并执行模拟。

运行结果中显示：

```text
warnings: []
gas: 51321
WMON wrap: 1500000000000000000
```

其中：

```text
1500000000000000000 Wei = 1.5 MON
```

Gas、区块状态和其他模拟信息可能随项目版本、RPC 和链上状态发生变化，因此不要求每个人得到完全相同的数值。

真正需要确认的是：

- `discover` 成功发现能力；
- `load` 成功读取能力信息；
- `action` 成功构造未签名交易；
- `simulate` 返回模拟结果；
- Warnings 正常输出；
- Receipt 或结构化结果能够被解释；
- 没有发送真实交易。

![Moss simple-flow 模拟结果](../prototype/evidence/simple-flow-wrap.png)

我的完整运行证据：

https://github.com/jzhao0/moss-learning-lab/blob/main/prototype/PROTOTYPE_EVIDENCE.md

---

## 12. 如何理解 discover

`discover` 用于从 Registry 中查找可用的 Capability。

例如，Agent 可以根据以下意图寻找能力：

```text
wrap
swap
transfer
approve
```

它不需要一开始就知道具体合约函数名，而是先根据语义发现可以完成目标的能力。

---

## 13. 如何理解 load

`load` 用于读取目标 Capability 的详细信息，例如：

- 功能说明；
- 参数名称；
- 参数格式；
- 调用要求；
- 风险标签。

这一步让 Agent 不只是知道“有一个函数”，还能够知道应该如何正确调用。

---

## 14. 如何理解 action

`action` 根据用户地址和输入参数构造未签名交易。

这里生成的是：

> 一份等待检查和模拟的交易计划。

它不是已经完成的链上交易，也不会直接访问用户私钥。

---

## 15. 如何理解 simulate

`simulate` 会在签名前模拟交易，并返回可供检查的信息，例如：

- 是否成功；
- Gas；
- Warnings；
- 状态变化；
- Receipt；
- 结构化结果。

因此，Moss 不只是帮助 Agent 生成 calldata，也帮助 Agent 在签名前检查交易是否符合原始意图。

---

## 16. 常见问题

### 16.1 `pnpm: command not found`

通常说明：

- pnpm 尚未安装；
- npm 全局安装目录没有加入 `PATH`；
- 当前终端没有重新加载环境变量。

可以先运行：

```bash
npm install -g pnpm@11
pnpm -v
```

如果仍无法找到，再检查：

```bash
npm config get prefix
echo "$PATH"
```

---

### 16.2 安装依赖时出现超时

可能出现：

```text
ETIMEDOUT
ECONNRESET
ERR_PNPM_META_FETCH_FAIL
```

建议依次处理：

1. 检查网络连接；
2. 保存完整错误日志；
3. 增加请求重试和超时时间；
4. 降低安装并发；
5. 重新运行锁文件安装。

---

### 16.3 Build 成功是否代表项目全部跑通

不代表。

Build 只说明项目可以构建。完整验证还应包括：

```text
typecheck
lint
offline tests
official example
simulate result
```

---

### 16.4 是否需要私钥

本教程中的模拟流程不需要私钥或助记词。

不要将以下信息写入代码、截图、Issue、Commit 或 Pull Request：

```text
助记词
私钥
真实资金账户凭证
敏感 API Key
```

---

### 16.5 模拟成功是否代表交易绝对安全

不代表。

模拟只能验证当前代码、RPC 和链上状态下的执行结果，不能保证：

- 合约不存在安全漏洞；
- 市场价格不会变化；
- 流动性不会变化；
- 用户参数一定合理；
- 真实广播时状态完全相同；
- 交易一定盈利。

模拟结果是签名前验证证据，不是收益或安全承诺。

---

## 17. 如何保存 Proof of Work

建议保存以下证据：

```text
环境版本
安装命令
依赖安装结果
Build 结果
Typecheck 结果
Lint 结果
Offline Tests
官方示例结果
模拟结果
错误日志
修复过程
Git Commit
GitHub 链接
```

可以建立：

```text
prototype/
├── PROTOTYPE_EVIDENCE.md
└── evidence/
    ├── simple-flow-wrap.log
    └── simple-flow-wrap.png
```

记录时需要明确区分：

- 已真实运行；
- 仅阅读；
- Mock；
- 计划实现；
- 尚未完成。

---

## 18. 跑通之后如何参与贡献

第一次参与 Moss 开源协作，不建议直接从大型 Protocol Adapter 开始。

更稳妥的顺序是：

```text
阅读 README 和贡献规范
→ 阅读已有 Issue
→ 选择小范围问题
→ 与维护者沟通
→ 创建独立分支
→ 完成单一修改
→ 运行测试
→ 人工检查 diff
→ 提交 Pull Request
```

适合新人的贡献包括：

- 文档纠错；
- 安装说明补充；
- Example 使用说明；
- FAQ；
- 测试补充；
- 小范围 Bug Report。

PR 是否合并不是唯一标准。真实、透明、可以公开验证的协作过程本身就是 Proof of Work。

---

## 19. 总结

第一次上手 Moss，不需要从复杂 AI Agent 或新协议接入开始。

更合理的路线是：

```text
准备环境
→ Fork 和 Clone
→ 安装依赖
→ 完成基础验证
→ 运行官方示例
→ 查看模拟结果
→ 保存证据
→ 再参与开源贡献
```

通过这次实践，可以直观看到 Moss 如何帮助 AI Agent：

- 发现协议能力；
- 理解调用参数；
- 构造未签名交易；
- 在签名前模拟；
- 向用户解释结果。

对于新人来说，先把一条真实流程完整跑通，比一次生成大量未经验证的代码更重要。
