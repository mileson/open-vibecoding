---
name: open-vibecoding-benchmark-router
description: 当用户需要借鉴外部产品、公开仓库或技术做法来改进当前决策时，选择可信来源、核验事实并提炼可迁移原则；不按名称或关键词自动触发。
---

# Open VibeCoding Benchmark Router

当用户要求最佳实践、benchmark、对标、参考设计、产品优化、CLI 优化、Agent harness 优化、AI code review / PR review harness、上下文工程、提示词工程或图标资源时，先判断外部证据能否改变当前决策。

评估上下文或 Skill 的贡献时，读[暴露与归因](references/decision-cases.json)，用实际输入和使用证据约束结论。仅分析本地实验时无需外部对标。

## 核心原则

- 不把对标当成固定关键词匹配。结合用户目标判断参考源是否真的能提升设计、实现、排查、评审、规划或文档质量。
- 不强行对标。环境、权限、账号、普通脚本报错、一次性短问答或与产品/领域设计无关的问题，继续当前任务即可。
- 不默认下载全文、仓库或整站。先保留轻量链接、来源 ID 和适用边界；真正需要事实时再读取。
- 通常只选 1-3 个最相关来源；不要为了显得全面而扩大上下文。
- 不把索引、来源目录或记忆当事实来源；未经核验的外部内容不能作为已确认事实输出。

## 适用意图

- 当前产品、交互、工程、测试或工具决策需要外部做法作为比较证据，而本地项目事实不足以回答。
- 用户想理解某个外部方案为何有效、哪些前提可迁移，以及哪些表面形式不该照搬。
- 用户需要评估设计资源、技术工具或 Agent 工作方式的真实能力与边界。
- 仅凭用户提及某个产品名、术语或网址不自动触发；先判断是否真的需要外部证据。用户不必说出 Skill 名称。

## 路由流程

1. 先识别优化对象：产品诊断、交互设计、研发、测试、Vibe Coding 增强、CLI、skill 体系或具体工具能力。
2. 读取当前工作区证据：`.open-vibecoding/`、`.open-vibecoding/benchmarks/index.md`、`.open-vibecoding/benchmarks/sources.yaml`、`AGENTS.md`、repo-local skills、当前客户端项目引导和相关源码。
3. 本地事实足够时直接验证。还需外部依据时选择最小足够的证据源：公开 GitHub 仓库走 DeepWiki；第三方工具、SDK、CLI 或官方 API 用 Context7；产品官方文档、工程博客和一手资料用官方来源。
4. 形成 Open VibeCoding 设计判断时，明确区分已证实事实、从来源归纳出的设计原则，以及对本项目的推断。
5. 用分析维度提炼可迁移原则，避免照搬表面功能。
6. 如果任务变成大量参考项目行为挖掘、长时间覆盖或需求补全，再路由到 `$open-vibecoding-discovery-loop` 承接持续调研。

## Project Registry

- 项目自己的 `.open-vibecoding/benchmarks/` 优先于 Open VibeCoding 内置 Source Map。
- `sources.yaml` 里的 approved source 是长期可复用参考；`inbox/` 里的 candidate 只表示待确认线索。
- 用 `open-vibecoding benchmark add <url|repo|file>` 写入 candidate，用 `open-vibecoding benchmark approve <id>` 纳入 approved registry。
- 执行或复盘中发现被用户采纳的优质信源时，用 `open-vibecoding benchmark observe <url|repo|file> --notes <text>` 累计 evidence；达到阈值后只推荐 approve，不自动晋级。
- 用 `open-vibecoding benchmark verify` 检查重复来源、失效链接、缺失本地文件和过宽触发规则。

## Source Policy

- GitHub 仓库：需要理解架构、核心模块、关键流程或对标结论时，先用 DeepWiki。默认顺序是 `read_wiki_structure` 1 次，再 `ask_question` 1-2 次；只有在本地源码和已有结论仍不足时才追加。DeepWiki 不可用或覆盖不足时，再回退到 GitHub README、源码和官方文档。
- 官方技术文档：涉及第三方库、框架、API、SDK、MCP、CLI 工具的用法、配置、限制、版本差异或迁移路径时，先检查本地代码、锁文件、README、类型定义；本地不足时再用 Context7，默认顺序是 `resolve_library_id` 1 次，再 `query_docs` 1-2 次。Context7 不足时说明缺口，再补官方文档、源码或其他一手资料。
- 工程文章和产品文档：优先读取当前线上一手页面，只抽取和当前任务相关的观点与设计原则，不复制长文；如果内容可能过时，要说明时效风险。
- 视觉与设计参考：优先吸收结构、节奏、信息组织、资产策略和质量门，不照搬品牌表层风格。需要官方品牌或产品事实时，优先官方站点、官方媒体包、官方设计系统和项目自身 approved benchmark。
- 本地源码优先：当前工作区已经有相关源码时，常规修 bug、查实现、改功能优先读本地代码；DeepWiki 主要用于外部仓库架构理解和对标分析。
- 停止调研：找到足以支持当前决策的 1-3 个高相关来源后停止扩展；候选来源重复时保留更权威、更新或更贴近当前任务的来源。
- 追加调用前先写清“已确认什么、还缺什么”；不要为了同一问题只换个说法反复查询。

