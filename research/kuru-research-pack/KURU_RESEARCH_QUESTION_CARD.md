# Product Research Question Card：Kuru

## 研究主题

**Kuru 的 CLOB、AMM 和聚合器混合结构，能否比单一流动性模式提供更好的交易执行质量？**

## 研究对象

- **产品 / 协议**：Kuru
- **生态**：Monad
- **所属分类**：DEX / DEX Aggregator
- **官方文档**：https://docs.kuru.io/

## 我想回答的问题

1. Kuru 为什么不只使用订单簿或单一 AMM？
2. CLOB、Backstop AMM、Flip Orders、Vault 和外部做市商如何共同提供流动性？
3. Kuru Flow 如何在分散的流动性来源之间选择路径？
4. 混合结构是否能改善成交价格、价差、滑点和成交概率？
5. Kuru 当前交易量是否对应可持续的流动性与协议收入？
6. Router、Margin Account 和市场升级机制会带来什么风险？

## 为什么这个问题重要

用户使用 DEX 的核心需求不是看到更多宣传或活动，而是：

- 能够成交；
- 快速成交；
- 获得较好的价格；
- 降低滑点和综合成本；
- 交易失败时能够理解原因。

这直接影响真实资金、用户留存和产品竞争力。

对开发者而言，这个问题也决定了：

- 是否值得接入 Kuru Flow；
- 如何设计交易前风险提示；
- Agent 应展示哪些价格和滑点信息；
- Moss 模拟结果应如何与协议风险结合。

## 资料边界

### 本次研究包括

- Kuru 官方产品与机制文档；
- CLOB 和订单簿合约说明；
- Kuru 流动性结构；
- Kuru Flow 聚合器；
- Router、Margin Account 和升级架构；
- 官方合约地址与审计页面；
- Kuru SDK；
- DefiLlama 的 TVL、交易量、费用和收入数据；
- 与 Moss 交易模拟及风险助手的产品联系。

### 本次暂不研究

- Kuru 或相关代币的价格预测；
- 融资估值是否合理；
- 短期空投和积分策略；
- 使用真实资金交易；
- 对智能合约进行完整安全审计；
- 对所有 Monad DEX 做全面排名；
- 逐笔复算全部链上交易量；
- 尚未公开或无法验证的内部数据；
- 把官方“最佳价格”宣传直接视为已验证事实。

## 至少 5 个来源

1. Kuru 官方概览
   https://docs.kuru.io/

2. CLOB 概念
   https://docs.kuru.io/concepts/wtfisaclob

3. Kuru 流动性结构
   https://docs.kuru.io/concepts/liquidity

4. Kuru Flow
   https://docs.kuru.io/product/flow

5. Kuru 架构
   https://docs.kuru.io/contracts/Architecture-overview

6. OrderBook 合约
   https://docs.kuru.io/contracts/OrderBook

7. Router 合约
   https://docs.kuru.io/contracts/Router

8. 审计页面
   https://docs.kuru.io/contracts/Audits

9. Kuru SDK
   https://github.com/Kuru-Labs/kuru-sdk

10. DefiLlama
    https://defillama.com/protocol/kuru

## 初始假设

我目前的初始假设是：

> 订单簿、AMM 和聚合器分别适合不同交易场景。三者结合可以弥补单一模式在挂单不足、流动性分散或路径有限时的短板，从而提高成交概率和执行效率。

但我认为 Kuru 的真正核心竞争力必须最终体现为：

- 更好的成交价格；
- 更低的滑点；
- 更小的价差；
- 更快、更稳定的执行。

界面和活动奖励只能提供短期吸引力，不能代替这些核心指标。

## 不确定点

1. Kuru Flow 所称的更优价格和更低滑点，是否有可重复的独立数据支持？
2. 不同交易金额下，Kuru 与其他 Monad DEX 的价格影响有多大差异？
3. DefiLlama 的 Kuru DEX 交易量和聚合器交易量如何划分？
4. 近 30 日交易量较高，但费用和收入相对较低，具体原因是什么？
5. 不同交易对的流动性是否高度集中？
6. 外部做市商和 LP 退出后，订单簿深度能否保持？
7. Router 对市场的升级权限由谁控制，是否存在多签或时间锁？
8. 当前审计覆盖的代码版本是否与实际部署版本一致？
9. Moss 当前调用 Kuru 时使用哪些具体合约和路由路径？

## 后续验证方法

在不使用真实资金的前提下，可以进一步：

1. 选择相同交易对；
2. 在相同时间获取多个 DEX 的报价；
3. 使用多个模拟金额；
4. 比较预期输出、滑点、价格影响和 Gas；
5. 记录路由与失败原因；
6. 使用 Moss 构造并模拟 Kuru 交易；
7. 区分报价结果、模拟结果和真实成交结果。

## 当前结论状态

当前只有：

- 官方机制核查；
- 公开数据核查；
- 初始产品假设。

尚未完成：

- 独立报价实验；
- 真实用户测试；
- 真实成交验证。

因此不能提前得出“Kuru 一定优于其他 DEX”的结论。
