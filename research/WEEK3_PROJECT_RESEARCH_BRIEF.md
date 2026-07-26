# Week 3 项目研究简报：Monad 交易前风险助手

> 状态：个人研究简报，已完成人工资料核对；用于团队会议前验证问题，不代表团队已冻结最终方案。
> 研究者：Jie
> 主要方向：Dev / Research
> 检查日期：2026-07-26

## 一、目标用户与核心问题

### 目标用户假设

第一次或低频使用 Monad DEX，已经能够连接钱包和执行 Swap，但难以判断交易确认信息、滑点、价格影响、资产变化及模拟警告的用户。

### 核心问题

用户在签名前需要判断：

- 交易执行后资产会如何变化；
- 当前价格影响、滑点和交易规模是否异常；
- Simulation 是否成功；
- 是否存在严重 Warning 或数据缺失；
- 应继续确认、重新检查还是停止操作。

现有钱包和 DEX 已提供部分信息，但信息分散，且通常没有把协议资料、市场指标、Simulation 和风险原因整合成一份可解释报告。

---

## 二、问题证据

### 证据 1：用户对加密货币系统存在安全相关误解

USENIX SOUPS 2020 对 29 名用户进行了定性研究，发现用户存在影响安全和隐私的错误认知；研究认为，现有钱包和交易工具不足以抵消这些误解。

这支持团队把重点放在“签名前解释与决策支持”，而不是只显示技术字段。

### 证据 2：钱包新手存在可学习性和安全问题

USENIX SOUPS 2023 对 44 名钱包新手开展了多轮研究，在 MetaMask 使用过程中发现了相互关联的可访问性、可学习性和安全问题。

这说明仅仅让交易流程“可以点击完成”并不等于用户真正理解其后果。

### 证据 3：主流钱包正在补充交易结果解释能力

MetaMask 推出 Estimated Balance Changes，用交易模拟展示用户预计发送和接收的资产。MetaMask 说明，此功能用于让用户更清楚地理解即将确认的交易结果，并减少意外或恶意结果。

这表明“交易前模拟和结果解释”已经是现实产品需求，而不是团队凭空假设的问题。

---

## 三、类似产品和现有解决方式

### 1. MetaMask Estimated Balance Changes

MetaMask 在确认页面使用 Simulation 预测代币和 NFT 的预计余额变化。

优点：

- 位于用户确认交易之前；
- 直接展示预计资产流入和流出；
- 降低用户误解交易后果的概率。

限制：

- Simulation 只是预测，不保证最终结果完全一致；
- 官方帮助页提醒，集中式模拟可能接触交易数据和 IP 地址；
- 主要展示资产变化，未必提供完整协议风险、市场风险和解释型规则。

### 2. Kuru Swap 与 Kuru Flow

Kuru Swap 已提供 Monad 代币交换流程；Kuru Flow 会聚合 Monad 流动性来源，为用户寻找路由，并处理价格和滑点相关信息。

优点：

- 提供真实交易报价和路由；
- 已覆盖 Swap 的核心执行流程；
- 是团队验证 Monad DEX 场景的现实基础。

潜在缺口：

- 用户仍需自行理解滑点、价格影响、交易规模和协议背景；
- DEX 输出与钱包 Simulation 信息可能分散；
- 缺少团队计划中的统一风险等级、主要原因和数据缺失提示。

---

## 四、项目可能遇到的风险

### 1. Simulation 准确性风险

Simulation 是基于某一时刻链上状态的预测。链上状态、价格和流动性变化后，最终执行结果可能不同。

项目不能把模拟结果描述成保证，也不能把 Simulation Passed 等同于交易安全。

### 2. 错误确定性与评分风险

如果把多个风险维度简单平均成一个分数，严重 Warning、执行失败或关键数据缺失可能被掩盖。

应使用硬停止规则，并保留 UNKNOWN，而不是在证据不足时输出 Low。

### 3. 数据来源与隐私风险

协议资料、市场数据和 Simulation 可能来自不同服务。若通过集中式服务模拟，可能产生交易数据和 IP 暴露风险。

每个字段需要标明来源、时间和真实或 Mock 状态，且不得收集私钥、助记词或签名凭据。

