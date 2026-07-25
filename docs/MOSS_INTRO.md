# 我的第一次 Moss 实践：AI Agent 如何在签名前准备、模拟并解释 Monad 交易

## 为什么我开始研究 Moss

我原本对 AI Agent 和 Web3 的结合有一个疑问：

如果用户只是对 Agent 说“帮我完成一次 swap”或“把 MON 包装成 WMON”，Agent 怎么知道应该调用哪个合约、使用哪份 ABI、传入什么参数，又如何在用户签名前判断交易是否符合原始意图？

直接使用 `viem`、`ethers.js` 或协议 SDK，当然可以完成链上交互。但开发者仍需自己管理合约地址、ABI、参数转换、calldata 构造、交易顺序和结果解析。当协议和操作数量增加后，这些逻辑很容易分散在不同代码中，也不方便 AI Agent 稳定调用。

Moss 想解决的，正是这层问题。

官方仓库：

https://github.com/nishuzumi/moss

## Moss 是什么

我对 Moss 的理解是：

> Moss 是位于 AI Agent 与 Monad 链上协议之间的一层标准化能力框架。

它把不同协议的链上交互封装成 Agent 可以发现和调用的 Capability，并通过统一流程完成：

~~~text
discover → load → action → simulate
~~~

Moss 不替用户保管私钥，也不负责签名和发送交易。它主要负责准备未签名交易、执行模拟，并把模拟结果整理成 Agent 和用户可以检查的结构化信息。

这使 Agent 不需要在每次操作时临时猜测：

- 应该使用哪个协议；
- 合约地址是什么；
- ABI 如何定义；
- 参数如何转换；
- 交易需要按什么顺序执行；
- 模拟后实际发生了哪些状态变化。

这些规则由 Protocol package 统一维护。

## 四个核心步骤

### 1. discover：发现能力

`discover` 用于查找当前 Registry 中有哪些可用能力。

例如，Agent 可以寻找与 `wrap`、`swap` 或 `transfer` 相关的操作，而不需要预先知道具体类名或合约函数名。

### 2. load：读取调用规则

找到目标能力后，`load` 会返回该能力的意图、参数说明和风险标签。

这一步的价值在于，Agent 不应只知道“存在一个函数”，还需要知道：

- 每个参数代表什么；
- 参数应使用什么格式；
- 该操作可能包含什么风险；
- 应该如何正确调用。

### 3. action：构造未签名交易

`action` 根据用户账户和参数构造 Capability。

Capability 中包含待执行的未签名交易，但不会访问私钥，也不会广播到链上。

因此，`action` 更接近“准备一份可检查的交易计划”，而不是直接替用户完成交易。

### 4. simulate：执行签名前模拟

`simulate` 会针对当前链上状态模拟这些未签名交易，并返回：

- 是否执行成功；
- Gas 信息；
- Warnings；
- 状态变化；
- 结构化结果；
- 可供用户核对的 Receipt。

如果模拟回滚、状态变化无法完整解释，或者结果与声明的意图不一致，系统应当停止，而不是继续进入签名步骤。

## 我实际跑通了什么

我在自己的 Moss Learning Lab 中完成了以下实践：

~~~bash
pnpm install --frozen-lockfile
pnpm build
pnpm typecheck
pnpm lint
pnpm test:offline
~~~

随后运行官方 `simple-flow` 中的 WMON wrap 示例：

~~~bash
pnpm --filter @themoss/example-simple-flow wrap
~~~

这次运行完整经过：

~~~text
1. discover
2. load
3. action
4. simulate
~~~

模拟目标是构造一笔将 `1.5 MON` 包装成 WMON 的未签名交易。

最终结果中可以看到：

~~~text
warnings: []
gas: 51321
WMON wrap: 1500000000000000000
~~~

`1500000000000000000` Wei 对应 `1.5 MON`。

![Moss discover、load、action、simulate 本地运行结果](../prototype/evidence/simple-flow-wrap.png)

完整运行证据：

https://github.com/jzhao0/moss-learning-lab/blob/main/prototype/PROTOTYPE_EVIDENCE.md

