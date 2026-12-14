# 阶段课程校验边界 · v2 / 首个单元

这是当前校验器支持的范围。新版教学角色和入门课包属于设计稿。引入前先为跟练、回忆和迁移分别补充正反样例及旧档测试。原有保护仍生效，不能直接把新版提案写进现行 JSON。

## 两道独立门，不用示例代替交付

1. 完成阶段 0B 后，构建器只发行核准清单中的两包。用 `node tests/stage-validate.mjs --contract-only` 对比 1–116 的原始 JS 与 0A/0B 两份 JSON，核对稳定 ID、依赖拓扑、图解、选错回看、分写格式。此模式明示 **阶段 1 验证课数为零**，禁止阶段 1 的源码或产物混入。最小正、反例只在测试中使用：`tests/fixtures/stage-v2-sample.mjs` 的第二个样本仅向 FAQ 塞入一个修复答案，必须拒绝。额外音频样本只检查结构边界，不计课程、盲听、学业或授权证据。
2. v2 全部约定能力与原站回归先过，获准发布完整单元后，`node tests/stage-validate.mjs` 同时要求明确的 ESM 作者入口、对应编译输出、整单元的固定词形与语义测试。只有一份或多余未登记阶段一律失败。任何课程源、未来课 JSON、试验页面都不能为了“先备着”放进公开根目录。尚无阶段 1 时，默认 CLI 只跑第一道门，不声称上过课。

## 作者源、数据与浏览器

- 构建期 `src/stages/stage-1.js` 导出 `lessons`，它是完全可序列化的数组。按单元显式合入，禁止扫描目录自动发布。浏览器读取相对路径 `stages/stage-1.json`，不是直接求值作者 JS。包外壳为 `{schema:2,stage:'stage-1',first:117,last:121,lessons:[...]}`；下一单元获准才改 last。旧的 stage-0a 与 stage-0b 的 lesson 行分别为 `{course,guide,studyMaps,wrongStepByChoice,writingFormats}`，后三项没有就是 null。
- 当前可执行样例见 [stage-v2-sample.mjs](../tests/fixtures/stage-v2-sample.mjs)。课号从 1 起算，ID 和版次独立于页面索引，在全量前置有向图中不能重复或指向未来。每个步骤都有真实正字、中文义、讲解和示范声音元数据。图是 `[kind,caption,...三列行]`，类型包括 parts、stack、flow、matrix、tree、timeline、register；颜色不能是唯一线索。比较日语隐藏时，中文要独立成立。
- `vocabNew[].reviewOf` 指已见词形的来源。新义可能仍需细教，不能据此把复现词都计作新增词。词典注音独立于词头，需有规则或词典依据。每单元用固定词形清单分别审核正字、读音、故意错形及词形接续；不可现从被测数据生成一份“白名单”。
- `checks[].choices[]` 各含 `correct, text, why, backStep`。回看锚点从 1 起算，错因须说清直觉、当下检验动作和同一步号。不能按选项原下标猜正确答案；所有已答练习要保留当前现场。
- `production=p1`、`revisit=d1/d4/d11`、`repairVariants=v1/v2/…`。第 1 单元的产出为 write/ime。各题独立配置 `format`（sentence、pair、sort、label、dialogue）、`acceptableNotes`、`rubric`、`hint`、`modelWhy`、`backStep`。提交时先 NFC，逐条完整比对 `accepted`；不全局吞标点或空格。规范容许式可同槽列出，不能换数字、空格或标点另计一次迁移。说“题目限定”不等于否定其他表达在真实韩语中的存在。
- 未提交时不得把 `accepted`、`modelWhy`、未答选项反馈、正确标志、读屏提示或跨字段串联的完整答案塞进页面。词表连排、朗读词接首列、每张图行列、FAQ、对照、提示和回看等都查。较早 1–35 课只豁免旧站已出现过的辨认练习，未曝光旧题继续按完整词边界保护；36 课后检查韩文连串。各题订正后展示的整串也不能把其他题的独立答案送出。
- 盲听需 `blind:true`、正字稿、来源类型、次数、0.8/1.0/1.15 速度，题干和选项不得包含整份逐字稿。TTS 不得作听力证据；真人条目的出处、许可、审校记录必须人工核对原文件及签署，不是填字符串就能验真。普通步骤音频仅示范，`blind:false,evidence:false,clipId:null`。测“按钮存在”不等于验证发音。
- 此校验器只实现当前首批需要的结构、语义与防退化检查。听力盲屏、组合态判分、首屏加载、持久化、语音许可、跨标签页、导入导出、安全回滚仍须各自的行为测试；写作原稿纸、iBT、口语、词根卡、后续阶段新题型不得套用本单元的句子判分或在未实现时放行。

## 可复用接口

`legacyIndex({course,guides,studyMaps})` 生成只读旧题索引；`validateStage1(lessons,prior)` 检查从 117 开始的连续数组及其与旧题的碰撞。`checkUnitOne(lessons.slice(0,5),prior)` 做精确 ID、前置、词形、动形词分类、否定与肯定容许式、地点存在表达和称呼标签核验。新增单元必须另附相应的固定教学断言，按已验证单元顺序扩充 CLI；不能删掉先前检查。开发中的预约答案库只允许用于私有草稿扫描，正式入口不接受预约或占位。

## 进阶课总目

`node build.mjs` 与 `node scripts/build-curriculum-manifest.mjs` 均从同一份构建器核准清单生成 `curriculum/manifest.json`，不扫描草稿。当前是空总目，表示第 117 课起尚无已核准课。不能另放 `curriculum/level-N.json` 来绕过分卷门禁。目录适配器只在内存测试了 1.1 的投影，不能用于授予发布资格；正式启用前仍须对齐作者源、单元语义白名单、界面读取和逐题交互验证。可单跑 `node tests/curriculum-release.mjs` 核对总目与分卷，以及缺课、串卷、同量换包等反例。