### 4. 项目范围风险

Kuru 包含聚合路由、订单簿和多种流动性来源。若第一版同时接入多个协议、钱包连接、实时数据和复杂前端，团队可能无法在本周形成稳定 Demo。

---

## 五、给团队的建议

### 建议 1：第一版只真实验证一条 Kuru Swap 流程

先完成：

Kuru Swap 参数
→ 构造未签名交易
→ Moss Simulation
→ 解析真实结果
→ 输出风险报告

第二协议、真实签名、多链和复杂钱包连接暂缓。

### 建议 2：所有字段标记 REAL、MOCK 或 UNKNOWN

Risk Engine 应遵循：

- Simulation 失败：HIGH / STOP；
- 严重 Warning：HIGH / STOP；
- 关键数据缺失：UNKNOWN；
- 不允许缺失数据默认变成 LOW；
- 每个风险结果必须展示原因和来源。

### 建议 3：用 3 名新手验证是否真正提升理解

让测试者分别查看：

1. 原始 DEX 或钱包确认信息；
2. 团队生成的风险报告。

测试其是否能正确回答：

- 将发送和收到什么；
- 最大风险是什么；
- 是否存在缺失数据；
- 自己会继续、复查还是停止。

---

## 六、待验证问题

团队的风险报告是否比现有 DEX 和钱包确认信息，更能帮助 Monad 新手正确理解交易结果并识别停止条件？

当前外部资料只能证明问题方向真实，不能证明团队的具体解决方案一定有效。该问题必须通过真实用户测试验证。

---

## 七、对当前开发计划的影响

当前 Risk Engine CLI 已验证风险规则、硬停止、UNKNOWN 和解释输出，但 Moss、Kuru 和市场输入仍为 Mock。

研究结论支持以下顺序：

1. 团队会议确认单一 Kuru Swap；
2. 前置执行 Moss Technical Spike；
3. 确认真实输入输出；
4. 将真实字段映射到 Risk Engine；
5. 再冻结 Backend API 和 Frontend；
6. 用 3 名新手进行对比测试。

---

## 八、参考资料

1. USENIX SOUPS 2020 — User Mental Models of Cryptocurrency Systems
   https://www.usenix.org/conference/soups2020/presentation/mai

2. USENIX SOUPS 2023 — Iterative Design of An Accessible Crypto Wallet for Blind Users
   https://www.usenix.org/conference/soups2023/presentation/zhou

3. MetaMask — Introducing Estimated Balance Changes
   https://metamask.io/en-GB/news/introducing-estimated-balance-changes

4. MetaMask Help Center — What Are Estimated Balance Changes?
   https://support.metamask.io/manage-crypto/transactions/simulations/

5. Kuru Documentation — Swap
   https://docs.kuru.io/product/swap

6. Kuru Documentation — Kuru Flow Overview
   https://docs.kuru.io/kuru-flow/flow-overview

7. Risk Engine CLI Prototype
   https://github.com/jzhao0/moss-learning-lab/tree/9a7430e1d49ed915a183236b72f6f5a6f8e7aea9/prototypes/risk-engine-v0.1

---

## 九、AI Collaboration 与人工检查

AI 用于：

- 检索候选资料；
- 整理研究结构；
- 比较现有解决方式；
- 提炼初步风险和建议；
- 生成研究简报草稿。

Jie 已于 2026-07-26 完成人工检查，确认：

- 资料标题、机构和研究人数；
- MetaMask 对 Simulation 局限的说明；
- Kuru 对 Swap、路由和滑点的说明；
- 研究结论是否超出来源支持；
- 所有参考链接是否可以打开；
- 团队建议是否明确标记为建议，而非既定决定。

- USENIX SOUPS 2020 研究人数确认为 29 人；
- USENIX SOUPS 2023 研究人数确认为 44 名新手用户；
- MetaMask 将 Simulation 明确描述为预测；
- MetaMask 明确提示集中式模拟服务的隐私暴露风险；
- Kuru Swap 文档包含路由、价格和滑点相关说明；
- 文档中的团队行动均标记为建议，不冒充团队最终决定。

人工核对结果：六项全部确认。
