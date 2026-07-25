# Moss Beginner Workshop Ops Pack

## 项目名称

**Moss 新手实战工作坊：60 分钟跑通第一笔本地模拟交易**

## 项目定位

这是一套可以直接进入活动上线准备阶段的线上工作坊运营包。

活动基于已经真实完成的 Moss 本地实践：

- 环境配置；
- Fork 与 Clone；
- Build、Typecheck、Lint；
- Offline Tests；
- 官方 `simple-flow`；
- `discover → load → action → simulate`；
- WMON wrap 模拟；
- 错误与修复记录。

## 文件对应关系

| 文件 | 对应课程任务 |
|---|---|
| `EVENT_PROPOSAL.md` | Week 2 Space / 小型活动策划案 |
| `RUN_OF_SHOW.md` | Week 2 Space 内容设计 |
| `EXECUTION_PLAN.md` | Week 2 活动执行预案 |
| `LAUNCH_MATERIALS.md` | Week 2 上线前运营物料 |
| `OPS_CASE_STUDY.md` | Week 2 Ops 学习案例总结 |

## 真实性边界

### 已真实完成

- Moss 官方仓库环境配置；
- 官方示例运行；
- 本地交易模拟；
- 测试与终端证据；
- Moss 介绍文章；
- Moss 新手教程；
- 本运营方案及物料。

### 尚未发生

- 活动正式发布；
- 用户报名；
- 活动实际举办；
- 参与者反馈；
- 活动数据复盘。

因此，文档中的人数、转化率和完成率均为目标值，不是已经取得的结果。

## 安全边界

活动只演示：

- 构造未签名交易；
- 本地或远程节点模拟；
- Warnings、Gas 和 Receipt；
- 公开测试代码与日志。

活动不要求参与者提供：

- 私钥；
- 助记词；
- 真实资产；
- 钱包签名；
- 生产资金；
- 敏感 API Key。