## 这次实践让我理解了什么

### Moss 不是钱包

钱包负责持有密钥、展示交易并让用户签名。

Moss 不应接触私钥，也不应替用户完成签名。

它更像签名前的交易准备与验证层。

### Moss 不是自动交易机器人

Moss 可以帮助 Agent 构造和模拟链上操作，但它本身不决定用户是否应该交易。

是否执行、是否承担风险，仍然需要用户或上层产品作出判断。

### 模拟不只是判断“会不会成功”

普通开发流程中，模拟经常只用于判断交易是否回滚。

Moss 更强调：

- 实际发生了哪些 Change；
- Change 的顺序是什么；
- 是否都被 Receipt 完整解释；
- 模拟结果是否符合用户的原始意图。

这使模拟结果更适合交给 AI Agent 使用，而不仅是一条成功或失败的布尔值。

## Moss 与直接调用 SDK 有什么区别

直接使用 `viem`、`ethers.js` 或协议 SDK 时，开发者通常需要自己完成：

~~~text
寻找合约地址
→ 获取并维护 ABI
→ 编码参数
→ 构造交易
→ 调用 RPC
→ 解析事件
→ 判断结果
~~~

Moss 并不是替代这些底层工具，而是在其上提供统一的协议语义和验证流程。

Protocol package 负责保存协议知识，Agent 通过统一接口调用能力。这样可以降低不同协议之间接口不一致带来的接入成本。

## 适合哪些应用场景

### 自然语言链上助手

用户描述目标，Agent 查找合适能力、读取参数规则、构造交易，并在签名前解释结果。

### DeFi 交易前风险助手

上层产品先分析协议、流动性、滑点和风险收益，再使用 Moss 模拟具体交易，展示 Gas、Warnings 和 Receipt。

### 多步骤链上任务

复杂任务可能包含授权、交换、存款等多个步骤。统一的 Capability 和模拟流程有助于检查执行顺序和最终影响。

### 协议能力标准化

协议开发者可以通过 Protocol package，把自身能力以更适合 Agent 调用的方式暴露出来。

## 当前限制

Moss 仍处于较早阶段，因此使用时需要保持谨慎。

目前我观察到的限制包括：

- 项目仍是未审计的 Alpha 软件；
- 当前支持的协议和能力数量有限；
- 主要面向 Monad Mainnet；
- 接入新协议需要准确的 ABI、合约地址、参数语义和 Receipt 解析；
- 模拟只能验证当前链上状态下的执行结果，不能保证未来市场条件；
- 最终签名前仍需核对交易内容和用户意图。

因此，当前更适合把 Moss 用于学习、开发、测试和原型验证，而不是直接承载真实生产资金。

## 实践中遇到的问题

我的第一次安装没有一次成功。

最初遇到了：

- pnpm 未加入 PATH；
- Corepack 与当前 Node 小版本不兼容；
- npm Registry 下载速度过慢；
- 多个依赖请求超时。

最终通过确认 npm 全局安装路径、修复 PATH，并降低安装并发、增加重试次数和请求超时时间完成安装。

这个过程也让我意识到，开源实践不只是“把代码生成出来”，还包括环境检查、错误定位、验证和证据整理。

## 下一步

完成官方示例只是开始。

我接下来希望继续：

1. 整理一份 Moss 新手教程；
2. 阅读一个真实 Protocol package；
3. 寻找适合的小型 Documentation 或 Example 改进；
4. 参与 Issue 或 Pull Request；
5. 探索 Moss 在 DeFi 交易前风险分析中的应用。

## 总结

Moss 最有价值的地方，并不是让 AI Agent 更快地“替用户下单”，而是让 Agent 在签名前更可靠地准备、模拟和解释交易。

对 AI Agent 来说，真正重要的不只是“能调用链上协议”，还包括：

~~~text
知道自己准备做什么
知道交易可能产生什么结果
知道何时应该停止
把最终决定留给用户
~~~

这也是我完成第一次 Moss 实践后，对 AI Agent × Web3 安全边界最直观的理解。
