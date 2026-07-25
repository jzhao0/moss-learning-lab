# Product-to-Market Brief：Kuru

## 用户需求

Kuru 面向 Monad 上的现货交易者、限价单用户、流动性提供者，以及需要集成 Swap 的钱包和 DApp。普通用户真正关心的是能否快速成交，并以较低综合成本获得较好价格；这里的成本不只包括 Gas 和手续费，也包括买卖价差、滑点与失败重试成本。

## 产品优势

Kuru 将全链上 CLOB、AMM 流动性和 Kuru Flow 聚合器组合在同一体系中。订单簿提供限价单和价格发现，Backstop AMM、Vault、Flip Orders 与外部做市商补充深度，聚合器负责寻找流动性路径。相较只使用单一 AMM 或单一订单簿，这种结构理论上能覆盖更多交易场景。但“更优价格、更低滑点”目前仍主要是官方主张，尚未经过本研究的独立报价对比。

## 成立条件

Kuru 要长期成立，需要 Monad 持续产生真实交易需求，订单簿拥有稳定做市商和 LP，路由结果可靠，核心合约与升级权限透明安全，并能把交易量转化为可持续收入。截至 2026-07-25 查询，DefiLlama 显示其 TVL 约 131 万美元、近 30 日 DEX 交易量约 3.07 亿美元；动态数据只能说明已有活动，不能单独证明用户留存和盈利模式稳定。

## 增长机会

一个机会是把 Kuru Flow 作为交易基础设施接入钱包、DApp 和 AI Agent。上层产品可先比较报价、滑点和价格影响，再结合 Moss 构造与模拟未签名交易，向用户解释 Gas、Warnings 和预期结果。

## 反方观点

混合架构也增加了合约、权限和执行路径复杂度。若 Monad 交易需求不足，或做市商和 LP 撤出，市场深度可能迅速下降；当前交易量与费用、收入规模之间的差异，也需要进一步核查统计口径和价值捕获能力。

## 最终判断

Kuru 具有真实交易需求和明确技术差异，但长期优势必须由更好的成交价格、更低滑点、稳定流动性、安全性与可持续收入共同证明。现阶段更适合把它视为值得继续验证的 Monad 交易基础设施，而不是已经被证明成熟的头部 DEX。

## 资料来源

1. https://docs.kuru.io/
2. https://docs.kuru.io/concepts/wtfisaclob
3. https://docs.kuru.io/concepts/liquidity
4. https://docs.kuru.io/product/flow
5. https://docs.kuru.io/contracts/Architecture-overview
6. https://docs.kuru.io/contracts/Router
7. https://docs.kuru.io/contracts/MarginAccount
8. https://docs.kuru.io/contracts/Audits
9. https://github.com/Kuru-Labs/kuru-sdk
10. https://defillama.com/protocol/kuru
