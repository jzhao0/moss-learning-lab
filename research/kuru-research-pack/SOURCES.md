# Kuru Research Sources

- **统一查询日期**：2026-07-25
- **研究对象**：Kuru
- **分类**：DEX / DEX Aggregator
- **主要网络**：Monad

动态数据会变化，不能脱离查询日期作为长期固定事实。

## 1. Kuru 官方概览

https://docs.kuru.io/

支持内容：

- Kuru 是 Monad 上的全链上订单簿 DEX 和智能聚合器；
- 产品包括 Swap、Trade、流动性提供和开发者工具；
- 使用混合 CLOB-AMM 结构。

资料性质：官方产品与技术说明。

## 2. Kuru CLOB 入门说明

https://docs.kuru.io/concepts/wtfisaclob

支持内容：

- CLOB 撮合买单和卖单；
- 使用价格—时间优先；
- 最佳买价、最佳卖价和限价单的基本逻辑；
- Kuru 的订单处理发生在链上。

资料性质：官方概念说明。

## 3. OrderBook 合约说明

https://docs.kuru.io/contracts/OrderBook

支持内容：

- 限价买单和卖单；
- Price-time priority；
- Post-only 订单；
- Trade、OrderCreated、OrderCanceled 等事件；
- 订单簿与 AMM 流动性集成。

资料性质：官方合约文档。

## 4. Kuru 流动性结构

https://docs.kuru.io/concepts/liquidity

支持内容：

Kuru 市场目前包含四类流动性：

1. Vaults；
2. Concentrated Liquidity / Flip Orders；
3. Backstop AMM；
4. 外部做市商在 CLOB 上的报价。

这些流动性共同进入统一市场。

资料性质：官方机制说明。

## 5. Backstop AMM

https://docs.kuru.io/concepts/backstop-amm

支持内容：

- 新代币可能缺少专业做市商；
- Backstop AMM 用 AMM 曲线向订单簿补充流动性；
- 普通用户可以提供流动性；
- 每个 Kuru 市场默认包含 Backstop AMM。

资料性质：官方机制说明。

## 6. Kuru Flow

https://docs.kuru.io/product/flow

https://docs.kuru.io/kuru-flow/flow-overview

支持内容：

- Kuru Flow 是 Monad 上的流动性聚合器；
- 为任意代币兑换寻找路径；
- 可供钱包、DApp 和聚合器集成；
- 官方声称其目标是改善价格、滑点与执行质量。

重要边界：

“最佳路径”“更低滑点”属于官方产品主张，本研究没有独立逐笔成交数据证明它始终优于其他方案。

## 7. Kuru 架构

https://docs.kuru.io/contracts/Architecture-overview

支持内容：

- Router 管理、部署并可升级市场；
- Margin Account 负责订单及流动性相关记账；
- 每个市场包含 OrderBook 和离散化 AMM 流动性；
- 订单簿按价格优先聚合限价单与 AMM 流动性。

资料性质：官方架构说明。

## 8. Router 与 Margin Account

https://docs.kuru.io/contracts/Router

https://docs.kuru.io/contracts/MarginAccount

支持内容：

- Router 是市场系统的核心协调合约；
- 支持市场部署和多跳交换；
- Margin Account 管理用户余额、存取、交易借记和贷记；
- 核心权限和记账模块需要纳入风险分析。

资料性质：官方合约文档。

## 9. 合约地址

https://docs.kuru.io/contracts/Contract-addresses

支持内容：

- Monad Mainnet 的 Kuru Flow、Router、Margin Account 等公开地址；
- 官方市场和代币地址；
- Testnet 地址。

资料性质：官方部署记录。

## 10. 审计报告

https://docs.kuru.io/contracts/Audits

支持内容：

- 官方列出 Spearbit、Cantina 及 Kuru Flow 等审计和修复报告。

重要边界：

接受审计不等于不存在漏洞，也不能代替对权限、升级机制和实际部署版本的核查。

## 11. Kuru SDK

https://github.com/Kuru-Labs/kuru-sdk

支持内容：

- 开源 SDK；
- ABI、示例、测试和协议交互功能；
- 可用于进一步检查开发者接入方式。

资料性质：官方 GitHub 仓库。

## 12. DefiLlama Kuru 页面

https://defillama.com/protocol/kuru

2026-07-25 查询时页面显示约：

- TVL：131 万美元；
- 近 30 日 DEX 交易量：3.07 亿美元；
- 累计 DEX 交易量：26.89 亿美元；
- 近 30 日聚合器交易量：762 万美元；
- 近 30 日费用：549 美元；
- 近 30 日收入：547 美元。

资料性质：第三方数据聚合平台。

注意：

- 数据会动态变化；
- 不同指标的统计口径不同；
- 交易量与费用之间的关系需要进一步核查；
- 本研究未独立复算链上全部数据。

## 事实、主张与判断的区分

### 官方事实或设计说明

- Kuru 使用订单簿、AMM 流动性和聚合路由；
- CLOB 使用价格—时间优先；
- Router、Margin Account 等合约已部署；
- 官方提供 SDK、合约文档和审计页面。

### 官方产品主张

- 获得最佳路径；
- 降低滑点；
- 改善成交质量；
- 统一 Monad 流动性。

这些需要独立数据验证。

### 第三方动态数据

- TVL；
- 交易量；
- 费用；
- 收入。

这些均应标注查询日期和来源。

### 本研究的个人判断

- 用户最关心快速成交和较低综合成本；
- 核心竞争力应是成交价格、滑点和执行效率，而不是短期奖励；
- 混合结构可能弥补单一订单簿或单一 AMM 的短板；
- Kuru 能否长期成立，取决于流动性深度、真实订单流、安全性和收入捕获。
