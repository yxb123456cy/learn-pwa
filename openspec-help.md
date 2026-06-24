# OpenSpec 使用文档

OpenSpec 是一个基于结构化工件（Artifacts）的实验性开发工作流系统。它通过引导式的步骤，帮助开发者从探索想法、生成规范、实施代码到验证和归档，完成全生命周期的代码变更（如新功能开发、Bug 修复或代码重构）。

你可以通过在对话中直接输入或调用对应的 Skill 命令来驱动 OpenSpec 的各个流程。

## 🚀 快速入门

- **`openspec-onboard` (新手引导)**
  为 OpenSpec 提供引导式的入门教程。它会通过旁白和真实的基于代码库的操作，带你完整走完一个工作流循环。建议初次使用的用户从此开始。

## 💡 探索与规划

- **`openspec-explore` (探索模式)**
  进入探索模式——你的思考伙伴。当你需要在开始变更前或变更期间探索想法、调查问题、梳理或澄清需求时使用。

- **`openspec-new-change` (新建变更)**
  启动一个新的 OpenSpec 变更。当你想要通过结构化、循序渐进的方式来创建新功能、修复 Bug 或进行代码修改时使用。

- **`openspec-propose` (提议变更)**
  一步生成所有变更工件（Artifacts）。当你想要快速描述你的构建需求，并立即获得包含设计、规范和任务的完整实施提案时使用。

## 🔄 推进与生成工件

- **`openspec-continue-change` (继续变更)**
  通过创建下一个工件来继续推进当前的 OpenSpec 变更。当你想推进变更流程、创建下一个工件或继续你的工作流时使用。

- **`openspec-ff-change` (快进变更)**
  快进生成所有 OpenSpec 工件。当你想快速创建实施所需的所有工件，而不需要一步步单独确认生成时使用。

## 💻 实施与验证

- **`openspec-apply-change` (实施变更)**
  实施 OpenSpec 变更中的开发任务。当你想要开始编写代码、继续实施或逐步完成任务列表时使用。

- **`openspec-verify-change` (验证变更)**
  验证代码实施是否与变更工件的要求相匹配。当你想要在归档之前，验证实施是否已完成、正确且逻辑连贯时使用。

## 📁 同步与归档

- **`openspec-sync-specs` (同步规范)**
  将变更中的增量规范（Delta Specs）同步到主规范（Main Specs）中。当你想要更新主规范但暂时不想归档该变更时使用。

- **`openspec-archive-change` (归档变更)**
  在实验性工作流中归档已完成的变更。当代码实施完毕，你想最终确定并归档该变更时使用。

- **`openspec-bulk-archive-change` (批量归档)**
  一次性归档多个已完成的变更。当你有几个并行的变更需要一起归档时使用。

---

## 📋 标准工作流示例

1. **探索需求:** 遇到复杂问题，先用 `openspec-explore` 理清思路。
2. **发起变更:** 使用 `openspec-new-change` 逐步创建，或用 `openspec-propose` 一键生成提案。
3. **完善工件:** 视情况使用 `openspec-continue-change` 步进，或用 `openspec-ff-change` 快进生成所有依赖工件。
4. **开发实施:** 使用 `openspec-apply-change` 依据生成的任务列表开始编写代码。
5. **代码验证:** 开发完成后，用 `openspec-verify-change` 检查代码是否符合规范与设计要求。
6. **同步/归档:** 确认无误后，通过 `openspec-archive-change` 归档本次变更，结束该工作流。