## Source Map

- `Fission-AI/OpenSpec`：适合对标 spec 驱动变更流程、change lifecycle、spec 与 execution artifact 分层、动态 agent 指令组装和验证门禁。
- `obra/superpowers`：适合对标 mandatory skill routing、多平台适配、轻量 bootstrap、worktree/subagent 协作和 skill 深浅分层。
- `slavingia/skills`：适合对标 0 到 1 验证、community-first、manual-first delivery、spreadsheet / no-code first、one-thing MVP、付费验证和可逆决策；只吸收适合当前产品诊断的原则，不据此强制创建 PRD。
- CLI 与 skill 体系对标：`larksuite/cli`、`anthropics/skills`、Claude Skills 官方文档、Claude Code Skills 官方文档。
- 长程 Agent 任务：Anthropic long-running agents harness 工程文章。
- 通用 harness：OpenAI harness engineering、LangChain agent harness anatomy。
- AI code review / PR review harness：Nolan Lawson 的 “Using AI to write better code more slowly”、Milvus 关于多模型代码审查辩论/交叉验证的实验文章。
- Context engineering：Manus context engineering、Anthropic context engineering。
- Prompt engineering：OpenAI prompt engineering / prompt guidance、Claude prompt engineering、Gemini prompting strategies。
- 图标获取与设计调用 `$open-vibecoding-icon-system`；来源、用途与许可的当前清单由 `$open-vibecoding-icon-source` 维护。先复用项目家族，外部技术接入按本 Skill 的证据规则核验。

## Evaluation Lenses

- 产品与工作流：用户从哪里开始、如何知道下一步、模糊输入如何变成结构化产物、哪些步骤要保存/展示/恢复，以及哪些精确动作确因宿主安全规则或不可逆后果需要确认；不得把材料缺失变成确认环节。
- Agent 与 Harness：目标、边界、停止条件、工具选择、进度记录、证据、验证结果、失败恢复和人工接管点是否清楚。
- PR 审查 lane：reviewer 是否独立审查、主代理是否先汇总再验证、是否有误报过滤、agreement matrix、严重级别和 merge recommendation。
- 上下文工程：哪些信息常驻、哪些按需检索，是否使用稳定路径、链接和来源 ID 支持 just-in-time 检索，如何处理过期、冲突和可信度。
- 提示词与 Skill 设计：触发描述是否具体但不过度强制，主说明是否短，细节是否按需放到 reference，是否明确不要硬套参考源。
- 图标与视觉资产：先判断用途是 UI、AI 品牌、技术栈、3D 物件还是功能图标；优先选最贴近用途的资源站，再在实现阶段选择合适的代码图标库。
- 前端设计框架：先判断要借的是主题锁定、布局骨架、组件清单、事实前置、素材前置、图片前置还是质量门；把可迁移原则落回 `.open-vibecoding/design/`、repo-local skill、hooks 或测试，不要停留在“参考了几个好看页面”。
- CLI 与开发者体验：命令是否可发现、可组合、可预测；错误信息是否说明发生了什么、影响是什么、下一步怎么做；危险操作是否有确认。

## 设计输出

- 给出 Open VibeCoding 应该内置什么、按场景路由什么，以及哪些证据确实值得保留。
- 如果来源讲 0 到 1 验证或创业判断，把“社区契合 -> 当前替代与痛点证据 -> 手工/表单/no-code 桥接 -> 付费验证 -> 产品化门槛 -> 增长纪律”作为产品诊断策略，不生成固定 PRD 模板。
- 优先把结论落到 `CANONICAL_SKILLS`、repo-local skills、AGENTS/CLAUDE/Cursor 生成规则、hooks 或测试，而不是停留在口头建议。
- 不把外部项目整包复制进 Open VibeCoding；只吸收可验证的诊断、路由、工具增强和用户体验原则。
- 需要显式说明时，简短写出参考了哪个来源、借鉴点、适用原因、不照搬边界，以及落到当前任务的具体决策。

## Stop Rule

- 同一来源默认只做一次结构理解和一到两次聚焦问题；证据足够支撑当前决策后立即停止调研。
- 如果 DeepWiki、Context7 或官方资料覆盖不足，明确说明缺口，再把后续结论标为推断。

## 参考资料

- `references/benchmark-sources.md`
- `references/source-policy.md`
- `references/evaluation-lenses.md`
