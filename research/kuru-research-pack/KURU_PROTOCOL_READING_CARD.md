# Product / Protocol Reading Card：Kuru

## 产品名称及链接

- **产品名称**：Kuru
- **分类**：DEX / DEX Aggregator
- **网络**：Monad
- **官方文档**：https://docs.kuru.io/
- **产品网站**：https://kuru.io/
- **官方 SDK**：https://github.com/Kuru-Labs/kuru-sdk

## 一句话理解

Kuru 是 Monad 上的去中心化交易平台，通过全链上订单簿撮合买卖，同时使用 AMM 流动性和 Kuru Flow 聚合器补充流动性、寻找交易路径。

## 它解决了什么问题

Monad 生态中的交易用户需要：

- 快速完成代币交易；
- 获得较好的成交价格；
- 降低滑点、价差和综合执行成本；
- 使用限价单等更接近专业交易平台的功能；
- 在流动性分散的情况下找到可用交易路径。

单一订单簿在挂单不足时可能缺乏深度，单一 AMM 则可能面临滑点、资金效率和交易方式有限等问题。不同 DEX 和池子的流动性还可能相互分散。

## 核心机制

### 1. 全链上 CLOB

Kuru 的订单簿负责撮合买单和卖单，并使用价格—时间优先：

- 更好的价格优先；
- 相同价格下更早的订单优先；
- 支持限价买单和卖单；
- 订单与成交记录在链上。

### 2. 混合流动性

官方资料显示，一个 Kuru 市场可以同时使用：

- Vault；
- Flip Orders；
- Backstop AMM；
- 外部做市商报价。

这些流动性共同进入统一订单簿，用于弥补单一挂单来源的不足。

### 3. Kuru Flow

Kuru Flow 是 Monad 流动性聚合器，用于：

- 查询不同流动性来源；
- 为代币兑换寻找路径；
- 向钱包、DApp 和其他应用提供 Swap 接口。

官方主张 Kuru Flow 能改善价格和滑点，但本次研究没有独立逐笔数据证明其始终优于其他 DEX。

## 主要用户

### 普通交易者

希望快速 Swap，并降低 Gas、手续费、价差和滑点。

### 使用限价单的交易者

希望指定买卖价格，而不是只能接受 AMM 当前报价。

### 流动性提供者

通过 Vault、Flip Orders 或 Backstop AMM 向市场提供流动性并获取收益，同时承担价格变化和无常损失等风险。

### 做市商

需要低成本地挂单、撤单和管理双边报价。

### 钱包、DApp 与 Agent 开发者

可以通过 Kuru Flow API 或 Kuru SDK 集成交易和报价能力。

## 关键数据

查询日期：**2026-07-25**

DefiLlama 页面显示约：

- **TVL：131 万美元**
- **近 30 日 DEX 交易量：3.07 亿美元**

补充数据：

- 累计 DEX 交易量约 26.89 亿美元；
- 近 30 日聚合器交易量约 762 万美元；
- 近 30 日费用约 549 美元；
- 近 30 日收入约 547 美元。

这些数据会变化，且不同指标的统计口径需要单独核查。

## 一个主要风险或疑问

我的核心疑问是：

> Kuru 的混合结构是否真的能在相同交易对、相同时间和相同交易金额下，持续提供比其他 DEX 更好的成交价格和更低滑点？

目前官方文档解释了设计目标，但还缺少本研究能够独立验证的逐笔报价和成交比较。

此外还存在：

- Router 和市场升级权限风险；
- Margin Account 等核心合约风险；
- Monad 生态流动性不足或分散的风险；
- 做市商和 LP 退出造成深度下降的风险；
- 高交易量未必转化为可持续协议收入；
- 审计不能完全排除漏洞。

## 我的判断

我认为 Kuru 的真正竞争力不应是界面或短期活动奖励，而应是：

- 成交价格；
- 滑点；
- 买卖价差；
- 流动性深度；
- 执行速度；
- 稳定性。

CLOB、AMM 和聚合器的组合具有合理逻辑，但是否形成长期优势，仍需真实交易数据证明。

## 资料来源

1. https://docs.kuru.io/
2. https://docs.kuru.io/concepts/wtfisaclob
3. https://docs.kuru.io/contracts/OrderBook
4. https://docs.kuru.io/concepts/liquidity
5. https://docs.kuru.io/product/flow
6. https://docs.kuru.io/contracts/Architecture-overview
7. https://docs.kuru.io/contracts/Audits
8. https://github.com/Kuru-Labs/kuru-sdk
9. https://defillama.com/protocol/kuru
