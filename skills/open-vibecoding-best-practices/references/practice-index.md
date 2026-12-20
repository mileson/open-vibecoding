# 已有实践索引

此索引链接现有方法，不将每一行变成新 Skill 或用户入口。根据用户场景选择，具体约束和验证方式由对应能力维护。实际安装路径见项目路由或 install-manifest.json 的 skillEntries。

| 用户面临的情况 | 可以复用的方法 | 方法维护位置 |
| --- | --- | --- |
| AI 实现虽然能运行，但重复、复杂度和测试盲区不断增加 | 三阶段完成代码变更，组合 Crapper、Dryer、Mutator；工具资产保留在对应项目 | open-vibecoding-code-quality 及三个独立检查能力 |
| 界面文字含糊、短副标题标点不统一或按钮与结果不符 | 按控件角色、动作和语言检查同类入口 | open-vibecoding-ui-copywriting |
| 界面显得杂乱，或精修时容易只换皮肤、牺牲可读性与业务含义 | 按任务整理视觉层级、对齐、空间、字体、色彩与图标，用实际尺寸和状态验证 | open-vibecoding-visual-refinement |
| 支付后希望收到业务通知，或想选择一套飞书收款卡片 | 复用项目发送通道，按可信支付事件通知，选定模板后复制到业务项目并保留定制 | open-vibecoding-payment-notification |
| 新界面方向未确定 | 基于同一现有截图比较三种有实质差异的方向 | open-vibecoding-visual-direction-review |
| 实现与参考图不一致 | 对照真实截图，检查视觉差异而非只看构建结果 | open-vibecoding-frontend-design |
| 卡片不整齐、图标显得偏心 | 检查同类内容槽位对齐和素材视觉重心 | open-vibecoding-frontend-design、open-vibecoding-icon-system |
| 代码通过但用户无法完成任务 | 从真实用户入口验证最终业务结果 | open-vibecoding-test-strategy、open-vibecoding-acceptance-verification |
| 开发者自查容易遗漏体验问题 | 独立操作评审；需要修复时组合修改与多轮复查 | open-vibecoding-ui-interaction-review、open-vibecoding-ui-review-and-repair |
| 产品图标来源杂乱 | 继承现有家族，检索或设计素材并在实际尺寸成组验收 | open-vibecoding-icon-system |
| 翻译生硬或短标签太长 | 按目标语言和真实控件重写，检查全部支持语言 | open-vibecoding-shared 的 references/language-and-review.md |
| iOS 多语言实现或迁移 | 按工具链、部署版本和资源语义选择方案 | open-vibecoding-ios-localization |
| 想判断功能是否值得保留 | 分清真实使用、请求、预加载与自动化流量，明确统计口径 | open-vibecoding-product-data-analysis |
| 构建缓存、历史镜像或中间产物越积越多，重复环境占用资源 | 选择最小足够方案，复用已有环境，按实际成本限定保留并在授权范围安全收尾 | open-vibecoding-resource-efficiency |
| 功能按次数、时长或容量消耗资源，容易漏掉运营和失败恢复 | 一起考虑资源来源、消费恢复、运营补发、用户反馈与结果核对，复用已有机制 | open-vibecoding-resource-entitlement-design |
| 修过的问题又发生，仍需重新索要日志；优化后难以确认哪里更快 | 主动评估复发诊断盲区，按需补日志与耗时证据并实际读回 | open-vibecoding-diagnostic-readiness |

这些主题表示已有方法，不表示当前项目已执行或验证。外部 API、版本与工具用法仍需本轮证据；缺少工具时选择可行方法并说明未验证边界。

## 按风险选择验证方法

从下表找到维护该方法的 Skill，按它的相对路径读取 `references/decision-cases.json`。标识仅用于定位和去重。先用 when 和 boundary 判断是否适用，结合项目约定从 method、counterexample 和 verify 中选择能区分结果的做法。没有合适条目时直接按用户目标验证，不强制产出记录。

| 要判断的问题 | 维护能力 | 条目标识 |
| --- | --- | --- |
| 日期与额度的归属 | `open-vibecoding-interaction-design` | `business-day` |
| 最终采用的内容与后台同步 | `open-vibecoding-feature-implementation` | `adopted-revision` |
| 失败后的恢复条件 | `open-vibecoding-resource-efficiency` | `capacity-recovery` |
| 媒体原件与接收结果 | `open-vibecoding-test-strategy` | `media-receipt` |
| 新增、更新与重复执行 | `open-vibecoding-test-strategy` | `business-delta` |
| 共享存储的写入归属 | `open-vibecoding-resource-efficiency` | `exclusive-writer` |
| 实际视口与布局切换 | `open-vibecoding-visual-refinement` | `responsive-transition` |
| 第三方界面与底层能力 | `open-vibecoding-feature-implementation` | `integration-surface` |
| 运行现场的性能归因 | `open-vibecoding-debugging` | `reversible-attribution` |
| 可见、可操作与最终呈现 | `open-vibecoding-test-strategy` | `time-to-usable` |
| 分页列表的关联数据量 | `open-vibecoding-feature-implementation` | `nested-volume` |
| 识别、出处与链接落点 | `open-vibecoding-test-strategy` | `source-destination` |
| 指令与 Skill 的贡献 | `open-vibecoding-benchmark-router` | `context-attribution` |
| 运动轨迹与帧间隔 | `open-vibecoding-visual-refinement` | `motion-continuity` |
| 嵌套操作后的任务连续性 | `open-vibecoding-interaction-design` | `nested-continuity` |
| 图片与视频预览 | `open-vibecoding-test-strategy` | `media-preview` |
| 密码输入与独立显隐 | `open-vibecoding-test-strategy` | `password-visibility` |
| 同期数据与明细跳转 | `open-vibecoding-test-strategy` | `comparable-periods` |
| AI 推荐理由与洞察 | `open-vibecoding-test-strategy` | `recommendation-evidence` |
| 品牌动效与任务状态 | `open-vibecoding-test-strategy` | `brand-motion` |
| 组合输入与快捷键归属 | `open-vibecoding-interaction-design` | `input-action-ownership` |
| 其他入口完成后的执行前复核 | `open-vibecoding-feature-implementation` | `external-completion` |
| 产物的实际执行路径 | `open-vibecoding-acceptance-verification` | `execution-path` |
| 延迟任务的身份归属 | `open-vibecoding-feature-implementation` | `deferred-work-ownership` |
| 用事前预测评估准确度 | `open-vibecoding-product-data-analysis` | `forecast-evaluation` |
| 停用重复服务前核对覆盖 | `open-vibecoding-resource-efficiency` | `redundant-service-coverage` |
