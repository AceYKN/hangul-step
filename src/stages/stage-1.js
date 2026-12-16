// Stage 1 · Unit 1.1 (Lessons 117–121): 韩语句子骨架与词典形解码
// Canonical v2 authoring source. Compiled into stages/stage-1.json by lib/site-build.mjs.
// Keep completely JSON-serializable, NFC-normalized, and spoiler-free across all stages.

const demoAudio = text => ({
  text,
  clipId: null,
  blind: false,
  speed: ['1.0', '0.8'],
  evidence: false
})

const choice = (text, correct, why, backStep) => ({ text, correct, why, backStep })

export const lessons = [
  // ===========================================================================
  // Lesson 117: l1-sov-word-order — 谁在看谁
  // ===========================================================================
  {
    lessonNo: 117,
    lessonId: 'l1-sov-word-order',
    stage: 'topik1-1',
    unitId: 'u1-01',
    edition: 1,
    title: '谁在看谁',
    focus: '主语（이/가）+ 宾语（을/를）+ 句末谓词的韩语语序',
    goal: '看清韩语用名词后面的助词标角色、把动作放在句末；即使前两项调换位置，也能准确认出谁在做动作、对象是谁，并写出中性完整句。',
    prerequisites: ['s28-first-verbs', 's48-stage0-capstone'],
    register: ['해요체'],
    vocabNew: [
      { ko: '강아지', pos: '名词', zh: '小狗', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '오리', pos: '名词', zh: '鸭子', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '사자', pos: '名词', zh: '狮子', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '거북이', pos: '名词', zh: '乌龟', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '원숭이', pos: '名词', zh: '猴子', role: 'receptive', hanja: null, reading: null, ruleRef: null },
      { ko: '곰', pos: '名词', zh: '熊', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '先看中性语序：谁 + 看什么 + 动作放最后',
        display: '강아지가 거북이를 봐요.',
        gloss: '小狗看乌龟。',
        body: '中文习惯说“小狗看乌龟”，动作夹在中间；韩语则把动作稳稳放在句末，先交代“谁（강아지가）”，再交代“看什么（거북이를）”，最后才说动作“看（봐요）”。这三块各自独立，中间要留一个空格。',
        diagram: [
          'flow',
          '韩语中性完整句三步骨架',
          ['发起动作（主语）', '강아지가', '无收音贴 가'],
          ['承受动作（宾语）', '거북이를', '无收音贴 를'],
          ['核心动作（谓词）', '봐요.', '永远稳居句末']
        ],
        audio: demoAudio('강아지가 거북이를 봐요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '角色看助词，不靠左右位置死猜',
        display: '거북이를 강아지가 봐요.',
        gloss: '小狗看乌龟（强调“看的是乌龟”）。',
        body: '把前两块左右对调，意思依然是“小狗看乌龟”，绝不是“乌龟看小狗”！因为“谁在看”绑定在 가 身上，“被看的对象”绑定在 를 身上。听和读韩语时，眼睛要先抓紧贴名词屁股后面的那个字。',
        diagram: [
          'matrix',
          '位置可微调，助词定角色',
          ['中性顺序', '강아지가 거북이를 봐요.', '小狗看乌龟'],
          ['宾语提前强调', '거북이를 강아지가 봐요.', '依然是小狗看乌龟'],
          ['角色互换', '거북이가 강아지를 봐요.', '换了助词，变成乌龟看小狗']
        ],
        audio: demoAudio('거북이를 강아지가 봐요.')
      },
      {
        stepNo: 3,
        kind: 'decompose',
        title: '末格有没有收音，决定贴哪一张标签',
        display: '곰이 오리를 봐요.',
        gloss: '熊看鸭子。',
        body: '给新名词贴标签时，只看这个名词“最后一格的底下”。곰 底下有收音 ㅁ，作主语贴 이（곰이）；오리 最后一格 리 没有收音，作宾语贴 를（오리를）。反过来，如果是鸭子看熊，就换成 오리가 곰을 봐요.——收音规则和阶段 0 学的一模一样。',
        diagram: [
          'parts',
          '看末格收音选主宾助词',
          ['有收音（곰）', '主语 이 / 宾语 을', '곰이 / 곰을'],
          ['无收音（오리）', '主语 가 / 宾语 를', '오리가 / 오리를']
        ],
        audio: demoAudio('곰이 오리를 봐요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '书面完整句的边界：助词紧贴名词，词间留空',
        display: '사자가 원숭이를 봐요.',
        gloss: '狮子看猴子。',
        body: '真实聊天里韩国人有时会省略助词，或把补充成分追到句尾。但初学建立语感阶段，我们先练“主语 + 宾语 + 谓词”的规范中性完整句：助词紧贴名词绝不空格，三个词块之间各空一格，句末加半角句号。',
        diagram: null,
        audio: demoAudio('사자가 원숭이를 봐요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么韩语语序调换了意思却不变？',
          body: '中文缺少主宾格助词，主要靠“动前为主、动后为宾”的语序分角色，所以“狗看龟”和“龟看狗”一换位置就翻脸。韩语用 이/가 和 을/를 把角色直接贴在名词身上，语序就腾出来表达说话焦点——不过谓词始终守在句尾，绝不跑到主宾中间。',
          backStep: 2
        },
        {
          title: '为什么不在这里教口语省略？',
          body: '如果你还没把 이/가 和 을/를 的分工练成条件反射，一上来就省助词，遇到长句和定语从句时很容易彻底分不清谁对谁做了什么。先把完整骨架写稳，后面自然会顺畅听懂口语里的省略。',
          backStep: 4
        }
      ],
      traps: [
        {
          id: 'role-by-order',
          title: '按中文左右顺序猜主语',
          body: '看见排在句首的名词就当主语，容易把“宾语提前句”读反。先找紧贴名词后面的主语助词与宾语助词，再判断谁看谁。',
          counterExample: '거북이를 강아지가 봐요. 里排第一的是乌龟，但贴着宾语标记，它是被看的对象。',
          backStep: 2
        },
        {
          id: 'coda-mismatch',
          title: '有收音和无收音助词贴反',
          body: '只看名词最后一格有没有底下的收音：有收音贴 이（主语）/ 을（宾语），无收音贴 가（主语）/ 를（宾语），别看前面几格。',
          counterExample: '강아지 末格 지 无收音，贴 가 / 를；곰 末格有收音 ㅁ，贴 이 / 을。',
          backStep: 3
        },
        {
          id: 'svo-space',
          title: '把动作夹到中间，或把助词空开写',
          body: '韩语中性完整句把动作放句末，助词必须紧贴名词，不能在名词与助词之间加空格。',
          counterExample: '不要照中文把 봐요 夹到中间（강아지가 봐요 거북이를 错），也不要把助词空开（강아지 가 错）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '如果我想用更自然的语序写答案，主语在前还是宾语在前？',
        a: '没有特殊强调时，中性标准顺序永远是「主语 + 宾语 + 谓词」。本单元所有写作练习都默认按中性完整句作答。'
      },
      {
        q: '连读时 곰이 读作 [고미]，写的时候要写成 고미 吗？',
        a: '绝对不要！连读只发生在嘴里，纸上永远保留原词加助词，不按读音改写。'
      }
    ],
    l1Trap: '中文靠“谁在动词前”定主语，导致初学者总想把动作夹到中间，或者一见宾语提前就把角色读反；韩语一定先看助词，且动作落句尾。',
    compareJa: {
      text: '日语同样是“主语 + 宾语 + 谓词”且靠助词 が / を 标角色，能直接正迁移；但韩语的助词要按前词末格有无收音二选一，日语没有收音分形。',
      examples: [
        ['子犬が亀を見ます。', '강아지가 거북이를 봐요.'],
        ['熊がアヒルを見ます。', '곰이 오리를 봐요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'read',
        backStep: 2,
        trapId: 'role-by-order',
        prompt: '读句子「오리를 곰이 봐요.」，画面里是谁在看谁？',
        audio: null,
        choices: [
          choice('熊在看鸭子', true, '对了！熊后面贴着主语标记，鸭子后面贴着宾语标记，不管谁排前面，都是熊在看鸭子。', 2),
          choice('鸭子在看熊', false, '你按中文左右顺序把排第一的词当成主语了。先圈出两个名词后面的助词，再判断谁贴着主语标记。回看第 2 步。', 2),
          choice('两只动物互相看', false, '句中只有单向的主语标记和宾语标记，并没有“互相”的成分。先把两个助词各自对应的角色标出来。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 3,
        trapId: 'coda-mismatch',
        prompt: '想表达“猴子看小狗”，给主语「원숭이」和宾语「강아지」贴助词，哪组正确？',
        audio: null,
        choices: [
          choice('원숭이가 / 강아지를', true, '完全正确！两个名词最后一格都没有收音，主语贴无收音主格，宾语贴无收音宾格。', 3),
          choice('원숭이이 / 강아지를', false, '你给没有收音的末格贴了有收音主格。盯住猴子的最后一格，看看底下有没有辅音收尾。回看第 3 步。', 3),
          choice('원숭이가 / 강아지을', false, '你给无收音名词小狗贴了有收音宾格。看清最后一格底下是空的，应该选无收音宾格。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'spacing',
        backStep: 4,
        trapId: 'svo-space',
        prompt: '下面哪一句的语序和空格完全符合中性完整句规范？',
        audio: null,
        choices: [
          choice('사자가 원숭이를 봐요.', true, '标准！主语 + 宾语 + 谓词，助词紧贴名词，三块之间各留一格空格。', 4),
          choice('사자 가 원숭이 를 봐요.', false, '你把助词和前面的名词用空格拆开了。把名词连同助词圈成一整块，只在词块之间留空。回看第 4 步。', 4),
          choice('사자가 봐요 원숭이를.', false, '你套用了中文“主—动—宾”语序把动作放到了中间。把动作稳稳挪到整句最后再核对。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 3,
      trapId: 'role-by-order',
      prompt: '看反向场景：这次是“鸭子”在看“狮子”。用中性完整句写出这句韩语（助词不省，句末加半角句号）。',
      accepted: ['오리가 사자를 봐요.'],
      acceptableNotes: '中性完整句先写主语、再空一格写宾语、最后写礼貌体动作并加半角句号；口语虽可调整前两项顺序，本题限定中性标准语序。',
      hint: '先找看的那一方（鸭子）贴主语助词，再找被看的对象（狮子）贴宾语助词，最后放句末动作。',
      modelWhy: '两个动物名末格均无收音，发起者鸭子贴无收音主格，对象狮子贴无收音宾格，动作放句末。',
      rubric: ['主语在前、宾语在后、动作在句末。', '助词紧贴名词，三个词块之间各空一格。', '句末加半角句号。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'coda-mismatch',
        prompt: '延时回忆：写出中性完整句“乌龟看熊。”（助词不省，句末加半角句号）',
        accepted: ['거북이가 곰을 봐요.'],
        acceptableNotes: '乌龟末格无收音，熊末格有收音；词块之间留一格空格。',
        hint: '先检查乌龟最后一格有没有收音，再检查熊底下有没有收音。',
        modelWhy: '乌龟无收音作主语配无收音主格，熊有收音作宾语配有收音宾格，动作放句末。',
        rubric: ['主语与宾语助词按末格收音选对。', '三块之间空格规范且句末有句号。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'coda-mismatch',
        prompt: '间隔复测：写出中性完整句“狮子看小狗。”',
        accepted: ['사자가 강아지를 봐요.'],
        acceptableNotes: '中性语序先主后宾，助词紧贴名词不空格。',
        hint: '两个名词末格都无收音，依次贴对应主宾助词。',
        modelWhy: '狮子和小狗末格均无收音，分别贴无收音主格与宾格，句末落动作。',
        rubric: ['确认主语是狮子、宾语是小狗。', '检查空格与句号。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'role-by-order',
        prompt: '远期保持：写出中性完整句“熊看乌龟。”',
        accepted: ['곰이 거북이를 봐요.'],
        acceptableNotes: '熊底下有收音，主格选闭音节助词；连读不改变拼写。',
        hint: '先给有收音的“熊”贴主格助词，再给无收音的“乌龟”贴宾格助词。',
        modelWhy: '熊有收音贴闭音节主格，乌龟无收音贴无收音宾格，动作放句末。',
        rubric: ['保留原拼写，不按连读误写。', '主宾顺序与空格正确。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'role-by-order',
        prompt: '错后变式：写出中性完整句“猴子看狮子。”',
        accepted: ['원숭이가 사자를 봐요.'],
        acceptableNotes: '两个名词末格都无收音，按主—宾—动顺序书写。',
        hint: '先确认谁在看（猴子），再把动作放最后。',
        modelWhy: '猴子作主语贴无收音主格，狮子作宾语贴无收音宾格，动作落句末。',
        rubric: ['核对主宾角色没有写反。', '核对助词与空格。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'coda-mismatch',
        prompt: '错后变式：写出中性完整句“小狗看熊。”',
        accepted: ['강아지가 곰을 봐요.'],
        acceptableNotes: '小狗末格无收音，熊末格有收音；三个词块间留空格。',
        hint: '检查“熊”的收音决定宾语助词。',
        modelWhy: '小狗无收音贴无收音主格，熊有收音贴有收音宾格，动作放句末。',
        rubric: ['核对宾语助词没有贴反。', '核对空格与句号。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['阅读：基础主宾角色识别', '听力：简单人物/动物动作图配对']
    }
  },

  // ===========================================================================
  // Lesson 118: l1-dict-form-pos — 从会说的词找到词典形
  // ===========================================================================
  {
    lessonNo: 118,
    lessonId: 'l1-dict-form-pos',
    stage: 'topik1-1',
    unitId: 'u1-01',
    edition: 1,
    title: '从会说的词找到词典形',
    focus: '词典形（词干 + 다）与动词（동사）/ 形容词（형용사）区分',
    goal: '把阶段 0 会说的 봐요、커요 对上词典形 보다、크다；学会去掉 다 找词干，并凭词义分辨动作动词和状态形容词。',
    prerequisites: ['s28-first-verbs', 'ref-p04-h-aspiration', 'l1-sov-word-order'],
    register: ['해요체', '词典形'],
    vocabNew: [
      { ko: '보다', pos: '动词', zh: '看', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's28-first-verbs' },
      { ko: '크다', pos: '形容词', zh: '大、高', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's28-first-verbs' },
      { ko: '자다', pos: '动词', zh: '睡觉', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '작다', pos: '形容词', zh: '小', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '좋다', pos: '形容词', zh: '好', role: 'productive', hanja: null, reading: '[조타]', ruleRef: '标准发音法第 12 条（专题 R04）' },
      { ko: '읽다', pos: '动词', zh: '读', role: 'productive', hanja: null, reading: '[익따]', ruleRef: '标准发音法第 11、23 条（专题 R08）' },
      { ko: '싸다', pos: '形容词', zh: '便宜', role: 'receptive', hanja: null, reading: null, ruleRef: null },
      { ko: '마시다', pos: '动词', zh: '喝', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 's28-first-verbs' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '查词典时找不到 봐요，要查 보다',
        display: '보다',
        gloss: '看（词典原形）。',
        body: '阶段 0 我们已经会用 봐요（看）和 커요（大），但打开韩国词典，里面收的不是 봐요，而是以 다 结尾的词典形：보다（看）、크다（大）。把末尾的 다 去掉，剩下的 보-、크- 就是词干——以后所有变形都从词干出发。',
        diagram: [
          'parts',
          '会说的口语形 ↔ 词典形与词干',
          ['口语礼貌形', '词典原形', '去掉 다 找词干'],
          ['봐요（看）', '보다', '보-'],
          ['커요（大）', '크다', '크-']
        ],
        audio: demoAudio('보다')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '动词表动作，形容词表性质或状态',
        display: '자다',
        gloss: '睡觉（动词）。',
        body: '韩语词典里，以 다 结尾的词分成两大阵营：动词（동사，例如 보다 동사）表示看得见或做出来的动作变化，比如看、睡觉、读、喝；形容词（형용사，例如 크다 형용사）表示事物的大小、好坏、贵贱等性质状态，比如大、小、好、便宜。记准这两个韩语词性标签，练习里要亲手给新词贴标签！',
        diagram: [
          'matrix',
          '两类词典形一眼分清',
          ['动词（동사）', '动作、行为、变化', '看 / 睡觉 / 读 / 喝'],
          ['形容词（형용사）', '性质、大小、感受、状态', '大 / 小 / 好 / 便宜']
        ],
        audio: demoAudio('자다')
      },
      {
        stepNo: 3,
        kind: 'morphology',
        title: '记住两个贴身发音提醒：좋다[조타] 与 읽다[익따]',
        display: '좋다',
        gloss: '好（形容词，读作 [조타]）。',
        body: '词典形末尾紧贴着 다，遇到特殊收音时会顺嘴变音：좋다 的收音 ㅎ 撞上 ㄷ 送气化读作 [조타]（原理可按需查阅专题 R04）；双收音 읽다 念右边 ㄱ 并令 ㄷ 紧音读作 [익따]（专题 R08）。纸上拼写始终不变。',
        diagram: null,
        audio: demoAudio('좋다')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '形容词自己就能撑起一句，别多加“是”',
        display: '작다',
        gloss: '小（形容词，可直接作谓语）。',
        body: '韩语形容词不需要在前面硬加“是”或“很”，自己就能直接做句子的谓语——就像阶段 0 的 나무가 커요.（树大）。另外，现阶段我们先把已知词义的词典形拆清词干、分清动形，下一单元再学怎样从任意词干推导出礼貌体。',
        diagram: null,
        audio: demoAudio('작다')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么一定要在 1 级开头分清动词和形容词？',
          body: '因为韩语里很多高频语法对动词和形容词“区别对待”：比如正在进行 -고 있다 不能随便接形容词，修饰名词时动词和形容词接法不同，书面体也有专门区分。今天把动形界线划清，后面 2–6 级能少踩一半坑。',
          backStep: 2
        },
        {
          title: '为什么暂时不让你从任意 해요체 倒推词典形？',
          body: '像 봐요 → 보다、커요 → 크다 涉及元音缩约和 ㅡ 脱落，没有学过单元 1.2 的推导规律时硬倒推容易猜错。先正向认准词典形和词干，下一单元就能顺理成章打通双向转换。',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'stem-keep-da',
          title: '误把末尾的 다 也算进词干',
          body: '다 只是词典形尾巴，找词干时一定要把末尾的 다 切掉，剩下的部分才是真正参与变形的词干。',
          counterExample: '보다 的词干是 보-（不带 다）；작다 的词干是 작-（不带 다）。',
          backStep: 1
        },
        {
          id: 'pos-confusion',
          title: '把表示状态性质的词错判为动词',
          body: '判断动形先想中文画面：能不能“主动去做这个动作”？睡觉、读书、喝水是动作（동사）；大、小、好、便宜描述特征或感受，属于形容词（형용사）。',
          counterExample: '좋다（好）是形容词；后面学到的 좋아하다（喜欢）才是动词。',
          backStep: 2
        },
        {
          id: 'sound-spelling-mix',
          title: '按读音把 좋다 错拼成 조타',
          body: 'ㅎ 撞上 ㄷ 读作送气音是嘴里的连读规律，查词和写字必须保留词干原收音 ㅎ。',
          counterExample: '좋다 读 [조타] 但写 ㅎ；읽다 读 [익따] 但写 ㄺ。',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '韩语词典里为什么几乎所有动词形容词都以 다 结尾？',
        a: '다 是韩语谓词的词典基本形标记（类似中文查动词时不带“了、着、过”）。所有语法接续都要先把末尾摘掉，露出词干。'
      },
      {
        q: '“好”在中文里有时能说“好起来”，那它在韩语里算动词吗？',
        a: '不算。单看表示“好、不错”的状态时，它是标准形容词；“变好”是后面要学的派生动词。'
      }
    ],
    l1Trap: '中文动词形容词界线较松，且常用“很”或“是”连接；韩语不仅严格区分动词和形容词，形容词还能直接作句末谓语，千万别额外塞“是”。',
    compareJa: {
      text: '日语把い形容词、な形容词和动词分得形态很不同；韩语动词和形容词词典形外表都以 다 结尾，表面看不出来，必须结合词义和词典标注来记词性。',
      examples: [
        ['見る（動詞）', '보다'],
        ['大きい（形容詞）', '크다']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'stem-keep-da',
        prompt: '词典形「읽다（读）」去掉词典形尾巴后，真正的词干是哪一块？',
        audio: null,
        choices: [
          choice('읽', true, '准确！摘掉末尾的尾巴，留下的双收音块就是词干。', 1),
          choice('읽다', false, '你把词典形尾巴也保留在词干里了。先划掉最后一格，只看前面剩下的部分。回看第 1 步。', 1),
          choice('익', false, '你把停顿读音当成了词干拼写。回到词典原字形，不要改动底下的双收音。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'pos-confusion',
        prompt: '下面哪一组全都是“形容词”？',
        audio: null,
        choices: [
          choice('크다、작다、좋다', true, '对了！“大、小、好”都在描摹事物的性质或评价，全是形容词。', 2),
          choice('보다、크다、좋다', false, '你把表示动作的“看”混进了形容词组。先问自己哪一个词表示眼睛发出的动作，把它挑出来。回看第 2 步。', 2),
          choice('자다、읽다、작다', false, '这里面“睡觉”和“读”都是动作动词。只保留表示大小、好坏等特征的词。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 3,
        trapId: 'sound-spelling-mix',
        prompt: '词典形「좋다（好）」的正确拼写和自然读音配对是哪一项？',
        audio: null,
        choices: [
          choice('写 좋다，读 [조타]', true, '非常清楚！收音 ㅎ 遇到 ㄷ 送气化读作送气音，但书写始终保留原收音。', 3),
          choice('写 조타，读 [조타]', false, '你直接把送气后的读音搬进了正字拼写。先记词干原貌，读音变化不改字形。回看第 3 步。', 3),
          choice('写 좋다，读 [졷다]', false, '你忽略了收音 ㅎ 遇 ㄷ 会合并送气的规律。两者碰面要一起送气，再核对读音标示。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sort',
      backStep: 2,
      trapId: 'pos-confusion',
      prompt: '词性判断：请写出本课词卡里“喝”和“便宜”的词典形与韩语词性标签，按「词典形 词性, 词典形 词性」格式排列（先“喝”，再“便宜”，不加句号）。',
      accepted: ['마시다 동사, 싸다 형용사'],
      acceptableNotes: '每个词典形与韩语词性标签之间空一格，两组之间用半角逗号加一个空格分隔。',
      hint: '“喝”是人主动做的动作，“便宜”是商品的价格属性；词性标签见第 2 步。',
      modelWhy: '前者表示饮用动作，属于动词；后者表示价格低廉的属性，属于形容词。',
      rubric: ['依次写出两个准确词典形与对应韩语词性标签。', '核对空格与半角逗号格式。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sort',
        backStep: 2,
        trapId: 'pos-confusion',
        prompt: '延时回忆：按「词典形 词性, 词典形 词性」格式，依次标出“睡觉”和“小”的词典形与韩语词性。',
        accepted: ['자다 동사, 작다 형용사'],
        acceptableNotes: '两组之间用半角逗号和一个空格连接，不加句号。',
        hint: '先判断哪一个是动作，哪一个是大小状态。',
        modelWhy: '睡觉是动作动词，小是状态形容词。',
        rubric: ['词典形拼写准确，动形标签无误。', '核对逗号与空格。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sort',
        backStep: 2,
        trapId: 'pos-confusion',
        prompt: '间隔复测：按同样格式依次标出“读”和“好”的词典形与韩语词性。',
        accepted: ['읽다 동사, 좋다 형용사'],
        acceptableNotes: '保留词典形原拼写（含双收音与喉音收尾），不按读音改写。',
        hint: '“读”是行为动作，“好”是评价性质。',
        modelWhy: '前者为动作动词，后者为评价形容词。',
        rubric: ['双收音与原收音拼写准确。', '动形标签与格式准确。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sort',
        backStep: 2,
        trapId: 'pos-confusion',
        prompt: '远期保持：按同样格式依次标出“便宜”和“看”的词典形与韩语词性。',
        accepted: ['싸다 형용사, 보다 동사'],
        acceptableNotes: '注意先后顺序：先写“便宜”，再写“看”。',
        hint: '这次把形容词放在前面，动词放在后面。',
        modelWhy: '价格便宜是属性形容词，看是动作动词。',
        rubric: ['先后顺序与题意一致。', '动形分类准确。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sort',
        backStep: 2,
        trapId: 'pos-confusion',
        prompt: '错后变式：按同样格式依次标出“大”和“喝”的词典形与韩语词性。',
        accepted: ['크다 형용사, 마시다 동사'],
        acceptableNotes: '先写“大”，再写“喝”；中间用半角逗号加空格。',
        hint: '先分清“大”是属性，“喝”是动作。',
        modelWhy: '前者为形容词，后者为动词。',
        rubric: ['顺序与动形标注正确。', '空格与逗号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sort',
        backStep: 2,
        trapId: 'pos-confusion',
        prompt: '错后变式：按同样格式依次标出“看”和“小”的词典形与韩语词性。',
        accepted: ['보다 동사, 작다 형용사'],
        acceptableNotes: '先写“看”，再写“小”。',
        hint: '“看”是动词，“小”是形容词。',
        modelWhy: '前者为动作动词，后者为状态形容词。',
        rubric: ['动形标签准确。', '标点空格符合格式。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['词汇：词典形检索与词性判别', '语法：后续动形分轨变形基础']
    }
  },

  // ===========================================================================
  // Lesson 119: l1-ida-anida — 纠正别人的猜测
  // ===========================================================================
  {
    lessonNo: 119,
    lessonId: 'l1-ida-anida',
    stage: 'topik1-1',
    unitId: 'u1-01',
    edition: 1,
    title: '纠正别人的猜测',
    focus: '名词否定判断句「N이/가 아니에요.」与肯定「N이에요/예요.」',
    goal: '把阶段 0 会说的 아니요, ~예요/이에요 升级为完整否定判断句：给被否定的名词贴上 이/가，再用空格接 아니에요，最后给出正确答案。',
    prerequisites: ['s20-deny-correct', 's28-first-verbs', 'l1-dict-form-pos'],
    register: ['해요체'],
    vocabNew: [
      { ko: '학생', pos: '名词', zh: '学生', role: 'productive', hanja: '學生', reading: '[학쌩]', ruleRef: '标准发音法第 23 条（专题 R10）', reviewOf: 's23-self-intro-name' },
      { ko: '선생님', pos: '名词', zh: '老师', role: 'productive', hanja: '先生님', reading: null, ruleRef: null },
      { ko: '회사원', pos: '名词', zh: '公司职员', role: 'productive', hanja: '會社員', reading: null, ruleRef: null },
      { ko: '간호사', pos: '名词', zh: '护士', role: 'productive', hanja: '看護師', reading: null, ruleRef: null },
      { ko: '가수', pos: '名词', zh: '歌手', role: 'productive', hanja: '歌手', reading: null, ruleRef: null },
      { ko: '요리사', pos: '名词', zh: '厨师', role: 'productive', hanja: '料理師', reading: null, ruleRef: null },
      { ko: '기자', pos: '名词', zh: '记者', role: 'receptive', hanja: '記者', reading: null, ruleRef: null },
      { ko: '아니다', pos: '形容词', zh: '不是', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '有收音名词的完整否定：학생이 아니에요.',
        display: '학생이 아니에요.',
        gloss: '不是学生。',
        body: '阶段 0 我们会先说 아니요 摆手否认，现在升级成完整的“不是某身份/某物”。因为 아니다（不是）是一个独立词，前面的名词要先贴上 이/가，再空一格写 아니에요。학생 末格 생 有收音 ㅇ，所以写 학생이 아니에요.。',
        diagram: [
          'parts',
          '肯定判断 vs 否定判断结构对照',
          ['肯定（紧贴名词）', '학생이에요.', '名词 + 이에요/예요（不空格）'],
          ['否定（助词 + 空格）', '학생이 아니에요.', '名词 + 이/가 + 空格 + 아니에요']
        ],
        audio: demoAudio('학생이 아니에요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '无收音名词换贴 가：커피가 아니에요.',
        display: '커피가 아니에요.',
        gloss: '不是咖啡。',
        body: '如果被否定的名词末格没有收音，比如 커피（咖啡）或 가수（歌手），就把 이 换成 가，同样留一格空格再接 아니에요：커피가 아니에요.。记住，无论肯定还是否定，判断依据永远是名词最后一格底下有没有收音。',
        diagram: [
          'matrix',
          '肯定与否定的收音配对',
          ['有收音（학생）', '학생이에요.', '학생이 아니에요.'],
          ['无收音（커피）', '커피예요.', '커피가 아니에요.']
        ],
        audio: demoAudio('커피가 아니에요.')
      },
      {
        stepNo: 3,
        kind: 'boundary',
        title: '拼写铁律：永远写 아니에요（或缩略 아녜요），绝不写 아니예요',
        display: '가수가 아니에요.',
        gloss: '不是歌手。',
        body: '很多人看到无收音名词后面接 예요，就顺手把“不是”错写成 아니예요——这是连韩国学生都会扣分的错别字！아니다 的礼貌体规范正字是 아니에요（口语缩略规范容许写成 아녜요），里面是 에，不是 예。',
        diagram: null,
        audio: demoAudio('가수가 아니에요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '礼貌纠正两连句：先否认，再给出正确身份',
        display: '학생이 아니에요. 회사원이에요.',
        gloss: '不是学生。是公司职员。',
        body: '真实对话里别人猜错你的身份时，最自然的回应就是两句连说：先用「名词 + 이/가 + 空格 + 아니에요.」否定错猜，再紧跟「名词 + 이에요/예요.」补上正确身份。口语有时会省掉助词，但本单元写作题要求练稳完整带助词的标准形式。',
        diagram: null,
        audio: demoAudio('학생이 아니에요. 회사원이에요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么肯定 이에요/예요 紧贴名词，否定 아니에요 却要空格？',
          body: '在韩语语法里，-이다（是）是附着在名词后的助词，所以必须紧贴名词不空格；而 아니다（不是）是一个独立的形容词，前面的名词要先贴上 이/가（语法书上称作补语助词，外表和主格助词 이/가 完全一样），再空一格写 아니에요。',
          backStep: 1
        },
        {
          title: '口语里常听见“학생 아니에요”没加助词，算错吗？',
          body: '日常口语中省略助词很自然，并不算语言错误；但在初学阶段先练全带助词的完整句，能让你在书面写作和 TOPIK 考试中保持零失分习惯。',
          backStep: 4
        }
      ],
      traps: [
        {
          id: 'aniyeyo-typo',
          title: '把 아니에요 错拼成 아니예요',
          body: '规范正字是 아니에요（或缩略 아녜요），绝对不能写成 아니예요。',
          counterExample: '否定句尾用 에，不套用无收音肯定句尾的 예。',
          backStep: 3
        },
        {
          id: 'missing-particle-space',
          title: '漏写助词或把 아니에요 粘在名词后面',
          body: '否定句里名词后必须贴 이/가，然后再空一格写 아니에요；肯定句尾 이에요/예요 则紧贴名词不空格。',
          counterExample: '학생이 아니에요.（有空格，对） vs 학생이에요.（紧贴不空格，对）。',
          backStep: 1
        },
        {
          id: 'copula-coda-mix',
          title: '肯定与否定句的收音规则搞混',
          body: '有收音配 이 / 이에요，无收音配 가 / 예요，只看名词最后一格。',
          counterExample: '학생 末格有收音 → 학생이 아니에요.；커피 末格无收音 → 커피가 아니에요.。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '아니요 和 아니에요 到底差在哪？',
        a: '아니요 是单独用来回答“不是的/不对”的感叹词（放在句首后接逗号）；아니에요 是句末谓语“不是……”，前面必须接被否定的名词。'
      },
      {
        q: '写成 아녜요 算对吗？',
        a: '算对！国立国语院《韩文正字法》承认规范缩略形，但 아니예요 永远是错字。'
      }
    ],
    l1Trap: '中文“不是学生”只需在“是”前加“不”，初学者容易照搬写成 안 학생이에요；韩语名词判断句绝不用 안，必须用「N이/가 아니에요.」。',
    compareJa: {
      text: '日语否定名词用「〜ではありません / 〜じゃないです」直接接名词，没有收音变化；韩语必须先按末格收音选助词，再空格接否定谓语。',
      examples: [
        ['学生ではありません。', '학생이 아니에요.'],
        ['コーヒーではありません。', '커피가 아니에요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 3,
        trapId: 'aniyeyo-typo',
        prompt: '下面哪一句“不是学生”的拼写与空格全部正确？',
        audio: null,
        choices: [
          choice('학생이 아니에요.', true, '标准满分！末格有收音贴闭音节助词，空一格接正字否定谓语。', 3),
          choice('학생이 아니예요.', false, '你把句尾错拼成了带 예 的错字。记住否定礼貌体用 에，不要套用无收音肯定句尾。回看第 3 步。', 3),
          choice('학생아니에요.', false, '你既漏掉了助词，又把独立否定词粘在了名词后面。先补上助词，再留一格空格。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'copula-coda-mix',
        prompt: '别人误把一位护士认成了记者，怎样完整否定并纠正？',
        audio: null,
        choices: [
          choice('기자가 아니에요. 간호사예요.', true, '完全准确！两个职业名都无收音，前用无收音助词加否定，后用无收音肯定。', 2),
          choice('기자가 아니에요. 간호사이에요.', false, '你在无收音名词后面错用了有收音肯定句尾。看清最后一格底下没有收音，换无收音肯定句尾。回看第 2 步。', 2),
          choice('기지이 아니에요. 간호사예요.', false, '你给无收音名词拼错了末格和助词。核对原词末格无收音，应贴无收音助词。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'spacing',
        backStep: 1,
        trapId: 'missing-particle-space',
        prompt: '关于肯定判断句和否定判断句的空格规范，哪项说法正确？',
        audio: null,
        choices: [
          choice('肯定句紧贴名词不空格；否定句在助词后面空一格', true, '完全正确！肯定判断词尾紧贴名词，否定谓语是独立形容词，必须在助词后留空。', 1),
          choice('两句都在名词后面空一格', false, '你把肯定判断词尾当成了独立词。肯定句尾紧贴名词，不留空格。回看第 1 步。', 1),
          choice('两句都紧贴着不空格', false, '你把否定句里的独立形容词粘到助词后面了。否定句一定要在助词后留出一格空格。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'pair',
      backStep: 4,
      trapId: 'copula-coda-mix',
      prompt: '换一张身份卡：对方把你猜成了“厨师”，实际你是“老师”。写出带完整助词的纠正两连句（“不是厨师。是老师。”）。',
      accepted: ['요리사가 아니에요. 선생님이에요.', '요리사가 아녜요. 선생님이에요.'],
      acceptableNotes: '完整句要求保留第一句助词与句末半角句号；规范完整形与规范缩略形均接受。',
      hint: '先检查“厨师”末格有无收音，再检查“老师”末格有无收音；两句之间空一格。',
      modelWhy: '“厨师”无收音配无收音否定结构，“老师”有收音配闭音节肯定句尾。',
      rubric: ['第一句带正确助词、空格与规范否定拼写。', '第二句肯定句尾紧贴名词不空格。', '两句各自带半角句号，中间空一格。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'pair',
        backStep: 4,
        trapId: 'aniyeyo-typo',
        prompt: '延时回忆：写出完整纠正两连句“不是公司职员。是护士。”',
        accepted: ['회사원이 아니에요. 간호사예요.', '회사원이 아녜요. 간호사예요.'],
        acceptableNotes: '第一句保留助词并空一格接否定谓语；完整形与规范缩略形均接受。',
        hint: '先检查“公司职员”末格收音，再检查“护士”末格有无收音。',
        modelWhy: '前者有收音配闭音节助词加否定，后者无收音配开音节肯定句尾。',
        rubric: ['第一句助词后留一格空格再写否定谓语。', '第二句紧贴不空格且收音匹配正确。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'pair',
        backStep: 4,
        trapId: 'copula-coda-mix',
        prompt: '间隔复测：写出完整纠正两连句“不是老师。是歌手。”',
        accepted: ['선생님이 아니에요. 가수예요.', '선생님이 아녜요. 가수예요.'],
        acceptableNotes: '保留完整助词与句号；规范完整形与缩略形均可。',
        hint: '“老师”末格有收音，“歌手”末格无收音。',
        modelWhy: '前者有收音贴闭音节助词加否定，后者无收音接开音节肯定句尾。',
        rubric: ['核对否定谓语不误拼。', '核对两句标点与空格。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'pair',
        backStep: 4,
        trapId: 'missing-particle-space',
        prompt: '远期保持：写出完整纠正两连句“不是记者。是厨师。”',
        accepted: ['기자가 아니에요. 요리사예요.', '기자가 아녜요. 요리사예요.'],
        acceptableNotes: '两个职业名末格均无收音；保留助词与空格。',
        hint: '“记者”和“厨师”都没有收音，按无收音规则配对。',
        modelWhy: '两者末格均无收音，前用无收音助词加否定，后用无收音肯定句尾。',
        rubric: ['核对助词与空格。', '核对第二句无多余空格。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'pair',
        backStep: 4,
        trapId: 'aniyeyo-typo',
        prompt: '错后变式：写出完整纠正两连句“不是护士。是公司职员。”',
        accepted: ['간호사가 아니에요. 회사원이에요.', '간호사가 아녜요. 회사원이에요.'],
        acceptableNotes: '前者无收音，后者有收音；按规范空格与句号书写。',
        hint: '注意第二句“公司职员”末格有收音。',
        modelWhy: '前者无收音配无收音否定结构，后者有收音配闭音节肯定句尾。',
        rubric: ['核对第一句空格与拼写。', '核对第二句肯定句尾。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'pair',
        backStep: 4,
        trapId: 'copula-coda-mix',
        prompt: '错后变式：写出完整纠正两连句“不是厨师。是记者。”',
        accepted: ['요리사가 아니에요. 기자예요.', '요리사가 아녜요. 기자예요.'],
        acceptableNotes: '两个职业名末格都无收音，按规范空格与句号书写。',
        hint: '分别看两个职业名的末格收音。',
        modelWhy: '两者末格均无收音，依次配无收音否定与肯定结构。',
        rubric: ['核对拼写与助词。', '核对句号与空格。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：名词肯定/否定判断句配对', '听力：人物职业身份确认']
    }
  },

  // ===========================================================================
  // Lesson 120: l1-itta-eopta-exist — 架子上有什么
  // ===========================================================================
  {
    lessonNo: 120,
    lessonId: 'l1-itta-eopta-exist',
    stage: 'topik1-1',
    unitId: 'u1-01',
    edition: 1,
    title: '架子上有什么',
    focus: '存在与拥有「N이/가 있어요. / 없어요.」',
    goal: '用「N이/가 있어요 / 없어요」说出某样东西或时间“有 / 在”还是“没有 / 不在”，彻底避开中文“有 + 宾语”误贴 을/를 的毛病。',
    prerequisites: ['s28-first-verbs', 'ref-p06-double-left-link', 'l1-ida-anida'],
    register: ['해요체'],
    vocabNew: [
      { ko: '있다', pos: '形容词', zh: '有、在', role: 'productive', hanja: null, reading: '[읻따]', ruleRef: '标准发音法第 9、23 条' },
      { ko: '없다', pos: '形容词', zh: '没有、不在', role: 'productive', hanja: null, reading: '[업ː따]', ruleRef: '标准发音法第 10、23 条（专题 R06）' },
      { ko: '시간', pos: '名词', zh: '时间', role: 'productive', hanja: '時間', reading: null, ruleRef: null },
      { ko: '책', pos: '名词', zh: '书', role: 'productive', hanja: '冊', reading: null, ruleRef: null },
      { ko: '가방', pos: '名词', zh: '包、书包', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '연필', pos: '名词', zh: '铅笔', role: 'productive', hanja: '鉛筆', reading: null, ruleRef: null },
      { ko: '시계', pos: '名词', zh: '手表、时钟', role: 'productive', hanja: '時計', reading: '[시계]', ruleRef: '标准发音法第 5 条（亦可容许 [시게]）' },
      { ko: '열쇠', pos: '名词', zh: '钥匙', role: 'receptive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '说“架上有书包”：存在物贴 이/가',
        display: '가방이 있어요.',
        gloss: '有书包（书包在）。',
        body: '韩语表达“有某物 / 某物在”时，用的是存在词 있다 → 있어요。重点来了：那件东西在韩语眼里不是“被动作的宾语”，而是“自己存在着的主角”，所以前面必须贴主语助词 이/가！가방 有收音 ㅇ，写作 가방이 있어요.。',
        diagram: [
          'parts',
          '“有 / 没有”固定句型',
          ['有收音名词', '가방이 있어요.', '가방이 없어요.'],
          ['无收音名词', '모자가 있어요.', '모자가 없어요.']
        ],
        audio: demoAudio('가방이 있어요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '架子空了说“没有”：없어요 里的双收音 ㅄ',
        display: '가방이 없어요.',
        gloss: '没有书包。',
        body: '“没有”不是在 있어요 前面加“不”，而是直接换反义词 없다 → 없어요。双收音 ㅄ 后面遇到元音 어 时，左边的 ㅂ 留在前格，右边的 ㅅ 滑过去变紧音，自然读作 [업써요]（原理见按需专题 R06），但拼写始终写 없어요。',
        diagram: [
          'matrix',
          '读音与拼写分工',
          ['词典形', '있다 / 없다', '读 [읻따] / [업따]'],
          ['礼貌形', '있어요 / 없어요', '读 [이써요] / [업써요]']
        ],
        audio: demoAudio('가방이 없어요.')
      },
      {
        stepNo: 3,
        kind: 'contrast',
        title: '不仅能说看得见的物品，也能说抽象拥有：시간이 있어요.',
        display: '시간이 있어요.',
        gloss: '有时间。',
        body: '中文里“有书包（存在）”和“有时间（拥有）”都说“有”，韩语同样全由 있다 / 없다 承担！不管是书、手表，还是看不见的时间（시간）、钱、约会，前面一律贴主语助词：시간이 있어요.（有时间）、시간이 없어요.（没时间）。',
        diagram: null,
        audio: demoAudio('시간이 있어요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '红线提醒：千万别照中文把“有”后面写成宾语 을/를',
        display: '모자가 있어요.',
        gloss: '有帽子。',
        body: '中文“有帽子”听起来很像“看帽子”，很多初学者会顺手写出宾语助词——这在韩语里是硬伤！记住口诀：只要句尾是“有/没有”，前面那样东西永远贴主语助词，绝不贴宾语助词。',
        diagram: null,
        audio: demoAudio('모자가 있어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 있다 / 없다 前面不能用宾格助词？',
          body: '宾格助词专门配给把动作施加到对象身上的他动词（如看、吃）。存在词表示“存在、拥有”的状态，不施加外部动作，所以存在物或拥有物在句法上就是主语，必须配主格助词。',
          backStep: 1
        },
        {
          title: '问“有……吗？”怎么说？',
          body: '不用换词尾，只要把句末句号换成问号、语调轻轻上扬，就是“有……吗？”。肯定或否定回答可直接接“有/没有”。',
          backStep: 3
        }
      ],
      traps: [
        {
          id: 'eul-with-itta',
          title: '照搬中文“有+宾语”误贴宾格助词 을/를',
          body: '있다 / 없다 前面绝不能用宾格助词 을/를，必须换成主格助词 이/가。',
          counterExample: '시간이 있어요.（对） / 시간을 있어요.（常见中式病句）。',
          backStep: 4
        },
        {
          id: 'eopseoyo-spell',
          title: '按读音把 없어요 误拼成 업써요',
          body: '双收音 ㅄ 遇元音连读发紧音 [업써요]，但词干原貌永远保留双收音 ㅄ。',
          counterExample: '없어요 读 [업써요]，书写绝不能把连读紧音写进纸面。',
          backStep: 2
        },
        {
          id: 'an-itta-error',
          title: '生造“안 있어요”表示没有',
          body: '있다 有专属反义词 없다（없어요），直接换反义词，不要在前面加 안。',
          counterExample: '시간이 없어요.（对） / 시간이 안 있어요.（错）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '这里标 있다 是形容词，听说它有时也算动词？',
        a: '非常敏锐！表示“拥有”或某物静止“存在”时它按形容词规律走；当表示人主动“待在某处”时（3 级书面体会细讲）可作动词。1 级先记清“前贴主格助词 이/가，不用宾格 을/를”这一条黄金法则即可。'
      },
      {
        q: '시계 的 계 可以读成 [게] 吗？',
        a: '可以！韩国标准发音法第 5 条明确容许非词首的 계 读作 [게]，所以两种读法都标准，但书写必须保留 계。'
      }
    ],
    l1Trap: '中文母语者把“有书/没时间”里的“书/时间”当成宾语，最容易误贴 을/를；务必记死 있다 / 없다 前面一律用主格助词 이/가！',
    compareJa: {
      text: '日语说「かばんがあります / 時間がありません」同样必须用主格助词 が（绝不用 を），和韩语完全同构！唯一差异是韩语不分有生命/无生命（いる vs ある），1 级普通场合人和物都用同一存在词（对长辈才换敬语）。',
      examples: [
        ['かばんがあります。', '가방이 있어요.'],
        ['時間がありません。', '시간이 없어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 4,
        trapId: 'eul-with-itta',
        prompt: '同学问你包里有没有铅笔，想回答“有铅笔”，哪一句正确？',
        audio: null,
        choices: [
          choice('연필이 있어요.', true, '完全正确！铅笔末格有收音，配存在词必须用闭音节主格助词。', 4),
          choice('연필을 있어요.', false, '你照搬中文“有+宾语”错用了宾格助词。记住存在词前面永远标存在物主角，改用主格助词。回看第 4 步。', 4),
          choice('연필가 있어요.', false, '你忽略了铅笔末格底下的收音。有收音名词贴主格必须选闭音节助词。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'eopseoyo-spell',
        prompt: '想表达“没有手表”，哪一句拼写和助词都对？',
        audio: null,
        choices: [
          choice('시계가 없어요.', true, '准确！手表末格无收音贴无收音主格，反义词保留双收音拼写。', 2),
          choice('시계가 업써요.', false, '你把双收音连读后的声音直接写进了字里。词干原貌是双收音，不能照读音写。回看第 2 步。', 2),
          choice('시계를 없어요.', false, '你给存在反义词前面的名词贴了宾格助词。存在/拥有句无论肯定还是否定，前面都只用主格助词。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 3,
        trapId: 'an-itta-error',
        prompt: '朋友约你见面，想礼貌说“没有时间”，哪一句最地道正确？',
        audio: null,
        choices: [
          choice('시간이 없어요.', true, '地道！抽象拥有同样配主格助词，“没有”直接用反义存在词。', 3),
          choice('시간이 안 있어요.', false, '你在存在词前面生造了否定词。“有”有专属反义词，不需要加否定副词。回看第 2 步。', 2),
          choice('시간을 없어요.', false, '你把“时间”当成了宾语。看到句尾表存在/拥有，立刻把前面名词的助词换成主格。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'eul-with-itta',
      prompt: '同学问你桌上有没有钥匙，请用完整礼貌句回答“有钥匙。”（助词不省，句末加半角句号）',
      accepted: ['열쇠가 있어요.'],
      acceptableNotes: '钥匙末格没有收音，贴无收音主格助词，空一格写礼貌体存在词并加句号。',
      hint: '先看“钥匙”最后一格底下有没有收音，再选对应主格助词。',
      modelWhy: '钥匙末格无收音，作存在物主语贴无收音主格，后接存在词。',
      rubric: ['使用主格助词，不误用宾格。', '名词加助词与句尾存在词之间留一格空格并加句号。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'eopseoyo-spell',
        prompt: '延时回忆：用完整礼貌句写出“没有铅笔。”',
        accepted: ['연필이 없어요.'],
        acceptableNotes: '铅笔末格有收音；反义存在词保留双收音原拼写。',
        hint: '检查“铅笔”末格收音，“没有”用双收音词干。',
        modelWhy: '铅笔有收音贴闭音节主格，反义存在词保留双收音。',
        rubric: ['主格助词正确。', '双收音拼写准确且空格句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'eul-with-itta',
        prompt: '间隔复测：用完整礼貌句写出“有书。”',
        accepted: ['책이 있어요.'],
        acceptableNotes: '“书”有收音，贴闭音节主格；连读不改变拼写。',
        hint: '“书”底下有收音，选有收音主格助词。',
        modelWhy: '书有收音贴闭音节主格，后空一格写存在词。',
        rubric: ['保留原拼写且不用宾格助词。', '空格与句号正确。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'eopseoyo-spell',
        prompt: '远期保持：用完整礼貌句写出“没有书。”',
        accepted: ['책이 없어요.'],
        acceptableNotes: '“书”有收音，配闭音节主格，空一格接反义存在词。',
        hint: '检查“书”的收音与反义存在词的双收音。',
        modelWhy: '书有收音贴闭音节主格，空一格接反义存在词。',
        rubric: ['助词与双收音拼写均准确。', '空格和半角句号正确。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'eopseoyo-spell',
        prompt: '错后变式：用完整礼貌句写出“没有钥匙。”',
        accepted: ['열쇠가 없어요.'],
        acceptableNotes: '钥匙末格无收音贴无收音主格，后空一格写反义存在词。',
        hint: '“钥匙”末格无收音，按无收音主格加反义存在词书写。',
        modelWhy: '钥匙无收音贴无收音主格，否定存在用反义存在词。',
        rubric: ['核对无收音主格与双收音拼写。', '核对空格与句号。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'eul-with-itta',
        prompt: '错后变式：用完整礼貌句写出“有手表。”',
        accepted: ['시계가 있어요.'],
        acceptableNotes: '手表末格无收音贴无收音主格，书写保留规范元音。',
        hint: '“手表”末格无收音，贴无收音主格助词。',
        modelWhy: '手表无收音贴无收音主格，后空一格写存在词。',
        rubric: ['核对手表正字拼写。', '核对助词、空格与句号。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：있다/없다 主格搭配', '阅读：房间与随身物品清单核对']
    }
  },

  // ===========================================================================
  // Lesson 121: l1-pronouns-names — 初次见面怎样称呼
  // ===========================================================================
  {
    lessonNo: 121,
    lessonId: 'l1-pronouns-names',
    stage: 'topik1-1',
    unitId: 'u1-01',
    edition: 1,
    title: '初次见面怎样称呼',
    focus: '谦称「저」与平称「나」、姓名 +「씨」/ 头衔称呼与「우리 집」',
    goal: '在礼貌自我介绍与称呼他人时，按双方关系选对 저 / 나、全名 + 씨、姓/名 + 선생님 或省略“你”，并理解韩国人常说 우리 집 的习惯。',
    prerequisites: ['s03-onset-n', 's23-self-intro-name', 'ref-p16-spacing-punct', 'l1-dict-form-pos'],
    register: ['해요체'],
    vocabNew: [
      { ko: '저', pos: '代词', zh: '我（谦称，对陌生人/长辈）', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's23-self-intro-name' },
      { ko: '나', pos: '代词', zh: '我（平称，对亲密同龄/晚辈）', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's03-onset-n' },
      { ko: '씨', pos: '依存名词', zh: '先生、女士（用于平辈/晚辈名字后）', role: 'productive', hanja: '氏', reading: null, ruleRef: null },
      { ko: '이름', pos: '名词', zh: '名字', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '우리', pos: '代词', zh: '我们（也常表“我家/我妈妈”）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '집', pos: '名词', zh: '家、房子', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '친구', pos: '名词', zh: '朋友（多指同龄好友）', role: 'productive', hanja: '親舊', reading: null, ruleRef: null },
      { ko: '교수님', pos: '名词', zh: '教授（敬称头衔）', role: 'receptive', hanja: '敎授님', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '什么时候用 저，什么时候用 나？',
        display: '저는 박서준이에요.',
        gloss: '我是朴瑞俊（礼貌自我介绍）。',
        body: '阶段 0 的 S03 学过 나（我），S23 学过 저는（我……）。现在把边界划死：只要面对陌生人、新同学、老师或任何需要说 해요체 的场合，自称一律放低姿态用 저（저는）；나 只留给已经说半语的熟人好友或小孩。',
        diagram: [
          'register',
          '自称「我」的关系边界',
          ['初次见面 / 老师 / 陌生人', '저（저는）', '搭配 해요체 / 하십시오체'],
          ['亲近同龄好友 / 晚辈', '나（나는）', '搭配半语（2 级详学）']
        ],
        audio: demoAudio('저는 박서준이에요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '怎么叫对方？绝不能把中文“你”直译成 너는 或 당신',
        display: '서준 씨',
        gloss: '瑞俊先生 / 瑞俊女士（礼貌平辈称呼）。',
        body: '韩语里几乎没有“万能的你”！너는 这类平语第二人称只用于亲密好友或晚辈，对陌生人说非常冒犯；당신 常见于夫妻互称、吵架或广告，平时千万别乱用。对同辈或略年轻的成年人，用「全名 ␣ 씨」或「名 ␣ 씨」（씨 前必空格，见专题 R16）；但绝不能只拿「单姓 + 씨」（如 박 씨）当面叫人，会显得极没礼貌！',
        diagram: [
          'matrix',
          '不同对象的得体称呼法',
          ['同辈新同学 / 同事', '박서준 씨 / 서준 씨', '全名或名 + 空格 + 씨'],
          ['老师 / 教授 / 医生', '김 선생님 / 박 교수님', '用头衔替代“您”，不加 씨'],
          ['单姓 + 씨（当面避雷）', '박 씨（慎用）', '当面直呼带轻慢感']
        ],
        audio: demoAudio('서준 씨')
      },
      {
        stepNo: 3,
        kind: 'boundary',
        title: '面对老师或长辈，用头衔称呼，别给长辈贴 씨',
        display: '김 선생님',
        gloss: '金老师。',
        body: '面对老师、教授或明显年长者，绝对不能叫“姓名 + 씨”，要改用身份头衔：姓 + 空格 + 선생님（如 김 선생님）或全名 + 空格 + 선생님。当面说话时，韩国人甚至常常直接省略称呼，靠上下文就完全清楚在问谁。',
        diagram: null,
        audio: demoAudio('김 선생님')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '韩国文化里的“我们”：우리 집（我家）',
        display: '우리 집',
        gloss: '我家（字面“我们家”）。',
        body: '说到和自己紧密相关的家人、家、学校或国家时，韩国人极少说“我的家”，而是自然地说 우리 집（我家）、우리 어머니（我妈妈）、우리 학교（我们学校）。记住这是亲切归属感表达，并不是真的在跟别人合租！',
        diagram: null,
        audio: demoAudio('우리 집')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么名字和称呼头衔之间要空格？',
          body: '按韩国《韩文正字法》第 48 条（专题 R16），人名后面的称呼词与头衔属于独立称呼名词或依存名词，原则上与人名之间空一格。',
          backStep: 2
        },
        {
          title: '如果不确定对方身份，最安全的问法是什么？',
          body: '直接省略“你”，只说核心句即可！比如问“是学生吗？”直接发问，既自然礼貌，又完全避开叫错称呼的风险。',
          backStep: 3
        }
      ],
      traps: [
        {
          id: 'neo-dangsin-trap',
          title: '把中文“你 / 您”直译成 너는 或 당신',
          body: '对陌生人、新同学或老师绝不能用平语 너는 或夫妻/吵架用的 당신；请改用「全名 ␣ 씨」、头衔（선생님 / 교수님）或直接省略主语。',
          counterExample: '面对新同学不直呼 너는，改叫 서준 씨 或直接发问。',
          backStep: 2
        },
        {
          id: 'surname-ssi-trap',
          title: '对老师贴 씨，或只用“单姓 + 씨”当面叫人',
          body: '씨 不用于老师/长辈，也不单独跟在单姓后面当面叫人（如 박 씨）；称呼老师请用「姓 ␣ 선생님」。',
          counterExample: '不要对金老师叫 김 씨，要叫 김 선생님。',
          backStep: 3
        },
        {
          id: 'name-title-space',
          title: '称呼头衔与姓名之间漏空格',
          body: '按正字法规范，人名与 씨 / 선생님 / 교수님 之间留一格空格；但全名本身姓和名连写不空格。',
          counterExample: '박서준 씨 / 김 선생님（规范）；박서준씨 / 박 서준 씨（不规范）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '跟韩国朋友认识不久、年龄一样大，可以用平称 나 吗？',
        a: '不行！在韩国，哪怕同龄，只要双方还没商量好改说半语，就依然用谦称 저 搭配 해요체，贸然切换 나 会显得失礼。'
      },
      {
        q: '可以叫老师的「名字 + 선생님」吗？',
        a: '通常称呼「姓 + 선생님」（如 김 선생님）或「全名 + 선생님」，也可以单叫 선생님，一般不单用老师的名字不带姓。'
      }
    ],
    l1Trap: '中文一句“你/您”走天下，初学者最容易把“你”翻成平语 너는、把“您”误翻成 당신；韩语必须按对象换用「姓名 ␣ 씨」、头衔（선생님 等）或干脆省略。',
    compareJa: {
      text: '日语同样避免对陌生人直呼「あなた」，常用「姓 + さん」或头衔「先生」；但韩语绝对禁止只拿「单姓 + 씨」当面称呼别人（日语「田中さん」礼貌，韩语只叫单姓加称呼却像呼喝！），这是日韩称呼头号假朋友。',
      examples: [
        ['私はパク・ソジュンです。', '저는 박서준이에요.'],
        ['キム先生', '김 선생님']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'register',
        backStep: 1,
        trapId: 'neo-dangsin-trap',
        prompt: '在大学新班里第一次向同班同学自我介绍，哪一句礼貌得体？',
        audio: null,
        choices: [
          choice('저는 박서준이에요.', true, '非常得体！初次见面统一用谦称搭配礼貌体。', 1),
          choice('나는 박서준이에요.', false, '你在礼貌体初次自我介绍里混用了平称。面对新同学应把自称换成谦称。回看第 1 步。', 1),
          choice('당신은 박서준이에요.', false, '你把自称和冒犯性强的第二人称搞混了。介绍自己时只需要用谦称。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'register',
        backStep: 3,
        trapId: 'surname-ssi-trap',
        prompt: '你想礼貌称呼姓崔的韩语老师，应该怎么写怎么叫？',
        audio: null,
        choices: [
          choice('최 선생님', true, '完全正确！称呼老师用姓加空格接敬称头衔，敬重又自然。', 3),
          choice('최 씨', false, '你不仅对老师误用了平辈称呼，还踩了“单姓加称呼”当面失礼的大雷。称呼老师请直接换用老师头衔。回看第 3 步。', 3),
          choice('최선생님', false, '头衔选对了，但姓和头衔之间漏了空格。按规范在姓与头衔之间补上一格空格。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'spacing',
        backStep: 2,
        trapId: 'name-title-space',
        prompt: '下面哪一项符合人名与称呼的正字法空格规范？',
        audio: null,
        choices: [
          choice('한지민 씨', true, '标准规范！姓和名连写不空格，全名与称呼词之间留一格空格。', 2),
          choice('한 지민 씨', false, '你把姓和名用空格拆开了。韩语人名本身连写，只在全名和称呼词之间空一格。回看第 2 步。', 2),
          choice('한지민씨', false, '你把称呼词粘在了人名后面。记住称呼词独立，前面要留一格空格。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'neo-dangsin-trap',
      prompt: '面对刚认识的新同学，用虚构姓名「이도윤」写出完整礼貌自我介绍：“我是……。”（句末加半角句号）',
      accepted: ['저는 이도윤이에요.'],
      acceptableNotes: '初次见面使用谦称加话题助词，空一格后接全名与收音匹配的肯定判断句尾，句末加半角句号。',
      hint: '先用谦称“我”加话题助词，再看这个虚构姓名末格有没有收音来选肯定句尾。',
      modelWhy: '初次见面自称用谦称，该姓名末格有收音，配闭音节肯定判断句尾。',
      rubric: ['使用谦称，不误用平称。', '姓和名连写，末格收音与肯定句尾匹配并加句号。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'label',
        backStep: 3,
        trapId: 'surname-ssi-trap',
        prompt: '延时回忆：写出对姓「정」的老师的规范礼貌称呼（不加句号）。',
        accepted: ['정 선생님'],
        acceptableNotes: '姓与老师头衔之间留一格空格，不加句号。',
        hint: '称呼老师不用平辈称呼，用“姓 + 空格 + 老师头衔”。',
        modelWhy: '对老师使用敬称头衔，按正字法在姓后空一格。',
        rubric: ['选用老师头衔而非平辈称呼。', '姓与头衔之间留一格空格。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'label',
        backStep: 2,
        trapId: 'name-title-space',
        prompt: '间隔复测：写出对平辈新同学「송하린」的全名礼貌称呼（不加句号）。',
        accepted: ['송하린 씨'],
        acceptableNotes: '全名连写不空格，全名与平辈称呼之间空一格。',
        hint: '全名连写，再空一格加平辈称呼词。',
        modelWhy: '同辈成年人可用全名加空格接平辈称呼词。',
        rubric: ['姓和名连写无多余空格。', '全名与称呼词之间空一格。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'neo-dangsin-trap',
        prompt: '远期保持：用虚构姓名「최유나」写出初次见面的礼貌自我介绍：“我是……。”',
        accepted: ['저는 최유나예요.'],
        acceptableNotes: '使用谦称，姓名末格无收音配开音节肯定句尾并加句号。',
        hint: '先用谦称加话题助词，再看姓名末格无收音选对应肯定句尾。',
        modelWhy: '初次见面用谦称，该姓名末格无收音，配开音节肯定判断句尾。',
        rubric: ['自称得体。', '肯定句尾紧贴姓名无多余空格，句末有句号。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'label',
        backStep: 3,
        trapId: 'surname-ssi-trap',
        prompt: '错后变式：写出对姓「윤」的教授的规范礼貌称呼（不加句号）。',
        accepted: ['윤 교수님'],
        acceptableNotes: '姓与教授头衔之间空一格。',
        hint: '先写姓，再空一格加教授敬称头衔。',
        modelWhy: '对教授使用敬称头衔，姓与头衔间空一格。',
        rubric: ['使用教授头衔而非平辈称呼。', '核对空格规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'label',
        backStep: 2,
        trapId: 'name-title-space',
        prompt: '错后变式：写出对平辈新同事「장우진」的全名礼貌称呼（不加句号）。',
        accepted: ['장우진 씨'],
        acceptableNotes: '全名连写，全名与平辈称呼词之间空一格。',
        hint: '姓和名连写，称呼词前留一格空格。',
        modelWhy: '平辈同事用全名加空格接平辈称呼词规范礼貌。',
        rubric: ['全名连写无误。', '称呼词前空格规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语用：初次见面自我介绍与称呼得体性', '听力：对话人物关系判断']
    }
  },

  // ===========================================================================
  // Unit 1.2 (Lessons 122–126): 日常礼貌体 해요체（-아요/어요/해요）全推导
  // ===========================================================================

  // Lesson 122: l1-haeyo-ayo — 阳性元音配 -아요
  {
    lessonNo: 122,
    lessonId: 'l1-haeyo-ayo',
    stage: 'topik1-1',
    unitId: 'u1-02',
    edition: 1,
    title: '阳性元音配 -아요',
    focus: '词干末格元音为 ㅏ/ㅗ 时接 -아요 及无收音自动缩约',
    goal: '只看词干最后一格的元音：见到 ㅏ 或 ㅗ 就接 -아요；有收音直接拼，无收音按规则自然缩约，独立把规则词典形变成礼貌现在时。',
    prerequisites: ['ref-p05-h-elision-sn', 'ref-p17-initial-law-contract', 'l1-dict-form-pos'],
    register: ['해요체'],
    vocabNew: [
      { ko: '만나다', pos: '动词', zh: '见面、遇见', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '받다', pos: '动词', zh: '收到、接受', role: 'productive', hanja: null, reading: '[받따]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '닫다', pos: '动词', zh: '关、合上', role: 'productive', hanja: null, reading: '[닫따]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '찾다', pos: '动词', zh: '找、寻找', role: 'productive', hanja: null, reading: '[찯따]', ruleRef: '标准发音法第 9、23 条' },
      { ko: '살다', pos: '动词', zh: '居住、生活', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '놀다', pos: '动词', zh: '玩、休息', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '창문', pos: '名词', zh: '窗户', role: 'productive', hanja: '窓門', reading: null, ruleRef: null },
      { ko: '선물', pos: '名词', zh: '礼物', role: 'productive', hanja: '膳物', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '有收音词干：末格元音是 ㅏ 或 ㅗ，直接接 -아요',
        display: '작아요.',
        gloss: '小（礼貌现在时）。',
        body: '把词典形尾巴 다 去掉，只盯住词干“最后一格”里的元音：只要它是阳性元音 ㅏ 或 ㅗ，就接 -아요！当末格底下有收音时（比如 작-、좋-、놀-、많-），直接把 아요 粘在后面即可：작아요.（小）、좋아요.[조아요]（ㅎ 遇元音脱落，见专题 R05）、놀아요.（玩）。',
        diagram: [
          'parts',
          '阳性元音有收音词干直接接 -아요',
          ['词典形', '去 다 看末格元音', '礼貌体（直接接）'],
          ['작다（小）', '작-（元音 ㅏ）', '작아요.'],
          ['놀다（玩）', '놀-（元音 ㅗ）', '놀아요.']
        ],
        audio: demoAudio('작아요.')
      },
      {
        stepNo: 2,
        kind: 'morphology',
        title: '无收音 ㅏ 遇上 아요：两个 ㅏ 合并成一个',
        display: '만나요.',
        gloss: '见面。',
        body: '如果词干末格没有收音，且元音本身就是 ㅏ（如 가다 去、자다 睡觉、만나다 见面），再加 아요 就会撞成“가아 → 가”，两个相同的 ㅏ 自动合体：가요.、자요.、만나요.。特别留意 만나다：前面有几格不用管，只看词干最后一格 나 里的元音 ㅏ！',
        diagram: [
          'flow',
          '只看词干末格，相同 ㅏ 自动合体',
          ['词典形', '만나다', '切掉 다 剩 만나-'],
          ['看末格', '나（元音 ㅏ，无收音）', '配 -아요'],
          ['合体结果', '만나 + 아요 → 만나요.', '绝不写 만나아요']
        ],
        audio: demoAudio('만나요.')
      },
      {
        stepNo: 3,
        kind: 'morphology',
        title: '无收音 ㅗ 遇上 아요：拼成复合元音 ㅘ',
        display: '와요.',
        gloss: '来。',
        body: '词干末格无收音且元音是 ㅗ 时（最常见就是 오다 来、보다 看），ㅗ 和 아 顺嘴滑成一步到位的复合元音 ㅘ（底层规律见专题 R17）：오 + 아요 → 와요.，보 + 아요 → 봐요.。你早在阶段 0 用熟的 봐요，原来就是这么推出来的！',
        diagram: [
          'parts',
          'ㅗ + 아 → ㅘ 自然缩约',
          ['오다（来）', '오 + 아요', '와요.'],
          ['보다（看）', '보 + 아요', '봐요.']
        ],
        audio: demoAudio('와요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '实词演练：有收音连读不改字形',
        display: '좋아요.',
        gloss: '好。',
        body: '再检查两类容易犹豫的词：① 含双收音或 ㅎ 收音的词干（如 많다 → 많아요[마나요]、앉다 → 앉아요[안자요]、좋다 → 좋아요[조아요]），写字一律保留原收音，连读或脱落只在嘴里发生；② 词干末格有收音 ㄹ（살다、놀다）遇 -아요 时不脱落，直接写 살아요.、놀아요.。',
        diagram: null,
        audio: demoAudio('좋아요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么偏偏把 ㅏ 和 ㅗ 划成一组？',
          body: '韩语传统上把 ㅏ、ㅗ 归为“阳性元音（明亮轻快）”，其余元音归为“阴性/中性元音”。同性相吸，所以 ㅏ/ㅗ 词干配带 ㅏ 的 -아요，其余元音词干（下一课学）配带 ㅓ 的 -어요。这套元音和谐在过去时 -았/었- 和连接词尾 -아/어서 里完全复用，学会今天这一步就赚了三倍！',
          backStep: 1
        },
        {
          title: '为什么 만나다 不看第一格 만？',
          body: '因为决定接 -아요 还是 -어요 的永远是紧贴词尾的那一格——也就是词干“最后一格”。第一格碰巧是 ㅏ 只是巧合，后面学到多音节词（如 고르다、예쁘다）时更要死守“只看末格”的铁律。',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'double-a-uncontracted',
          title: '无收音 ㅏ 词干忘了合体，写成 가아요 / 만나아요',
          body: '只要词干末格没有收音且元音是 ㅏ，加 -아요 时两个 ㅏ 必须合成一个，直接留 요。',
          counterExample: '만나다 → 만나요.（对） / 만나아요.（错）',
          backStep: 2
        },
        {
          id: 'o-uncontracted',
          title: 'ㅗ 无收音词干漏缩约或乱加 ㅓ',
          body: '오다、보다 这类 ㅗ 结尾词干接 -아요 时合体成 ㅘ（와요 / 봐요），不要写成 오아요 或 오어요。',
          counterExample: '오다 → 와요.（对） / 오아요.（书面罕见，日常请用缩约 와요）',
          backStep: 3
        },
        {
          id: 'coda-sound-spell',
          title: '把连读后的声音搬进正字拼写',
          body: '有收音的词干接 -아요 时，收音照原样留在词干格底下，绝不按连读或 ㅎ 脱落后的声音改字。',
          counterExample: '좋아요 读 [조아요]，不能写成 조아요；놀아요 读 [노라요]，不能写成 노라요。',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '词干末格元音是 ㅑ（如 얇다 薄）也算阳性元音吗？',
        a: '算！ㅑ 本质是 i + ㅏ，所以同样接 -아요（얇아요）。不过日常 1 级高频阳性词几乎全集中在 ㅏ 和 ㅗ。'
      },
      {
        q: '받다、닫다 会不会像 듣다 那样 ㄷ 变 ㄹ？',
        a: '不会！받다（收）和 닫다（关）是标准规则动词，直接接 -아요，绝不把 ㄷ 变成 ㄹ。'
      }
    ],
    l1Trap: '中文动词没有词尾变化，初学者容易照搬词典形直接说 만나다 요，或者忘了缩约写成 가아요；只要“去 다 → 看末格 → 判有无收音”三步走就能一次推准。',
    compareJa: {
      text: '日语动词变ます形要分一类/二类/三类动词并背五段音便；韩语 해요체 规则词干反而更透明——只看词干最后一格元音是不是 ㅏ/ㅗ 即可定 -아요 还是 -어요。',
      examples: [
        ['会います', '만나요.'],
        ['来ます', '와요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'double-a-uncontracted',
        prompt: '把词典形「자다（睡觉）」变成日常礼貌体，下面哪一项正确？',
        audio: null,
        choices: [
          choice('자요.', true, '漂亮！词干 자 无收音且元音是 ㅏ，与 아요 合体直接得 자요.。', 2),
          choice('자아요.', false, '你忘了把无收音词干的 ㅏ 和后面的 아 合并。两个相同的 ㅏ 碰在一起要缩成一个。回看第 2 步。', 2),
          choice('자어요.', false, '你给阳性元音 ㅏ 错配了 -어요。先盯住词干末格元音是 ㅏ/ㅗ 还是其他，再选词尾。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 1,
        trapId: 'coda-sound-spell',
        prompt: '规则动词「놀다（玩）」和「좋다（好）」的礼貌体拼写分别是？',
        audio: null,
        choices: [
          choice('놀아요 / 좋아요', true, '完全正确！两词末格元音都是 ㅗ 且有收音，直接接 -아요，保留原收音拼写。', 1),
          choice('노라요 / 조아요', false, '你把嘴里连读和 ㅎ 脱落后的声音直接当成了写法。先把词干原字形钉牢，再往后接词尾。回看第 4 步。', 4),
          choice('놀어요 / 좋어요', false, '你忽略了词干里的阳性元音 ㅗ。见到 ㅏ 或 ㅗ 词干一律配 -아요，不配 -어요。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 3,
        trapId: 'o-uncontracted',
        prompt: '词典形「오다（来）」变成自然日常礼貌体，应该怎么写？',
        audio: null,
        choices: [
          choice('와요.', true, '准确！无收音 ㅗ 遇到 아 自然合体为复合元音 ㅘ，写成 와요.。', 3),
          choice('오어요.', false, '你给阳性元音 ㅗ 选错了词尾。先把 ㅗ 归入 -아요 阵营，再看无收音缩约。回看第 3 步。', 3),
          choice('워요.', false, '你把 ㅗ+아 的 ㅘ 和 ㅜ+어 的 ㅝ 弄混了。核对词干原元音是 ㅗ，不是 ㅜ。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'double-a-uncontracted',
      prompt: '独立推导：把“见朋友”（朋友 + 宾语助词 + 见面）写成日常礼貌体完整句（句末加半角句号）。',
      accepted: ['친구를 만나요.'],
      acceptableNotes: '朋友末格无收音贴宾格助词；“见面”词干末格无收音 ㅏ 缩约接礼貌体。',
      hint: '先给“朋友”贴宾语助词，再把“见面”的词典形去掉尾巴并合体变礼貌体。',
      modelWhy: '朋友无收音贴无收音宾格，动词词干末格为无收音阳性元音，合体后接礼貌句尾。',
      rubric: ['宾语助词准确。', '动词完成 ㅏ 合体缩约，不重复写 아。', '空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'coda-sound-spell',
        prompt: '延时回忆：写出日常礼貌句“收礼物。”（礼物 + 宾语助词 + 收）',
        accepted: ['선물을 받아요.'],
        acceptableNotes: '“礼物”有收音贴闭音节宾格；“收”为规则阳性词干直接接 -아요。',
        hint: '检查“礼物”末格收音，动词词干保留原收音直接接阳性礼貌词尾。',
        modelWhy: '礼物有收音贴闭音节宾格，动词词干含阳性元音且有收音，直接接阳性礼貌词尾。',
        rubric: ['宾语助词与动词规则变形无误。', '空格与句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'coda-sound-spell',
        prompt: '间隔复测：写出日常礼貌句“关窗户。”（窗户 + 宾语助词 + 关）',
        accepted: ['창문을 닫아요.'],
        acceptableNotes: '“窗户”有收音，“关”是规则动词不改收音。',
        hint: '“关”词干末格是阳性元音且有收音，直接加阳性礼貌词尾。',
        modelWhy: '窗户有收音配闭音节宾格，规则阳性动词直接接阳性礼貌词尾。',
        rubric: ['核对规则词干不误改收音。', '核对空格与句号。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'coda-sound-spell',
        prompt: '远期保持：写出日常礼貌句“找钥匙。”（钥匙 + 宾语助词 + 找）',
        accepted: ['열쇠를 찾아요.'],
        acceptableNotes: '“钥匙”无收音，“找”词干有收音且为阳性元音，连读不改拼写。',
        hint: '给“钥匙”贴无收音宾格，再把“找”变阳性礼貌体。',
        modelWhy: '钥匙无收音贴无收音宾格，动词词干为有收音阳性元音，直接接阳性礼貌词尾。',
        rubric: ['动词保留原收音 ㅈ。', '助词、空格与句号正确。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'double-a-uncontracted',
        prompt: '错后变式：写出日常礼貌句“去家（回家）。”（家 + 目的地助词 에 + 去）',
        accepted: ['집에 가요.'],
        acceptableNotes: '地点“家”后紧贴目的地助词，空一格接“去”的缩约礼貌体。',
        hint: '“去”词干末格无收音且元音为 ㅏ，合体变形。',
        modelWhy: '目的地名词紧贴空间助词，无收音阳性动词缩约接礼貌句尾。',
        rubric: ['目的地助词紧贴名词。', '动词缩约正确且有句号。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'o-uncontracted',
        prompt: '错后变式：写出日常礼貌句“来家（来到家）。”（家 + 目的地助词 에 + 来）',
        accepted: ['집에 와요.'],
        acceptableNotes: '“来”词干无收音 ㅗ 缩约成复合元音 ㅘ。',
        hint: '回想 ㅗ 遇到 아 怎么合并成一个复合元音。',
        modelWhy: '目的地后贴空间助词，无收音 ㅗ 动词与阳性礼貌词尾缩约为 ㅘ。',
        rubric: ['缩约元音准确。', '空格与句号正确。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：礼貌体阳性元音推导', '写作：基础日常动词陈述']
    }
  },

  // Lesson 123: l1-haeyo-eoyo — 其他元音配 -어요
  {
    lessonNo: 123,
    lessonId: 'l1-haeyo-eoyo',
    stage: 'topik1-1',
    unitId: 'u1-02',
    edition: 1,
    title: '其他元音配 -어요',
    focus: '词干末格非 ㅏ/ㅗ 时接 -어요、常用缩约及 되다 → 돼요 正字',
    goal: '把词干末格为 ㅓ/ㅜ/ㅣ/ㅐ/ㅔ/ㅚ 等元音的词典形准确推导出 -어요，掌握 ㅜ+어→ㅝ、ㅣ+어→ㅕ、되+어→돼（绝不写 되요），并记住 쉬다 不缩约。',
    prerequisites: ['ref-p17-initial-law-contract', 'l1-haeyo-ayo'],
    register: ['해요체'],
    vocabNew: [
      { ko: '먹다', pos: '动词', zh: '吃', role: 'productive', hanja: null, reading: '[먹따]', ruleRef: '标准发音法第 23 条（紧音化）', reviewOf: 's28-first-verbs' },
      { ko: '배우다', pos: '动词', zh: '学习', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '보내다', pos: '动词', zh: '寄、发送、度过', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '쉬다', pos: '动词', zh: '休息', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '되다', pos: '动词', zh: '成为、可以、行', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '한국어', pos: '名词', zh: '韩国语、韩语', role: 'productive', hanja: '韓國語', reading: '[한구거]', ruleRef: '标准发音法第 13 条（连读）' },
      { ko: '문자', pos: '名词', zh: '短信、文字', role: 'productive', hanja: '文字', reading: '[문짜]', ruleRef: '标准发音法第 26 条（汉字词紧音）' },
      { ko: '주스', pos: '名词', zh: '果汁', role: 'receptive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '不是 ㅏ/ㅗ？一律进 -어요 阵营！',
        display: '먹어요.',
        gloss: '吃。',
        body: '好消息：不用死背一大串阴性元音清单！只要词干最后一格的元音“既不是 ㅏ，也不是 ㅗ”（不管是 ㅓ、ㅜ、ㅣ、ㅐ、ㅔ、ㅚ 还是 ㅟ），全都接 -어요。有收音直接粘上去：먹다 → 먹어요.、읽다 → 읽어요.、있다 → 있어요.。',
        diagram: [
          'parts',
          '非 ㅏ/ㅗ 有收音词干直接接 -어요',
          ['먹다（吃）', '먹-（元音 ㅓ）', '먹어요.'],
          ['읽다（读）', '읽-（元音 ㅣ）', '읽어요.']
        ],
        audio: demoAudio('먹어요.')
      },
      {
        stepNo: 2,
        kind: 'morphology',
        title: '无收音三大常用缩约：ㅜ→ㅝ、ㅣ→ㅕ、ㅐ/ㅓ 直接吞掉 어',
        display: '배워요.',
        gloss: '学习。',
        body: '无收音阴性词干遇 -어요 时，嘴巴会自动省力合并（专题 R17）：① ㅜ + 어 → ㅝ（배우다 → 배워요.、주다 → 줘요.）；② ㅣ + 어 → ㅕ（마시다 → 마셔요.）；③ ㅓ / ㅐ / ㅔ 已经带“呃”音，直接吞掉 어 只留 요（서다 → 서요.、보내다 → 보내요.）。',
        diagram: [
          'matrix',
          '无收音 -어요 缩约速查',
          ['ㅜ + 어요 → ㅝ요', '배우다 / 주다', '배워요. / 줘요.'],
          ['ㅣ + 어요 → ㅕ요', '마시다', '마셔요.'],
          ['ㅐ/ㅔ/ㅓ + 어요 → 留 요', '보내다 / 서다', '보내요. / 서요.']
        ],
        audio: demoAudio('배워요.')
      },
      {
        stepNo: 3,
        kind: 'boundary',
        title: '两个必防坑：되다 → 돼요（绝不写 되요），쉬다 不缩约！',
        display: '돼요.',
        gloss: '行、可以、成为。',
        body: '今天提前埋下全网最高频正字种子：① 되다 遇 -어요 时，ㅚ + 어 缩约成 ㅙ，写作 돼요.（不缩约的 되어요 也算对，但绝对不能写成 되요！）；② 쉬다（休息）的 ㅟ 后面无法再和 ㅓ 合并，老老实实写 쉬어요.，绝不缩约。',
        diagram: [
          'matrix',
          '高频拼写避雷对照',
          ['되다（行/成为）', '돼요. / 되어요.（对）', '되요.（错！漏了 어）'],
          ['쉬다（休息）', '쉬어요.（对，不缩约）', '쉬요.（错！）']
        ],
        audio: demoAudio('돼요.')
      },
      {
        stepNo: 4,
        kind: 'contrast',
        title: '整句读顺：쉬어요. 与 배워요.',
        display: '쉬어요.',
        gloss: '休息。',
        body: '连成句子时，前面照常放主语、宾语或时间词，句末落到你刚推导出的礼貌体动词上。记住：只看词干最后一格的元音，就能在 1 秒内把规则词送进 -아요 还是 -어요 两条跑道。',
        diagram: null,
        audio: demoAudio('쉬어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 되다 写成 되요 一定是错的？',
          body: '因为 되 只是词干，直接贴 요 就等于跳过了核心连接元音 -어-！必须先把 되 + 어 合体变成 돼，再贴 요 才是 돼요（或者展开写成 되어요）。',
          backStep: 3
        },
        {
          title: '为什么 보내다（寄）能直接变成 보내요，되다 却不能变 되요？',
          body: '因为 ㅐ、ㅔ 本身已经包含发声结束感，按正字法遇 -어 时直接脱落 -어（보내 + 어요 → 보내요）；而 ㅚ 遇 -어 不会脱落，而是融合成复合元音 ㅙ（되 + 어요 → 돼요）。',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'doeyo-typo',
          title: '把 돼요 错写成 되요',
          body: '되다 变礼貌体必须写成 돼요 或 되어요，单独写 되요 漏掉了 -어-，是韩国人和自学者最常踩的拼写雷。',
          counterExample: '돼요.（对） / 되어요.（对） / 되요.（错）',
          backStep: 3
        },
        {
          id: 'vowel-contract-miss',
          title: 'ㅜ/ㅣ 无收音缩约出错或给 쉬다 强行缩约',
          body: '배우다 变 배워요、마시다 变 마셔요；而 쉬다 必须保留 어 写成 쉬어요。',
          counterExample: '배우어요 在现代口语里通常缩约成 배워요；쉬다 绝不能写成 쉬요。',
          backStep: 2
        },
        {
          id: 'ayo-eoyo-mix',
          title: '把非 ㅏ/ㅗ 词干错配成 -아요',
          body: '只有末格是 ㅏ 或 ㅗ 才配 -아요；ㅓ/ㅜ/ㅣ/ㅐ/ㅟ 全配 -어요。',
          counterExample: '먹다 末格是 ㅓ → 먹어요（不写 먹아요）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '배우다 写成 배우어요 算错吗？',
        a: '语法上不算错，但在现代韩语日常交流与 TOPIK 写作中几乎 99% 都用缩约形 배워요，建议直接养成缩约习惯。'
      },
      {
        q: '왜（为什么）和 돼（可以）读音几乎一样，怎么不混？',
        a: '靠词义和位置区分：왜 是疑问词放在句中问“为什么”，돼 是动词 되다 的变形，出现在句尾（돼요）或词尾前。'
      }
    ],
    l1Trap: '中文母语者最容易对 되다 直接加 요 写成 되요，或者看到 배우다 第一格是 ㅐ 就犹豫该配哪一组；牢记只看词干最后一格，且 되+어 必成 돼！',
    compareJa: {
      text: '日语一段动词去る加ます（食べる→食べます）不涉及元音融合；韩语无收音词干遇 -어요 会自然滑音合并（ㅜ+어→ㅝ、ㅣ+어→ㅕ），多读两遍就能靠嘴型记住。',
      examples: [
        ['食べます', '먹어요.'],
        ['学びます', '배워요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 3,
        trapId: 'doeyo-typo',
        prompt: '想用礼貌体说“可以 / 行（되다）”，哪一项拼写规范正确？',
        audio: null,
        choices: [
          choice('돼요.', true, '标准满分！되 + 어 合体为 돼，再接 요 写成 돼요.。', 3),
          choice('되요.', false, '你把词干直接接上 요，漏掉了中间的 -어-。先把 ㅚ 和 어 融合成 ㅙ 再加 요。回看第 3 步。', 3),
          choice('되아요.', false, '你给非 ㅏ/ㅗ 元音 ㅚ 错配了 -아요。先确认 ㅚ 属于 -어요 阵营再融合。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'vowel-contract-miss',
        prompt: '下面哪一组无收音动词的 -어요 礼貌体全部正确？',
        audio: null,
        choices: [
          choice('배워요 / 보내요 / 쉬어요', true, '全部精准！ㅜ→ㅝ、ㅐ 直接留 요、쉬다 不缩约保留 어。', 2),
          choice('배워요 / 보내요 / 쉬요', false, '你在 쉬다 上强行省掉了 어。记住 ㅟ 无法吞掉 어，必须保留成 쉬어요。回看第 3 步。', 3),
          choice('배와요 / 보내어요 / 쉬어요', false, '你把 ㅜ+어 错缩成了 ㅘ，而且 보내다 没有按习惯省去多余的 어。核对 ㅜ 缩成 ㅝ、ㅐ 直接留 요。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 1,
        trapId: 'ayo-eoyo-mix',
        prompt: '词典形「먹다（吃）」和「마시다（喝）」的礼貌体分别是？',
        audio: null,
        choices: [
          choice('먹어요 / 마셔요', true, '非常稳！有收音 ㅓ 直接接 -어요，无收音 ㅣ 与 어 缩约成 ㅕ。', 1),
          choice('먹아요 / 마셔요', false, '你给 ㅓ 元音词干 먹- 错配了 -아요。先看清词干元音不是 ㅏ 或 ㅗ，应进 -어요 跑道。回看第 1 步。', 1),
          choice('먹어요 / 마시아요', false, '你给 ㅣ 结尾词干错配了 -아요 并且没缩约。ㅣ 不属于 ㅏ/ㅗ，遇 -어요 要缩约成 ㅕ。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'vowel-contract-miss',
      prompt: '独立推导：写出日常礼貌句“学韩语。”（韩国语 + 宾语助词 + 学习，句末加半角句号）',
      accepted: ['한국어를 배워요.'],
      acceptableNotes: '“韩语”末格无收音贴无收音宾格；“学习”末格 ㅜ 与 -어요 缩约成 ㅝ。',
      hint: '先给“韩语”贴宾格助词，再把“学习”词干末格 ㅜ 按缩约规律变礼貌体。',
      modelWhy: '韩语末格无收音配无收音宾格，动词末格 ㅜ 与阴性礼貌词尾缩约为 ㅝ。',
      rubric: ['宾格助词与动词缩约均正确。', '空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'vowel-contract-miss',
        prompt: '延时回忆：写出日常礼貌句“发短信。”（短信 + 宾语助词 + 发送）',
        accepted: ['문자를 보내요.'],
        acceptableNotes: '“短信”无收音，“发送”词干末格 ㅐ 直接接 요。',
        hint: '回想 ㅐ 结尾的词干接阴性礼貌词尾时要不要多写一个 어。',
        modelWhy: '短信无收音贴无收音宾格，ㅐ 结尾动词直接省去多余的 어 接礼貌尾。',
        rubric: ['动词不重复多写 어。', '助词、空格与句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'vowel-contract-miss',
        prompt: '间隔复测：写出日常礼貌句“喝果汁。”（果汁 + 宾语助词 + 喝）',
        accepted: ['주스를 마셔요.'],
        acceptableNotes: '“果汁”无收音，“喝”词干末格 ㅣ 与 -어요 缩约成 ㅕ。',
        hint: '给“果汁”贴无收音宾格，动词末格 ㅣ 按缩约规律变形。',
        modelWhy: '果汁无收音贴无收音宾格，ㅣ 结尾动词与阴性礼貌尾缩约为 ㅕ。',
        rubric: ['核对 ㅣ 缩约成 ㅕ。', '核对空格与句号。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'vowel-contract-miss',
        prompt: '远期保持：写出日常礼貌句“今天休息。”（今天 + 空格 + 休息，不加助词）',
        accepted: ['오늘 쉬어요.'],
        acceptableNotes: '“今天”时间副词后直接空一格接动词；“休息”绝不缩约。',
        hint: '注意“休息”的 ㅟ 遇阴性词尾不能省掉 어。',
        modelWhy: '时间词后空一格，“休息”保留完整阴性礼貌词尾不缩约。',
        rubric: ['动词保留 어 不误缩。', '空格与句号正确。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ayo-eoyo-mix',
        prompt: '错后变式：写出日常礼貌句“吃紫菜包饭。”（紫菜包饭 + 宾语助词 + 吃）',
        accepted: ['김밥을 먹어요.'],
        acceptableNotes: '“紫菜包饭”有收音贴闭音节宾格；“吃”有收音直接接阴性礼貌词尾。',
        hint: '先检查“紫菜包饭”末格收音，动词词干元音不是 ㅏ/ㅗ。',
        modelWhy: '紫菜包饭有收音贴闭音节宾格，阴性有收音动词直接接 -어요。',
        rubric: ['助词与阴性词尾均无误。', '空格与句号正确。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ayo-eoyo-mix',
        prompt: '错后变式：写出日常礼貌句“读书。”（书 + 宾语助词 + 读）',
        accepted: ['책을 읽어요.'],
        acceptableNotes: '“书”有收音贴闭音节宾格；双收音动词保留原字形直接接 -어요。',
        hint: '双收音词干遇元音连读不改变拼写。',
        modelWhy: '书有收音配闭音节宾格，双收音阴性词干直接接阴性礼貌词尾。',
        rubric: ['保留双收音 ㄺ 原拼写。', '空格与句号正确。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：礼貌体阴性元音推导与缩约', '正字：되다 → 돼요 拼写辨识']
    }
  },

  // Lesson 124: l1-haeyo-haeyo — 超级大户 -하다 → -해요
  {
    lessonNo: 124,
    lessonId: 'l1-haeyo-haeyo',
    stage: 'topik1-1',
    unitId: 'u1-02',
    edition: 1,
    title: '超级大户 -하다 → -해요',
    focus: '所有 하다 动形容词一律变 해요，并区分 좋아하다（动词）与 좋다（形容词）',
    goal: '用一条零例外规则搞定韩语占比最高的一整类“名词 + 하다”动形容词，同时彻底分清“喜欢（贴宾格）”与“好（贴主格）”。',
    prerequisites: ['l1-haeyo-eoyo'],
    register: ['해요체'],
    vocabNew: [
      { ko: '공부하다', pos: '动词', zh: '学习、用功', role: 'productive', hanja: '工夫하다', reading: null, ruleRef: null, reviewOf: 's43-daily-routine' },
      { ko: '운동하다', pos: '动词', zh: '运动、锻炼', role: 'productive', hanja: '運動하다', reading: null, ruleRef: null },
      { ko: '요리하다', pos: '动词', zh: '做饭、烹饪', role: 'productive', hanja: '料理하다', reading: null, ruleRef: null },
      { ko: '좋아하다', pos: '动词', zh: '喜欢', role: 'productive', hanja: null, reading: '[조아하다]', ruleRef: '标准发音法第 12 条（专题 R05）' },
      { ko: '깨끗하다', pos: '形容词', zh: '干净', role: 'productive', hanja: null, reading: '[깨끄타다]', ruleRef: '标准发音法第 12 条（送气化）' },
      { ko: '친절하다', pos: '形容词', zh: '亲切、热情', role: 'productive', hanja: '親切하다', reading: null, ruleRef: null },
      { ko: '음악', pos: '名词', zh: '音乐', role: 'productive', hanja: '音樂', reading: null, ruleRef: null },
      { ko: '교실', pos: '名词', zh: '教室', role: 'receptive', hanja: '敎室', reading: null, ruleRef: null },
      { ko: '사과', pos: '名词', zh: '苹果', role: 'receptive', hanja: '沙果', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '凡是 하다 结尾，零例外全变 해요！',
        display: '공부해요.',
        gloss: '学习。',
        body: '韩语里有成千上万个“名词 + 하다”构成的词（如 공부하다 学习、운동하다 运动、요리하다 做饭、깨끗하다 干净）。它们根本不用纠结 -아요 还是 -어요——只要词典形以 하다 结尾，变礼貌体一律无条件把 하다 换成 해요！',
        diagram: [
          'parts',
          '“名词 + 하다”超级造词引擎',
          ['공부（学习）+ 하다', '공부하다', '공부해요.'],
          ['운동（运动）+ 하다', '운동하다', '운동해요.'],
          ['깨끗 + 하다', '깨끗하다', '깨끗해요.']
        ],
        audio: demoAudio('공부해요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '高频必辨：좋아하다（喜欢，动词）vs 좋다（好，形容词）',
        display: '사과를 좋아해요.',
        gloss: '喜欢苹果。',
        body: '中文母语者最容易混用这两个词：좋아하다（喜欢）是动作动词，强调主动的喜爱对象，前面名词贴宾语助词 을/를（사과를 좋아해요.）；而第 118 课学的 좋다（好）是形容词，评价某物不错，前面名词贴主语助词 이/가（사과가 좋아요. 苹果好/我偏爱苹果）。虽然口语里两句都能译成“我喜欢苹果”，但词性不同，助词绝对不能交叉贴反！',
        diagram: [
          'matrix',
          '좋아하다 vs 좋다 助词分工',
          ['좋아하다（喜欢 · 动词）', '前面贴宾格 을/를', '사과를 좋아해요.'],
          ['좋다（好 · 形容词）', '前面贴主格 이/가', '사과가 좋아요.']
        ],
        audio: demoAudio('사과를 좋아해요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '形容词性的 하다 同样变 해요，前配主格 이/가',
        display: '방이 깨끗해요.',
        gloss: '房间干净。',
        body: '除了动作动词，还有一大批表示性质状态的形容词也以 하다 结尾，比如 깨끗하다（干净）、친절하다（亲切）。变形规则完全一样（하다 → 해요），只是因为它们描摹事物的状态，前面要配主语助词 이/가：방이 깨끗해요.（房间干净）。',
        diagram: null,
        audio: demoAudio('방이 깨끗해요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '人品与外在评价：선생님이 친절해요.',
        display: '선생님이 친절해요.',
        gloss: '老师很亲切。',
        body: '注意不要受中文“很亲切”影响，非要找一个词翻“很”才敢落笔——韩语里单说 선생님이 친절해요. 就已经自然包含“老师（很）亲切”的完整评价意思。另外，汉字词“공부”在韩语里就是“学习”，可不是中国武术里的“功夫”！',
        diagram: null,
        audio: demoAudio('선생님이 친절해요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 하 里面明明是 ㅏ，却变成 해요 而不是 하요？',
          body: '历史上 하다 接的是专用形式 -여요（하여요），现代日常与书面规范一律缩略成 해요。记住“하다 → 해요”这一条铁律，所有 하다 动词和形容词零例外通关。',
          backStep: 1
        },
        {
          title: '汉字名词 + 하다 为什么是中文母语者的外挂？',
          body: '大量中文双音节动作词（运动 운동、料理 요리、电话 전화、准备 준비）后面加上 하다 就直接变成韩语动词。不过一定要留神像 공부（学习≠功夫）这样的中韩伪友！',
          backStep: 4
        }
      ],
      traps: [
        {
          id: 'hayo-typo',
          title: '把 하다 错推成 하요 或 하어요',
          body: '하다 词干绝不走普通 -아요 缩约成 하요，也绝不写成 하어요，一律变成 해요。',
          counterExample: '공부하다 → 공부해요.（对） / 공부하요.（错）',
          backStep: 1
        },
        {
          id: 'joahada-particle',
          title: '把 좋아하다 和 좋다 前面的助词贴反',
          body: '动词“喜欢（좋아하다）”前贴宾格 을/를；形容词“好（좋다）”前贴主格 이/가。',
          counterExample: '사과를 좋아해요.（喜欢苹果） vs 사과가 좋아요.（苹果好）',
          backStep: 2
        },
        {
          id: 'adj-hada-object',
          title: '给干净/亲切这类形容词错贴宾格助词',
          body: '깨끗하다、친절하다 是形容词，描述主语的状态特征，前面必须用主格 이/가。',
          counterExample: '방이 깨끗해요.（对） / 방을 깨끗해요.（错）',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '“我喜欢苹果”说 사과가 좋아요 可以吗？',
        a: '口语里确实常用 사과가 좋아요 表达“我偏爱苹果/苹果不错”，但语法上它仍是形容词句（主格）；只要用了动词 좋아해요，前面就应该配宾格 사과를 좋아해요。'
      },
      {
        q: '깨끗하다 里的 ㅅ 遇到 ㅎ 怎么读？',
        a: 'ㅅ 收音先归代表音 [ㄷ]，再与 ㅎ 合并送气化读作 [깨끄타다]，礼貌体读 [깨끄태요]，书写始终保留 깨끗해요。'
      }
    ],
    l1Trap: '中文“喜欢”和“好”之后都不标格助词，初学者最容易写出 음악이 좋아해요（错把主格配给动词）或 공부하요（错按普通 ㅏ 缩约）。',
    compareJa: {
      text: '日语的「漢字名詞 + する」（運動する、料理する）和韩语的「名词 + 하다」几乎一一对应！但要注意中韩/日韩三方假朋友：韩语 공부 = 学习（日语 勉強），绝不是“功夫”。',
      examples: [
        ['勉強します', '공부해요.'],
        ['親切です', '친절해요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'hayo-typo',
        prompt: '把「요리하다（做饭）」和「운동하다（运动）」变成日常礼貌体，哪一项正确？',
        audio: null,
        choices: [
          choice('요리해요 / 운동해요', true, '完美！凡是 하다 结尾零例外全变 해요。', 1),
          choice('요리하요 / 운동하요', false, '你按普通 ㅏ 词干规则缩成了 하요。记住 하다 走专属规则，一律变成 해요。回看第 1 步。', 1),
          choice('요리하어요 / 운동하어요', false, '你在 하 后面错加了 -어요。不需要拆开拼，直接把 하다 整体换成 해요。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'joahada-particle',
        prompt: '想用动词「좋아하다」说出“喜欢苹果”，哪一句助词正确？',
        audio: null,
        choices: [
          choice('사과를 좋아해요.', true, '对了！좋아하다 是动作动词，喜欢的具体对象贴宾格助词 를。', 2),
          choice('사과가 좋아해요.', false, '你把形容词 좋다 用的主格助词贴给了动词 좋아하다。看见句尾是 좋아해요，前面对象要换宾格助词。回看第 2 步。', 2),
          choice('사과를 좋아요.', false, '你把宾格助词贴给了形容词 좋다。形容词“好”不带宾语，前面只能用主格或换动词 좋아해요。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 3,
        trapId: 'adj-hada-object',
        prompt: '想说“房间干净”，下面哪一句语法和拼写都正确？',
        audio: null,
        choices: [
          choice('방이 깨끗해요.', true, '非常标准！깨끗하다 是形容词配主格 이，하다 变 해요 且保留 ㅅ 拼写。', 3),
          choice('방을 깨끗해요.', false, '你给描摹状态的形容词错贴了宾格助词。先确认谁处于“干净”状态，换主格助词。回看第 3 步。', 3),
          choice('방이 깨끄태요.', false, '你把 ㅅ+ㅎ 送气连读后的声音搬进了拼写。词干原貌是 깨끗-，连读不改字形。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'joahada-particle',
      prompt: '独立造句：用本课动词写出日常礼貌句“喜欢音乐。”（音乐 + 宾语助词 + 喜欢，句末加半角句号）',
      accepted: ['음악을 좋아해요.'],
      acceptableNotes: '“音乐”有收音贴闭音节宾格；“喜欢”为 하다 动词变礼貌体。',
      hint: '先检查“音乐”末格收音选宾语助词，再把动词“喜欢”变礼貌体。',
      modelWhy: '音乐末格有收音配闭音节宾格，动词“喜欢”以 하다 结尾一律变 해요。',
      rubric: ['使用宾格助词而非主格。', '动词拼写准确并完成 해요 变形，句末有句号。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'hayo-typo',
        prompt: '延时回忆：写出日常礼貌句“今天运动。”（今天 + 空格 + 运动）',
        accepted: ['오늘 운동해요.'],
        acceptableNotes: '“今天”后空一格接“运动”的礼貌体。',
        hint: '把“运动”的词典形尾巴换成 해요。',
        modelWhy: '时间词后空一格，하다 动词一律变 해요。',
        rubric: ['动词变 해요 不误作 하요。', '空格与句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'hayo-typo',
        prompt: '间隔复测：写出日常礼貌句“学习韩语。”（用本课的“学习/用功”动词：韩语 + 宾语助词 + 学习）',
        accepted: ['한국어를 공부해요.'],
        acceptableNotes: '“韩语”无收音贴无收音宾格，空一格接 하다 动词礼貌体。',
        hint: '注意本题用 하다 类的“用功学习”，别和上一课混淆。',
        modelWhy: '韩语无收音配无收音宾格，하다 动词变礼貌体。',
        rubric: ['宾格助词与 하다 变形准确。', '空格与句号正确。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'adj-hada-object',
        prompt: '远期保持：写出日常礼貌句“教室干净。”（教室 + 主语助词 + 干净）',
        accepted: ['교실이 깨끗해요.'],
        acceptableNotes: '“教室”有收音贴闭音节主格；“干净”保留原收音拼写。',
        hint: '形容词前贴主格助词，注意“干净”不按送气读音改字。',
        modelWhy: '教室有收音贴闭音节主格，形容词“干净”保留词干原拼写并变 해요。',
        rubric: ['主格助词与词干原拼写均准确。', '空格与句号正确。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'hayo-typo',
        prompt: '错后变式：写出日常礼貌句“今天做饭。”（今天 + 空格 + 做饭）',
        accepted: ['오늘 요리해요.'],
        acceptableNotes: '“今天”后空一格接“做饭”的礼貌体。',
        hint: '把“做饭”的 하다 直接换成 해요。',
        modelWhy: '时间词后空一格，하다 动词变 해요。',
        rubric: ['动词变形准确。', '空格与句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'adj-hada-object',
        prompt: '错后变式：写出日常礼貌句“朋友亲切。”（朋友 + 主语助词 + 亲切）',
        accepted: ['친구가 친절해요.'],
        acceptableNotes: '“朋友”末格无收音贴无收音主格，空一格接形容词礼貌体。',
        hint: '先给“朋友”贴主格助词，再把“亲切”变 해요。',
        modelWhy: '朋友无收音贴无收音主格，하다 形容词变 해요。',
        rubric: ['使用主格助词。', '变形、空格与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：N하다 礼貌体推导', '辨析：좋아하다 与 좋다 助词搭配']
    }
  },

  // Lesson 125: l1-haeyo-eu-drop — 词干以 ㅡ 结尾怎么办？
  {
    lessonNo: 125,
    lessonId: 'l1-haeyo-eu-drop',
    stage: 'topik1-1',
    unitId: 'u1-02',
    edition: 1,
    title: '词干以 ㅡ 结尾怎么办？',
    focus: '无收音 ㅡ 词干遇 -아/어 时 ㅡ 脱落（单格 -어요，多格看前格元音）及有收音反例',
    goal: '彻底打通阶段 0 见过的 커요 背后的 ㅡ 脱落规则：能准确推导单音节和多音节 ㅡ 词干，同时绝不误脱有收音词干里的 ㅡ。',
    prerequisites: ['s28-first-verbs', 'ref-p17-initial-law-contract', 'l1-haeyo-ayo', 'l1-haeyo-eoyo'],
    register: ['해요체'],
    vocabNew: [
      { ko: '바쁘다', pos: '形容词', zh: '忙碌', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '예쁘다', pos: '形容词', zh: '漂亮、好看', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '아프다', pos: '形容词', zh: '疼、生病', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '기쁘다', pos: '形容词', zh: '高兴、喜悦', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '슬프다', pos: '形容词', zh: '悲伤、难过', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '나쁘다', pos: '形容词', zh: '坏、不好', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '쓰다', pos: '动词', zh: '写、使用、戴（帽/眼镜）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '날씨', pos: '名词', zh: '天气', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '揭秘 S28 的 커요：单音节无收音 ㅡ 脱落变 -어요',
        display: '커요.',
        gloss: '大。',
        body: '早在阶段 0 你就用熟了 커요（大），它的词典形是 크다！凡是词干最后一格“只有元音 ㅡ 且没有收音”，遇到 -아/어 时，弱小的 ㅡ 就会立刻让位脱落。如果词干只有一格（크다 大、쓰다 写），前面没别的格可看，一律加 -어요：크 → 커요.，쓰 → 써요.。',
        diagram: [
          'flow',
          '单音节 ㅡ 词干一步推导',
          ['词典形', '크다 / 쓰다', '词干只有 1 格且无收音'],
          ['ㅡ 脱落', 'ㅋ + 어요 / ㅆ + 어요', '无前格可看，一律加 -어요'],
          ['礼貌形', '커요. / 써요.', '终于看懂 S28 的 커요']
        ],
        audio: demoAudio('커요.')
      },
      {
        stepNo: 2,
        kind: 'morphology',
        title: '多音节 ㅡ 词干：退回看“倒数第二格”的元音！',
        display: '바빠요.',
        gloss: '忙。',
        body: '词干有两格以上时（如 바쁘다 忙、아프다 疼、예쁘다 漂亮），末格的 ㅡ 脱掉后，立刻把目光向左退一格，看倒数第二格的元音：① 若是 ㅏ 或 ㅗ → 接 -아요（바쁘 → 바빠요.、아프 → 아파요.、나쁘 → 나빠요.）；② 若是其他元音 → 接 -어요（예쁘 → 예뻐요.、기쁘 → 기뻐요.、슬프 → 슬퍼요.）。',
        diagram: [
          'matrix',
          '多音节 ㅡ 词干退一格定 -아요 / -어요',
          ['倒数第二格为 ㅏ/ㅗ', '바쁘다 / 아프다 / 나쁘다', '바빠요. / 아파요. / 나빠요.'],
          ['倒数第二格为其他', '예쁘다 / 기쁘다 / 슬프다', '예뻐요. / 기뻐요. / 슬퍼요.']
        ],
        audio: demoAudio('바빠요.')
      },
      {
        stepNo: 3,
        kind: 'contrast',
        title: '对比牢记：바빠요（ㅏ→아요）vs 예뻐요（ㅖ→어요）',
        display: '예뻐요.',
        gloss: '漂亮。',
        body: '把最常说错的两组摆在一起念顺嘴：바빠요（忙，前格 바 是 ㅏ）、아파요（疼，前格 아 是 ㅏ）；예뻐요（漂亮，前格 예 不是 ㅏ/ㅗ）、기뻐요（高兴，前格 기 不是 ㅏ/ㅗ）。只要先切掉 ㅡ 再左退一格，绝不会猜错。',
        diagram: null,
        audio: demoAudio('예뻐요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '必守反例：底下有收音的 ㅡ 绝不脱落！',
        display: '써요.',
        gloss: '写 / 用 / 戴。',
        body: '千万别一看见 ㅡ 就全删！这条规则只对“没有收音的 ㅡ”生效（如 크다、쓰다、바쁘다）。如果 ㅡ 底下踩着收音——比如 늦다（晚）、만들다（做）、듣다（听）、끊다（断）——收音像船锚一样把 ㅡ 钉得死死的，绝不脱落（늦다 → 늦어요.、만들다 → 만들어요.）！',
        diagram: [
          'matrix',
          '脱还是不脱？看 ㅡ 底下有没有收音',
          ['无收音（脱 ㅡ）', '쓰다 / 바쁘다 / 슬프다', '써요. / 바빠요. / 슬퍼요.'],
          ['有收音（绝不脱）', '늦다 / 만들다 / 끊다', '늦어요. / 만들어요. / 끊어요.']
        ],
        audio: demoAudio('써요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 ㅡ 脱落不算“真正的不规则”？',
          body: '因为全韩语里几乎每一个无收音 ㅡ 结尾词干，遇到 -아/어 都 100% 发生 ㅡ 脱落，没有像 ㅂ/ㄷ 不规则那样一大堆背不完的规则反例！提前在单元 1.2 学透它，后面背 200 个高频形容词几乎零阻力。',
          backStep: 1
        },
        {
          title: '三音节 ㅡ 词干（如 배고프다 饿）看哪一格？',
          body: '同样只退一格看倒数第二格！배고프다 去掉 ㅡ 后，前紧挨着的是 고（元音 ㅗ），所以接 -아요 → 배고파요.。',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'eu-wrong-harmony',
          title: '多音节 ㅡ 脱落忘了看前一格，全写成 -어요',
          body: '바쁘다、아프다、나쁘다 退回一格都是阳性元音 ㅏ，必须加 -아요（바빠요 / 아파요 / 나빠요），不要写成 바뻐요。',
          counterExample: '바빠요（对） / 바뻐요（错）；예뻐요（对） / 예빠요（错）',
          backStep: 2
        },
        {
          id: 'eu-with-coda',
          title: '把有收音词干里的 ㅡ 也错删掉',
          body: '只有无收音的 ㅡ 才会脱落；底下有收音的 늦다、만들다 等词干永远保留 ㅡ。',
          counterExample: '늦다 → 늦어요（保留 ㅡ）；만들다 → 만들어요（保留 ㅡ）。',
          backStep: 4
        },
        {
          id: 'eu-not-dropped',
          title: '忘了脱 ㅡ，生造 크어요 / 바쁘어요',
          body: '无收音 ㅡ 遇 -아/어 必须脱落，绝不能保留 ㅡ 再往后硬接 어요。',
          counterExample: '크다 → 커요（对） / 크어요（错）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '쓰다 一词怎么同时有“写、用、戴、苦”好几个意思？',
        a: '它们在韩语里是同形词，礼貌体变形完全一样都是 써요！靠前面搭配的名词就能瞬间分清（写字、戴帽子、药苦）。'
      },
      {
        q: '아프다 遇到 -아요 时，为什么 ㅍ 后面的 아 变成了 파？',
        a: '因为 프 脱掉元音 ㅡ 后只剩声母 ㅍ，它立刻和后面的 아 拼成新音节 파，所以 아프 + 아요 → 아파요！'
      }
    ],
    l1Trap: '初学者最容易忘记退一格看元音，把 바쁘다 错写成 바뻐요、把 아프다 错写成 아퍼요；记住“脱 ㅡ → 退一格 → 看是不是 ㅏ/ㅗ”三步口诀。',
    compareJa: {
      text: '日语没有元音脱落后再回看前一音节决定元音和谐的机制，所以用中文按“单格加 ㅓ，多格左退一格看 ㅏ/ㅗ”直接记最省力。',
      examples: [
        ['忙しいです', '바빠요.'],
        ['きれいです', '예뻐요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'eu-wrong-harmony',
        prompt: '给陌生词「배고프다（肚子饿）」推导礼貌体，应该选哪一项？',
        audio: null,
        choices: [
          choice('배고파요.', true, '推得太准了！末格 프 脱 ㅡ 后左退一格看 고（元音 ㅗ），配 -아요 拼成 배고파요.。', 2),
          choice('배고퍼요.', false, '你脱掉 ㅡ 后没有左退一格检查元音。看看倒数第二格 고 的元音是 ㅗ，应接 -아요。回看第 2 步。', 2),
          choice('배고프어요.', false, '你没有让无收音的 ㅡ 脱落。只要末格只有 ㅡ 且没收音，遇 -아/어 必须先删 ㅡ。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'eu-wrong-harmony',
        prompt: '下面哪一组多音节 ㅡ 词干的礼貌体全部正确？',
        audio: null,
        choices: [
          choice('아파요 / 기뻐요 / 슬퍼요', true, '全对！아 是 ㅏ 配 -아요；기 和 슬 都非 ㅏ/ㅗ，全配 -어요。', 2),
          choice('아퍼요 / 기뻐요 / 슬퍼요', false, '你在 아프다 上配错了词尾。左退一格看 아 是阳性元音 ㅏ，应拼成 아파요。回看第 2 步。', 2),
          choice('아파요 / 기빠요 / 슬퍼요', false, '你把 기쁘다 的前格 ㅣ 误判成了阳性元音。只有 ㅏ 和 ㅗ 才接 -아요，ㅣ 接 -어요。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'eu-with-coda',
        prompt: '遇到词干含收音的「늦다（晚）」和「만들다（制作）」，变礼貌体时 ㅡ 要脱落吗？',
        audio: null,
        choices: [
          choice('不脱落，写作 늦어요 / 만들어요', true, '牢不可破！底下有收音钉着，ㅡ 绝不脱落，按普通阴性词干直连 -어요。', 4),
          choice('都要脱落，写作 넛어요 / 만덜어요', false, '你把无收音规则误用在了有收音词干上。先检查 ㅡ 底下有没有收音，有收音就不脱。回看第 4 步。', 4),
          choice('单音节脱落、多音节不脱落', false, '脱不脱只看末格 ㅡ 底下有没有收音，和音节多少无关。核对 늦 和 들 底下都有收音。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'eu-wrong-harmony',
      prompt: '独立推导：写出日常礼貌句“今天很忙。”（今天 + 空格 + 忙碌，不需要另加“很”，句末加半角句号）',
      accepted: ['오늘 바빠요.'],
      acceptableNotes: '“忙碌”去掉 ㅡ 后回看前格阳性元音 ㅏ，接 -아요；中文里的“很”可不直译。',
      hint: '把“忙碌”脱掉 ㅡ 后退一格看元音，决定接 -아요 还是 -어요。',
      modelWhy: '时间词后空一格，多音节 ㅡ 词干脱 ㅡ 后前格为 ㅏ，拼成阳性礼貌形。',
      rubric: ['动词/形容词准确脱 ㅡ 并配对阳性元音。', '空格与句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'eu-wrong-harmony',
        prompt: '延时回忆：写出日常礼貌句“天气不好。”（天气 + 主语助词 + 坏/不好）',
        accepted: ['날씨가 나빠요.'],
        acceptableNotes: '“天气”末格无收音贴无收音主格；“不好”脱 ㅡ 后回看前格 ㅏ。',
        hint: '先给“天气”贴主格助词，再把“坏/不好”按退一格规律变形。',
        modelWhy: '天气无收音配无收音主格，形容词脱 ㅡ 后前格为 ㅏ，接阳性礼貌词尾。',
        rubric: ['主格助词与 ㅡ 脱落变形均准确。', '空格与句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'eu-wrong-harmony',
        prompt: '间隔复测：写出日常礼貌句“心里高兴。”（心意 + 主语助词 + 高兴）',
        accepted: ['마음이 기뻐요.'],
        acceptableNotes: '“心意”末格有收音贴闭音节主格；“高兴”退一格为 ㅣ 接 -어요。',
        hint: '“高兴”脱 ㅡ 后看前格元音是不是 ㅏ/ㅗ。',
        modelWhy: '心意有收音贴闭音节主格，形容词前格非 ㅏ/ㅗ，脱 ㅡ 后接阴性礼貌词尾。',
        rubric: ['助词与 ㅡ 脱落配 -어요 准确。', '空格与句号正确。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'eu-wrong-harmony',
        prompt: '远期保持：写出日常礼貌句“朋友生病/疼。”（朋友 + 主语助词 + 疼/生病）',
        accepted: ['친구가 아파요.'],
        acceptableNotes: '“朋友”无收音贴无收音主格；“疼”脱 ㅡ 后前格为 ㅏ。',
        hint: '退回一格看“疼”的第一格元音。',
        modelWhy: '朋友无收音贴无收音主格，形容词脱 ㅡ 后前格为 ㅏ，接阳性礼貌词尾。',
        rubric: ['核对 ㅡ 脱落拼写为 아파요.。', '核对助词与句号。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'eu-wrong-harmony',
        prompt: '错后变式：写出日常礼貌句“手提包/书包漂亮。”（包 + 主语助词 + 漂亮）',
        accepted: ['가방이 예뻐요.'],
        acceptableNotes: '“书包”有收音贴闭音节主格；“漂亮”前格非 ㅏ/ㅗ 接 -어요。',
        hint: '检查“书包”收音和“漂亮”前格元音。',
        modelWhy: '书包有收音贴闭音节主格，形容词脱 ㅡ 后前格非 ㅏ/ㅗ，接阴性礼貌词尾。',
        rubric: ['核对 예뻐요 拼写。', '核对助词与句号。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'eu-wrong-harmony',
        prompt: '错后变式：写出日常礼貌句“心里悲伤。”（心意 + 主语助词 + 悲伤）',
        accepted: ['마음이 슬퍼요.'],
        acceptableNotes: '“心意”有收音贴闭音节主格；“悲伤”前格为 ㅡ 非 ㅏ/ㅗ，接 -어요。',
        hint: '“悲伤”退一格还是 ㅡ，属于非 ㅏ/ㅗ 阵营。',
        modelWhy: '心意有收音贴闭音节主格，形容词前格非 ㅏ/ㅗ，脱 ㅡ 后接阴性礼貌词尾。',
        rubric: ['核对 슬퍼요 拼写。', '核对助词与句号。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：ㅡ 脱落正反例推导', '阅读：高频日常感受与天气形容词']
    }
  },

  // Lesson 126: l1-haeyo-question-meaning — 해요체 的四种语用功能与基础疑问词
  {
    lessonNo: 126,
    lessonId: 'l1-haeyo-question-meaning',
    stage: 'topik1-1',
    unitId: 'u1-02',
    edition: 1,
    title: '해요체 的四种用法与疑问词',
    focus: '同一礼貌句尾的陈述/疑问/共动/请求功能，以及原位放置的基础疑问词',
    goal: '听懂并运用同一 해요체 靠语调与语境表达不同语气，掌握 누구 / 무엇(뭐) / 어디 / 언제 / 왜 / 어떻게 六大疑问词，并牢记疑问词留在原位、不提前到句首。',
    prerequisites: ['s19-what-where', 's48-stage0-capstone', 'l1-haeyo-haeyo', 'l1-haeyo-eu-drop'],
    register: ['해요체'],
    vocabNew: [
      { ko: '누구', pos: '代词', zh: '谁', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '무엇', pos: '代词', zh: '什么（完整形，口语常缩 뭐）', role: 'productive', hanja: null, reading: '[무얻]', ruleRef: '标准发音法第 9 条（收音 ㅅ 代表音 ㄷ）' },
      { ko: '언제', pos: '名词', zh: '什么时候', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '왜', pos: '副词', zh: '为什么', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '어떻게', pos: '副词', zh: '怎么、怎样', role: 'productive', hanja: null, reading: '[어떠케]', ruleRef: '标准发音法第 12 条（送气化）' },
      { ko: '어디', pos: '代词', zh: '哪里', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's19-what-where' },
      { ko: '출발하다', pos: '动词', zh: '出发', role: 'productive', hanja: '出發하다', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '同一句 가요，换语调和场景就是四种意思',
        display: '어디에 가요?',
        gloss: '去哪里？',
        body: '해요체 非常灵活：不需要换词尾，同一个 가요 凭语调与场景就能充当四种功能——降调陈述（학교에 가요. 我去学校）、升调提问（어디에 가요? 去哪里？）、温和共动（같이 가요! 一起走吧！）、委婉提醒（조심히 가요. 路上小心）。',
        diagram: [
          'register',
          '해요체 一形四用',
          ['陈述（尾调平降）', '학교에 가요.', '我去学校。'],
          ['疑问（尾调微升或配疑问词）', '어디에 가요?', '去哪里？'],
          ['温和共动 / 提醒', '같이 가요.', '一起走吧。']
        ],
        audio: demoAudio('어디에 가요?')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '六大基础疑问词：留在原位，绝不强行搬到句首！',
        display: '뭐 먹어요?',
        gloss: '吃什么？',
        body: '中文和韩语在疑问词位置上非常友好——疑问词就待在它原本对应的成分位置里！回答是 빵을 먹어요.（吃面包），把“面包”原地换成“什么”，就是 무엇을 먹어요?（口语常说 뭐 먹어요?）。千万别受英语影响把所有疑问词硬拽到句首。',
        diagram: [
          'matrix',
          '六大基础疑问词速查表',
          ['人 / 物', '누구（谁）/ 무엇·뭐（什么）', '누구를 만나요? / 뭐 먹어요?'],
          ['地 / 时', '어디（哪里）/ 언제（何时）', '어디에 가요? / 언제 와요?'],
          ['因 / 式', '왜（为什么）/ 어떻게（怎么）', '왜 바빠요? / 어떻게 가요?']
        ],
        audio: demoAudio('뭐 먹어요?')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '问时间和问对象：언제 不接 에，누구 按角色贴助词',
        display: '언제 와요?',
        gloss: '什么时候来？',
        body: '六个疑问词里，언제（什么时候）、왜（为什么）、어떻게（怎么）直接放句中，不需要贴 에 或 을/를，比如 언제 와요?（什么时候来？）；而 누구（谁）、무엇（什么）代表人或物，作宾语时照常贴上宾格助词：누구를 만나요?（见谁？）。',
        diagram: null,
        audio: demoAudio('언제 와요?')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '读音与拼写提醒：어떻게 读 [어떠케]，疑问句尾加半角问号',
        display: '누구를 만나요?',
        gloss: '见谁？',
        body: '留意两个细节：① 어떻게（怎么）里的 ㅎ 撞上 ㄱ 送气读作 [어떠케]，但书写必须保留 ㅎ；② 凡带疑问词的问句，语调可以轻微上扬，也可以自然平降（韩国人问 어디에 가요? 时句尾经常并不拼命拔高！），但书面务必写半角问号。',
        diagram: null,
        audio: demoAudio('누구를 만나요?')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么带疑问词的句子语调不一定要翘得很高？',
          body: '在韩语里，是非问句（커피 마셔요? 喝咖啡吗？）必须靠句尾升调才能听出是提问；但已经有 어디 / 언제 / 왜 这类疑问词的句子，听话人一听词就已经知道你在提问，所以自然口语尾调微升或略降都很地道。',
          backStep: 4
        },
        {
          title: '무엇 和 뭐 什么时候用哪个？',
          body: '两者意思完全相同。무엇 偏清晰完整，常带助词（무엇을）；뭐 是现代口语高频缩略形，常直接说 뭐 먹어요?（吃什么？）。本课两者皆认准，写作按题干提示选用。',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'eonje-e-trap',
          title: '在 언제（何时）后面多余加时间助词 에',
          body: '언제 和 오늘 / 내일 一样，直接询问时间时通常不接 에，直接说 언제 와요?。',
          counterExample: '언제 와요?（对） / 언제에 와요?（不自然）',
          backStep: 3
        },
        {
          id: 'eotteoke-spell',
          title: '按读音把 어떻게 错拼成 어떠케，或和 어떡해 混淆',
          body: '后面还要接动词（怎么去、怎么做）时，一律写副词 어떻게（带 ㅎ）。',
          counterExample: '어떻게 가요?（怎么去？对） / 어떠케 가요?（错）',
          backStep: 4
        },
        {
          id: 'wh-word-order',
          title: '受英语影响把动作提前，或漏掉对象宾格助词',
          body: '韩语疑问句依然把动作稳稳放在句末，疑问词待在它原本的成分位置，作宾语时在完整书面句里保留宾格助词。',
          counterExample: '누구를 만나요?（对） / 만나요 누구를?（错）',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '“谁来？”能直接把 누구 贴 가 写成 누구가 와요? 吗？',
        a: '好问题！누구 贴主格助词 가 时会强制缩约成 누가（不是 누구가！），这一点我们会在单元 1.4 专课细讲；本课先练不发生缩约的宾格 누구를 以及其余疑问词。'
      },
      {
        q: '어떻게 和 以后见到的 어떡해 有什么区别？',
        a: '后面还要接动词（“怎么去/怎么做”）永远用副词 어떻게；单独感叹“怎么办呀！”才是 어떡해（3 级正字法会专门对比）。'
      }
    ],
    l1Trap: '中文“什么时候”前常加“在”，容易诱导初学者写出 언제에；另外注意 어떻게 的送气读音 [어떠케] 不要写错，且所有疑问句动词依然落句末。',
    compareJa: {
      text: '日语和韩语一样，疑问词留在原位、动词在句尾；区别在于日语疑问句尾常加「か」，而韩语 해요체 直接用问号与语调区分，不必额外加疑问助词。',
      examples: [
        ['どこへ行きますか。', '어디에 가요?'],
        ['いつ来ますか。', '언제 와요?']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 3,
        trapId: 'eonje-e-trap',
        prompt: '想问朋友“什么时候学习？”，哪一句最自然正确？',
        audio: null,
        choices: [
          choice('언제 공부해요?', true, '完全自然！언제 直接询问时间不额外加 에，하다 动词变 해요 并加问号。', 3),
          choice('언제에 공부해요?', false, '你在 언제 后面多贴了一个时间助词 에。直接询问时间时 언제 后通常不加 에。回看第 3 步。', 3),
          choice('공부해요 언제?', false, '你把动词提前到了疑问词前面。韩语疑问句动作依然稳稳落在句末。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'eotteoke-spell',
        prompt: '想问“怎么去？”，下面哪一项拼写规范无误？',
        audio: null,
        choices: [
          choice('어떻게 가요?', true, '满分！副词“怎么”保留词干 ㅎ 写作 어떻게，后接动词。', 4),
          choice('어떠케 가요?', false, '你把 ㅎ+ㄱ 送气后的声音搬进了拼写。读作 [어떠케]，写字必须保留收音 ㅎ。回看第 4 步。', 4),
          choice('어떡해 가요?', false, '你把单句感叹“怎么办”错当成了修饰动词的副词。后面还要接动词时一律写 어떻게。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 1,
        trapId: 'wh-word-order',
        prompt: '关于日常礼貌体「해요체」的功能，哪项理解正确？',
        audio: null,
        choices: [
          choice('同一个形式可依语调和语境表陈述、疑问、温和共动或提醒', true, '完全掌握！这就是 해요체 成为日常交际绝对主力的原因。', 1),
          choice('해요체 只能用来回答陈述，提问必须换另一种词尾', false, '你把礼貌体功能想窄了。해요체 换上问号和语调就能直接提问，不需要另换词尾。回看第 1 步。', 1),
          choice('带疑问词的问句必须把疑问词搬到动作后面', false, '韩语动作永远守在句末，疑问词应留在原本的成分槽位。核对示范句里的位置。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 3,
      trapId: 'eonje-e-trap',
      prompt: '独立造句：用完整礼貌体提问“什么时候出发？”（句末加半角问号）',
      accepted: ['언제 출발해요?'],
      acceptableNotes: '“什么时候”后不加时间助词，空一格接“出发”的礼貌体，句末用半角问号。',
      hint: '回想“什么时候”后面要不要贴助词，动词是 하다 类。',
      modelWhy: '时间疑问词直接前置不加助词，하다 动词变 해요 并配半角问号提问。',
      rubric: ['没有在时间疑问词后多余加助词。', '动词变形准确且句末用半角问号。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'wh-word-order',
        prompt: '延时回忆：用完整礼貌体提问“找谁？”（谁 + 宾语助词 + 找，句末加半角问号）',
        accepted: ['누구를 찾아요?'],
        acceptableNotes: '“谁”末格无收音贴无收音宾格，空一格接阳性动词礼貌体并加半角问号。',
        hint: '给“谁”贴宾格助词，再把“找”变阳性礼貌体。',
        modelWhy: '疑问代词作宾语贴无收音宾格，阳性有收音动词接 -아요 加问号。',
        rubric: ['疑问词留在宾语原位并贴对宾格助词。', '动词拼写与半角问号正确。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'eotteoke-spell',
        prompt: '间隔复测：用完整礼貌体提问“怎么做饭？”（怎么 + 空格 + 做饭，句末加半角问号）',
        accepted: ['어떻게 요리해요?'],
        acceptableNotes: '副词“怎么”保留 ㅎ 拼写，空一格接“做饭”的礼貌体与半角问号。',
        hint: '注意“怎么”虽然读送气音，但写字要保留 ㅎ；“做饭”是 하다 动词。',
        modelWhy: '副词“怎么”修饰句末动作，하다 动词变 해요 并加半角问号。',
        rubric: ['副词正字无误。', '动词变形、空格与半角问号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'wh-word-order',
        prompt: '远期保持：用完整礼貌体提问“住在哪里？”（哪里 + 空间助词 에 + 居住，句末加半角问号）',
        accepted: ['어디에 살아요?'],
        acceptableNotes: '完整书面句在“哪里”后保留空间助词，空一格接“居住”的礼貌体。',
        hint: '“居住”词干有收音 ㄹ 且元音是 ㅏ，遇 -아요 时 ㄹ 不脱落。',
        modelWhy: '地点疑问词配静态空间助词，阳性 ㄹ 词干直接接 -아요 提问。',
        rubric: ['空间助词紧贴地点疑问词。', '动词保留 ㄹ 且句末用半角问号。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'wh-word-order',
        prompt: '错后变式：用完整礼貌体提问“为什么疼？”（为什么 + 空格 + 疼，句末加半角问号）',
        accepted: ['왜 아파요?'],
        acceptableNotes: '“为什么”不贴助词，空一格接“疼”的 ㅡ 脱落礼貌形与问号。',
        hint: '“为什么”直接放句首，复盘“疼”的 ㅡ 脱落规则。',
        modelWhy: '疑问副词不带助词，形容词脱 ㅡ 后前格为 ㅏ 接阳性礼貌尾并加问号。',
        rubric: ['副词与 ㅡ 脱落拼写正确。', '空格与半角问号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'wh-word-order',
        prompt: '错后变式：用完整礼貌体提问“学什么？”（用完整形“什么”+ 宾语助词 + 学习，句末加半角问号）',
        accepted: ['무엇을 배워요?'],
        acceptableNotes: '完整形“什么”末格有收音 ㅅ 贴闭音节宾格；“学习”用缩约礼貌体。',
        hint: '本题用完整形“什么”配闭音节宾格助词，再接“学习”的缩约形。',
        modelWhy: '完整形疑问代词有收音贴闭音节宾格，ㅜ 词干缩约接阴性礼貌尾并加问号。',
        rubric: ['完整形与宾格助词准确。', '动词缩约与半角问号准确。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['听力：听基础疑问词选正确答句', '阅读：基础问句与语境匹配']
    }
  },

  // ===========================================================================
  // Unit 1.3 (Lessons 127–131): 正式体 하십시오체、两大礼貌语体切换与实战场景 1
  // ===========================================================================

  // Lesson 127: l1-formal-statement — 正式体陈述句 -(스)ㅂ니다
  {
    lessonNo: 127,
    lessonId: 'l1-formal-statement',
    stage: 'topik1-1',
    unitId: 'u1-03',
    edition: 1,
    title: '正式体陈述句 -(스)ㅂ니다',
    focus: '无收音接 -ㅂ니다、有收音接 -습니다、名词统一接 입니다 及鼻音化 [ㅁ니다]',
    goal: '把任何规则动词、形容词与名词独立改写成正式陈述体 -(스)ㅂ니다 / 입니다，并用鼻音化自然读出 [ㅁ니다]。',
    prerequisites: ['s31-tensify-nasal', 'ref-p11-nasal-double', 'l1-dict-form-pos', 'l1-haeyo-haeyo'],
    register: ['하십시오체'],
    vocabNew: [
      { ko: '시작하다', pos: '动词', zh: '开始', role: 'productive', hanja: '始作', reading: '[시ː자카다]', ruleRef: '韩国语基础词典 66567；标准发音法第 12 条' },
      { ko: '끝나다', pos: '动词', zh: '结束、完了', role: 'productive', hanja: null, reading: '[끈나다]', ruleRef: '标准发音法第 18 条（鼻音化）' },
      { ko: '도착하다', pos: '动词', zh: '到达', role: 'productive', hanja: '到着', reading: '[도차카다]', ruleRef: '标准发音法第 12 条（送气化）' },
      { ko: '준비하다', pos: '动词', zh: '准备', role: 'productive', hanja: '準備', reading: null, ruleRef: null },
      { ko: '회의', pos: '名词', zh: '会议', role: 'productive', hanja: '會議', reading: null, ruleRef: null },
      { ko: '수업', pos: '名词', zh: '课、课程', role: 'productive', hanja: '授業', reading: null, ruleRef: null },
      { ko: '회사원', pos: '名词', zh: '上班族、公司职员', role: 'productive', hanja: '會社員', reading: null, ruleRef: null, reviewOf: 'l1-ida-anida' },
      { ko: '버스', pos: '名词', zh: '公交车', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '간호사', pos: '名词', zh: '护士', role: 'receptive', hanja: '看護師', reading: null, ruleRef: null, reviewOf: 'l1-ida-anida' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '无收音词干：把 ㅂ 塞进词干末格当收音，再接 니다',
        display: '수업을 시작합니다.',
        gloss: '开始上课。',
        body: '向全班宣布上课，可以用正式礼貌体 하십시오체。시작하다（开始）去掉 다，末格 하 没有收音，把 ㅂ 写在 하 底下成 합，再接 니다。读时注意两处：작 的 ㄱ 和 하 的 ㅎ 合成一个 ㅋ，不再另收一个 ㄱ；합 的 ㅂ 遇 니 的 ㄴ，读成 ㅁ。所以 시작합니다 读作 [시자캄니다]，写时保留原来的字母。가다 也这样接词尾，变成 갑니다。',
        diagram: [
          'flow',
          '无收音词干变正式陈述体',
          ['词典形', '시작하다（去 다 剩 시작하-）', '末格 하 无收音'],
          ['挂上 -ㅂ니다', '하 + ㅂ → 합，再接 니다', '시작합니다.'],
          ['实际发音', 'ㄱ + ㅎ → ㅋ，ㅂ + ㄴ → ㅁ + ㄴ', '读作 [시자캄니다]']
        ],
        audio: demoAudio('수업을 시작합니다.')
      },
      {
        stepNo: 2,
        kind: 'morphology',
        title: '有收音且不是单收音 ㄹ：接 -습니다',
        display: '밥을 먹습니다.',
        gloss: '吃饭。',
        body: '如果词干最后一格有收音，且不是单收音 ㄹ（如 먹다 吃、읽다 读、받다 收、좋다 好、있다 有），就接 -습니다。먹다 → 먹습니다.、좋다 → 좋습니다.、있다 → 있습니다.。单收音 ㄹ 会先脱落，第 128 课再练。',
        diagram: [
          'parts',
          '先看词干末格；单收音 ㄹ 另学',
          ['词干类型', '接续形式', '示范例句'],
          ['无收音词干', '词干 + -ㅂ니다', '수업을 시작합니다.'],
          ['有收音（单收音 ㄹ 除外）', '词干 + -습니다', '밥을 먹습니다.']
        ],
        audio: demoAudio('밥을 먹습니다.')
      },
      {
        stepNo: 3,
        kind: 'contrast',
        title: '名词判断句的超级福利：不管有无收音，一律接 입니다',
        display: '간호사입니다.',
        gloss: '是护士。',
        body: '回忆一下 해요체 的名词判断句：有收音用 이에요，无收音用 예요，必须分两种。到了正式体这里，名词反而送了你一个大福利——因为判断词 이다 的词干 이 本身就没有收音，所以不管前面的名词有没有收音，统一紧贴 입니다！无收音的 간호사 → 간호사입니다.（是护士），有收音的 학생 → 학생입니다.（是学生），全读 [임니다]！',
        diagram: [
          'matrix',
          '名词正式体不再区分收音',
          ['名词末格', '해요체（分两种）', '하십시오체（统一）'],
          ['无收音（간호사）', '간호사예요.', '간호사입니다.'],
          ['有收音（학생）', '학생이에요.', '학생입니다.']
        ],
        audio: demoAudio('간호사입니다.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '复盘鼻音化与词干边界：别漏掉词干本身的收音变化',
        display: '회의가 끝납니다.',
        gloss: '会议结束。',
        body: '看这句会议播报：끝나다（结束）去掉 다 剩 끝나-，末格 나 无收音，挂 -ㅂ니다 变成 끝납니다.。这里一下子触发了两处鼻音化：先是 ㅌ 收音遇 ㄴ 读成 [끈나]，紧接着 ㅂ 遇 ㄴ 读成 [남니다]，合起来顺滑读作 [끈남니다]。写字时严格守住原形拼写 끝납니다.，耳朵听见 [ㅁ니다] 就能秒识别这是正式体陈述句！',
        diagram: null,
        audio: demoAudio('회의가 끝납니다.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么正式体不用管元音和谐？',
          body: '해요체 的词尾 -아/어요 以元音开头，所以要和词干元音互相“协调”并缩约；而正式体 -(스)ㅂ니다 是以辅音开头（-ㅂ니다 / -습니다），只需要解决“收音放不放得下”的问题，因此完全不需要看 ㅏ/ㅗ 还是 ㅓ/ㅜ，也没有 ㅡ 脱落（크다 → 큽니다、바쁘다 → 바쁩니다，干脆利落！）。'
        },
        {
          title: '为什么 감사합니다 早就读作 [감사함니다]？',
          body: '你在入门阶段 S12 早就张口会说的 감사합니다，本质上就是动词 감사하다（感谢）去掉 다 剩 감사하-，挂上今天学的正式体 -ㅂ니다，再经由 ㅂ+ㄴ → [ㅁ+ㄴ] 鼻音化读成 [감사함니다]。以前是整块先说，今天终于看清了它背后的完整语法齿轮！'
        }
      ],
      traps: [
        {
          id: 'stem-coda-pick',
          title: '无收音误接 -습니다，或有收音硬塞 -ㅂ니다',
          body: '只有词干末格无收音时才能把 ㅂ 挂到末格底下成 -ㅂ니다；单收音 ㄹ 先脱落再接 -ㅂ니다；其他收音（如 먹-、읽-、받-）接 -습니다。绝不能写成 먹ㅂ니다 或 가습니다。',
          counterExample: '가습니다（错）→ 갑니다（对）；먹ㅂ니다（错）→ 먹습니다（对）。'
        },
        {
          id: 'noun-imnida',
          title: '受 예요 影响，把无收音名词写成 옘니다 或 니다',
          body: '正式体判断词来自 이다，因此不论名词末格有没有收音，一律完整写出 입니다，不要自己发明 옘니다 或省掉 이 写成 간호사니다。',
          counterExample: '간호사니다（错）→ 간호사입니다（对）。'
        },
        {
          id: 'pronounce-spell-gap',
          title: '按听觉把 -ㅂ니다 误拼成 -ㅁ니다',
          body: '正式体句尾听起来全是 [ㅁ니다]，但拼写永远是 ㅂ 收音（-ㅂ니다 / -습니다 / 입니다）。千万别按读音写成 감니다、먹슴니다 或 임니다。',
          counterExample: '시작함니다（错）→ 시작합니다（对）。'
        }
      ],
      reference: [
        {
          title: '正式体否定判断句预告',
          body: '名词否定词 아니다 去掉 다 剩 아니-（无收音），同样规则接 -ㅂ니다，变成 아닙니다（如 학생이 아닙니다. 不是学生），与 해요체 的 학생이 아니에요. 完美对应。'
        }
      ]
    },
    faq: [
      {
        q: '词卡里 시 后面的 ː 要写吗？',
        a: '不用。词典读音 [시ː자카다] 中的 ː 只提示前一音节读长，句中我们只标音变。写词时仍写 시작하다，不写方括号和长音符号。'
      },
      {
        q: '以前学 ㅡ 脱落时 크다 变 커요，那正式体里 크다 也会脱 ㅡ 吗？',
        a: '不会！ㅡ 脱落只在遇上元音词尾（-아/어）时发生。正式体 -ㅂ니다 以辅音 ㅂ 开头，所以 크다 直接变 큽니다.、바쁘다 直接变 바쁩니다.、예쁘다 直接变 예쁩니다.，一点都不用拆！'
      },
      {
        q: '名词后面接 입니다 时，名词和 입니다 之间要空格吗？',
        a: '不空格！입니다 和 이에요/예요 一样紧贴在名词后面，写成一个词块，比如 간호사입니다.、학생입니다.。'
      }
    ],
    l1Trap: '中文没有正式体与日常体的动词词尾变化，学习者容易按听觉把 [ㅁ니다] 误拼成 ㅁ니다，或者把无收音名词的 입니다 漏写成 니다。记住“听 [ㅁ] 写 ㅂ、名词一律 입니다”。',
    compareJa: {
      text: '韩语正式陈述体 -(스)ㅂ니다 和日语郑重体「〜ます / 〜です」的礼貌功能相近，但语域更偏正式、客观与公开发言（更接近日语广播或商务场合的「〜であります / 〜いたします」质感）；日常亲切交谈韩语反而更多用 해요체。',
      examples: [
        ['授業を始めます。', '수업을 시작합니다.'],
        ['看護師です。', '간호사입니다.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'stem-coda-pick',
        prompt: '把有收音动词「먹다（吃）」改成正式体陈述句，哪一项正确？',
        audio: null,
        choices: [
          choice('먹습니다.', true, '完全正确！词干 먹- 已有收音，直接接 -습니다，读作 [먹씀니다]。', 2),
          choice('먹ㅂ니다.', false, '词干末格已经有收音 ㄱ，底下不能再硬塞 ㅂ。有收音词干请直接整块接 -습니다。回看第 2 步。', 2),
          choice('먹아요.', false, '你选成了日常礼貌体 해요체，而且 먹다 也不是阳性元音。改用有收音正式陈述尾 -습니다。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 3,
        trapId: 'noun-imnida',
        prompt: '用正式体表达“是护士”，哪一项拼写规范？',
        audio: null,
        choices: [
          choice('간호사입니다.', true, '太准了！名词接正式体判断句时不论有无收音，一律紧贴 입니다。', 3),
          choice('간호사니다.', false, '你省掉了判断词词干 이。哪怕名词没有收音，正式体依然完整写出 입니다。回看第 3 步。', 3),
          choice('간호사 입니다.', false, '拼写对了，但把名词和判断词用空格拆开了。判断词必须紧贴名词不空格。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 1,
        trapId: 'pronounce-spell-gap',
        prompt: '看读音提示 [수어블 시자캄니다]，哪一项是“开始上课”的正确拼写？',
        audio: null,
        choices: [
          choice('수업을 시작합니다.', true, '标准正字！耳朵听见的 [ㅁ니다] 是 ㅂ 遇 ㄴ 鼻音化的结果，落笔坚持写 ㅂ。', 1),
          choice('수업을 시작함니다.', false, '你直接把鼻音化后的读音写了出来。记住“听 [ㅁ] 写 ㅂ”，词尾拼写永远是 -ㅂ니다。回看第 1 步。', 1),
          choice('수업을 시작하습니다.', false, '词干末格 하 没有收音，不应该接有收音专用的 -습니다。直接把 ㅂ 挂到 하 底下即可。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'stem-coda-pick',
      prompt: '用正式体写出完整句子：“准备会议。”（会议 + 宾语助词 + 准备，句末加半角句号）',
      accepted: ['회의를 준비합니다.'],
      acceptableNotes: '名词“会议”无收音接无收音宾格，空一格接无收音动词正式陈述体与半角句号。',
      hint: '先给“会议”贴宾格助词，再把“准备”的词干末格挂上无收音正式体句尾。',
      modelWhy: '宾语无收音贴无收音宾格，动词词干无收音直接挂 -ㅂ니다 并加句号。',
      rubric: ['宾格助词与空格无误。', '无收音词干挂 -ㅂ니다 拼写正确且加半角句号。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'stem-coda-pick',
        prompt: '延时回忆：用正式体写出“读书。”（书 + 宾语助词 + 读，句末加半角句号）',
        accepted: ['책을 읽습니다.'],
        acceptableNotes: '“书”有收音贴闭音节宾格；“读”词干有双收音，接有收音正式陈述体。',
        hint: '先看“书”有没有收音来选宾格，再看“读”的词干有收音应接哪一版正式句尾。',
        modelWhy: '有收音名词配闭音节宾格，有收音动词词干直接接 -습니다。',
        rubric: ['名词与宾格匹配。', '有收音词干准确接 -습니다 并加句号。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'noun-imnida',
        prompt: '间隔复测：用正式体写出自我介绍：“我是上班族。”（谦称我 + 话题助词 + 空格 + 上班族 + 正式判断句尾，加半角句号）',
        accepted: ['저는 회사원입니다.'],
        acceptableNotes: '谦称加话题助词，空一格后名词紧贴正式判断句尾，句末加半角句号。',
        hint: '主语用谦称加话题助词，名词“上班族”后直接紧贴统一正式判断句尾。',
        modelWhy: '正式自我介绍用谦称话题，名词后不分收音紧贴 입니다 并加句号。',
        rubric: ['主语谦称和空格无误。', '名词紧贴 입니다，无多余空格。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'pronounce-spell-gap',
        prompt: '远期保持：用正式体写出“学韩语。”（韩语 + 宾语助词 + 学习，句末加半角句号）',
        accepted: ['한국어를 배웁니다.'],
        acceptableNotes: '“韩语”无收音贴无收音宾格，“学习”词干无收音直接挂 -ㅂ니다，无需缩约。',
        hint: '正式体不发生元音缩约，直接把 ㅂ 挂在“学习”词干末格底下再接 니다。',
        modelWhy: '动词词干末格无收音，直接挂 -ㅂ니다，注意按正字写 ㅂ 不按读音写 ㅁ。',
        rubric: ['词干无收音正确挂 -ㅂ니다。', '空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'stem-coda-pick',
        prompt: '错后变式：用正式体写出“收礼物。”（礼物 + 宾语助词 + 收到，句末加半角句号）',
        accepted: ['선물을 받습니다.'],
        acceptableNotes: '“礼物”有收音贴闭音节宾格；“收到”词干有收音接 -습니다。',
        hint: '看“收到”的词干末格底下有收音，应接有收音专用正式句尾。',
        modelWhy: '有收音动词词干接 -습니다，与闭音节宾格搭配完整。',
        rubric: ['宾格助词正确。', '有收音词干接 -습니다 无误。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'pronounce-spell-gap',
        prompt: '错后变式：用正式体写出“公交车到达。”（公交车 + 主语助词 + 到达，句末加半角句号）',
        accepted: ['버스가 도착합니다.'],
        acceptableNotes: '“公交车”无收音贴无收音主格；“到达”词干无收音挂 -ㅂ니다。',
        hint: '“公交车”末格无收音选对应主格，再把“到达”变成无收音正式陈述体。',
        modelWhy: '主语无收音贴无收音主格，하다 动词去 다 挂 -ㅂ니다 并加句号。',
        rubric: ['主语助词正确。', '正式体拼写守住 ㅂ 收音并加半角句号。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['听力：广播通知与正式开场陈述理解', '阅读：正式体简短公告识别']
    }
  },

  // Lesson 128: l1-formal-question-l-drop — 正式体疑问句 -(스)ㅂ니까? 与 ㄹ 脱落
  {
    lessonNo: 128,
    lessonId: 'l1-formal-question-l-drop',
    stage: 'topik1-1',
    unitId: 'u1-03',
    edition: 1,
    title: '正式体疑问句 -(스)ㅂ니까? 与 ㄹ 脱落',
    focus: '正式体提问把 다 换 까?，以及 ㄹ 收音词干遇 ㄴ/ㅂ/ㅅ 时自动脱落',
    goal: '用 -(스)ㅂ니까? 规范提出正式疑问，并打牢“ㄹ 遇 ㄴ/ㅂ/ㅅ 自动脱落”的韩语核心变音变体铁锚。',
    prerequisites: ['l1-formal-statement'],
    register: ['하십시오체'],
    vocabNew: [
      { ko: '만들다', pos: '动词', zh: '制作、做', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '팔다', pos: '动词', zh: '卖、出售', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '열다', pos: '动词', zh: '打开、开张', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '알다', pos: '动词', zh: '知道、懂', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '멀다', pos: '形容词', zh: '远', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '달다', pos: '形容词', zh: '甜', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '가게', pos: '名词', zh: '商店、小店', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '빵집', pos: '名词', zh: '面包店', role: 'productive', hanja: null, reading: '[빵찝]', ruleRef: '标准发音法第 28 条（合成词紧音化）' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '正式体提问超简单：把陈述句尾巴 다 换成 까?',
        display: '어디에 갑니까?',
        gloss: '去哪里？',
        body: '把正式体陈述句变成疑问句，根本不用重学一套新规则：只要把句末的 다 换成 까? 就行！갑니다 → 갑니까?（去吗？）、먹습니다 → 먹습니까?（吃吗？）、학생입니다 → 학생입니까?（是学生吗？）。读音同样鼻音化读 [ㅁ니까]，语调在句末自然微扬。',
        diagram: [
          'matrix',
          '正式陈述句一键变正式疑问句',
          ['词干类型', '陈述句（-다.）', '疑问句（-까?）'],
          ['无收音（가다）', '갑니다.', '갑니까?'],
          ['有收音（먹다）', '먹습니다.', '먹습니까?'],
          ['名词（학생）', '학생입니다.', '학생입니까?']
        ],
        audio: demoAudio('어디에 갑니까?')
      },
      {
        stepNo: 2,
        kind: 'morphology',
        title: 'ㄹ 收音词干遇上正式体：先让 ㄹ 退场，再挂 -ㅂ니다',
        display: '서울에 삽니다.',
        gloss: '住在首尔。',
        body: '重点来了！像 살다（住）、알다（知道）、팔다（卖）、열다（开）、만들다（做）这样以 ㄹ 收音结尾的词干，在韩语里有一条贯穿全六级的黄金铁律——“ㄹ 怕 ㄴ、ㅂ、ㅅ”（巧记口诀：나비새，蝴蝶鸟！）。因为正式体 -ㅂ니다 / -습니다 正好撞上 ㅂ/ㅅ，所以词干末尾的 ㄹ 先自动脱落，变成无收音词干，再顺理成章挂上 -ㅂ니다！于是 살다 → 사 + ㅂ니다 → 삽니다.，绝不能写成 살습니다.！',
        diagram: [
          'flow',
          'ㄹ 脱落两步推导（以 살다 为例）',
          ['第一步：看词干', '살다 → 词干 살-', '末尾收音是 ㄹ'],
          ['第二步：ㄹ 遇 ㅂ 脱落', '살- 脱去 ㄹ 变 사-', '变成无收音词干'],
          ['第三步：挂 -ㅂ니다', '사 + ㅂ니다 → 삽니다.', '提问：삽니까?']
        ],
        audio: demoAudio('서울에 삽니다.')
      },
      {
        stepNo: 3,
        kind: 'morphology',
        title: '多音节 ㄹ 动词照样生效：只脱词干最后一格的 ㄹ',
        display: '케이크를 만듭니다.',
        gloss: '做蛋糕。',
        body: '碰到多音节词干 만들다（制作）别慌，一样只看词干最后一格 들-：把底下的 ㄹ 收音拿掉剩 드-，立刻把 ㅂ 塞进去，变成 만듭니다.（提问：만듭니까?）。同理，알다 → 압니다.（知道）、팔다 → 팝니다.（卖）、열다 → 엽니다.（开）。注意：在上一单元 해요체 里（살아요、만들어요），后面接的是元音 아/어，不是 ㄴ/ㅂ/ㅅ，所以 ㄹ 乖乖留着不脱落！',
        diagram: [
          'parts',
          '高频 ㄹ 词干：해요체 保留 vs 正式体脱落',
          ['词典形', '해요체（遇元音，保留 ㄹ）', '하십시오체（遇 ㅂ，脱落 ㄹ）'],
          ['살다（住）', '살아요.', '삽니다. / 삽니까?'],
          ['만들다（做）', '만들어요.', '만듭니다. / 만듭니까?'],
          ['열다（开）', '열어요.', '엽니다. / 엽니까?']
        ],
        audio: demoAudio('케이크를 만듭니다.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '形容词的 ㄹ 词干同样守规矩：멀다 → 멉니다 / 멉니까?',
        display: '빵집이 멉니까?',
        gloss: '面包店远吗？',
        body: '不只是动词，以 ㄹ 收音结尾的形容词（如 멀다 远、달다 甜、길다 长）遇上 -(스)ㅂ니다 / -(스)ㅂ니까? 也百分之百执行同一条 ㄹ 脱落规律：멀다 脱掉 ㄹ 剩 머-，挂上 -ㅂ니까? 就成了 멉니까?（远吗？），答句是 멉니다.（远）。달다（甜）则变成 답니다. / 답니까?。记住这一课，以后学敬语 -(으)세요、原因 -(으)니까 和定语 -는 时全都能直接复用！',
        diagram: null,
        audio: demoAudio('빵집이 멉니까?')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 ㄹ 脱落被称为“规律性脱落”而非真正不规则？',
          body: '几乎所有以 ㄹ 收音结尾的动词和形容词，只要后面紧跟着 ㄴ、ㅂ、ㅅ（以及 1 级后面会学到的 -(으)ㄹ 家族），都会无例外地把 ㄹ 拿掉——不存在“这个 ㄹ 脱、那个 ㄹ 不脱”的死记硬背。今天一次记牢口诀“ㄹ 怕 ㄴ/ㅂ/ㅅ（나비새）”，后面五个级别能省掉几十次查表。'
        }
      ],
      traps: [
        {
          id: 'l-drop-forgot',
          title: '忘了脱 ㄹ，误把 살다/만들다 写成 살습니다/만들습니다',
          body: 'ㄹ 收音词干在正式体里绝不保留 ㄹ 去接 -습니다，必须先脱 ㄹ，再当作无收音词干挂 -ㅂ니다 / -ㅂ니까?。',
          counterExample: '살습니다（错）→ 삽니다（对）；만들습니까?（错）→ 만듭니까?（对）。'
        },
        {
          id: 'question-ending-mix',
          title: '正式疑问句忘了把 다 换成 까?，或漏写半角问号',
          body: '해요체 靠语调和问号变疑问，词形不变；但正式体 하십시오체 提问时必须把句尾的 다 改成 까?，不能只给 합니다 加问号。',
          counterExample: '어디에 갑니다?（错）→ 어디에 갑니까?（对）。'
        }
      ],
      reference: [
        {
          title: 'ㄹ 脱落后续复用地图',
          body: '本课的 ㄹ 脱落将在 1 级将来时 -(으)ㄹ 거예요（살 거예요 不写 살을 거예요）、条件 -(으)면（살면 不脱）、敬语 -(으)세요（사세요 脱 ㄹ）及 2 级 -(으)니까（사니까 脱 ㄹ）中反复出现。'
        }
      ]
    },
    faq: [
      {
        q: '살다 脱了 ㄹ 变成 삽니다，那 사다（买）变成正式体也是 삽니다，不会搞混吗？',
        a: '确实同形！살다（住）和 사다（买）的正式体都是 삽니다，但语境和助词完全不同：前面带地点助词 에（서울에 삽니다 住在首尔）是“住”，前面带商品和宾语助词 을/를（사과를 삽니다 买苹果）是“买”，母语者一秒就能分清。'
      },
      {
        q: '为什么 멀다 变 멉니까?，听起来有点像 멉？',
        a: '读音上同样发生 ㅂ+ㄴ → [ㅁ+ㄴ] 鼻音化，所以 멉니까? 顺口读作 [멈니까]，답니까? 读作 [담니까]，千万不要死抠 ㅂ 的爆破音。'
      }
    ],
    l1Trap: '初学者最容易把 ㄹ 收音词干当作普通有收音词干，套出 살습니다、열습니까?、만들습니다 这种生造词；只要见到词干末格是 ㄹ 收音，遇正式体立刻先删 ㄹ 再挂 -ㅂ니다 / -ㅂ니까?。',
    compareJa: {
      text: '日语提问只要在「〜ます」后加「か」（「行きますか」），词干本身不脱落；韩语正式体同样把 다 换 까?，但多了一道“ㄹ 遇 ㄴ/ㅂ/ㅅ 必脱落”的辅音同化规矩，需要额外盯紧 ㄹ 收音词干。',
      examples: [
        ['どこへ行きますか。', '어디에 갑니까?'],
        ['ソウルに住んでいます。', '서울에 삽니다.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'l-drop-forgot',
        prompt: '把动词「살다（住）」改为正式体陈述句，哪一项正确？',
        audio: null,
        choices: [
          choice('삽니다.', true, '漂亮！词干 살- 遇正式体先脱掉 ㄹ 变 사-，再挂 -ㅂ니다。', 2),
          choice('살습니다.', false, '你把 ㄹ 当普通收音直接接了 -습니다。记住“ㄹ 怕 ㄴ/ㅂ/ㅅ”，遇正式体先脱 ㄹ 再挂 -ㅂ니다。回看第 2 步。', 2),
          choice('살아요.', false, '你选成了日常礼貌体 해요체，不是本题要求的正式体陈述句。遇正式体请先脱 ㄹ 再挂 -ㅂ니다。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 1,
        trapId: 'question-ending-mix',
        prompt: '用正式体礼貌提问“面包店远吗？”，哪一项正确？',
        audio: null,
        choices: [
          choice('빵집이 멉니까?', true, '完全正确！形容词 멀다 同样脱 ㄹ，且疑问句尾把 다 换成 까?。', 4),
          choice('빵집이 멉니다?', false, '你只加了问号，忘了把正式体陈述尾 다 换成疑问尾 까?。正式体提问一定要换 까?。回看第 1 步。', 1),
          choice('빵집이 멀습니까?', false, '你把形容词的 ㄹ 留在了词干里。不管动词还是形容词，ㄹ 遇 ㅂ 都要先脱落。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 3,
        trapId: 'l-drop-forgot',
        prompt: '下面哪一组「해요체 / 하십시오체」对应完全正确？',
        audio: null,
        choices: [
          choice('만들어요. / 만듭니다.', true, '精准！해요체 遇元音保留 ㄹ，하십시오체 遇 ㅂ 脱掉 ㄹ。', 3),
          choice('만들어요. / 만들습니다.', false, '해요체 对了，但正式体忘了让 ㄹ 脱落。遇 -ㅂ니다 时必须先删掉末格的 ㄹ。回看第 3 步。', 3),
          choice('만드어요. / 만듭니다.', false, '你把 해요체 里的 ㄹ 也误删了。해요체 是元音开头，ㄹ 不会脱落。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 3,
      trapId: 'l-drop-forgot',
      prompt: '用正式体提问：“开店吗？”（商店 + 宾语助词 + 打开，句末加半角问号）',
      accepted: ['가게를 엽니까?'],
      acceptableNotes: '“商店”无收音贴无收音宾格，“打开”脱 ㄹ 后挂正式体疑问尾并加半角问号。',
      hint: '“打开”是 ㄹ 收音词干，变正式体疑问句时先脱 ㄹ，再挂 -ㅂ니까?。',
      modelWhy: '宾语无收音贴无收音宾格，ㄹ 词干遇 ㅂ 脱落并换用疑问尾 까?。',
      rubric: ['宾格助词准确。', '动词完成 ㄹ 脱落且使用 -ㅂ니까?。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'l-drop-forgot',
        prompt: '延时回忆：用正式体提问：“做面包吗？”（面包 + 宾语助词 + 制作，句末加半角问号）',
        accepted: ['빵을 만듭니까?'],
        acceptableNotes: '“面包”有收音贴闭音节宾格，“制作”词干末格脱 ㄹ 挂 -ㅂ니까?。',
        hint: '多音节 ㄹ 动词只删末格的 ㄹ，再挂正式体疑问句尾。',
        modelWhy: '有收音名词配闭音节宾格，ㄹ 词干脱 ㄹ 接正式疑问尾。',
        rubric: ['闭音节宾格无误。', '多音节 ㄹ 动词脱落与问号正确。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'l-drop-forgot',
        prompt: '间隔复测：用正式体陈述：“卖果汁。”（果汁 + 宾语助词 + 卖，句末加半角句号）',
        accepted: ['주스를 팝니다.'],
        acceptableNotes: '“果汁”无收音贴无收音宾格，“卖”脱 ㄹ 后挂正式陈述尾并加句号。',
        hint: '“卖”以 ㄹ 收音结尾，遇正式陈述体先脱 ㄹ 再挂 -ㅂ니다。',
        modelWhy: '宾语无收音贴无收音宾格，ㄹ 动词脱 ㄹ 接 -ㅂ니다 陈述。',
        rubric: ['宾语与空格正确。', '动词脱 ㄹ 且以半角句号结尾。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'question-ending-mix',
        prompt: '远期保持：用正式体提问：“懂韩语吗？”（韩语 + 宾语助词 + 知道/懂，句末加半角问号）',
        accepted: ['한국어를 압니까?'],
        acceptableNotes: '“韩语”无收音贴无收音宾格，“知道”脱 ㄹ 后挂 -ㅂ니까?。',
        hint: '“知道”去掉词尾和 ㄹ 收音后只剩一个音节，直接挂正式体疑问尾。',
        modelWhy: 'ㄹ 词干遇 ㅂ 脱落，正式体疑问句用 -ㅂ니까? 收尾。',
        rubric: ['宾格助词无误。', '动词脱 ㄹ 并正确写出正式疑问尾。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'l-drop-forgot',
        prompt: '错后变式：用正式体提问：“苹果甜吗？”（苹果 + 主语助词 + 甜，句末加半角问号）',
        accepted: ['사과가 답니까?'],
        acceptableNotes: '“苹果”无收音贴无收音主格，形容词“甜”脱 ㄹ 后挂 -ㅂ니까?。',
        hint: '形容词“甜”也是 ㄹ 收音词干，变正式体疑问句同样要先脱 ㄹ。',
        modelWhy: '主语无收音贴无收音主格，ㄹ 形容词脱 ㄹ 挂正式疑问尾。',
        rubric: ['主语助词准确。', '形容词 ㄹ 脱落与问号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'l-drop-forgot',
        prompt: '错后变式：用正式体陈述：“打开窗户。”（窗户 + 宾语助词 + 打开，句末加半角句号）',
        accepted: ['창문을 엽니다.'],
        acceptableNotes: '“窗户”有收音贴闭音节宾格，“打开”脱 ㄹ 后挂 -ㅂ니다 与句号。',
        hint: '“窗户”末格有收音，“打开”脱去 ㄹ 后挂正式陈述句尾。',
        modelWhy: '闭音节宾语贴闭音节宾格，ㄹ 词干脱 ㄹ 接正式陈述尾。',
        rubric: ['宾格助词无误。', '动词脱 ㄹ 与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：ㄹ 脱落与正式体疑问句辨认', '听力：服务窗口正式提问理解']
    }
  },

  // Lesson 129: l1-formal-vs-polite — 하십시오체 vs 해요체：什么场合用哪一种？
  {
    lessonNo: 129,
    lessonId: 'l1-formal-vs-polite',
    stage: 'topik1-1',
    unitId: 'u1-03',
    edition: 1,
    title: '하십시오체 vs 해요체：什么场合用哪一种？',
    focus: '两大礼貌语体的场合分工、情感温度差异与真实演讲/对话中的自然混用',
    goal: '根据听话人和场合（面试发表 vs 日常交谈）准确选择 하십시오체 或 해요체，破除“正式体比 해요체 高级”的刻板印象。',
    prerequisites: ['l1-haeyo-question-meaning', 'l1-formal-question-l-drop'],
    register: ['하십시오체', '해요체'],
    vocabNew: [
      { ko: '면접', pos: '名词', zh: '面试', role: 'productive', hanja: '面接', reading: null, ruleRef: null },
      { ko: '발표', pos: '名词', zh: '发表、演讲汇报', role: 'productive', hanja: '發表', reading: null, ruleRef: null },
      { ko: '전공', pos: '名词', zh: '专业', role: 'productive', hanja: '專攻', reading: null, ruleRef: null },
      { ko: '취미', pos: '名词', zh: '兴趣爱好', role: 'productive', hanja: '趣味', reading: null, ruleRef: null },
      { ko: '독서', pos: '名词', zh: '读书、阅读', role: 'productive', hanja: '讀書', reading: '[독써]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '여행', pos: '名词', zh: '旅行', role: 'productive', hanja: '旅行', reading: null, ruleRef: null },
      { ko: '요리', pos: '名词', zh: '料理、做饭', role: 'productive', hanja: '料理', reading: null, ruleRef: null },
      { ko: '사진', pos: '名词', zh: '照片、摄影', role: 'productive', hanja: '寫眞', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '面试、发表与公开自我介绍：亮出 하십시오체 的干练与庄重',
        display: '저는 대학생입니다.',
        gloss: '我是大学生。',
        body: '想象你正坐在求职面试间里，或站在讲台上做开场自我介绍——这时最稳妥、最显专业郑重的选择就是 하십시오체（-(스)ㅂ니다 / 입니다）。它带有一点“公事公办、客观汇报”的距离感，常见于面试、课堂发表、新闻播报、客服公告以及面对长辈/上级的初次正式致意。',
        diagram: [
          'register',
          '하십시오체 vs 해요체 核心场合速查',
          ['维度', '하십시오체（正式体）', '해요체（日常礼貌体）'],
          ['典型场合', '面试、演讲发表、新闻、公开致辞', '日常聊天、同班同学、咖啡店、熟识长辈'],
          ['听感温度', '庄重、干练、客观、有礼貌距离', '柔和、亲切、自然、拉近距离'],
          ['常见误区', '熟人聊天全程用会显得生分冷漠', '并非“低一等”，对长辈同样非常礼貌']
        ],
        audio: demoAudio('저는 대학생입니다.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '日常结识新同学、同事与熟识长辈：해요체 更亲切自然',
        display: '제 취미는 독서예요.',
        gloss: '我的兴趣爱好是阅读。',
        body: '换个场景：下课后和新认识的同学喝咖啡聊天，或者平时和常联系的韩国老师、长辈拉家常。如果这时还句句“독서입니다. 여행을 좋아합니다.”，对方反而会觉得你是不是太紧张或者想划清界限！日常交际里用 해요체（제 취미는 독서예요.，注：제 是“我的”谦称），既礼貌又有人情味。',
        diagram: null,
        audio: demoAudio('제 취미는 독서예요.')
      },
      {
        stepNo: 3,
        kind: 'register_switch',
        title: '打破僵化迷思：真实演讲和对话里，两种语体常常自然混用！',
        display: '발표를 시작합니다.',
        gloss: '现在开始发表。',
        body: '很多旧教材把这两种语体写成水火不容，但只要你听过真实的韩国大学发表或视频博主的分享就会发现：韩国人极其擅长“外框正式、中间柔和”的混用技巧！比如开场和收尾用 하십시오체 镇住场子（발표를 시작합니다. / 감사합니다.），讲到中间具体故事、举例或向台下发问时，自然切回 해요체 拉近距离。',
        diagram: [
          'flow',
          '真实发表中“外框正式 + 中段亲切”的自然切换',
          ['开场定调', '발표를 시작합니다.', '하십시오체：清晰庄重'],
          ['正文展开', '제 취미는 독서예요.', '해요체：柔和好听'],
          ['互动提问', '질문이 있어요?', '해요체：鼓励听众举手']
        ],
        audio: demoAudio('발표를 시작합니다.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '同一个问题，换语体立刻换气氛',
        display: '질문이 있어요?',
        gloss: '有问题吗？',
        body: '对比一下：发表结束时如果说 질문이 있습니까?，听起来偏严谨，像正式答辩或会议质询；换成 질문이 있어요?，立刻温和友好许多，台下同学更敢开口发问。今后开口前只需要问自己一句：“我现在需要庄重距离感，还是柔和亲近感？”——答案一出来，语体就定好了！',
        diagram: null,
        audio: demoAudio('질문이 있어요?')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么不能把 하십시오체 简单理解成“比 해요체 更尊敬”？',
          body: '两者都属于敬语（존댓말，对听话人表示尊重）。它们的根本区别不是“尊敬程度高低”，而是正式度（격식 vs 비격식）：하십시오체 是正式敬语，해요체 是非正式敬语。就像中文里“谨此致谢”和“非常感谢您”，前者更公文正式，后者更温暖真诚，对长辈和老师说 해요체 完全合乎礼数。'
        }
      ],
      traps: [
        {
          id: 'register-hierarchy-myth',
          title: '误以为对长辈/熟人只能全程用 하십시오체',
          body: '对已经熟识的老师、学长或韩国朋友的长辈，全程用 하십시오체 反而显得生硬疏离；日常聊天用 해요체（搭配恰当的尊称词汇）才是最地道的韩国礼貌。',
          counterExample: '和新同学闲聊爱好时全程念稿式地说 제 취미는 독서입니다. → 更自然的是 제 취미는 독서예요.。'
        },
        {
          id: 'ending-mismatch',
          title: '同一句里拼错语体词尾（如把名词正式体和 해요체 混写）',
          body: '虽然整段演讲里不同句子可以按节奏切换语体，但单个句子内部必须收尾规范：正式体名词接 입니다，日常礼貌体名词按收音分 이에요/예요。',
          counterExample: '저는 대학생이에요. 与 저는 대학생입니다. 各自完整，不要拼成 저는 대학생입에요。'
        }
      ],
      reference: [
        {
          title: '预告：第 133 课和 2 级会细讲 제（我的）',
          body: '本课第 2 步示范句里的 제 是 저의（我的）的口语常规缩略，先整块听懂认读，无需现在死背领格规则。'
        }
      ]
    },
    faq: [
      {
        q: '在 TOPIK 1 级听力里，两种语体都会考吗？',
        a: '都会考！商店、朋友、校园对话几乎全是 해요체，而机场/地铁广播、商店公告、正式采访开头则常出现 하십시오체。两套都会自由切换，听力完全不会被语体绊倒。'
      },
      {
        q: '平时和韩国店员点餐、问路，用哪一种最好？',
        a: '首选 해요체！对店员、司机、路人说 해요체 既礼貌又自然；只有遇到非常正式的场合（面试、上台发言、给陌生大公司打电话汇报）才切换成 하십시오체。'
      }
    ],
    l1Trap: '中文靠选词（“您/贵姓”）调节正式度，动词本身不变形；因此中文母语者容易把 하십시오체 死板当成“更高级敬语”，结果在轻松聊天里说得像新闻播音员，或在面试开场显得过于随意。',
    compareJa: {
      text: '日语在日常礼貌（ます/です）之上还有谦让语、尊敬语和书面「である」体；韩语则是把“正式敬语 하십시오체”与“亲切敬语 해요체”双轨并行，且在一场演讲中穿插切换比日语更常见。',
      examples: [
        ['発表を始めます。', '발표를 시작합니다.'],
        ['質問がありますか。', '질문이 있어요?']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'register',
        backStep: 1,
        trapId: 'register-hierarchy-myth',
        prompt: '你正在参加韩国大学的入学面试，考官请你做开场自我介绍，哪一句最合场合？',
        audio: null,
        choices: [
          choice('저는 대학생입니다.', true, '非常得体！面试开场庄重正式，用 하십시오체 最显干练专业。', 1),
          choice('나는 대학생이야.', false, '你在正式面试里用了平语和平称，会显得极不礼貌。面试请用谦称加正式体。回看第 1 步。', 1),
          choice('저는 대학생이에요.', false, '礼貌没问题，但放在严肃的面试正式开场略显随意。面试开场首选正式体。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'register',
        backStep: 2,
        trapId: 'register-hierarchy-myth',
        prompt: '课间休息时，新认识的同班同学笑着问你平时喜欢干什么，哪句回答既礼貌又亲切？',
        audio: null,
        choices: [
          choice('제 취미는 독서예요.', true, '自然又亲切！和同班同学日常聊天用 해요체 最容易拉近距离。', 2),
          choice('제 취미는 독서입니다.', false, '语法没错，但在课间闲聊里显得像在背面试稿，有点生分。日常闲聊更推荐 해요체。回看第 2 步。', 2),
          choice('제 취미는 독서이에요.', false, '语体选对了，但 독서 末格 서 没有收音，错用了闭音节判断尾。开音节名词请改接 예요。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'register',
        backStep: 3,
        trapId: 'ending-mismatch',
        prompt: '关于韩语真实演讲或报告中两种语体的使用，下面哪种理解更准确？',
        audio: null,
        choices: [
          choice('可以开场收尾用正式体，中间举例和互动切回 해요체', true, '完全透彻！这种“外框正式、中间柔和”的混用正是真实韩国演讲的高频习惯。', 3),
          choice('整场演讲从头到尾必须死守一种语体，绝不能切换', false, '这是旧教科书的刻板误解。真实母语者常按气氛在句子间自然切换两种敬语。回看第 3 步。', 3),
          choice('对长辈用 해요체 是不尊敬的表现，必须一律用正式体', false, '两种语体都是敬语，区别在于正式度而非尊敬高低。对熟识长辈用 해요체 反而温暖自然。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'ending-mismatch',
      prompt: '在面试官面前用正式体陈述：“专业是韩语。”（专业 + 话题助词 + 空格 + 韩语 + 正式判断句尾，加半角句号）',
      accepted: ['전공은 한국어입니다.'],
      acceptableNotes: '“专业”有收音贴闭音节话题助词，空一格后名词紧贴正式判断句尾并加句号。',
      hint: '面试场合用正式体；先看“专业”末格有没有收音选话题助词，再给“韩语”接统一正式判断尾。',
      modelWhy: '正式场合用 하십시오체，闭音节名词配闭音节话题助词，名词后统一紧贴 입니다。',
      rubric: ['话题助词与空格无误。', '正式判断句尾紧贴名词且加半角句号。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'ending-mismatch',
        prompt: '延时回忆：课间和新同学聊爱好，用日常礼貌体说：“爱好是旅行。”（爱好 + 话题助词 + 空格 + 旅行 + 日常肯定判断句尾，加半角句号）',
        accepted: ['취미는 여행이에요.'],
        acceptableNotes: '“爱好”无收音贴无收音话题助词，“旅行”有收音贴闭音节日常肯定判断尾。',
        hint: '同学聊天用日常礼貌体，注意“旅行”末格有收音应配哪一种日常判断句尾。',
        modelWhy: '日常对话选用 해요체，无收音话题与闭音节判断句尾搭配准确。',
        rubric: ['语体符合同学闲聊场景。', '收音匹配与标点规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ending-mismatch',
        prompt: '间隔复测：在正式自我介绍里说：“我喜欢摄影（照片）。”（谦称我 + 话题助词 + 空格 + 照片 + 宾语助词 + 喜欢，用正式体加句号）',
        accepted: ['저는 사진을 좋아합니다.'],
        acceptableNotes: '谦称话题加空格，“照片”有收音贴闭音节宾格，“喜欢”用正式陈述体。',
        hint: '正式自我介绍选用正式体，“喜欢”是 하다 动词，直接挂无收音正式句尾。',
        modelWhy: '正式体自我介绍使用谦称话题、闭音节宾格与 하다 动词正式陈述形。',
        rubric: ['主语和宾格助词准确。', '动词正式体拼写规范并加句号。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'register-hierarchy-myth',
        prompt: '远期保持：下班后和新同事轻松闲聊，用日常礼貌体说：“今天做饭。”（今天 + 空格 + 料理 + 宾语助词 + 做，加半角句号）',
        accepted: ['오늘 요리를 해요.'],
        acceptableNotes: '“今天”不加助词，空一格接“料理”与无收音宾格，再接“做”的日常礼貌体。',
        hint: '同事闲聊用日常礼貌体，“料理”无收音贴对应宾格，句末动词用 해요。',
        modelWhy: '日常闲聊用 해요체，时间词后空一格接宾语与礼貌动词。',
        rubric: ['语体亲切得体。', '宾格助词、空格与半角句号准确。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ending-mismatch',
        prompt: '错后变式：在正式报告中说：“准备面试。”（面试 + 宾语助词 + 准备，用正式体加半角句号）',
        accepted: ['면접을 준비합니다.'],
        acceptableNotes: '“面试”有收音贴闭音节宾格，“准备”用正式体陈述句尾。',
        hint: '正式汇报用正式体，看“面试”末格有收音选对应宾格。',
        modelWhy: '正式体陈述用 -ㅂ니다，闭音节名词配闭音节宾格助词。',
        rubric: ['宾格助词与空格无误。', '正式体动词拼写准确。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'register-hierarchy-myth',
        prompt: '错后变式：跟新朋友轻松聊天，用日常礼貌体说：“爱好是做饭（料理）。”（爱好 + 话题助词 + 空格 + 料理 + 日常判断句尾，加半角句号）',
        accepted: ['취미는 요리예요.'],
        acceptableNotes: '“爱好”无收音贴无收音话题，“料理”无收音紧贴开音节日常判断尾。',
        hint: '新朋友聊天用日常礼貌体，注意“料理”末格没有收音。',
        modelWhy: '日常聊天用 해요체，开音节名词紧贴 예요 并加句号。',
        rubric: ['语体与收音匹配准确。', '判断句尾紧贴名词无多余空格。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语用：按场合在正式体与日常礼貌体间切换', '听力：演讲广播与日常对话语体识别']
    }
  },

  // Lesson 130: l1-greetings-chunks — 问好后的告别与完整寒暄升级
  {
    lessonNo: 130,
    lessonId: 'l1-greetings-chunks',
    stage: 'topik1-1',
    unitId: 'u1-03',
    edition: 1,
    title: '问好后的告别与完整寒暄升级',
    focus: '彻底拆解高频寒暄块的敬语/正式体构造，并精准区分告别对子 안녕히 가세요 / 안녕히 계세요',
    goal: '看懂入门阶段已会说的寒暄背后构造，在“自己走 vs 自己留”的真实告别与初见场景里绝不说反。',
    prerequisites: ['s11-greet-annyeong', 's12-greet-thanks', 'l1-formal-vs-polite'],
    register: ['하십시오체', '해요체'],
    vocabNew: [
      { ko: '안녕히', pos: '副词', zh: '平安地、安好地', role: 'productive', hanja: '安寧', reading: null, ruleRef: null },
      { ko: '계시다', pos: '动词', zh: '在（있다 的尊称）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '반갑다', pos: '形容词', zh: '高兴、欣喜（见面时）', role: 'productive', hanja: null, reading: '[반갑따]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '처음', pos: '名词', zh: '初次、第一次', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '잘', pos: '副词', zh: '好好地、多多', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '부탁하다', pos: '动词', zh: '拜托、关照', role: 'productive', hanja: '付託', reading: '[부타카다]', ruleRef: '标准发音法第 12 条（送气化）' },
      { ko: '정말', pos: '副词', zh: '真的、非常', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '감사하다', pos: '动词', zh: '感谢', role: 'productive', hanja: '感謝', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '拆解入门熟句，补上初次见面灵魂寒暄：만나서 반갑습니다.',
        display: '만나서 반갑습니다.',
        gloss: '很高兴见到您。',
        body: '还记得 S11–S12 早就开口会说的 안녕하세요（你好）、감사합니다（谢谢）、죄송합니다（对不起）吗？学完正式体和 해요체，今天一眼就能看透它们：감사합니다 = 감사하다（感谢）+ 正式体 -ㅂ니다；죄송합니다 = 죄송하다（抱歉）+ 正式体 -ㅂ니다；안녕하세요 则是 안녕하다（安好）加上敬语 -(으)세요！今天再添一句初次见面必说的黄金寒暄：만나서 반갑습니다.（见到您很高兴，반갑다 + -습니다），自我介绍完接这句瞬间地道满分！',
        diagram: [
          'parts',
          '四大高频寒暄的透明结构拆解',
          ['整块寒暄', '拆开看词典形 + 语体', '使用时机'],
          ['안녕하세요.', '안녕하다 + 敬语 -(으)세요', '早中晚通用问好'],
          ['감사합니다.', '감사하다 + 正式体 -ㅂ니다', '正式/通用道谢'],
          ['죄송합니다.', '죄송하다 + 正式体 -ㅂ니다', '正式/通用致歉'],
          ['만나서 반갑습니다.', '만나다(见) + 반갑다 + -습니다', '初次见面致意']
        ],
        audio: demoAudio('만나서 반갑습니다.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '告别对子一：对方要走，你说 안녕히 가세요.（请慢走）',
        display: '안녕히 가세요.',
        gloss: '再见（对离开的人说：请平安地走）。',
        body: '中文一句“再见”双方通用，韩语告别却必须盯紧“谁离开、谁留下”！只要对方要离开（比如客人离开你的店、同学离开你家，或者两人在街头各自离开），你就对离开的一方说 안녕히 가세요.——字面意思就是“请平安地走（가다 + 敬语 세요）”。',
        diagram: [
          'matrix',
          '告别永远盯住“对方的动作”：走用 가세요，留用 계세요',
          ['现场站位', '对方接下来的动作', '你该说的告别语'],
          ['你留下，对方离开（或双方各自走）', '对方要“走”（가다）', '안녕히 가세요.'],
          ['你离开，对方留在原地', '对方继续“在原地”（계시다）', '안녕히 계세요.']
        ],
        audio: demoAudio('안녕히 가세요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '告别对子二：你要离开、对方留下，你说 안녕히 계세요.',
        display: '안녕히 계세요.',
        gloss: '再见（对留在原地的人说：请平安地留在这里）。',
        body: '反过来，如果是你先起身离开，而老师留在教室里、老板留在店里、朋友留在家里，你就不能叫人家“慢走”了！此时对留下来的人说 안녕히 계세요.——계시다 是 있다（在）的尊称，字面意思是“请您平安地留在这里”。记住一个秒判口诀：“不管自己，看对方走还是留！”',
        diagram: null,
        audio: demoAudio('안녕히 계세요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '新班/职场开场收尾必备：잘 부탁합니다.',
        display: '잘 부탁합니다.',
        gloss: '请多多关照。',
        body: '介绍完自己、说完 만나서 반갑습니다. 之后，在学校新班级或公司新团队里常顺手补上一句 잘 부탁합니다.（잘 好好地 + 부탁하다 拜托 + -ㅂ니다），相当于中文的“请多多关照”。如果气氛更轻松，也可以换成 해요체 的 잘 부탁해요.；更郑重时还能听说 잘 부탁드립니다.（2 级谦让词，先耳熟）。',
        diagram: null,
        audio: demoAudio('잘 부탁합니다.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '两个人都在马路上各自走散时，双方该说什么？',
          body: '因为你们两个人都要“走”，对彼此而言对方都是离开的一方，所以双方互相说 안녕히 가세요.！只有在一方留在室内/原地不动、另一方先走时，才会出现“走的人说 안녕히 계세요，留的人回 안녕히 가세요”的镜像对答。'
        },
        {
          title: '用餐前后常见寒暄（先耳熟能用）',
          body: '开动前对请客或做饭的人说 잘 먹겠습니다.（我开动了/多谢款待），吃完后说 잘 먹었습니다.（吃得非常香，谢谢招待）。这两句属于固定礼仪块，先记住场景和听感，过去时与意志词尾后面单元会逐一拆解。'
        }
      ],
      traps: [
        {
          id: 'gaseyo-gyeseyo-swap',
          title: '告别时看错“自己”而不是看“对方”，把 가세요 / 계세요 说反',
          body: '很多学习者离开别人家时脱口而出 안녕히 가세요，结果变成了叫房主“请慢走”！记住：主语永远是对方——对方走才说 가세요，对方留原地必说 계세요。',
          counterExample: '下课你离开教室，对留下的老师说 안녕히 가세요.（错）→ 应说 안녕히 계세요.（对）。'
        },
        {
          id: 'sugo-superior-trap',
          title: '千万别照搬中文“老师辛苦了”对长辈/老师说 수고하세요',
          body: '韩语里的 수고하세요 / 수고하셨습니다（辛苦了）传统上是上级对下级、顾客对店员或平辈之间说的。对教授、老师或公司前辈说“辛苦了”反而容易冒犯！对长辈道别或致谢，直接说 안녕히 계세요. 或 감사합니다. 才最稳妥得体。',
          counterExample: '下课对教授说 수고하세요（失礼风险）→ 改说 감사합니다. / 안녕히 계세요.。'
        },
        {
          id: 'greeting-spacing',
          title: '把 안녕히 가세요 / 잘 부탁합니다 粘成一串漏空格',
          body: '副词 안녕히、잘 都是独立词，与后面的动词之间必须保留一格空格；前面的称呼词后若加逗号，逗号紧跟称呼词再空一格。',
          counterExample: '안녕히계세요.（错）→ 안녕히 계세요.（对）；잘부탁합니다.（错）→ 잘 부탁합니다.（对）。'
        }
      ],
      reference: [
        {
          title: '称呼 + 逗号 + 寒暄的标准标点格式',
          body: '在书面礼貌句中，向特定对象道别常写作「称呼, ␣ 寒暄.」，例如 최 선생님, 안녕히 계세요.。半角逗号紧贴前面称呼，后面留一格空格。'
        }
      ]
    },
    faq: [
      {
        q: '안녕히 가세요 和 안녕히 계세요 里的 히 为什么不读得很重？',
        a: '在快速自然语流里，안녕히 里的 ㅎ 处于两个响音之间常弱化得非常轻柔，听起来接近 [안녕이]，但拼写时必须写出 ㅎ：안녕히！'
      },
      {
        q: '如果和同班同学已经很熟，下课分开还可以用什么更轻松的告别？',
        a: '可以说 다음에 만나요.（下次见）或者 조심히 가세요.（路上小心）！对平辈好友用 해요체 告别比一直背套话自然得多。'
      }
    ],
    l1Trap: '中文“再见”不分谁走谁留，“辛苦了”能对老师说也能对同事说；韩语这两处都是文化雷区——告别看对方走留选 가세요/계세요，对长辈老师绝不乱说“辛苦了”。',
    compareJa: {
      text: '日语在屋里送人走说「いってらっしゃい」或「お気をつけて」，离开的人说「失礼します」；韩语则围绕“对方走（가세요）”与“对方留（계세요）”对称分工。同时韩语的 수고하세요 和日语的「ご苦労様です」一样，都不宜对上级长辈使用！',
      examples: [
        ['お気をつけて（去る人へ）。', '안녕히 가세요.'],
        ['お先に失礼します（残る人へ）。', '안녕히 계세요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'register',
        backStep: 3,
        trapId: 'gaseyo-gyeseyo-swap',
        prompt: '下课了，你收拾好书包准备离开教室，老师还留在教室里整理资料。你应该对老师说哪一句？',
        audio: null,
        choices: [
          choice('안녕히 계세요.', true, '非常准确！老师留在教室里不动，对留下的人必须说 안녕히 계세요.。', 3),
          choice('안녕히 가세요.', false, '你说反啦！这句话是对“离开的人”说的，等于叫留在教室里的老师走。看清对方留原地请用 계세요。回看第 3 步。', 3),
          choice('안녕히계세요.', false, '词选对了，但把副词 안녕히 和动词粘在了一起。副词后必须留一格空格。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'register',
        backStep: 2,
        trapId: 'gaseyo-gyeseyo-swap',
        prompt: '朋友来你家做客结束，正站在玄关准备出门回家，你留在家里送他，应该说什么？',
        audio: null,
        choices: [
          choice('안녕히 가세요.', true, '完全正确！对方即将出门离开，留在家里的你送别说“请慢走”。', 2),
          choice('안녕히 계세요.', false, '这是离开的人对留在屋里的人说的话，你在家里送客不能这样说。盯住对方要走用 가세요。回看第 2 步。', 2),
          choice('만나서 반갑습니다.', false, '这是初次见面打招呼的寒暄，不用于客人离开道别。送别离开的人请选慢走句。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'register',
        backStep: 4,
        trapId: 'sugo-superior-trap',
        prompt: '下课后想对韩国教授礼貌致意并告别，下面哪一种做法最得体？',
        audio: null,
        choices: [
          choice('说 감사합니다. 和 안녕히 계세요.', true, '满分得体！对教授用感谢和告别语敬重又安全，避开了平辈/下行“辛苦了”的文化雷区。', 3),
          choice('直译中文“老师辛苦了”说 수고하세요.', false, '踩到文化坑了！韩语“辛苦了”一般不对上级、教授或长辈使用。对教授请改用感谢与告别语。回看第 3 步。', 3),
          choice('说 잘부탁합니다.（不空格）', false, '不仅场合偏向初见求关照，而且副词 잘 和动词之间还漏了空格。对教授告别请改用感谢与告别语。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 3,
      trapId: 'gaseyo-gyeseyo-swap',
      prompt: '放学离开教室时，你向留在教室里的姓「김」的老师礼貌道别：“金老师，再见。”（用「称呼, 告别语.」格式）',
      accepted: ['김 선생님, 안녕히 계세요.'],
      acceptableNotes: '姓与老师头衔空一格，接半角逗号和空格，再写对留守者的告别语并加句号。',
      hint: '先写出对姓“金”的老师的规范称呼加半角逗号，再思考老师留在教室里该用哪一句告别。',
      modelWhy: '老师留在原地不动，离开的学生应对其说 안녕히 계세요.，并遵守姓与头衔、副词与动词的空格规范。',
      rubric: ['称呼格式与逗号空格规范。', '准确选用对留守者的告别语且不漏空格。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'gaseyo-gyeseyo-swap',
        prompt: '延时回忆：你在自己的办公室送别即将离开的同辈客人「박서준」，请写出：“朴叙俊先生，请慢走。”（用「称呼, 告别语.」格式）',
        accepted: ['박서준 씨, 안녕히 가세요.'],
        acceptableNotes: '全名连写后空一格接平辈称呼，加半角逗号和空格，再写对离开者的告别语。',
        hint: '先写平辈全名规范称呼加半角逗号，对方即将离开应选“请慢走”告别语。',
        modelWhy: '对方离开而自己留守，应对离开者说 안녕히 가세요.。',
        rubric: ['全名与称呼词空格无误。', '准确选用对离开者的告别语。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'greeting-spacing',
        prompt: '间隔复测：初次见面时，用正式体诚恳说出：“真的很高兴见到您。”（真的 + 空格 + 高兴的正式陈述体，加半角句号）',
        accepted: ['정말 반갑습니다.'],
        acceptableNotes: '副词“真的”后空一格，接有收音形容词“高兴”的正式体陈述句尾。',
        hint: '先写副词“真的”，空一格后把形容词“高兴”改为有收音正式陈述体。',
        modelWhy: '副词独立空格，有收音形容词接 -습니다 表示正式诚恳的初见问候。',
        rubric: ['副词后空格正确。', '形容词正式体拼写与半角句号准确。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'greeting-spacing',
        prompt: '远期保持：第一天加入新项目组，用正式体说：“今天请多多关照。”（今天 + 空格 + 好好地 + 空格 + 拜托，加半角句号）',
        accepted: ['오늘 잘 부탁합니다.'],
        acceptableNotes: '时间名词、副词与正式体动词之间各空一格，句末加半角句号。',
        hint: '三个独立词块依次排开并各留一格空格，动词用正式陈述体。',
        modelWhy: '时间词和副词各自独立留空，하다 动词挂 -ㅂ니다 构成得体的职场寒暄。',
        rubric: ['三处词块空格全部规范。', '动词拼写与半角句号无误。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'gaseyo-gyeseyo-swap',
        prompt: '错后变式：拜访完办公室准备离开时，向留在室内的姓「이」的教授道别：“李教授，再见。”（用「称呼, 告别语.」格式）',
        accepted: ['이 교수님, 안녕히 계세요.'],
        acceptableNotes: '姓与教授头衔空一格加半角逗号，后接对留守者的告别语。',
        hint: '教授留在办公室里，离开的你应对教授说哪一句告别语？',
        modelWhy: '对留守原地的教授使用敬称头衔与 안녕히 계세요. 告别。',
        rubric: ['教授称呼空格准确。', '告别语方向与空格无误。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'greeting-spacing',
        prompt: '错后变式：下课后和同班同学自然道别，用日常礼貌体说：“明天见。”（明天 + 空格 + 见面，加半角句号）',
        accepted: ['내일 만나요.'],
        acceptableNotes: '“明天”后空一格，接“见面”的阳性缩约日常礼貌体。',
        hint: '先写“明天”，空一格后把“见面”变成日常礼貌体。',
        modelWhy: '时间词后空一格，无收音 ㅏ 动词缩约成日常礼貌体道别。',
        rubric: ['时间词与动词空格规范。', '动词缩约拼写正确。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['听力：告别与初见场景选择正确回应', '语用：人际角色与寒暄礼仪判断']
    }
  },

  // Lesson 131: l1-scene-intro — 场景 1：多轮自我介绍与关系切换
  {
    lessonNo: 131,
    lessonId: 'l1-scene-intro',
    stage: 'topik1-1',
    unitId: 'u1-03',
    edition: 1,
    title: '场景 1：多轮自我介绍与关系切换',
    focus: '整合姓名、国籍、职业、专业、爱好与礼貌追问，在同学闲聊与面试正式场合间自由切换',
    goal: '不再只停留在单句报名字：听懂对方自我介绍里的身份与兴趣细节并礼貌追问，同时按听话人切换正式体与日常礼貌体。',
    prerequisites: ['s24-self-intro-scene', 'l1-pronouns-names', 'l1-formal-vs-polite', 'l1-greetings-chunks'],
    register: ['하십시오체', '해요체'],
    vocabNew: [
      { ko: '국적', pos: '名词', zh: '国籍', role: 'productive', hanja: '國籍', reading: '[국쩍]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '직업', pos: '名词', zh: '职业', role: 'productive', hanja: '職業', reading: '[지겁]', ruleRef: '标准发音法第 13 条（连读）' },
      { ko: '중국', pos: '名词', zh: '中国', role: 'productive', hanja: '中國', reading: null, ruleRef: null },
      { ko: '한국', pos: '名词', zh: '韩国', role: 'productive', hanja: '韓國', reading: null, ruleRef: null },
      { ko: '사람', pos: '名词', zh: '人', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '고향', pos: '名词', zh: '故乡、老家', role: 'productive', hanja: '故鄕', reading: null, ruleRef: null },
      { ko: '유학생', pos: '名词', zh: '留学生', role: 'productive', hanja: '留學生', reading: '[유학쌩]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '부산', pos: '名词', zh: '釜山（韩国城市）', role: 'productive', hanja: '釜山', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '正式多轮开场：姓名 + 国籍 + 身份一次讲清',
        display: '저는 중국 사람입니다.',
        gloss: '我是中国人。',
        body: '恭喜你迎来阶段 1 第一个实战综合场景！在 S24 里你已经会报自己的名字，今天我们升级成完整的多轮社交自我介绍：先报国籍“国家名 + 空格 + 사람（人）”，例如 중국 사람（中国人）、한국 사람（韩国人）。在面试、新生欢迎会等正式场合，一口气连出三句：안녕하세요. 저는 이도윤입니다. 저는 중국 사람입니다. 잘 부탁합니다. ——条理清晰又落落大方！',
        diagram: [
          'flow',
          '正式自我介绍四步模板（面试 / 新生发表）',
          ['1. 问好', '안녕하세요.', '开场礼貌致意'],
          ['2. 姓名国籍', '저는 중국 사람입니다.', '国家 + 空格 + 사람 + 입니다'],
          ['3. 身份专业', '저는 대학생입니다.', '清晰交代职业或身份'],
          ['4. 收尾寒暄', '만나서 반갑습니다. 잘 부탁합니다.', '自然收束']
        ],
        audio: demoAudio('저는 중국 사람입니다.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '切换到新同学场景：同样的信息，换 해요체 瞬间变亲切',
        display: '저는 유학생이에요.',
        gloss: '我是留学生。',
        body: '如果对面坐的是刚分到同一小组的同班同学，把句尾从 입니다 全部平滑换成 해요체（이에요/예요）：저는 유학생이에요.（我是留学生）、제 취미는 독서예요.（我的爱好是阅读）。你不需要背两套词汇，只需要拨动句尾的“语体开关”，就能把同一份个人资料讲给完全不同的人听！',
        diagram: [
          'register',
          '同一份自我介绍的双语体切换',
          ['信息模块', '对面试官（하십시오체）', '对新同学（해요체）'],
          ['国籍', '저는 중국 사람입니다.', '저는 한국 사람이에요.'],
          ['身份', '저는 유학생입니다.', '저는 유학생이에요.'],
          ['追问细节', '전공이 무엇입니까?', '고향이 어디예요?']
        ],
        audio: demoAudio('저는 유학생이에요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '接住对方的话题：用 해요체 礼貌追问老家、专业或兴趣',
        display: '고향이 어디예요?',
        gloss: '老家是哪里？',
        body: '真实的自我介绍从来不是各念各的独白，而是“听懂对方说的细节，再顺着追问一句”！比如对方刚说自己是韩国人，你可以顺口问 고향이 어디예요?（老家是哪里？）；对方刚说自己是大学生，可以顺口问专业或爱好。这样一来一回，初次见面绝不冷场！',
        diagram: null,
        audio: demoAudio('고향이 어디예요?')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '正式场合礼貌追问：用 무엇입니까? 替代口语 뭐예요?',
        display: '전공이 무엇입니까?',
        gloss: '请问您的专业是什么？',
        body: '在采访、正式交流或商务场合反问对方信息时，把口语缩略词 뭐 还原成完整形 무엇，并配正式体疑问句尾 입니까?：전공이 무엇입니까?（您的专业是什么？）。另外记住社交边界：练习和初见时优先聊职业、专业、老家与兴趣爱好，不必随便询问对方的年龄、婚姻或真实住址等私人隐私。',
        diagram: null,
        audio: demoAudio('전공이 무엇입니까?')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '“중국 사람” 为什么中间必须空格，而 “한국어” 不空格？',
          body: '중국（中国）和 사람（人）是两个独立名词并列修饰，所以正字法要求中间留一格空格（중국 사람、한국 사람）；而 한국어（韩语）里的 어 是词缀“语”，与国名合为一个整体词，不空格。'
        }
      ],
      traps: [
        {
          id: 'nationality-space',
          title: '写国籍时把国名和 사람 粘连漏空，或漏掉 사람 直接说“我是中国”',
          body: '表达“中国人”不能只写国家名，必须说 중국 사람，且两个词之间必须留一格空格；判断句尾紧贴 사람 后不空格。',
          counterExample: '저는 중국입니다.（错，变成了“我是中国”）→ 저는 중국 사람입니다.（对）；중국사람（漏空）→ 중국 사람（对）。'
        },
        {
          id: 'scene-register-clash',
          title: '正式问句混用口语 뭐，或闲聊硬问 무엇입니까?',
          body: '面试和正式访谈追问用完整形 무엇입니까?，同辈同学轻松追问用 뭐예요?。记住保持“词语正式度”和“句尾语体”步调一致。',
          counterExample: '전공이 뭐입니까?（别扭混搭）→ 전공이 무엇입니까?（正式）或 고향이 어디예요?（日常）。'
        }
      ],
      reference: [
        {
          title: '单元 1.1–1.3 里程碑小结',
          body: '学完本课，你已经掌握韩语基本语序、词典形、存在句、称呼礼仪、해요체 全推导、하십시오체 与 ㄹ 脱落，能独立完成真实的多轮初次社交自我介绍！下一单元将直面韩语头号助词痛点：은/는 vs 이/가。'
        }
      ]
    },
    faq: [
      {
        q: '介绍自己住在某个城市时，用 서울에 삽니다 还是 서울에 살아요？',
        a: '两句语法都 100% 正确！只是语体不同：面试或上台正式自我介绍用 서울에 삽니다.（ㄹ 脱落），和新朋友聊天用 서울에 살아요.（保留 ㄹ）。'
      },
      {
        q: '除了 중국 사람，能说 중국인 吗？',
        a: '중국인（中国人，汉字词）多用于表格填报、新闻或书面统计；日常自我介绍口语里说 중국 사람 听起来自然得多！'
      }
    ],
    l1Trap: '中文“我是中国人”三个字一气呵成，写韩语时极易把 중국 사람 漏掉空格，或在紧张时直译成“저는 중국이에요”（我是中国）；另外切记在练习和初见中保持礼貌边界，只聊专业、职业和兴趣等安全话题。',
    compareJa: {
      text: '日语说「中国人です」合成一词，韩语口语更常用两个独立词「중국 사람입니다」（中间必空格）；同时韩语自我介绍在正式场合用「〜입니다」，同学间立刻切换成「〜이에요/예요」，比日语「です」多了一层明确的语体切换动作。',
      examples: [
        ['私は中国人です。', '저는 중국 사람입니다.'],
        ['専攻は何ですか。', '전공이 무엇입니까?']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'spacing',
        backStep: 1,
        trapId: 'nationality-space',
        prompt: '在正式欢迎会上介绍“我是中国人”，哪一句拼写与空格全部规范？',
        audio: null,
        choices: [
          choice('저는 중국 사람입니다.', true, '标准满分！国名和 사람 之间空一格，判断词 입니다 紧贴 사람。', 1),
          choice('저는 중국사람입니다.', false, '意思清楚，但把两个独立名词 중국 和 사람 粘在了一起。两者之间要留一格空格。回看第 1 步。', 1),
          choice('저는 중국입니다.', false, '漏掉了“人”这个词，整句变成了“我是中国”。介绍国籍一定要加上 사람。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'register',
        backStep: 4,
        trapId: 'scene-register-clash',
        prompt: '你在正式交流会上想礼貌询问对方“专业是什么？”，哪一句词汇与语体搭配最协调？',
        audio: null,
        choices: [
          choice('전공이 무엇입니까?', true, '很专业！正式疑问句搭配完整形 무엇 和正式体 입니까?，干练得体。', 4),
          choice('전공이 뭐입니까?', false, '你把口语缩略词 뭐 和正式体句尾 입니까? 混搭在了一起。正式问句请把 뭐 还原成完整形 무엇。回看第 4 步。', 4),
          choice('전공은 어디예요?', false, '你把疑问词用成了“哪里”，语义不对。询问具体专业内容应使用“什么”。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'register',
        backStep: 2,
        trapId: 'scene-register-clash',
        prompt: '新同学刚刚说自己是韩国人，你想用亲切的日常礼貌体顺着追问“老家是哪里？”，选哪一句？',
        audio: null,
        choices: [
          choice('고향이 어디예요?', true, '顺滑自然！接住对方刚才的话头礼貌追问，同学聊天用 해요체 最亲切。', 3),
          choice('고향이 어디이에요?', false, '어디 末格 디 没有收音，这里错用了闭音节判断尾。请改接开音节的 예요。回看第 3 步。', 3),
          choice('국적이 무엇입니까?', false, '对方刚才已经说了自己是韩国人，再问国籍等于没听进去，语体也对新同学太生硬。顺着对方信息用 해요체 追问老家更自然。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'nationality-space',
      prompt: '在大学正式欢迎会上介绍自己：“我是韩语留学生。”（谦称我 + 话题助词 + 空格 + 韩语 + 空格 + 留学生 + 正式判断句尾，加半角句号）',
      accepted: ['저는 한국어 유학생입니다.'],
      acceptableNotes: '谦称话题、修饰名词“韩语”与“留学生”之间各空一格，正式判断句尾紧贴“留学生”。',
      hint: '正式欢迎会用正式体，“韩语”和“留学生”是两个独立词，中间留一格空格。',
      modelWhy: '正式场合使用谦称与 입니다，名词间留空格，判断句尾紧贴末词。',
      rubric: ['三处词块空格规范。', '正式判断句尾与半角句号无误。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'nationality-space',
        prompt: '延时回忆：面对刚认识的同班同学，用日常礼貌体介绍国籍：“我是中国人。”（加半角句号）',
        accepted: ['저는 중국 사람이에요.'],
        acceptableNotes: '国名与“人”间空一格，“人”末格有收音紧贴闭音节日常判断尾。',
        hint: '同学场景换用日常礼貌体；注意“人”末格有收音，应选闭音节判断句尾。',
        modelWhy: '日常礼貌体自我介绍，国名与 사람 空一格，闭音节接 이에요。',
        rubric: ['国名与 사람 间留空。', '日常礼貌体收音匹配正确。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'scene-register-clash',
        prompt: '间隔复测：在正式访谈中礼貌追问：“职业是什么？”（职业 + 主语助词 + 空格 + 完整形“什么” + 正式疑问判断尾，加半角问号）',
        accepted: ['직업이 무엇입니까?'],
        acceptableNotes: '“职业”有收音贴闭音节主格，空一格接完整形“什么”与正式疑问判断尾。',
        hint: '正式提问不要用口语缩略词，用完整形“什么”紧贴正式体疑问判断尾。',
        modelWhy: '闭音节主语配闭音节主格，正式访谈用完整形 무엇 配 입니까?。',
        rubric: ['主语助词与空格无误。', '正式疑问判断尾与半角问号准确。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'scene-register-clash',
        prompt: '远期保持：课后和新同学聊天，用亲切口语礼貌追问：“爱好是什么？”（爱好 + 主语助词 + 空格 + 口语缩略“什么” + 日常判断尾，加半角问号）',
        accepted: ['취미가 뭐예요?'],
        acceptableNotes: '“爱好”无收音贴无收音主格，口语缩略“什么”无收音紧贴开音节日常判断尾。',
        hint: '新同学闲聊用口语缩略词配开音节日常礼貌判断句尾。',
        modelWhy: '无收音名词配无收音主格，口语缩略 뭐 无收音接 예요 并加问号。',
        rubric: ['主语助词准确。', '口语问句拼写与半角问号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'scene-register-clash',
        prompt: '错后变式：在正式自我介绍中补充居住地：“我住在釜山。”（谦称我 + 话题助词 + 空格 + 釜山 + 静态空间助词 에 + 居住的正式陈述体，加半角句号）',
        accepted: ['저는 부산에 삽니다.'],
        acceptableNotes: '谦称话题空一格接“釜山”紧贴 에，空一格接“居住”的 ㄹ 脱落正式陈述体。',
        hint: '别忘了“居住”是 ㄹ 收音动词，变正式陈述体时要先脱 ㄹ！',
        modelWhy: '正式体自我介绍复盘 ㄹ 脱落规则，空间助词紧贴地名。',
        rubric: ['地名与空间助词无多余空格。', '动词完成 ㄹ 脱落且加半角句号。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'scene-register-clash',
        prompt: '错后变式：在咖啡店和新同学聊天，用亲切口语礼貌追问：“专业是什么？”（专业 + 主语助词 + 空格 + 口语缩略“什么” + 日常判断尾，加半角问号）',
        accepted: ['전공이 뭐예요?'],
        acceptableNotes: '“专业”有收音贴闭音节主格，口语缩略“什么”紧贴开音节日常判断尾。',
        hint: '先看“专业”末格有收音选主格，再用口语缩略词配日常礼貌判断尾提问。',
        modelWhy: '闭音节主语贴 이，口语缩略 뭐 无收音紧贴 예요 加问号。',
        rubric: ['主语助词与空格无误。', '日常礼貌问句拼写与半角问号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['口语/写作：多轮自我介绍与语体切换', '听力：初见寒暄与身份细节追问']
    }
  },

  // ===========================================================================
  // Unit 1.4 (Lessons 132–136): 话题助词 은/는 与主格助词 이/가 首次系统深挖
  // ===========================================================================

  // Lesson 132: l1-topic-eun-neun — 话题标签 은/는：定出“接下来要谈谁”
  {
    lessonNo: 132,
    lessonId: 'l1-topic-eun-neun',
    stage: 'topik1-1',
    unitId: 'u1-04',
    edition: 1,
    title: '话题标签 은/는：定出“接下来要谈谁”',
    focus: '有收音接 은、无收音接 는，掌握话题引出、承接已知信息与对比两样事物三大功能',
    goal: '把入门学过的 저는 扩展到所有名词，能用 은/는 清楚标出谈话主题或对比两样事物，并自然读出收音连读。',
    prerequisites: ['s23-self-intro-name', 's28-first-verbs', 'l1-pronouns-names'],
    register: ['해요체'],
    vocabNew: [
      { ko: '비싸다', pos: '形容词', zh: '贵、昂贵', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '맛있다', pos: '形容词', zh: '好吃、美味', role: 'productive', hanja: null, reading: '[마싣따]', ruleRef: '标准发音法第 15、23 条（亦可容许 [마딛따]）' },
      { ko: '차', pos: '名词', zh: '茶', role: 'productive', hanja: '茶', reading: null, ruleRef: null },
      { ko: '오늘', pos: '名词', zh: '今天', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '배', pos: '名词', zh: '梨', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '내일', pos: '名词', zh: '明天', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '커피', pos: '名词', zh: '咖啡', role: 'receptive', hanja: null, reading: null, ruleRef: null },
      { ko: '이름', pos: '名词', zh: '名字', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-pronouns-names' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '形态铁律：有收音贴 은，无收音贴 는',
        display: '학생은 바빠요.',
        gloss: '（说到）学生，很忙。',
        body: '早在自我介绍里你就用熟了 저는（至于我……）。现在把 는 拆开看清它的完整搭档——话题助词 은/는！它的选形只看名词最后一格有没有收音：有收音贴 은（학생은、책은、이름은），无收音贴 는（저는、사과는、배는）。它就像给一句话挂上小标题：“接下来我要谈的是……”。',
        diagram: [
          'parts',
          '话题助词 은/는 收音分工',
          ['有收音名词', '贴 은（紧贴不空格）', '학생은 / 책은 / 이름은'],
          ['无收音名词', '贴 는（紧贴不空格）', '저는 / 사과는 / 배는']
        ],
        audio: demoAudio('학생은 바빠요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '核心大招：把两样东西摆在一起做对比！',
        display: '사과는 있어요. 배는 없어요.',
        gloss: '苹果是有的，但梨没有。',
        body: '话题助词 은/는 最常用、也最有“韩语味”的功能，就是对比两样事物或两个时间！比如冰箱里既有苹果又缺梨，把两个主角都贴上 은/는，听话人一秒就感受到“前者如何、后者却不同”的鲜明反差：사과는 있어요. 배는 없어요.（苹果有，梨没有）。',
        diagram: [
          'matrix',
          '은/는 三大核心语用功能',
          ['1. 定出话题', '저는 박서준이에요.', '自我介绍或开启新主题'],
          ['2. 承接已知', '이름은 김민수예요.', '接着说对方已知的对象'],
          ['3. 对比反差', '사과는 있어요. 배는 없어요.', '把 A 与 B 拉开对比']
        ],
        audio: demoAudio('사과는 있어요. 배는 없어요.')
      },
      {
        stepNo: 3,
        kind: 'decompose',
        title: '读音复盘：收音遇 은 连读，唯独 ㅇ 收音留在原格',
        display: '책은 커요.',
        gloss: '这本书挺大（对比另一本）。',
        body: '给有收音名词贴上 은 时，因为 은 开头是无声占位圆圈 ㅇ，前面绝大多数收音都会自然滑过去连读：책은 读 [채근]、이름은 读 [이르믄]、연필은 读 [연피른]。唯独前面收音本身就是鼻音 ㅇ 时（如 빵은、학생은），ㅇ 永远留在原格发后鼻音，不滑过去！当然，拼写永远保留原字形。',
        diagram: null,
        audio: demoAudio('책은 커요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '介绍属性与时间对比：오늘/내일 贴上 은 就能对比日程',
        display: '이름은 김민수예요.',
        gloss: '名字是金敏洙。',
        body: '除了介绍姓名（이름은 김민수예요.）和比较物品，话题助词还可以直接贴在时间名词 오늘（今天）、내일（明天）后面，用来轻松对比两天的安排！贴上之后，句子瞬间多出“今天嘛……至于明天呢……”的自然过渡感。',
        diagram: null,
        audio: demoAudio('이름은 김민수예요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么叫“话题助词”而不是“主语助词”？',
          body: '主语助词 이/가 专门标明“谁发出动作或处于状态”；而 은/는 标明的是“这句话准备围绕谁来聊、或者拿谁来跟别人对比”。所以 은/는 既可以标主语，也可以标时间（오늘은），甚至还能盖掉宾语（第 136 课详学）！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'eun-neun-coda',
          title: '有收音与无收音把 은/는 贴反',
          body: '只看名词最后一格底下有没有收音：有收音贴 은（책은、이름은），无收音贴 는（커피는、사과는）。',
          counterExample: '학생는（错）→ 학생은（对）；사과은（错）→ 사과는（对）。',
          backStep: 1
        },
        {
          id: 'liaison-spell-trap',
          title: '按连读音把 책은 / 이름은 拼成 채근 / 이르믄',
          body: '连读只在发音时自然过渡，落笔必须把原名词和 은 完整分开保留。',
          counterExample: '책은 读 [채근]，书写必须是 책은。',
          backStep: 3
        }
      ],
      reference: [
        {
          title: '맛있다 的两种标准读音',
          body: '맛있다（好吃）按韩国标准发音法规范读作 [마딛따]，同时也正式容许最常见的口语连读音 [마싣따]（礼貌体 맛있어요 读 [마시써요]），书写永远保留 맛있다 / 맛있어요。'
        }
      ]
    },
    faq: [
      {
        q: '“苹果有，梨没有”里的两个句子之间一定要用句号吗？',
        a: '现阶段还没学连接词尾 -지만（但是），所以先用两句独立礼貌句并列对比（中间用半角句号加空格），表达已经非常地道清楚；到了单元 1.11 就能把它们合并成一句复合句！'
      },
      {
        q: '배 既可以指“梨”又可以指“肚子/船”，怎么分清？',
        a: '完全靠上下文区分！和苹果、面包摆在一起对比价格或味道时是“梨”，配“疼（아파요）”时是“肚子”。'
      }
    ],
    l1Trap: '中文表达对比时往往只靠语调或加“至于……而……”，没有专门贴在名词后的话题助词；写韩语对比句时，只要给被对比的两个名词各自贴上 은/는，反差语气立刻到位。',
    compareJa: {
      text: '韩语的 은/는 和日语的「は」在“立话题 + 表对比”两项核心功能上高度对应（如「りんごはありますが、なしはありません」）；唯一形态差异是韩语必须按末格收音在 은 与 는 之间二选一。',
      examples: [
        ['学生は忙しいです。', '학생은 바빠요.'],
        ['りんごはあります。なしはありません。', '사과는 있어요. 배는 없어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'eun-neun-coda',
        prompt: '给名词「이름（名字）」和「배（梨）」分别贴话题助词，哪一组正确？',
        audio: null,
        choices: [
          choice('이름은 / 배는', true, '完全正确！이름 末格有收音 ㅁ 贴 은，배 无收音贴 는。', 1),
          choice('이름는 / 배은', false, '你把有收音和无收音的助词正好贴反了。先盯住末格底下有没有收音，有收音贴 은、无收音贴 는。回看第 1 步。', 1),
          choice('이름 은 / 배 는', false, '形态选对了，但把助词和名词用空格拆开了。助词必须紧贴名词后面不留空格。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'read',
        backStep: 3,
        trapId: 'liaison-spell-trap',
        prompt: '下面哪一组「书写 / 自然读音」完全正确？',
        audio: null,
        choices: [
          choice('책은 [채근] / 빵은 [빵은]', true, '精准！ㄱ 收音滑过去连读成 [채근]，而 ㅇ 收音留在原格不滑移。', 3),
          choice('채근 [채근] / 빵은 [빵은]', false, '你把连读后的声音直接写成了正字。书写必须保留原名词 책 紧贴 은。回看第 3 步。', 3),
          choice('책은 [책은] / 빵은 [빠은]', false, '你把两种收音的规律说反了。ㄱ 收音遇元音应该连读成 [채근]，而 ㅇ 收音永远留在原格不脱落。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 2,
        trapId: 'eun-neun-coda',
        prompt: '想突出“苹果有，梨没有”的对比反差，下面哪一组最自然地道？',
        audio: null,
        choices: [
          choice('사과는 있어요. 배는 없어요.', true, '地道！把两样对比的水果都贴上话题助词 는，反差立刻鲜明。', 2),
          choice('사과은 있어요. 배은 없어요.', false, '사과 和 배 末格都没有收音，不能贴有收音专用的 은。无收音请换贴 는。回看第 1 步。', 1),
          choice('사과를 있어요. 배를 없어요.', false, '你把宾格助词贴给了存在词 있다/없다。对比存在与否应用话题助词 은/는。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'pair',
      backStep: 2,
      trapId: 'eun-neun-coda',
      prompt: '对比书写：用话题助词写出两连句“书有。铅笔没有。”（每句末尾加半角句号，两句间空一格）',
      accepted: ['책은 있어요. 연필은 없어요.'],
      acceptableNotes: '“书”和“铅笔”末格都有收音，均贴闭音节话题助词，两句间留一格空格。',
      hint: '先检查“书”和“铅笔”末格有没有收音，再分别贴上话题助词并配存在/反义词。',
      modelWhy: '两词末格均有收音，贴 은 构成鲜明对比，句末依次用礼貌存在与反义存在词。',
      rubric: ['两处话题助词与收音匹配正确。', '双收音拼写、空格与两处句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'pair',
        backStep: 2,
        trapId: 'eun-neun-coda',
        prompt: '延时回忆：用话题助词对比两样饮品，写出“咖啡好。果汁贵。”',
        accepted: ['커피는 좋아요. 주스는 비싸요.'],
        acceptableNotes: '“咖啡”和“果汁”末格均无收音，贴无收音话题助词；形容词变日常礼貌体。',
        hint: '两个名词末格都没有收音，“贵”末格是无收音 ㅏ，记得合体缩约！',
        modelWhy: '两词无收音贴 는 对比，阳性形容词分别按有/无收音变日常礼貌体。',
        rubric: ['话题助词与形容词礼貌体变形准确。', '空格与两处半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'liaison-spell-trap',
        prompt: '间隔复测：写出引出个人信息的礼貌句“名字是朴瑞俊。”（姓名写作「박서준」，加半角句号）',
        accepted: ['이름은 박서준이에요.'],
        acceptableNotes: '“名字”有收音贴闭音节话题助词，“박서준”末格有收音紧贴闭音节判断句尾。',
        hint: '先给“名字”贴话题助词（保留原拼写不按连读改字），再给姓名接匹配的肯定判断尾。',
        modelWhy: '闭音节名词贴 은，姓名末格有收音紧贴 이에요 并加句号。',
        rubric: ['保留原拼写且话题助词正确。', '判断句尾紧贴姓名无多余空格。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'pair',
        backStep: 4,
        trapId: 'eun-neun-coda',
        prompt: '远期保持：对比两天日程，用话题助词写出“今天忙。明天休息。”',
        accepted: ['오늘은 바빠요. 내일은 쉬어요.'],
        acceptableNotes: '“今天”和“明天”末格均有收音，分别贴闭音节话题助词；复盘 ㅡ 脱落与 쉬다 不缩约。',
        hint: '两个时间词末格都有收音 ㄹ，“忙”要 ㅡ 脱落退一格，“休息”不能省掉 어。',
        modelWhy: '时间名词贴 은 表两天对比，句末复盘 ㅡ 脱落与不缩约规则。',
        rubric: ['时间词话题助词正确。', '两处谓词变形、空格与句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'pair',
        backStep: 2,
        trapId: 'eun-neun-coda',
        prompt: '错后变式：对比两件物品大小，用话题助词写出“书包大。手表小。”',
        accepted: ['가방은 커요. 시계는 작아요.'],
        acceptableNotes: '“书包”有收音贴 은，“手表”无收音贴 는。',
        hint: '先分别看“书包”和“手表”末格有没有收音，再配“大/小”的礼貌体。',
        modelWhy: '两词一闭一开分别配 은 与 는，清晰对比大小属性。',
        rubric: ['有/无收音话题助词区分准确。', '形容词礼貌体与句号无误。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'pair',
        backStep: 2,
        trapId: 'eun-neun-coda',
        prompt: '错后变式：对比食物与饮品，用话题助词写出“面包好吃。茶便宜。”',
        accepted: ['빵은 맛있어요. 차는 싸요.'],
        acceptableNotes: '“面包”有收音贴 은，“茶”无收音贴 는；“好吃”保留原拼写，“便宜”合体缩约。',
        hint: '“面包”末格有收音，“茶”末格无收音；注意“便宜”是无收音 ㅏ 缩约。',
        modelWhy: '一闭一开配 은/는 表对比，形容词均正确变日常礼貌体。',
        rubric: ['话题助词与收音匹配无误。', '形容词拼写、空格与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：话题助词 은/는 收音选择与对比句理解', '阅读：两项事物属性对比题']
    }
  },

  // Lesson 133: l1-pronoun-ga-contraction — 四个必背主格缩约：제가 / 내가 / 네가 / 누가
  {
    lessonNo: 133,
    lessonId: 'l1-pronoun-ga-contraction',
    stage: 'topik1-1',
    unitId: 'u1-04',
    edition: 1,
    title: '四个必背主格缩约：제가 / 내가 / 네가 / 누가',
    focus: '저/나/平语“你”/누구 贴主格助词 가 时的强制变形，以及 네가 口语读 [니가] 的真相',
    goal: '彻底告别 저가、누구가 这类初学者头号硬伤，牢记四个主格强制变形，并听懂韩剧里把 네가 读作 [니가] 的语音原因。',
    prerequisites: ['l1-pronouns-names', 'l1-topic-eun-neun'],
    register: ['해요체'],
    vocabNew: [
      { ko: '제가', pos: '代词', zh: '我（저 + 가 强制变形，谦称主格）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '내가', pos: '代词', zh: '我（나 + 가 强制变形，平称主格）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '네가', pos: '代词', zh: '你（平语主格，口语常读 [니가]）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '누가', pos: '代词', zh: '谁（누구 + 가 强制缩约，主格）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '전화하다', pos: '动词', zh: '打电话', role: 'productive', hanja: '電話하다', reading: null, ruleRef: null },
      { ko: '청소하다', pos: '动词', zh: '打扫卫生', role: 'productive', hanja: '淸掃하다', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '谦称“我”贴主格 가：必须变 제가，绝不说 저가！',
        display: '제가 가요.',
        gloss: '我去（是我去）。',
        body: '给普通无收音名词贴主格助词 가 很简单（朋友 친구 → 친구가），但有四个高频人称/疑问代词一旦碰上主格助词 가，就会发生强制变形！第一个也是最常用的就是谦称 저：저 遇 가 时元音变成 ㅔ，写作 제가（제가 가요. 我去）。绝不能写成 저가（저가 在韩语里意思是“低价”！）。',
        diagram: [
          'matrix',
          '四大必背主格变形 vs 话题助词不变形',
          ['原代词', '贴主格 가（强制变形！）', '贴话题 는（原样不变）'],
          ['저（谦称我）', '제가（绝不写 저가）', '저는'],
          ['나（平称我）', '내가（绝不写 나가）', '나는'],
          ['平语“你”', '네가（口语常读 [니가]）', '너는'],
          ['누구（谁）', '누가（绝不写 누구가）', '누구는']
        ],
        audio: demoAudio('제가 가요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '问“谁做某事”：누구 + 가 强制缩成 누가！',
        display: '누가 봐요?',
        gloss: '谁在看？',
        body: '上一单元第 126 课留下的悬念今天揭晓！当 누구（谁）作宾语时照常贴 를（누구를 만나요? 见谁？）；但一旦 누구 作主语贴上 가，后面的 구 就自动缩掉，必须写成 누가（누가 봐요? 谁看？）。永远不要写成 누구가！记住顺口溜：“见谁 누구를，谁在做 누가”。',
        diagram: [
          'parts',
          '누구 的主宾形态对照',
          ['作主语（谁来/谁看）', '누구 + 가 → 누가', '누가 봐요?'],
          ['作宾语（见谁/找谁）', '누구 + 를 → 누구를', '누구를 만나요?'],
          ['作判断（是谁）', '누구 + 예요 → 누구예요?', '谁呀？']
        ],
        audio: demoAudio('누가 봐요?')
      },
      {
        stepNo: 3,
        kind: 'contrast',
        title: '平称“我”变 내가：用于亲密好友，礼貌场合换 제가',
        display: '내가 먹어요.',
        gloss: '我吃（亲近口吻/主格演示）。',
        body: '平称“我（나）”贴上主格 가 时同样不能写成 나가（나가 听起来像动词“出去”！），必须变形成 내가。日常和陌生人、同学、老师说话时用谦称 제가；只在和亲密同龄朋友或晚辈说话时才用 내가。注意贴话题助词 는 时完全不变形，老老实实写 저는、나는！',
        diagram: null,
        audio: demoAudio('내가 먹어요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '全网热议 FAQ：为什么韩剧里 네가 听起来像 [니가]？',
        display: '네가 읽어요.',
        gloss: '你读（平语主格演示；口语常读 [니가]）。',
        body: '平语“你”贴主格 가 变成 네가。但你在韩剧和韩综里几乎总听见韩国人念成 [니가]！原因超级好懂：现代首尔话里 ㅐ（내）和 ㅔ（네）的发音几乎合流了，如果照字面念，听话人根本分不清你说的是 내가（我）还是 네가（你）！所以口语里大家默契地把 네가 读成 [니가] 来拉开距离——但写字时一定要严守正字 네가，绝不能写成 니가！',
        diagram: null,
        audio: demoAudio('네가 읽어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 저/나/平语“你”贴 가 会变出 ㅔ/ㅐ，贴 는 却不变？',
          body: '从韩语历史看，中世韩语的主格助词原本是 이：저+이 融合成 제、나+이 融合成 내、平语“你”+이 融合成 네。后来现代韩语在开音节后又补了一层主格助词 가，于是留下了 제가 / 내가 / 네가 这组“双重主格”化石！因为 는 不是 이，所以 저는 / 나는 / 너는 完全不变形。',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'jeoga-nuguga-typo',
          title: '按普通无收音规则生造 저가 / 나가 / 누구가',
          body: '这四个代词贴主格 가 时强制变形为 제가 / 내가 / 네가 / 누가，绝不能直接把原形加 가 拼在一起。',
          counterExample: '저가 가요.（错）→ 제가 가요.（对）；누구가 봐요?（错）→ 누가 봐요?（对）。',
          backStep: 1
        },
        {
          id: 'niga-spell-trap',
          title: '按韩剧口语听感把 네가 错拼成 니가，或礼貌场合误用 내가/네가',
          body: '口语里为了区分 내가 和 네가 常把后者读作 [니가]，但规范正字永远写 네가；且对陌生人/老师/新同学一律用谦称 제가，绝不对别人直呼 네가。',
          counterExample: '니가 읽어요.（非规范口语拼写）→ 네가 읽어요.（规范正字，仅限平语对象）。',
          backStep: 4
        },
        {
          id: 'ga-vs-neun-mix',
          title: '把 제가 和 저는 搞混，写出 제는 或 저가',
          body: '贴话题助词 는 时原形不变（저는 / 나는 / 누구는），贴主格助词 가 时才变形（제가 / 내가 / 누가）。绝没有 제는！',
          counterExample: '제는 학생이에요.（错！）→ 저는 학생이에요.（对）；저가 가요.（错！）→ 제가 가요.（对）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '为什么不能写 제는？제 不是“我”的意思吗？',
        a: '제 只在两个地方出现：一是主格 제가，二是表示“我的”（저의 的缩略，如 제 이름 我的名字、제 취미 我的爱好）。在话题助词 는 前面永远是原形 저는，绝不能写成 제는！'
      },
      {
        q: '谁问“谁呀？”的时候，为什么说 누구예요? 而不是 누가예요?',
        a: '因为判断词 예요 不是主格助词 가！只有紧跟主格助词 가 时 누구 才缩成 누가；接判断词 예요、宾格 를 或话题 는 时全用原形 누구（누구예요? / 누구를 / 누구는）。'
      }
    ],
    l1Trap: '初学者学完“无收音贴 가”后最容易机械套出 저가 和 누구가；把 제가 / 내가 / 네가 / 누가 这四个打包背成固定块，永远不拆开硬拼！',
    compareJa: {
      text: '日语「私が」「誰が」只是原代词直接加「が」，代词本身不变形；韩语这四个代词遇主格 가 会强行换音节（제가 / 내가 / 네가 / 누가），且只有遇 가 才变，遇 는（저는 / 누구는）不变。',
      examples: [
        ['私が行きます。', '제가 가요.'],
        ['誰が見ますか。', '누가 봐요?']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'jeoga-nuguga-typo',
        prompt: '老师问“谁去？”，你想礼貌举手说“我去。”，哪一句正确？',
        audio: null,
        choices: [
          choice('제가 가요.', true, '完全正确！谦称 저 贴主格 가 必须变成 제가，礼貌又地道。', 1),
          choice('저가 가요.', false, '你把谦称直接拼上了主格助词，저가 意思会变成“低价”。谦称贴主格必须强制变形为 제가。回看第 1 步。', 1),
          choice('제는 가요.', false, '话题助词 는 前面绝不会把 저 变成 제。贴话题助词用 저는，贴主格助词才用 제가。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'jeoga-nuguga-typo',
        prompt: '下面哪一组关于“谁（누구）”的问句全部正确？',
        audio: null,
        choices: [
          choice('누가 봐요? / 누구를 만나요? / 누구예요?', true, '满分通关！作主语缩成 누가，作宾语和判断句保持原形 누구。', 2),
          choice('누구가 봐요? / 누구를 만나요? / 누구예요?', false, '你在主语问句里忘了把 누구+가 缩约。记住作主语贴 가 时必须写成 누가。回看第 2 步。', 2),
          choice('누가 봐요? / 누가를 만나요? / 누가예요?', false, '你把主格缩约形 누가 误用到了宾语和判断句里。只有主格才用 누가，其余一律回用原形 누구。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 4,
        trapId: 'niga-spell-trap',
        prompt: '在韩剧里经常听见平语对话把“你做某事”读作 [니가]，下面哪项说法准确？',
        audio: null,
        choices: [
          choice('为了与 내가 区分，口语常读 [니가]，但规范书写必须是 네가', true, '彻底懂透了！这是现代首尔话 ㅐ/ㅔ 合流后的口语辨音习惯，落笔严守 네가。', 4),
          choice('因为规范写法本身就是 니가，所以口语读 [니가]', false, '니가 是非规范口语写法，考试和正式书写都会判错。规范正字必须写 네가。回看第 4 步。', 4),
          choice('不管对老师还是朋友，都可以用 네가 礼貌称呼对方', false, '네가 是平语主格，对老师、陌生人或新同学使用极不礼貌。礼貌场合请改用姓名称呼或头衔。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'jeoga-nuguga-typo',
      prompt: '大家问今天谁来做饭，你主动礼貌认领：“我来做饭。”（谦称主格 + 空格 + 做饭，用日常礼貌体加半角句号）',
      accepted: ['제가 요리해요.'],
      acceptableNotes: '谦称“我”遇主格强制变形为 제가，空一格接“做饭”的礼貌体与句号。',
      hint: '记住谦称“我”贴主格助词时的强制变形，再接 하다 动词礼貌体。',
      modelWhy: '主动认领主语焦点用谦称主格 제가，하다 动词变 해요 并加句号。',
      rubric: ['准确写出谦称主格缩约 제가，不误作 저가。', '动词变形、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'jeoga-nuguga-typo',
        prompt: '延时回忆：用日常礼貌体提问：“谁来？”（主格“谁”+ 空格 + 来，句末加半角问号）',
        accepted: ['누가 와요?'],
        acceptableNotes: '疑问代词作主语强制缩约成 누가，空一格接“来”的缩约礼貌体与半角问号。',
        hint: '问“谁来”时，“谁”作主语要缩约成两格，再把“来”变成 ㅗ 缩约礼貌体。',
        modelWhy: '누구 遇主格 가 强制缩为 누가，오다 变 와요 加半角问号。',
        rubric: ['准确缩约成 누가，不写 누구가。', '动词缩约与半角问号无误。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ga-vs-neun-mix',
        prompt: '间隔复测：回答“谁开窗户？”，用完整日常礼貌句写出：“我来开窗户。”（谦称主格 + 窗户 + 宾语助词 + 打开）',
        accepted: ['제가 창문을 열어요.'],
        acceptableNotes: '谦称主格空一格接带闭音节宾格的“窗户”，再接“打开”的礼貌体（遇元音保留 ㄹ）。',
        hint: '主语锁定用谦称主格缩约形，“窗户”末格有收音，“打开”在 해요체 里保留 ㄹ。',
        modelWhy: '主语焦点用 제가，有收音宾语贴 을，ㄹ 动词接阴性礼貌尾保留 ㄹ。',
        rubric: ['主格缩约形与宾格助词均准确。', '动词保留 ㄹ、空格与句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'jeoga-nuguga-typo',
        prompt: '远期保持：用日常礼貌体提问：“谁打电话？”（主格“谁”+ 空格 + 打电话，句末加半角问号）',
        accepted: ['누가 전화해요?'],
        acceptableNotes: '“谁”作主语缩约成 누가，“打电话”为 하다 动词变 해요。',
        hint: '主语“谁”用缩约形，动词“打电话”以 하다 结尾。',
        modelWhy: '疑问主格用 누가，하다 动词变 해요 并加半角问号。',
        rubric: ['缩约主格无误。', '动词变形与半角问号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ga-vs-neun-mix',
        prompt: '错后变式：回答“谁喝咖啡？”，用日常礼貌体写出：“我喝咖啡。”（谦称主格 + 咖啡 + 宾语助词 + 喝）',
        accepted: ['제가 커피를 마셔요.'],
        acceptableNotes: '谦称主格配无收音宾格与 ㅣ 缩约动词礼貌体。',
        hint: '主语用谦称主格缩约，“喝”的末格 ㅣ 遇 -어요 要缩约成 ㅕ。',
        modelWhy: '锁定主语用 제가，无收音宾语贴 를，마시다 缩约成 마셔요。',
        rubric: ['主格缩约与宾格助词正确。', '动词缩约与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'jeoga-nuguga-typo',
        prompt: '错后变式：用日常礼貌体提问：“谁做面包？”（主格“谁”+ 面包 + 宾语助词 + 制作，句末加半角问号）',
        accepted: ['누가 빵을 만들어요?'],
        acceptableNotes: '主格“谁”缩约，“面包”有收音贴 을，“制作”在 해요체 里保留 ㄹ。',
        hint: '主语“谁”缩约，宾语“面包”有收音，“制作”遇 -어요 不脱 ㄹ。',
        modelWhy: '疑问主格用 누가，闭音节宾语贴 을，만들다 变 만들어요 加问号。',
        rubric: ['主格缩约与宾格准确。', '动词保留 ㄹ、空格与半角问号无误。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：제가/누가 主格缩约辨识', '听力：问答人物锁定（누가 ~? → 제가 ~）']
    }
  },

  // Lesson 134: l1-topic-vs-subject-core — 은/는 vs 이/가 四大核心判别法
  {
    lessonNo: 134,
    lessonId: 'l1-topic-vs-subject-core',
    stage: 'topik1-1',
    unitId: 'u1-04',
    edition: 1,
    title: '은/는 vs 이/가 四大核心判别法',
    focus: '问句焦点、新旧信息、客观现象 vs 对比、固定搭配四维判别矩阵，彻底破除助词焦虑',
    goal: '用四条清晰可操作的判断抓手分清什么时候优先用 이/가、什么时候用 은/는，并明白许多日常句两者皆通、只是潜台词焦点不同。',
    prerequisites: ['l1-itta-eopta-exist', 'l1-topic-eun-neun', 'l1-pronoun-ga-contraction'],
    register: ['해요체'],
    vocabNew: [
      { ko: '비', pos: '名词', zh: '雨', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '눈', pos: '名词', zh: '雪；眼睛', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '여기', pos: '代词', zh: '这里', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's19-what-where' },
      { ko: '영화', pos: '名词', zh: '电影', role: 'productive', hanja: '映畫', reading: null, ruleRef: null },
      { ko: '재미있다', pos: '形容词', zh: '有趣、好玩、好看', role: 'productive', hanja: null, reading: '[재미읻따]', ruleRef: '标准发音法第 9、23 条' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '判别法 1（问句焦点法）：问“谁做”答 이/가，问“他怎样”答 은/는',
        display: '누가 커피를 마셔요?',
        gloss: '是谁在喝咖啡？',
        body: '全网韩语自学者最头疼的问题就是：은/는 和 이/가 到底怎么选？别背抽象哲学定义，先拿第一把万能钥匙——看焦点落点！① 问句焦点在主语本身（누가 커피를 마셔요? 谁喝咖啡？），聚光灯照在“谁”身上 → 答句必用 이/가 / 제가（제가 마셔요. 是我喝）；② 问句焦点在主语后面的说明（朴瑞俊做什么？），聚光灯照在后面 → 答句用 은/는（저는 커피를 마셔요. 我嘛，在喝咖啡）。',
        diagram: [
          'matrix',
          '은/는 vs 이/가 四大核心判别矩阵',
          ['判别维度', '优先用 이/가（聚光灯打在前面）', '优先用 은/는（聚光灯打在后面/对比）'],
          ['1. 问句焦点', '回答“谁/什么？”→ 제가 마셔요.', '回答“某人怎样？”→ 저는 학생이에요.'],
          ['2. 新旧信息', '首次出场新角色 → 강아지가 있어요.', '下句承接旧角色 → 강아지는 예뻐요.'],
          ['3. 现象 vs 对比', '客观播报眼前现象 → 눈이 와요.', '带对比潜台词 → 눈은 와요.（雪下着但…）'],
          ['4. 固定搭配', 'N이/가 아니다 / 있다 / 없다 / 되다', '大话题 + 小主语（下一课详学）']
        ],
        audio: demoAudio('누가 커피를 마셔요?')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '判别法 2（新旧信息法）：故事/画面里第一次出场，用 이/가',
        display: '여기에 강아지가 있어요.',
        gloss: '这里有一只小狗。',
        body: '想象你在讲一个画面：听话人还不知道这里有只小狗。当新角色第一次登场时，用 이/가 把它推到台前：여기에 강아지가 있어요.（这里有只小狗！）。就像讲故事刚开口介绍一个新人物，此时绝不用 강아지는。',
        diagram: null,
        audio: demoAudio('여기에 강아지가 있어요.')
      },
      {
        stepNo: 3,
        kind: 'contrast',
        title: '紧接着再聊刚才那只小狗：它变成已知旧信息，立刻换 은/는！',
        display: '강아지는 예뻐요.',
        gloss: '那只小狗很漂亮。',
        body: '上一句小狗已经出场了，双方都知道你在说哪只小狗。接下来展开描述它的外貌或性格时，把它标成已知话题 은/는：강아지는 예뻐요.（那只小狗很漂亮）。合起来读两句——여기에 강아지가 있어요. 강아지는 예뻐요.——是不是瞬间像母语者讲故事一样丝滑？',
        diagram: null,
        audio: demoAudio('강아지는 예뻐요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '判别法 3 & 4 + 解除焦虑：播报自然现象用 이/가，很多句子其实两可！',
        display: '눈이 와요.',
        gloss: '下雪了。',
        body: '推开窗看见下雪，客观播报眼前发生的自然现象一律用 이/가：눈이 와요.（下雪了，字面“雪来了”）。那什么时候会说 눈은 와요.？只有带对比潜台词时（比如“雪倒是下了，但风不大”）。最后给你一颗定心丸：真实聊天里很多句子用 은/는 和 이/가 在语法上都对，只是重点和言外之意不同——不必因怕选错而不敢开口！',
        diagram: null,
        audio: demoAudio('눈이 와요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '同一句话换助词，潜台词到底怎么变？',
          body: '对比两句都完全正确的韩语：① 사과는 맛있어요.（“苹果倒是挺好吃，但别的菜可不一定！”）；② 사과가 맛있어요.（客观赞叹：“这苹果真好吃啊！”）。听懂这一层言外之意，你的韩语语感立刻领先大多数初级学习者。',
          backStep: 4
        }
      ],
      traps: [
        {
          id: 'weather-topic-trap',
          title: '客观播报下雨/下雪等自然现象时误用 은/는',
          body: '单纯陈述刚看到的自然现象或突发事件（下雨、下雪、朋友来了），聚光灯在整件事本身，用 이/가 最自然；用 은/는 会强行生出“跟别的东西对比”的潜台词。',
          counterExample: '推窗说“下雪了”：눈이 와요.（自然客观） vs 눈은 와요.（雪倒是下了，暗示还有转折）。',
          backStep: 4
        },
        {
          id: 'focus-answer-trap',
          title: '回答“谁（누가）……？”时错用 저는 而不是 제가',
          body: '对方用 누가 锁定主语发问时，答句必须用 이/가 阵营（제가 / 친구가）把人选钉死；回 저는 反而答非所问，像在转移话题。',
          counterExample: '问 누가 가요? → 答 제가 가요.（对） / 저는 가요.（答非所问，变成“至于我呢，我是去的”）。',
          backStep: 1
        },
        {
          id: 'old-new-info-swap',
          title: '首次引入新角色用 은/는，或固定句型 아니다/있다 丢掉 이/가',
          body: '新出场事物与 아니다 / 있다 / 없다 等固定谓语优先配 이/가；上文刚提过的旧角色在下句展开描述时换用 은/는。',
          counterExample: '여기에 강아지가 있어요. 강아지는 예뻐요.（先 가 后 는，篇章衔接自然）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '韩语里的“下雨/下雪”为什么用动词 오다（来）？',
        a: '这是韩语非常形象的固有表达：雨雪从天上降下来，韩语就说“雨来了 / 雪来了”（配主格助词 이/가 + 와요），千万不要直译成“下（내리다）”以外的生造词。'
      },
      {
        q: '如果我实在拿不准某句话该用 은/는 还是 이/가，会让人听不懂吗？',
        a: '几乎不会听不懂！哪怕选得略微不够地道，对方依然完全明白字面意思。先牢记今天这四条最清晰的高频场景（问谁答 이/가、天气现象 이/가、先 이/가 后 은/는、对比用 은/는），剩下的在大量听读中会越来越自然。'
      }
    ],
    l1Trap: '很多学习者把 은/는 和 이/가 死记成非黑即白的“语法对错题”而陷入焦虑；其实它们首先是“信息焦点与对比工具”：问谁/报现象/新登场用 이/가，承接旧信息/做对比用 은/는。',
    compareJa: {
      text: '这套四维判别法几乎 100% 适用于日语「は vs が」！（「誰が行きますか→私が行きます」「雪が降ります」「子犬がいます。子犬はかわいいです」）。懂日语的学习者在这里能获得巨大的正迁移红利。',
      examples: [
        ['雪が降ります。', '눈이 와요.'],
        ['ここに子犬がいます。子犬はかわいいです。', '여기에 강아지가 있어요. 강아지는 예뻐요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'focus-answer-trap',
        prompt: '组长问「누가 청소해요?（谁来打扫？）」，你想准确回答“我来打扫。”，选哪一句？',
        audio: null,
        choices: [
          choice('제가 청소해요.', true, '精准接球！问句用 누가 锁定主语，答句用主格 제가 才扣住焦点。', 1),
          choice('저는 청소해요.', false, '用 저는 会把焦点移到“至于我嘛，我是打扫的”，没正面锁定谁负责。回答 누가 提问请用主格 제가。回看第 1 步。', 1),
          choice('저가 청소해요.', false, '焦点方向想对了，但谦称 저 贴主格必须强制变形。把 저가 改成 제가。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'old-new-info-swap',
        prompt: '两句连着介绍一只刚看到的小狗：“这里有一只小狗。那只小狗很漂亮。” 哪一种助词衔接最地道？',
        audio: null,
        choices: [
          choice('여기에 강아지가 있어요. 강아지는 예뻐요.', true, '标准叙事衔接！首次登场用 가 引入，下句承接已知对象换 는 评价。', 2),
          choice('여기에 강아지는 있어요. 강아지가 예뻐요.', false, '你把新旧信息顺序用反了。首次引入新角色用 이/가，下句承接再换 은/는。回看第 2 步。', 2),
          choice('여기에 강아지를 있어요. 강아지는 예뻐요.', false, '第一句给存在词 있다 错贴了宾格助词。存在物前面永远用主格助词。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 4,
        trapId: 'weather-topic-trap',
        prompt: '对比「눈이 와요.」和「눈은 와요.」，哪项语感解读最准确？',
        audio: null,
        choices: [
          choice('눈이 와요. 客观播报下雪；눈은 와요. 带有“雪倒是下了，但……”的对比潜台词', true, '完全通透！掌握这层焦点与潜台词差异，你就真正跨过了初级助词分水岭。', 4),
          choice('눈은 와요. 语法完全错误，绝对不能这样说', false, '在带对比语气的语境下 눈은 와요. 完全成立，只是不是客观播报天气的首选。记住两者差在焦点与潜台词。回看第 4 步。', 4),
          choice('两句意思和语气 100% 相同，可以随便互换', false, '虽然语法上都有成立的语境，但换助词会明显改变焦点与言外之意。客观播报现象首选 이/가。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 4,
      trapId: 'weather-topic-trap',
      prompt: '你推开窗看见外面正落雨，客观向同屋播报眼前现象：“今天下雨了。”（今天 + 空格 + 雨 + 主格助词 + 来，日常礼貌体加半角句号）',
      accepted: ['오늘 비가 와요.'],
      acceptableNotes: '时间词“今天”不加助词，客观播报自然现象用主格助词，“雨”无收音贴 가，“来”用缩约礼貌体。',
      hint: '先写“今天”空一格，客观播报自然现象选主格助词，韩语“下雨”字面是“雨来了”。',
      modelWhy: '时间词前置后，客观自然现象用主格助词 이/가，无收音名词配 가 加缩约礼貌动词。',
      rubric: ['时间词后空格规范，客观现象准确使用主格助词 가。', '动词缩约与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'focus-answer-trap',
        prompt: '延时回忆：朋友问“谁来呀？”，你锁定人选回答：“朋友来。”（朋友 + 合适助词 + 来）',
        accepted: ['친구가 와요.'],
        acceptableNotes: '回答 누가 锁定主语用主格助词，“朋友”无收音贴 가。',
        hint: '对方问“谁来”，聚光灯照在主语人选上，应贴主格助词。',
        modelWhy: '回答主语焦点问句用主格助词，无收音名词配 가。',
        rubric: ['主语焦点选对主格助词 가。', '动词缩约、空格与句号正确。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'old-new-info-swap',
        prompt: '间隔复测：上句刚提到这里有一只小狗，现在承接这个已知对象继续评价：“那只小狗很小。”（小狗 + 话题助词 + 小）',
        accepted: ['강아지는 작아요.'],
        acceptableNotes: '承接上文已出场对象用话题助词，“小狗”无收音贴 는，“小”用阳性礼貌体。',
        hint: '小狗已在前一句登场，成为已知旧信息，这里换话题助词再接形容词“小”。',
        modelWhy: '承接旧信息用话题助词 는，阳性有收音形容词直接接 -아요。',
        rubric: ['承接旧信息准确选用话题助词 는。', '形容词礼貌体与句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'focus-answer-trap',
        prompt: '远期保持：团队问“谁来准备？（누가 준비해요?）”，你礼貌锁定自己回答：“我来准备。”（谦称主格 + 准备，日常礼貌体）',
        accepted: ['제가 준비해요.'],
        acceptableNotes: '回答 누가 锁定主语用谦称主格 제가，“准备”为 하다 动词变 해요。',
        hint: '回答“谁来准备”需锁定主语人选，用谦称主格缩约形。',
        modelWhy: '主语焦点问句答 제가，하다 动词变 해요 并加句号。',
        rubric: ['选用 제가 而非 저는。', '动词变形、空格与句号无误。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'weather-topic-trap',
        prompt: '错后变式：你想表达带对比潜台词的语气：“（今天虽然很忙，但）天气倒是很好。”（天气 + 话题助词 + 好）',
        accepted: ['날씨는 좋아요.'],
        acceptableNotes: '突出对比潜台词用话题助词，“天气”无收音贴 는，“好”保留 ㅎ 拼写。',
        hint: '要传达“天气倒是好，别的未必”的对比语气，给“天气”贴哪一类助词？',
        modelWhy: '对比潜台词用话题助词 는，좋다 变 좋아요 保留原收音 ㅎ。',
        rubric: ['对比语气准确选用话题助词 는。', '形容词原拼写与句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'focus-answer-trap',
        prompt: '错后变式：朋友问“什么有趣？（뭐가 재미있어요?）”，你直接锁定回答：“电影有趣。”（电影 + 主格助词 + 有趣）',
        accepted: ['영화가 재미있어요.'],
        acceptableNotes: '回答主语焦点问句用主格助词，“电影”无收音贴 가，“有趣”变日常礼貌体。',
        hint: '聚光灯照在“什么有趣”的主语上，“电影”末格无收音。',
        modelWhy: '锁定主语用主格助词 가，재미있다 接阴性礼貌尾变 재미있어요。',
        rubric: ['主语焦点选对主格 가。', '形容词拼写、空格与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：语境中辨析 은/는 与 이/가', '阅读：短对话问答焦点与篇章指代']
    }
  },

  // Lesson 135: l1-double-subject — 韩语特色句型：“至于 A，它的 B 怎么样”
  {
    lessonNo: 135,
    lessonId: 'l1-double-subject',
    stage: 'topik1-1',
    unitId: 'u1-04',
    edition: 1,
    title: '“至于 A，它的 B 怎么样”：大话题 + 小主语',
    focus: '韩语标志性双主语结构「N1은/는 + N2이/가 + 形容词/있다·없다」，告别满屏中式“的（의）”',
    goal: '用「N1은/는 N2이/가 ~」自然介绍自己、家乡、语言和事物特征，不再逐字照搬中文“我的时间没有 / 韩国语的发音”。',
    prerequisites: ['l1-itta-eopta-exist', 'l1-topic-vs-subject-core'],
    register: ['해요체'],
    vocabNew: [
      { ko: '키', pos: '名词', zh: '身高、个子', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '발음', pos: '名词', zh: '发音', role: 'productive', hanja: '發音', reading: '[바름]', ruleRef: '标准发音法第 13 条（连读）' },
      { ko: '중요하다', pos: '形容词', zh: '重要', role: 'productive', hanja: '重要하다', reading: null, ruleRef: null },
      { ko: '바다', pos: '名词', zh: '大海、海边', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '코끼리', pos: '名词', zh: '大象', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '코', pos: '名词', zh: '鼻子', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '길다', pos: '形容词', zh: '长', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '음식', pos: '名词', zh: '食物、饮食', role: 'productive', hanja: '飮食', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '两层嵌套：先用 은/는 框出大主题，再用 이/가 挑出具体特征',
        display: '친구는 키가 커요.',
        gloss: '朋友个子高（至于朋友，身高很大）。',
        body: '中文里我们习惯说“朋友的个子高”、“我的时间没有”，恨不得每句都加一个“的”。但在地道韩语里，最经典、最优雅的句型是把 은/는 和 이/가 联手用在同一句话里：先用 N1은/는 圈出大主角（친구는 至于朋友），再用 N2이/가 精准指出它的某个部位或属性（키가 身高），最后接形容词或 있다/없다（커요 高）！',
        diagram: [
          'flow',
          '大话题 + 小主语三段式骨架',
          ['大话题（N1은/는）', '친구는', '先划定要谈的大范围'],
          ['小主语（N2이/가）', '키가', '聚焦它的某个属性/部位/拥有物'],
          ['状态评价（谓词）', '커요.', '形容词或 있다 / 없다 收尾']
        ],
        audio: demoAudio('친구는 키가 커요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '介绍国家、城市或语言特征，这个句型百试百灵！',
        display: '한국은 음식이 맛있어요.',
        gloss: '韩国的食物很好吃。',
        body: '想向别人介绍一座城市、一个国家或一门外语，只要套进这个公式立刻地道翻倍：한국은 음식이 맛있어요.（韩国食物很好吃）——大话题是 한국은，具体拿出来夸的小主语是 음식이，评价是 맛있어요.。完全不用生硬地写 한국의 음식이！',
        diagram: [
          'matrix',
          '大话题 + 小主语高频生活套用',
          ['介绍外貌', '친구는 키가 커요.', '朋友个子高'],
          ['介绍国家', '한국은 음식이 맛있어요.', '韩国食物好吃'],
          ['介绍拥有', '저는 친구가 많아요.', '我朋友很多'],
          ['介绍城市', '서울은 가게가 많아요.', '首尔商店很多']
        ],
        audio: demoAudio('한국은 음식이 맛있어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '说“我有/我没有/我很多”：N1은/는 + 拥有物 이/가 + 있어요/없어요/많아요',
        display: '저는 친구가 많아요.',
        gloss: '我朋友很多。',
        body: '第 120 课我们学会了单独说 시간이 있어요.（有时间）。今天加上大话题主语，完整句就诞生了：저는 친구가 많아요.（我朋友多）、저는 시간이 있어요.（我有时间）。记住顺序：谁拥有 → 贴 은/는，拥有什么 → 贴 이/가！千万别把拥有物贴成 을/를。',
        diagram: null,
        audio: demoAudio('저는 친구가 많아요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '顺手复习规则 ㄹ 形容词：길다（长）遇 -어요 保留 ㄹ！',
        display: '서울은 가게가 많아요.',
        gloss: '首尔商店很多。',
        body: '本课词汇表里有一个超好用的形容词 길다（长，词干 길-）。还记得上一单元的铁律吗？ㄹ 只怕 ㄴ/ㅂ/ㅅ，遇上元音开头的 해요체（-어요）时 ㄹ 稳稳留着不脱落，所以 길다 变礼貌体写作 길어요.（读作 [기러요]）！用它就能造出全韩语界最有名的双主语例句“大象鼻子长”。',
        diagram: null,
        audio: demoAudio('서울은 가게가 많아요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '韩语为什么不喜欢像中文那样到处写“的（의）”？',
          body: '在韩语口语里，过多使用领格助词 의（如 나의 시간이 없어요、한국의 음식이 맛있어요）会显得像翻译腔或生硬书面语。把大范围抬升成大话题 은/는，把从属属性设为小主语 이/가，既轻盈流畅又重点突出。',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'double-subject-order',
          title: '把大话题和小主语的助词都写成 이/가，或把拥有物误贴 을/를',
          body: '大范围主角贴 은/는，具体属性或拥有物贴 이/가；切记存在词和形容词前面绝不贴宾格 을/를。',
          counterExample: '저는 친구를 많아요.（错）→ 저는 친구가 많아요.（对）。',
          backStep: 3
        },
        {
          id: 'overuse-ui-trap',
          title: '照搬中文逐字翻出“的（의）”导致翻译腔',
          body: '描述某人某地的特征、拥有或身高时，优先用「N1은/는 N2이/가 ~」，不必强塞 의。',
          counterExample: '한국의 음식이 맛있어요.（偏翻译腔）→ 한국은 음식이 맛있어요.（地道自然）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '“个子高”为什么用 크다（大）而不用 높다（高）？',
        a: '这是韩语固定搭配！说人的身高（키）永远用 키가 크다（高）/ 키가 작다（矮），绝不说 키가 높다（높다 用于山、楼房、价格或水平高）。'
      },
      {
        q: '많아요 里的 ㄶ 怎么读？',
        a: '词干 많- 的 ㅎ 遇到元音 아 脱落，ㄴ 滑过去连读成 [마나요]（专题 R09），但书写永远保留双收音 ㄶ：많아요.。'
      }
    ],
    l1Trap: '中文“我的朋友多 / 韩国的食物好吃 / 他的个子高”离不开“的”字；学韩语请直接切换到「大话题 은/는 + 小主语 이/가 + 形容词/存在词」的原生思维，既短又地道！',
    compareJa: {
      text: '日语和韩语在这里是亲兄弟！著名的「友達は背が高いです（친구는 키가 커요）」「韓国は食べ物が美味しいです（한국은 음식이 맛있어요）」结构、词序与助词分工一模一样。',
      examples: [
        ['友達は背が高いです。', '친구는 키가 커요.'],
        ['韓国は食べ物が美味しいです。', '한국은 음식이 맛있어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 3,
        trapId: 'double-subject-order',
        prompt: '想地道说出“我朋友很多”，哪一句的助词搭配完全正确？',
        audio: null,
        choices: [
          choice('저는 친구가 많아요.', true, '非常地道！大话题“我”贴 는，小主语“朋友”贴 가，再接形容词 많아요.。', 3),
          choice('저는 친구를 많아요.', false, '你给形容词 많아요 前面的名词错贴了宾格助词。描述数量和特征时小主语必须贴主格 이/가。回看第 3 步。', 3),
          choice('제가 친구는 많아요.', false, '把大话题和小主语的助词正好贴反了。大范围人物先贴 은/는，具体属性再贴 이/가。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 1,
        trapId: 'overuse-ui-trap',
        prompt: '在韩语里表达“朋友个子高”，哪一项符合地道搭配习惯？',
        audio: null,
        choices: [
          choice('친구는 키가 커요.', true, '太地道了！既用了大话题+小主语句型，又选对了身高专属搭配 키가 크다。', 1),
          choice('친구는 키가 크어요.', false, '句型对了，但忘了 크다 的 ㅡ 脱落规则。单音节 ㅡ 词干遇 -어요 要脱 ㅡ 变成 커요。回看第 1 步。', 1),
          choice('친구는 키를 커요.', false, '크다 是形容词，前面不能贴宾格助词 를。把小主语助词换成无收音主格 가。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'double-subject-order',
        prompt: '把形容词「길다（长）」变成日常礼貌体 해요체，哪一项正确？',
        audio: null,
        choices: [
          choice('길어요.', true, '稳稳拿捏！길- 遇元音开头的 -어요 时 ㄹ 不脱落，非 ㅏ/ㅗ 配 -어요。', 4),
          choice('기어요.', false, '你误把 ㄹ 脱落用在了 해요체 上。记住 ㄹ 只怕 ㄴ/ㅂ/ㅅ，遇元音 -어요 稳稳保留。回看第 4 步。', 4),
          choice('길아요.', false, '词干元音 ㅣ 不属于 ㅏ/ㅗ 阵营，不能配 -아요。非 ㅏ/ㅗ 词干请配 -어요。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 3,
      trapId: 'double-subject-order',
      prompt: '用大话题 + 小主语句型写出：“我没有时间。”（谦称我 + 话题助词 + 时间 + 主格助词 + 没有，加半角句号）',
      accepted: ['저는 시간이 없어요.'],
      acceptableNotes: '大话题“我”贴 는，小主语“时间”有收音贴 이，句末接双收音反义存在词。',
      hint: '套用「大话题 은/는 + 小主语 이/가 + 없어요.」，绝不给“时间”贴宾格助词。',
      modelWhy: '大话题用 저는，存在拥有物时间贴闭音节主格，句末接 없어요。',
      rubric: ['大话题与小主语助词准确。', '双收音拼写、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'overuse-ui-trap',
        prompt: '延时回忆：介绍一座海滨城市，用大话题 + 小主语句型写出：“釜山大海很漂亮。”（釜山 + 话题助词 + 大海 + 主格助词 + 漂亮）',
        accepted: ['부산은 바다가 예뻐요.'],
        acceptableNotes: '“釜山”有收音贴 은，“大海”无收音贴 가，“漂亮”完成 ㅡ 脱落配 -어요。',
        hint: '先分别看“釜山”和“大海”的末格收音，再复盘“漂亮”的 ㅡ 脱落规则。',
        modelWhy: '城市大话题贴 은，景观小主语贴 가，多音节 ㅡ 形容词前格非 ㅏ/ㅗ 变 예뻐요。',
        rubric: ['两处助词收音匹配准确。', '形容词 ㅡ 脱落拼写与句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'double-subject-order',
        prompt: '间隔复测：用大话题 + 小主语句型自我描述：“我个子高。”（谦称我 + 话题助词 + 身高 + 主格助词 + 大/高）',
        accepted: ['저는 키가 커요.'],
        acceptableNotes: '谦称话题接无收音小主语“身高”，形容词用 크다 的 ㅡ 脱落礼貌体。',
        hint: '韩语表达个子高用“身高 + 大”，记得单音节 ㅡ 脱落。',
        modelWhy: '大话题 저는 配小主语 키가，크다 脱 ㅡ 变 커요 并加句号。',
        rubric: ['助词与固定搭配无误。', '动词/形容词变形与句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'overuse-ui-trap',
        prompt: '远期保持：用大话题 + 小主语句型写出：“韩语发音很重要。”（韩语 + 话题助词 + 发音 + 主格助词 + 重要）',
        accepted: ['한국어는 발음이 중요해요.'],
        acceptableNotes: '“韩语”无收音贴 는，“发音”有收音贴 이，“重要”为 하다 形容词变 해요。',
        hint: '不必加“很”，直接套用大话题 + 小主语 + 하다 形容词礼貌体。',
        modelWhy: '语言大话题贴 는，属性小主语贴 이，하다 形容词变 해요。',
        rubric: ['两处助词与收音匹配正确。', '形容词变形、空格与句号无误。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'double-subject-order',
        prompt: '错后变式：用大话题 + 小主语句型写出经典名句：“大象鼻子长。”（大象 + 话题助词 + 鼻子 + 主格助词 + 长）',
        accepted: ['코끼리는 코가 길어요.'],
        acceptableNotes: '“大象”和“鼻子”均无收音，分别贴 는 与 가；“长”在 해요체 中保留 ㄹ。',
        hint: '两个名词末格都没有收音，形容词“长”遇 -어요 不脱 ㄹ。',
        modelWhy: '大话题贴 는，身体部位小主语贴 가，ㄹ 形容词接阴性礼貌尾保留 ㄹ。',
        rubric: ['助词配对与 ㄹ 保留拼写准确。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'overuse-ui-trap',
        prompt: '错后变式：用大话题 + 小主语句型写出：“首尔人多。”（首尔 + 话题助词 + 人 + 主格助词 + 多）',
        accepted: ['서울은 사람이 많아요.'],
        acceptableNotes: '“首尔”和“人”末格均有收音，分别贴 은 与 이；“多”保留双收音 ㄶ。',
        hint: '两个名词都有收音，“多”保留双收音原字形接阳性礼貌尾。',
        modelWhy: '城市大话题贴 은，小主语贴 이，双收音阳性形容词直接接 -아요。',
        rubric: ['两处闭音节助词无误。', '双收音拼写与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：N1은/는 N2이/가 双主语句型构建', '写作：人物与城市特征描写']
    }
  },

  // Lesson 136: l1-topic-contrast-object — 은/는 也能盖掉宾语 을/를 表对比
  {
    lessonNo: 136,
    lessonId: 'l1-topic-contrast-object',
    stage: 'topik1-1',
    unitId: 'u1-04',
    edition: 1,
    title: '은/는 盖掉宾语与叠在 에/에서 后',
    focus: '首次分清格助词 vs 补助词：은/는 替换 이/가/을/를，但叠加在 에/에서 后面（에는 / 에서는）',
    goal: '听懂并写出“面包我吃（别的未必）”这种宾语对比句，并牢记 에는 / 에서는 的叠加规律，绝不生造 을은 或 를는。',
    prerequisites: ['s28-first-verbs', 'l1-topic-vs-subject-core'],
    register: ['해요체'],
    vocabNew: [
      { ko: '도서관', pos: '名词', zh: '图书馆', role: 'productive', hanja: '圖書館', reading: null, ruleRef: null },
      { ko: '학교', pos: '名词', zh: '学校', role: 'productive', hanja: '學校', reading: '[학꾜]', ruleRef: '标准发音法第 23 条（紧音化）', reviewOf: 's31-tensify-nasal' },
      { ko: '카페', pos: '名词', zh: '咖啡馆', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '우유', pos: '名词', zh: '牛奶', role: 'productive', hanja: '牛乳', reading: null, ruleRef: null },
      { ko: '물', pos: '名词', zh: '水', role: 'receptive', hanja: null, reading: null, ruleRef: null },
      { ko: '아침', pos: '名词', zh: '早晨、早饭', role: 'receptive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '补助词替换宾格：把 사과를 换成 사과는，立刻多出对比语气！',
        display: '사과는 먹어요.',
        gloss: '苹果我吃（但别的水果未必吃）。',
        body: '看到 사과는 먹어요.，可别吓一跳以为“苹果在吃东西”！这里苹果依然是“被吃的对象（宾语）”，只是说话人想强调对比——“苹果我是吃的（但梨不吃）”，于是用话题助词 는 直接把原来的宾格 를 顶替掉了！切记：绝不能两个都留着写成 사과를는！',
        diagram: [
          'matrix',
          '格助词 vs 补助词 은/는 的两种合体规矩',
          ['原助词类型', '遇上补助词 은/는', '正确范例（对比错误）'],
          ['主格 이/가 · 宾格 을/를', '直接替换！绝不叠加', '사과는 먹어요.（绝不写 사과를는）'],
          ['空间助词 에 / 에서', '叠在后面！组成 에는 / 에서는', '집에는 가방이 있어요. / 카페에서는 공부해요.']
        ],
        audio: demoAudio('사과는 먹어요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '遇到空间助词 에 时：不替换，直接叠成 에는！',
        display: '집에는 가방이 있어요.',
        gloss: '在家里倒是有书包（言外之意：带在身上的没有）。',
        body: '为什么遇上 이/가/을/를 要直接替换，遇上地点助词 에 却要保留呢？很简单：如果把 집에 里的 에 删掉只剩 집은，就分不清“房子”是主语还是“在家里”这个地点了！因此补助词 는 直接叠在 에 的后面，因为 에 没收音，固定组成 에는：집에는 가방이 있어요.（在家里倒是有书包）。',
        diagram: null,
        audio: demoAudio('집에는 가방이 있어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '遇到动作场所助词 에서 时：同样叠成 에서는！',
        display: '카페에서는 공부해요.',
        gloss: '在咖啡馆里就学习（在家里反而休息）。',
        body: '下一单元我们会系统学习表示动作发生场所的 에서（在某处做某事）。今天先顺手记住它和补助词合体的铁律：에서 末格 서 没有收音，同样直接叠上 는 变成 에서는！比如 카페에서는 공부해요.（在咖啡馆里嘛，我是学习的），对比出不同场所的不同习惯。',
        diagram: null,
        audio: demoAudio('카페에서는 공부해요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '总结首条助词大分类：格助词标“位置角色”，补助词加“语气色彩”',
        display: '차는 마셔요.',
        gloss: '茶我喝（但咖啡不喝）。',
        body: '恭喜你今天解锁韩语助词底层地图！助词分两大类：① 格助词（이/가、을/를、에、에서）负责交代“谁主、谁宾、在哪”；② 补助词（今天的 은/는，以及后面会学的 도“也”、만“只”）负责给词加上“对比、也、只”的语气色彩。补助词总是顶替掉 이/가/을/를，但会乖乖排在 에/에서 的后面！',
        diagram: [
          'parts',
          '以后学到 도（也）/ 만（只）完全复用这套规矩',
          ['顶替主格 / 宾格', '차는 마셔요.', '将来：차도 마셔요.（茶也喝）'],
          ['叠在 에 / 에서 后面', '집에는 / 카페에서는', '将来：집에도 / 카페에서도']
        ],
        audio: demoAudio('차는 마셔요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '既然宾语也能贴 은/는，怎么分辨 사과는 먹어요. 里苹果不是主语？',
          body: '靠常识语义与上下文！苹果不会主动吃饭，所以听话人一瞬间就知道这里是省略了主语“我”、把宾语“苹果”提出来做对比（“至于苹果，我是吃的”）。在韩语真实对话里，这种宾语对比句每天都会听见几十次！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'double-object-topic',
          title: '把宾格和话题助词硬叠在一起，写出 빵을은 或 커피를는',
          body: '이/가 和 을/를 遇到 은/는 时必须退位被直接替换，绝对不能把两个助词并排粘在一起！',
          counterExample: '사과를는 먹어요.（错！）→ 사과는 먹어요.（对）。',
          backStep: 1
        },
        {
          id: 'drop-e-eseo-trap',
          title: '给地点加对比时把 에 / 에서 删掉，或错写成 에은 / 에서은',
          body: '地点助词 에 和 에서 必须保留再叠上 는；因为 에 和 서 都没有收音，叠加后永远只写 에는 和 에서는，绝没有 에은！',
          counterExample: '카페에서은 공부해요.（错）→ 카페에서는 공부해요.（对）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '为什么 에는 和 에서는 后面永远是 는，不可能出现 은？',
        a: '因为决定选 은 还是 는 的，是紧挨在它前面那一格有没有收音！에 和 서 两个格底下都没有收音，所以后面 100% 永远接 는：에는、에서는。'
      },
      {
        q: '单元 1.4 学完了，은/는 vs 이/가 以后还会再复习吗？',
        a: '当然！下一单元学地点 에/에서、第 157 课学补助词 도/만 时，以及 2–3 级定语从句里，这套格助词与补助词的底层架构会反复滚动复现，越用越顺手。'
      }
    ],
    l1Trap: '中文“在家里倒是有”和“面包我吃”都不改变名词尾巴；初学者写韩语常犯两个反向错误：一是把 을/를 和 은/는 叠成 을은，二是把 에는 里的 에 删掉漏了地点义。',
    compareJa: {
      text: '和日语完全同构！日语里「は」会直接取代「が / を」（「パンは食べます」，绝不说「パンをは」），但会叠加在「に / で」后面变成「には / では」（「家にはあります / カフェでは勉強します」）！',
      examples: [
        ['りんごは食べます。', '사과는 먹어요.'],
        ['カフェでは勉強します。', '카페에서는 공부해요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'double-object-topic',
        prompt: '想用对比语气说“苹果我吃（但别的未必）”，下面哪一句语法完全正确？',
        audio: null,
        choices: [
          choice('사과는 먹어요.', true, '完全正确！补助词 는 直接顶替掉宾格 를，干净利落表对比。', 1),
          choice('사과를는 먹어요.', false, '你把宾格 를 和补助词 는 硬叠在了一起。宾格遇上 은/는 必须让位被替换掉。回看第 1 步。', 1),
          choice('사과은 먹어요.', false, '替换方向对了，但 사과 末格没有收音，不能贴有收音专用的 은。无收音名词请换贴 는。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'drop-e-eseo-trap',
        prompt: '想对比不同场所的习惯，表达“在咖啡馆里就学习”，哪一项正确？',
        audio: null,
        choices: [
          choice('카페에서는 공부해요.', true, '标准满分！场所助词 에서 保留原样，后面直接叠上无收音补助词 는。', 3),
          choice('카페에서은 공부해요.', false, '你给无收音的 서 错贴了有收音专用的 은。因为 에서 末格无收音，叠加后永远是 에서는。回看第 3 步。', 3),
          choice('카페는 공부해요.', false, '把 에서 删掉后，字面会变成“咖啡馆在学习”，丢失了“在某场所内”的意思。地点助词必须保留再叠 는。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'double-object-topic',
        prompt: '关于补助词 은/는 的叠加铁律，下面哪一条总结完全准确？',
        audio: null,
        choices: [
          choice('替换主格 이/가 与宾格 을/를；叠在地点助词 에/에서 后面成 에는/에서는', true, '彻底掌握！这一条规律后面学 도（也）和 만（只）也能原封不动复用。', 4),
          choice('所有助词后面一律直接叠上 은/는，不需要替换', false, '主格和宾格绝不能与 은/는 叠加（没有 가은 / 를는）。记住只有 에/에서 等才叠加。回看第 1 步。', 1),
          choice('所有助词遇上 은/는 都要全部删掉替换', false, '如果删掉 에/에서 会丢失地点含义。地点助词必须保留，让 는 叠在后面。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'double-object-topic',
      prompt: '把普通宾语句改成对比语气：“面包我吃（但别的未必）。”（面包 + 话题助词 + 吃，日常礼貌体加半角句号）',
      accepted: ['빵은 먹어요.'],
      acceptableNotes: '补助词直接顶替宾格助词，“面包”有收音贴 은，句末接“吃”的日常礼貌体。',
      hint: '把原本的宾格助词直接替换成话题助词，注意“面包”末格有收音。',
      modelWhy: '对比宾语时用补助词 은 替换闭音节宾格，动词接阴性礼貌尾。',
      rubric: ['直接替换宾格，不出现叠加错误。', '话题助词、动词与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'drop-e-eseo-trap',
        prompt: '延时回忆：用地点叠加对比语气写出：“在家里倒是有。”（家 + 에 + 는 + 空格 + 有，日常礼貌体）',
        accepted: ['집에는 있어요.'],
        acceptableNotes: '保留静态地点助词并在后叠加 는，空一格接礼貌存在词。',
        hint: '地点助词 에 不能删，直接在它后面叠上无收音补助词。',
        modelWhy: '地点助词保留并叠 는 成 에는，后接礼貌存在词 있어요。',
        rubric: ['准确写出 에는，不漏 에 也不误写 에은。', '空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'double-object-topic',
        prompt: '间隔复测：用对比宾语语气写出：“咖啡我喝（但茶不喝）。”（咖啡 + 话题助词 + 喝）',
        accepted: ['커피는 마셔요.'],
        acceptableNotes: '“咖啡”无收音用 는 顶替宾格，“喝”用 ㅣ 缩约礼貌体。',
        hint: '直接用话题助词替换掉宾格，“喝”末格 ㅣ 记得缩约。',
        modelWhy: '无收音宾语对比用 는 顶替 를，마시다 缩约成 마셔요。',
        rubric: ['宾语对比替换无误。', '动词缩约、空格与句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'drop-e-eseo-trap',
        prompt: '远期保持：用场所叠加对比语气写出：“在图书馆里就学习。”（图书馆 + 에서 + 는 + 空格 + 学习，用 하다 动词礼貌体）',
        accepted: ['도서관에서는 공부해요.'],
        acceptableNotes: '保留动作场所助词 에서 并叠加 는，空一格接 공부하다 礼貌体。',
        hint: '场所助词 에서 后面直接叠上无收音补助词，再接“用功学习”礼貌体。',
        modelWhy: '场所助词叠加补助词成 에서는，하다 动词变 해요。',
        rubric: ['准确写出 에서는 无多余空格。', '动词变形与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'double-object-topic',
        prompt: '错后变式：用对比宾语语气写出：“牛奶我喜欢（但果汁不怎么喜欢）。”（牛奶 + 话题助词 + 喜欢）',
        accepted: ['우유는 좋아해요.'],
        acceptableNotes: '“牛奶”无收音用 는 替换宾格，“喜欢”用 하다 动词礼貌体。',
        hint: '用话题助词直接替换掉原本的宾格，再接动词“喜欢”的礼貌体。',
        modelWhy: '无收音名词对比宾语用 는 顶替 를，좋아하다 变 좋아해요。',
        rubric: ['直接替换宾格不叠加。', '动词拼写与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'drop-e-eseo-trap',
        prompt: '错后变式：用目的地叠加对比语气写出：“学校倒是去的。”（学校 + 에 + 는 + 空格 + 去）',
        accepted: ['학교에는 가요.'],
        acceptableNotes: '保留目的地助词 에 并叠上 는，空一格接“去”的缩约礼貌体。',
        hint: '目的地助词 에 后直接叠上补助词，“去”完成 ㅏ 合体缩约。',
        modelWhy: '目的地助词与补助词叠加成 에는，가다 缩约成 가요。',
        rubric: ['准确写出 에는 紧贴名词。', '动词缩约与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：宾语对比替换与 에는/에서는 叠加辨识', '阅读：隐含对比语义理解']
    }
  },

  // ===========================================================================
  // Unit 1.5 (Lessons 137–142): 地点、方位、에 vs 에서、指示词与实战场景 2
  // ===========================================================================

  // Lesson 137: l1-loc-e-static — 静态存在与移动终点 에
  {
    lessonNo: 137,
    lessonId: 'l1-loc-e-static',
    stage: 'topik1-1',
    unitId: 'u1-05',
    edition: 1,
    title: '静态存在与移动终点 에',
    focus: '空间助词 에 的两大空间义（在某处存在 + 往某处移动），不分收音一律紧贴地点名词',
    goal: '用「地点 + 에」准确说出某人某物静态待在哪里（配 있다 / 없다）以及移动前往哪里（配 가다 / 오다 / 다니다 / 들어가다）。',
    prerequisites: ['l1-itta-eopta-exist', 'l1-haeyo-ayo'],
    register: ['해요체'],
    vocabNew: [
      { ko: '회사', pos: '名词', zh: '公司', role: 'productive', hanja: '會社', reading: null, ruleRef: null },
      { ko: '은행', pos: '名词', zh: '银行', role: 'productive', hanja: '銀行', reading: null, ruleRef: null },
      { ko: '병원', pos: '名词', zh: '医院', role: 'productive', hanja: '病院', reading: null, ruleRef: null },
      { ko: '공원', pos: '名词', zh: '公园', role: 'productive', hanja: '公園', reading: null, ruleRef: null },
      { ko: '식당', pos: '名词', zh: '餐厅、食堂', role: 'productive', hanja: '食堂', reading: '[식땅]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '다니다', pos: '动词', zh: '往返、上学、上班', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '들어가다', pos: '动词', zh: '进去、进入', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '오다', pos: '动词', zh: '来', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-haeyo-ayo' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '用法一（静态存在）：某人或某物“待在哪里”，地点后贴 에',
        display: '집에 있어요.',
        gloss: '在家里。',
        body: '空间助词 에 有一个超级省心的特点——无论前面的地点名词有没有收音，一律只贴同一个 에（绝不分两种形态！），而且紧贴地点名词不空格。当你想说某人或某物静态地待在某处（配 있다 / 없다）时，就把 에 钉在地点后面：집에 있어요.（在家）、은행에 없어요.（不在银行）。',
        diagram: [
          'parts',
          '地点助词 에 的两大空间功能（不分收音一律贴 에）',
          ['1. 静态存在（待在哪）', '집에 있어요. / 집에 없어요.', '配 있다 / 없다'],
          ['2. 移动终点（去/来哪）', '학교에 가요. / 회사에 다녀요.', '配 가다 / 오다 / 다니다 / 들어가다']
        ],
        audio: demoAudio('집에 있어요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '用法二（移动终点）：去哪、来哪、进哪，终点同样贴 에',
        display: '학교에 가요.',
        gloss: '去学校。',
        body: '除了静态待在原地，只要句子表达人或物体向某个目的地移动（如 가다 去、오다 来、들어가다 进去、도착하다 到达），那个落脚终点后面同样紧贴 에！所以“去学校”是 학교에 가요.，“进医院”是 병원에 들어가요.。记住画面：에 就像地图上的图钉，钉住“存在点”或“终点”。',
        diagram: null,
        audio: demoAudio('학교에 가요.')
      },
      {
        stepNo: 3,
        kind: 'morphology',
        title: '高频实用动词 다니다：表示固定上学/上班，照样配 에',
        display: '회사에 다녀요.',
        gloss: '在公司上班（固定往返于公司）。',
        body: '韩语表达“正在某所学校上学”或“在某家公司上班”，最地道的高频动词是 다니다（定期往返）！它的词干末格 니 没有收音且元音是 ㅣ，按第 123 课规则 ㅣ+어 缩约成 ㅕ，礼貌体写作 다녀요.。因为表示每天往返那个场所，前面地点同样贴 에：회사에 다녀요.（上班）。',
        diagram: [
          'flow',
          '다니다 礼貌体推导与用法',
          ['词典形', '다니다（去 다 剩 다니-）', '末格 니 为无收音 ㅣ'],
          ['缩约变形', '니 + 어요 → 녀요', '다녀요.'],
          ['搭配助词', '固定搭配地点助词 에', '회사에 다녀요.']
        ],
        audio: demoAudio('회사에 다녀요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '易错边界：여기 / 어디 后口语常省 에，但完整书面句可保留',
        display: '어디에 있어요?',
        gloss: '在哪里？',
        body: '平时听韩剧时你常会听到 어디 가요?（去哪儿？）或 여기 있어요.（在这里），把 에 省略了。在轻松口语里，地点指示词（여기 这里、어디 哪里）后面确实常常省掉 에；但在初学打底和本课完整书面句练习里，我们先养成把 에 规范写全的习惯（어디에 있어요?），确保任何正式场合都不漏助词。',
        diagram: null,
        audio: demoAudio('어디에 있어요?')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 에 既表示“在某地”又表示“去某地”，不会搞混吗？',
          body: '绝不会搞混，因为具体意思由句尾动词决定！句尾是 있어요/없어요 时，에 就是“在某地”；句尾是 가요/와요/들어가요 时，에 自动变成“去/来/进某地”。另外，에 后面还可以贴在时间点上（如 세 시에 在三点），单元 1.7 会系统展开。',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'e-with-object-particle',
          title: '把“去学校/进教室”误贴成宾格助词 을/를',
          body: '中文“去学校”看起来像动词加宾语，但韩语里“学校”是移动目的地，前面必须贴空间助词 에，绝不贴 을/를。',
          counterExample: '학교를 가요.（中式直译，不规范）→ 학교에 가요.（地道标准）。',
          backStep: 2
        },
        {
          id: 'e-spacing-trap',
          title: '把 에 和前面的地点名词用空格拆开',
          body: '에 是助词，必须紧贴在地点名词最后一格后面，名词加 에 与后面的动词之间才留一格空格。',
          counterExample: '집 에 있어요.（错）→ 집에 있어요.（对）。',
          backStep: 1
        },
        {
          id: 'danida-typo',
          title: '把 다니다 礼貌体错写成 다니아요 或 다니요',
          body: '다니다 词干末格是无收音 ㅣ，遇 -어요 缩约成 다녀요.（也可以展开写成 다니어요.，但绝不能写 다니요）。',
          counterExample: '회사에 다니요.（错）→ 회사에 다녀요.（对）。',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '“我在图书馆学习”也能用 에 吗？',
        a: '不能！本课的 에 只管“静止待在那里（있다/없다）”或“移动前往那里（가다/오다/들어가다）”。只要到了那个地方以后“动起来做具体事情（学习、吃饭、散步）”，就要换成第 139 课的 에서！'
      },
      {
        q: '들어가다 变礼貌体为什么是 들어가요，不是 들어갔어요？',
        a: '들어가다 的末格是 가（元音 ㅏ，无收音），现在时礼貌体合体成 들어가요.（进去）；들어갔어요 是单元 1.9 才会学到的过去时（进去了）。'
      }
    ],
    l1Trap: '中文“去医院”“进教室”不带介词，初学者极易漏掉 에 或照搬宾语套出 병원을 가요；只要看见“在某地（있다/없다）”或“去/来/进/上班（가다/오다/들어가다/다니다）”，立刻给地点紧贴 에！',
    compareJa: {
      text: '和日语的「に」几乎一对一对应！日语「家にいます（집에 있어요）」「学校に行きます（학교에 가요）」「会社に通います（회사에 다녀요）」同样全用「に」承担存在点与移动终点。',
      examples: [
        ['家にいます。', '집에 있어요.'],
        ['会社に通います。', '회사에 다녀요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'e-with-object-particle',
        prompt: '想用规范礼貌体表达“去公司”，下面哪一句助词和空格完全正确？',
        audio: null,
        choices: [
          choice('회사에 가요.', true, '非常准确！目的地“公司”紧贴空间助词 에，空一格接动词 가요.。', 2),
          choice('회사를 가요.', false, '你照搬中文把目的地当成了宾语，错贴了宾格助词 를。表示移动终点请改贴 에。回看第 2 步。', 2),
          choice('회사 에 가요.', false, '助词选对了，但把 에 和名词用空格拆开了。助词必须紧贴在名词后面不空格。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 3,
        trapId: 'danida-typo',
        prompt: '把高频动词「다니다（上学/上班）」变成自然日常礼貌体，哪一项正确？',
        audio: null,
        choices: [
          choice('다녀요.', true, '完全正确！无收音 ㅣ 遇 -어요 自然缩约成 ㅕ，写作 다녀요.。', 3),
          choice('다니요.', false, '你跳过了中间的连接元音 -어-，直接给词干贴了 요。把 니+어 缩约成 녀 再接 요。回看第 3 步。', 3),
          choice('다나요.', false, '你误按阳性元音 ㅏ 规则变形了。词干末格 니 是阴性元音 ㅣ，应按 ㅣ+어→ㅕ 缩约。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 1,
        trapId: 'e-spacing-trap',
        prompt: '下面哪项关于空间助词「에」的说法完全准确？',
        audio: null,
        choices: [
          choice('无论地点名词有没有收音，一律紧贴 에，用于静态存在和移动终点', true, '彻底掌握！不用分收音，牢记“待在哪 + 去/来哪”两大场景即可。', 1),
          choice('有收音地点贴 이에，无收音地点贴 에', false, '에 不像 이/가 那样按收音分两套形态。不管有无收音，一律直接紧贴 에。回看第 1 步。', 1),
          choice('只能在地点名词和 에 之间空一格才算规范', false, '助词不能与前面的名词分开写。把 에 紧贴在地点名词最后一格后面。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'e-spacing-trap',
      prompt: '独立造句：用完整日常礼貌体写出“在银行。”（银行 + 空间助词 + 在，句末加半角句号）',
      accepted: ['은행에 있어요.'],
      acceptableNotes: '地点“银行”紧贴空间助词 에，空一格接礼貌存在词并加句号。',
      hint: '给“银行”紧贴静态存在空间助词，再空一格接“在”。',
      modelWhy: '静态存在地点紧贴不分收音的 에，后空一格接 있어요。',
      rubric: ['地点名词紧贴 에 无多余空格。', '存在词拼写与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'e-with-object-particle',
        prompt: '延时回忆：用完整日常礼貌体写出“去医院。”（医院 + 空间助词 + 去）',
        accepted: ['병원에 가요.'],
        acceptableNotes: '目的地“医院”紧贴 에，空一格接“去”的缩约礼貌体。',
        hint: '表示移动终点给“医院”贴空间助词，不要误贴宾格助词。',
        modelWhy: '移动终点紧贴 에，가다 缩约成 가요 并加句号。',
        rubric: ['使用空间助词 에 而非宾格。', '动词缩约与句号准确。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'e-with-object-particle',
        prompt: '间隔复测：用完整日常礼貌体写出“进教室。”（教室 + 空间助词 + 进去）',
        accepted: ['교실에 들어가요.'],
        acceptableNotes: '目的地“教室”紧贴 에，“进去”末格无收音 ㅏ 合体缩约。',
        hint: '给“教室”贴目的地助词，把“进去”变现在时日常礼貌体。',
        modelWhy: '进入方向终点贴 에，들어가다 缩约成 들어가요。',
        rubric: ['空间助词紧贴名词。', '动词缩约、空格与句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'danida-typo',
        prompt: '远期保持：用本课高频动词写出“上学（往返学校）。”（学校 + 空间助词 + 往返/上学）',
        accepted: ['학교에 다녀요.'],
        acceptableNotes: '“学校”紧贴 에，“往返/上学”完成 ㅣ+어→ㅕ 缩约。',
        hint: '记住“往返/上学”这个动词的末格是无收音 ㅣ，遇 -어요 要缩约。',
        modelWhy: '固定往返场所贴 에，다니다 缩约成 다녀요。',
        rubric: ['准确写出 다녀요.，不漏缩约。', '空格与半角句号无误。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'e-spacing-trap',
        prompt: '错后变式：用完整日常礼貌体写出“在公园。”（公园 + 空间助词 + 在）',
        accepted: ['공원에 있어요.'],
        acceptableNotes: '“公园”紧贴 에，空一格接存在词礼貌体。',
        hint: '不管地点有没有收音，静态存在一律紧贴 에。',
        modelWhy: '静态存在场所紧贴 에，后接 있어요。',
        rubric: ['地点紧贴 에 不空格。', '存在词与句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'e-with-object-particle',
        prompt: '错后变式：用完整日常礼貌体写出“去餐厅。”（餐厅 + 空间助词 + 去）',
        accepted: ['식당에 가요.'],
        acceptableNotes: '“餐厅”保留原拼写紧贴 에，空一格接“去”的礼貌体。',
        hint: '“餐厅”听起来紧音化但写字不改，后面紧贴目的地助词。',
        modelWhy: '目的地紧贴 에，가다 缩约成 가요。',
        rubric: ['名词原拼写与助词无误。', '动词缩约与句号准确。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：地点存在与移动终点助词 에 选择', '听力：人物去向与所在场所捕捉']
    }
  },

  // Lesson 138: l1-position-nouns — 方位名词与组合定位
  {
    lessonNo: 138,
    lessonId: 'l1-position-nouns',
    stage: 'topik1-1',
    unitId: 'u1-05',
    edition: 1,
    title: '方位名词与组合定位',
    focus: '八大核心方位名词（위/아래·밑/앞/뒤/옆/안/밖）与「N ␣ 方位词에」空格结构',
    goal: '用「参照物 + 空格 + 方位词에」精准描述房间物品与街区建筑的相对位置，并辨清 아래 vs 밑、안 vs 속 的细微画面差。',
    prerequisites: ['s29-seven-codas', 'ref-p01-jeoleum', 'l1-loc-e-static'],
    register: ['해요체'],
    vocabNew: [
      { ko: '위', pos: '名词', zh: '上面', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '아래', pos: '名词', zh: '下面（相对下方）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '밑', pos: '名词', zh: '底下（紧贴底部）', role: 'productive', hanja: null, reading: '[믿]', ruleRef: '标准发音法第 9 条（收音 ㅌ 代表音 ㄷ）' },
      { ko: '앞', pos: '名词', zh: '前面', role: 'productive', hanja: null, reading: '[압]', ruleRef: '标准发音法第 9 条（收音 ㅍ 代表音 ㅂ）' },
      { ko: '뒤', pos: '名词', zh: '后面', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '옆', pos: '名词', zh: '旁边', role: 'productive', hanja: null, reading: '[엽]', ruleRef: '标准发音法第 9 条（收音 ㅍ 代表音 ㅂ）' },
      { ko: '안', pos: '名词', zh: '里面（空间内部）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '밖', pos: '名词', zh: '外面', role: 'productive', hanja: null, reading: '[박]', ruleRef: '标准发音法第 9 条（收音 ㄲ 代表音 ㄱ）' },
      { ko: '탁자', pos: '名词', zh: '桌子', role: 'receptive', hanja: '卓子', reading: '[탁짜]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '사이', pos: '名词', zh: '之间、中间', role: 'receptive', hanja: null, reading: null, ruleRef: null },
      { ko: '건너편', pos: '名词', zh: '对面', role: 'receptive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '黄金公式：参照物 + 空格 + 方位词에（不必加“的 의”！）',
        display: '탁자 위에 있어요.',
        gloss: '在桌子上。',
        body: '中文说“在桌子的上面”，韩语干脆省掉“的”，直接用「参照物 + 空格 + 方位词 + 에」：탁자 위에 있어요.（在桌子上）。特别盯紧空格位置——参照物（탁자）和方位词（위）是两个独立名词，中间必须留一格空格；而助词 에 紧贴方位词不空格！',
        diagram: [
          'matrix',
          '核心方位名词全景速查',
          ['上下 / 前后', '위（上）· 아래/밑（下）', '앞（前）· 뒤（后）'],
          ['旁 / 里外', '옆（旁）· 사이（之间）', '안/속（里）· 밖（外）'],
          ['街区拓展', '건너편 / 맞은편（对面）', '结构：N ␣ 方位词에']
        ],
        audio: demoAudio('탁자 위에 있어요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '街区找建筑：옆（旁边）、앞（前面）、뒤（后面）连读不改字',
        display: '은행 옆에 있어요.',
        gloss: '在银行旁边。',
        body: '给别人指路说“在银行旁边”，写作 은행 옆에 있어요.。留意读音：앞（前）、옆（旁）、밑（底）、밖（外）单读时收音归代表音（[압/엽/믿/박]），但一旦紧贴元音助词 에，原形收音立刻顺滑连读——앞에[아페]、옆에[여페]、밑에[미테]、밖에[바께]！如果前词本身有收音遇到实义方位词（如 밭 아래 菜地下面），按专题 R01 先变代表音再连读成 [바다래]。',
        diagram: null,
        audio: demoAudio('은행 옆에 있어요.')
      },
      {
        stepNo: 3,
        kind: 'contrast',
        title: '空间内部 vs 外部：안（里）vs 밖（外），再认清 안 vs 속',
        display: '가방 안에 있어요.',
        gloss: '在书包里面。',
        body: '表示在房间、教室、书包等有一定空间的内部，用 안（가방 안에 있어요. 在书包里）；在外部用 밖（학교 밖에 있어요. 在学校外面）。那常听见的 속（里面）和 안 有什么区别？안 指开阔可进入的空间内部（房间里、包里），而 속 更强调被液体、物体或情感严严实实包裹的深处（水里 물속、心里 마음속、抽屉深处）。',
        diagram: [
          'matrix',
          '两组高频近义方位词的画面差',
          ['아래 vs 밑', '아래：相对下方（不一定要贴着）', '밑：紧贴底部（如 의자 밑 椅子底）'],
          ['안 vs 속', '안：空间内部（房间/包/教室）', '속：被包裹的深处（水里/心里）']
        ],
        audio: demoAudio('가방 안에 있어요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '紧贴底部的“下面”：의자 밑에 있어요.',
        display: '의자 밑에 있어요.',
        gloss: '在椅子底下。',
        body: '钥匙掉到椅子正下方时，说 의자 밑에 있어요.（在椅子底下）或 의자 아래에 있어요.（在椅子下面）都很自然！区别在于 아래 范围更广（比如楼下、文字下方都用 아래），而 밑 画面感更贴近正底部（椅子底、树底、脚底）。',
        diagram: null,
        audio: demoAudio('의자 밑에 있어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 의자 밑에 读 [미테] 而不像 밭이[바치] 那样腭化？',
          body: '还记得 S30 和专题 R02 吗？收音 ㅌ 只有撞上元音 이 时才会腭化成 [치]（같이[가치]）。这里的助词是 에（不是 이），所以 ㅌ 保持原音直接连读，读作 [미테]！',
          backStep: 4
        }
      ],
      traps: [
        {
          id: 'pos-space-missing',
          title: '把参照物和方位词粘连在一起漏空格（如 은행옆에）',
          body: '参照物和方位词是两个独立名词，中间必须空一格；只有助词 에 紧贴在方位词后面。',
          counterExample: '탁자위에 있어요.（漏空）→ 탁자 위에 있어요.（规范）。',
          backStep: 1
        },
        {
          id: 'pos-sound-spell',
          title: '按连读音把 앞에 / 옆에 / 밖에 错拼成 아페 / 여페 / 바께',
          body: '앞（ㅍ）、옆（ㅍ）、밑（ㅌ）、밖（ㄲ）接 에 连读时送气或紧音滑向下一格，但书写永远守住原收音！',
          counterExample: '은행 여페 있어요.（错）→ 은행 옆에 있어요.（对）。',
          backStep: 2
        },
        {
          id: 'pos-overuse-ui',
          title: '受中文影响在参照物和方位词之间硬加 의',
          body: '日常韩语定位直接用「N ␣ 方位词에」，不需要画蛇添足写成 탁자의 위에。',
          counterExample: '가방의 안에 있어요.（翻译腔）→ 가방 안에 있어요.（地道）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '“在银行和医院之间”怎么说？',
        a: '用 receptive 词 사이（之间）配合后面 1.8 单元会学到的连接词“和”（은행과 병원 사이에 있어요.）。本课先把单参照物定位练成条件反射！'
      },
      {
        q: '밖 底下是双收音 ㄲ，遇 에 怎么读？',
        a: 'ㄲ 是一个单辅音紧音收音，遇元音 에 整个滑到下一格作声母，读作 [바께]，书写保持 밖에！'
      }
    ],
    l1Trap: '中文“桌子上”“银行旁边”中间没有空格，初学者打韩语极易漏掉参照物和方位词之间的空格；同时务必记住 앞(ㅍ)、옆(ㅍ)、밑(ㅌ)、밖(ㄲ) 四个收音的原字形，绝不按连读乱拼。',
    compareJa: {
      text: '日语定位必须在名词和方位词中间加「の」（「テーブルの上」「銀行の隣」）；韩语恰好相反，日常定位几乎不加 의，直接用空格隔开（「탁자 위」「은행 옆」）！这是日韩定位结构最明显的差别。',
      examples: [
        ['テーブルの上にあります。', '탁자 위에 있어요.'],
        ['銀行の隣にあります。', '은행 옆에 있어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'spacing',
        backStep: 1,
        trapId: 'pos-space-missing',
        prompt: '用规范韩文写出“在桌子上”，下面哪一项的空格和助词全部正确？',
        audio: null,
        choices: [
          choice('탁자 위에 있어요.', true, '标准满分！参照物和方位词之间空一格，助词 에 紧贴方位词。', 1),
          choice('탁자위에 있어요.', false, '你把参照物 탁자 和独立方位名词 위 粘连在了一起。两个名词之间必须留一格空格。回看第 1 步。', 1),
          choice('탁자 위 에 있어요.', false, '你在方位词和助词 에 之间多打了空格。助词永远紧贴在方位词后面不空格。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'read',
        backStep: 2,
        trapId: 'pos-sound-spell',
        prompt: '听见有人指路说 [으냉 여페 이써요]，正确的韩文拼写是哪一项？',
        audio: null,
        choices: [
          choice('은행 옆에 있어요.', true, '精准无误！옆 的 ㅍ 收音遇 에 连读成 [여페]，拼写坚守原收音 ㅍ。', 2),
          choice('은행 여페 있어요.', false, '你把连读后的声音直接写成了字。先还原方位名词“旁边”的原貌 옆，再紧贴 에。回看第 2 步。', 2),
          choice('은행 엽에 있어요.', false, '你把单读代表音 ㅂ 当成了原收音。方位名词“旁边”的原收音是送气 ㅍ（옆）。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 3,
        trapId: 'pos-overuse-ui',
        prompt: '下面关于「안 vs 속」和「아래 vs 밑」的辨析，哪一项最准确？',
        audio: null,
        choices: [
          choice('안 偏空间内部（包/房间），속 偏被包裹的深处（水里/心里）；밑 比 아래 更贴近底部', true, '画面感拿捏得太准了！这样区分，选方位词绝不会生硬。', 3),
          choice('안 和 속 写法不同但含义和用法 100% 没区别', false, '两者在画面感上有明确侧重，例如“心里”说 마음속 而不说 마음 안。核对两组对比表。回看第 3 步。', 3),
          choice('参照物和方位词中间必须加上 의 才算完整韩语', false, '你受中文“的”影响多加了不必要的助词。日常韩语定位直接用「N ␣ 方位词에」空格连接即可。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'pos-sound-spell',
      prompt: '看街区图定位：写出“在学校前面。”（学校 + 空格 + 前面 + 助词 + 在，句末加半角句号）',
      accepted: ['학교 앞에 있어요.'],
      acceptableNotes: '参照物与方位词间空一格，“前面”保留 ㅍ 收音紧贴 에。',
      hint: '记住参照物和方位词之间留一格空格，“前面”的原收音是送气 ㅍ。',
      modelWhy: '采用「N ␣ 方位词에 있어요.」结构，앞 保留原收音 ㅍ 紧贴 에。',
      rubric: ['参照物与方位词间空一格，助词紧贴方位词。', '앞 原收音拼写与句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'pos-space-missing',
        prompt: '延时回忆：写出街区定位句“在图书馆后面。”',
        accepted: ['도서관 뒤에 있어요.'],
        acceptableNotes: '“图书馆”与方位词“后面”之间空一格，助词 에 紧贴“后面”。',
        hint: '套用「参照物 + 空格 + 后面 + 에 + 空格 + 在」。',
        modelWhy: '独立方位词 뒤 与参照物空格分开，紧贴空间助词 에。',
        rubric: ['两处词块空格规范。', '方位词与存在词拼写无误。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'pos-sound-spell',
        prompt: '间隔复测：写出街区定位句“在医院旁边。”',
        accepted: ['병원 옆에 있어요.'],
        acceptableNotes: '“旁边”保留原收音 ㅍ 紧贴 에，与“医院”之间空一格。',
        hint: '“旁边”原收音是 ㅍ，不按连读改字。',
        modelWhy: '参照物与方位词空格隔开，옆 保留原收音 ㅍ 紧贴 에。',
        rubric: ['옆 原收音拼写准确。', '空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'pos-space-missing',
        prompt: '远期保持：写出室内定位句“在教室里面。”',
        accepted: ['교실 안에 있어요.'],
        acceptableNotes: '表示教室等空间内部用 안，与“教室”间空一格并紧贴 에。',
        hint: '教室属于可进入的空间内部，选用对应的“里面”方位词。',
        modelWhy: '空间内部用 안，遵循「N ␣ 方位词에」空格规范。',
        rubric: ['方位词选用与空格无误。', '句末存在词与句号正确。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'pos-space-missing',
        prompt: '错后变式：写出室内定位句“在椅子上面。”',
        accepted: ['의자 위에 있어요.'],
        acceptableNotes: '“椅子”与“上面”之间空一格，助词紧贴方位词。',
        hint: '先写“椅子”空一格，再写“上面”紧贴 에。',
        modelWhy: '参照物与方位词间空格，위 紧贴 에 接 있어요。',
        rubric: ['空格与助词位置正确。', '拼写与句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'pos-sound-spell',
        prompt: '错后变式：写出室外定位句“在家外面。”',
        accepted: ['집 밖에 있어요.'],
        acceptableNotes: '“外面”保留 ㄲ 收音紧贴 에，与“家”间空一格。',
        hint: '“外面”底下的收音是双写紧音 ㄲ，与“家”之间留一格空格。',
        modelWhy: '밖 保留原收音 ㄲ 紧贴 에，与参照物空格分开。',
        rubric: ['밖 拼写无误。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['听力：看房间/街区方位图选正确位置', '阅读：建筑物相对位置信息核对']
    }
  },

  // Lesson 139: l1-loc-eseo-action — 动作发生地与出发点 에서
  {
    lessonNo: 139,
    lessonId: 'l1-loc-eseo-action',
    stage: 'topik1-1',
    unitId: 'u1-05',
    edition: 1,
    title: '动作发生地与出发点 에서',
    focus: '场所助词 에서 的两大核心义（在某处做动作 + 从某处出发），清晰划开 에 vs 에서 主阵地',
    goal: '把“在某场所里动起来做事（吃饭、学习、散步、买东西）”和“从某地出发/来自某地”全部准确配用 에서，不再和 에 混用。',
    prerequisites: ['l1-haeyo-haeyo', 'l1-loc-e-static'],
    register: ['해요체'],
    vocabNew: [
      { ko: '일하다', pos: '动词', zh: '工作', role: 'productive', hanja: null, reading: '[이라다]', ruleRef: '标准发音法第 12 条（ㅎ 脱落）' },
      { ko: '운동장', pos: '名词', zh: '操场、运动场', role: 'productive', hanja: '運動場', reading: null, ruleRef: null },
      { ko: '기숙사', pos: '名词', zh: '宿舍', role: 'productive', hanja: '寄宿舍', reading: '[기숙싸]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '시장', pos: '名词', zh: '市场、菜市场', role: 'productive', hanja: '市場', reading: null, ruleRef: null },
      { ko: '사다', pos: '动词', zh: '买', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '공항', pos: '名词', zh: '机场', role: 'productive', hanja: '空港', reading: null, ruleRef: null },
      { ko: '산책하다', pos: '动词', zh: '散步', role: 'productive', hanja: '散策하다', reading: '[산채카다]', ruleRef: '标准发音法第 12 条（送气化）' },
      { ko: '출발하다', pos: '动词', zh: '出发', role: 'receptive', hanja: '出發하다', reading: null, ruleRef: null, reviewOf: 'l1-haeyo-question-meaning' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '用法一（动作发生地）：在某场所里“动起来做某事”，必用 에서！',
        display: '도서관에서 공부해요.',
        gloss: '在图书馆学习。',
        body: '中文不管“在图书馆”还是“在图书馆学习”，全都只用一个“在”字；但韩语把这两个画面分得一清二楚！只是静止待在图书馆里（도서관에 있어요.），用 에；可一旦你在图书馆里展开了具体动作（学习、读书、吃饭、喝咖啡、工作、散步、买东西），地点后面必须立刻换上 에서：도서관에서 공부해요.！同样不分收音，紧贴地点不空格。',
        diagram: [
          'matrix',
          '一秒分清 에 vs 에서 的核心画面',
          ['에（静止存在 / 前往终点）', '도서관에 있어요. / 도서관에 가요.', '只说“待在哪”或“去哪”'],
          ['에서（里面动起来做事）', '도서관에서 공부해요.', '吃饭 / 喝茶 / 工作 / 散步 / 买东西'],
          ['에서（出发点：从……）', '집에서 출발해요.', '配 출발하다 / 오다（从哪来）']
        ],
        audio: demoAudio('도서관에서 공부해요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '加上宾语更完整：场所에서 + 宾语을/를 + 动作动词',
        display: '카페에서 커피를 마셔요.',
        gloss: '在咖啡馆喝咖啡。',
        body: '把场所、宾语和动作串成一句完整的生活表达，顺序超级自然：先交代在哪（카페에서 在咖啡馆），再交代干什么对象（커피를 咖啡），最后落到句末动作（마셔요. 喝）。试着大声念顺：카페에서 커피를 마셔요.！',
        diagram: [
          'flow',
          '带场所的完整动作句语序',
          ['1. 动作场所', '카페에서', '地点紧贴 에서'],
          ['2. 动作对象', '커피를', '名词紧贴宾格 을/를'],
          ['3. 核心动作', '마셔요.', '动词稳居句末']
        ],
        audio: demoAudio('카페에서 커피를 마셔요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '上班地点做事也用 에서：회사에서 일해요.',
        display: '회사에서 일해요.',
        gloss: '在公司工作。',
        body: '注意对比第 137 课和这一句！说“每天去公司上班（往返）”，用 에：회사에 다녀요.；说“在公司里工作（发生工作这个动作）”，必须换 에서：회사에서 일해요.（일하다 连读且 ㅎ 脱落，自然读作 [이래요]，书写保留 일해요.）。',
        diagram: null,
        audio: demoAudio('회사에서 일해요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '用法二（出发点“从……”）：집에서 출발해요.',
        display: '집에서 출발해요.',
        gloss: '从家里出发。',
        body: '에서 还有第二个超高频含义——表示空间上的出发点“从某地……”！比如 집에서 출발해요.（从家出发）、어디에서 와요?（从哪儿来？）。以后学了过去时，自我介绍里的“我来自中国”就是 중국에서 왔어요.——都是这个表示出发点的 에서！',
        diagram: null,
        audio: demoAudio('집에서 출발해요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么“休息（쉬다）”也用 에서（如 집에서 쉬어요）？',
          body: '别看“休息”好像没剧烈运动，但在韩语语法里 쉬다（休息）、자다（睡觉）、놀다（玩）都是人主动进行的动词行为，而不是静止位置状态 있다，所以同样必须在场所后面用 에서（집에서 쉬어요. / 방에서 쉬어요.）！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'e-for-action-trap',
          title: '受中文一个“在”字影响，在吃饭/学习/工作等动作句里误用 에',
          body: '只要句尾是吃、喝、学、买、工作、散步、休息等动作动词，前面地点必须用 에서，不能只写 에。',
          counterExample: '도서관에 공부해요.（错）→ 도서관에서 공부해요.（对）。',
          backStep: 1
        },
        {
          id: 'eseo-for-destination',
          title: '把“去某地（终点）”和“从某地出发（起点）”的 에 / 에서 搞反',
          body: '前往的目的地用 에（공항에 가요 去机场），离开的出发点用 에서（집에서 출발해요 从家出发）。',
          counterExample: '공항에서 가요.（意思是“从机场走”，不是“去机场”）→ 去机场说 공항에 가요.。',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '에서 可以缩成 서 吗？',
        a: '在极轻松的口语里，前面遇到元音（如 여기서、거기서、어디서）有时会顺嘴略成 서，但规范基础书写和普通名词后（도서관에서、식당에서）请完整写出 에서！'
      },
      {
        q: '“买”사다 变礼貌体为什么是 사요？',
        a: '因为 사다 去掉 다 剩 사-（末格无收音，元音是 ㅏ），遇 -아요 时两个 ㅏ 合体成一个，写作 사요.！注意和 살다（住 → 살아요.）区分清楚。'
      }
    ],
    l1Trap: '中文“在咖啡馆”和“在咖啡馆喝咖啡”全用一个“在”，这是中文母语者最常把 에 和 에서 混用的根源；牢记“只待着或前往用 에，在里面做事或从哪出发用 에서”。',
    compareJa: {
      text: '和日语的「で（动作场所）」「から（出发点）」分工非常清晰！日语「図書館で勉強します（도서관에서 공부해요）」用「で」，「家から出発します（집에서 출발해요）」用「から」，而韩语用同一个 에서 同时包揽了这两项功能！',
      examples: [
        ['図書館で勉強します。', '도서관에서 공부해요.'],
        ['家から出発します。', '집에서 출발해요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'e-for-action-trap',
        prompt: '想表达“在咖啡馆喝咖啡”，哪一句的场所助词完全正确？',
        audio: null,
        choices: [
          choice('카페에서 커피를 마셔요.', true, '非常地道！“喝咖啡”是在咖啡馆内发生的具体动作，必须用 에서。', 2),
          choice('카페에 커피를 마셔요.', false, '你在动作发生地误用了静态/终点助词 에。只要在场所里动起来做事，就换用 에서。回看第 1 步。', 1),
          choice('카페 에서 커피를 마셔요.', false, '助词选对了，但把 에서 和前面的名词空开了。助词必须紧贴地点名词不空格。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 3,
        trapId: 'e-for-action-trap',
        prompt: '对比「회사에 있어요.」和「회사에서 일해요.」，下面哪项解释最准确？',
        audio: null,
        choices: [
          choice('前者只说人在公司（静态存在用 에），后者说在公司工作（动作发生用 에서）', true, '完全透彻！两个句子正好体现了 에 和 에서 最核心的分水岭。', 3),
          choice('两句意思一样，에 和 에서 可以任意互换', false, '在 일하다（工作）这类具体动作句里不能把 에서 随便换成 에。记住动作发生地必用 에서。回看第 3 步。', 3),
          choice('因为 회사 没有收音所以既能加 에 也能加 에서', false, '选 에 还是 에서 与收音无关。请改为看句尾动词是存在/终点还是具体动作。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'eseo-for-destination',
        prompt: '想表达“从家里出发”，下面哪一句准确无误？',
        audio: null,
        choices: [
          choice('집에서 출발해요.', true, '准确！에서 除了动作发生地，还专门标示空间出发点“从……”。', 4),
          choice('집에 출발해요.', false, '에 表示前往的终点，不能用来表示离开的出发点。表示“从某地出发”请改用 에서。回看第 4 步。', 4),
          choice('집을 출발해요.', false, '中文“离开家”容易诱导用宾格。搭配 출발하다 表示出发地点请改用 에서。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'e-for-action-trap',
      prompt: '描述日常活动：用完整日常礼貌体写出“在餐厅吃饭。”（餐厅 + 场所助词 + 饭 + 宾语助词 + 吃，句末加半角句号）',
      accepted: ['식당에서 밥을 먹어요.'],
      acceptableNotes: '动作场所“餐厅”紧贴 에서，“饭”有收音贴 을，“吃”用阴性礼貌体。',
      hint: '“吃饭”是具体动作，地点后面贴动作场所助词，再依次接“饭”的宾格与动词。',
      modelWhy: '动作发生地用 에서，闭音节宾语贴 을，阴性有收音动词接 -어요。',
      rubric: ['地点紧贴 에서 而非 에。', '宾格助词、动词与空格句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'e-for-action-trap',
        prompt: '延时回忆：用完整日常礼貌体写出“在公园散步。”（公园 + 场所助词 + 散步）',
        accepted: ['공원에서 산책해요.'],
        acceptableNotes: '“公园”紧贴 에서，“散步”为 하다 动词变 해요 并保留原拼写。',
        hint: '在公园里进行散步动作选 에서，动词是 하다 类。',
        modelWhy: '动作场所紧贴 에서，산책하다 变 산책해요。',
        rubric: ['准确使用 에서。', '动词原拼写与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'e-for-action-trap',
        prompt: '间隔复测：用完整日常礼貌体写出“在市场买苹果。”（市场 + 场所助词 + 苹果 + 宾语助词 + 买）',
        accepted: ['시장에서 사과를 사요.'],
        acceptableNotes: '“市场”紧贴 에서，“苹果”无收音贴 를，“买”完成 ㅏ 合体缩约。',
        hint: '先给“市场”贴动作场所助词，“买”词干无收音 ㅏ 记得合体缩约。',
        modelWhy: '购物动作发生地用 에서，无收音宾语贴 를，사다 缩约成 사요。',
        rubric: ['场所与宾格助词均准确。', '사요 缩约与句号无误。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'e-for-action-trap',
        prompt: '远期保持：用完整日常礼貌体写出“在宿舍休息。”（宿舍 + 场所助词 + 休息）',
        accepted: ['기숙사에서 쉬어요.'],
        acceptableNotes: '“宿舍”紧贴 에서，“休息”为动词行为配 에서 且绝不缩约。',
        hint: '“休息”是人主动进行的动词行为，前面用 에서，且 쉬다 不缩约！',
        modelWhy: '休息动作发生地配 에서，쉬다 保留完整阴性礼貌尾 쉬어요。',
        rubric: ['准确选用 에서。', '쉬어요 不误缩约，空格句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'eseo-for-destination',
        prompt: '错后变式：用完整日常礼貌体写出“从机场出发。”（机场 + 出发点助词 + 出发）',
        accepted: ['공항에서 출발해요.'],
        acceptableNotes: '出发地点“机场”紧贴 에서，空一格接“出发”的礼貌体。',
        hint: '表示“从某地出发”用哪一个空间助词？动词是 하다 类。',
        modelWhy: '空间出发点用 에서，출발하다 变 출발해요。',
        rubric: ['准确使用 에서 表出发点。', '动词变形与句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'e-for-action-trap',
        prompt: '错后变式：用完整日常礼貌体写出“在操场运动。”（操场 + 场所助词 + 运动）',
        accepted: ['운동장에서 운동해요.'],
        acceptableNotes: '动作场所“操场”紧贴 에서，“运动”变 해요。',
        hint: '在操场上展开运动动作，地点紧贴 에서。',
        modelWhy: '动作发生地用 에서，운동하다 变 운동해요。',
        rubric: ['场所助词与动词变形准确。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：动作发生地与出发点 에서 选择', '听力：人物活动场所信息定位']
    }
  },

  // Lesson 140: l1-e-vs-eseo-faq — 诊所：서울에 살아요 vs 서울에서 살아요 到底谁对？
  {
    lessonNo: 140,
    lessonId: 'l1-e-vs-eseo-faq',
    stage: 'topik1-1',
    unitId: 'u1-05',
    edition: 1,
    title: '诊所：서울에 살아요 vs 서울에서 살아요 谁对？',
    focus: '终结全网高频争议：살다 两者皆通、앉다/서다 落脚点用 에、만나다/공부하다/보다 必须用 에서',
    goal: '用动作落脚画面彻底分清 에 vs 에서 的所有高频边界动词，再也不会被“到底用 에 还是 에서”卡住。',
    prerequisites: ['l1-formal-question-l-drop', 'l1-loc-e-static', 'l1-loc-eseo-action'],
    register: ['해요체'],
    vocabNew: [
      { ko: '앉다', pos: '动词', zh: '坐、坐下', role: 'productive', hanja: null, reading: '[안따]', ruleRef: '标准发音法第 10、23 条（专题 R06）' },
      { ko: '서다', pos: '动词', zh: '站、停下', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '소파', pos: '名词', zh: '沙发', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '역', pos: '名词', zh: '车站、地铁站', role: 'productive', hanja: '驛', reading: null, ruleRef: null },
      { ko: '극장', pos: '名词', zh: '电影院、剧场', role: 'productive', hanja: '劇場', reading: '[극짱]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '방', pos: '名词', zh: '房间', role: 'productive', hanja: '房', reading: null, ruleRef: null },
      { ko: '지하철', pos: '名词', zh: '地铁', role: 'receptive', hanja: '地下鐵', reading: null, ruleRef: null },
      { ko: '눕다', pos: '动词', zh: '躺', role: 'receptive', hanja: null, reading: '[눕따]', ruleRef: '标准发音法第 23 条（紧音化）' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '全网高频大疑惑揭晓：서울에 살아요 和 서울에서 살아요 竟然都对！',
        display: '서울에 살아요.',
        gloss: '住在首尔（侧重居住地点/定居坐标）。',
        body: '韩语自学论坛最常吵翻天的问题之一就是：“我住在首尔”到底该说 서울에 살아요. 还是 서울에서 살아요.？今天直接给你最权威、最安心的答案——两句在语法和母语口语里都 100% 正确！只是聚焦的画面略有微差：用 에（서울에 살아요.）像在地图上点出一个定居坐标，“我的住址在首尔”。',
        diagram: [
          'matrix',
          '高频边界动词 에 vs 에서 终极判别表',
          ['动词类型', '正确助词', '核心画面与示范'],
          ['살다（居住）', '에 与 에서 皆可！', '서울에 살아요.（定居地）/ 서울에서 살아요.（生活展开）'],
          ['앉다 / 서다 / 눕다', '落脚点用 에！', '의자에 앉아요.（身体落到椅子上）'],
          ['만나다 / 공부하다 / 보다', '必须用 에서！', '공원에서 만나요.（动作在空间内展开）']
        ],
        audio: demoAudio('서울에 살아요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '换用 서울에서 살아요.：画面感更偏“在首尔展开生活”',
        display: '서울에서 살아요.',
        gloss: '在首尔生活、住在首尔（侧重展开日常生活的场所）。',
        body: '当你说 서울에서 살아요. 时，听话人脑海里浮现的是你每天在首尔这座城市里吃喝、通勤、过日子的“生活舞台”。平时介绍自己住哪座城市，说 에 살아요 稍微更常见简洁；强调“在某地生活过日子”时用 에서 살아요 更有画面感。两者都放心用！',
        diagram: null,
        audio: demoAudio('서울에서 살아요.')
      },
      {
        stepNo: 3,
        kind: 'boundary',
        title: '必考坑位：앉다（坐）、서다（站）、눕다（躺）落脚点用 에！',
        display: '의자에 앉아요.',
        gloss: '坐在椅子上。',
        body: '这道题几乎是初级考试常客：明明“坐下”是个动作，为什么“坐在椅子上”说 의자에 앉아요. 而不是 의자에서 앉아요？用画面一想就通——你的身体移动之后最终“落脚并停留在椅子这个点上”，所以椅子是动作的着陆终点，必须用 에！同理，“站在学校前”是 학교 앞에 서요.，“躺在床上”也是配 에。（提示：눕다 属 ㅂ 不规则，变形留 1.13 单元学，本课先认读）。',
        diagram: null,
        audio: demoAudio('의자에 앉아요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '互动与观影/学习动作绝不退让：만나다 / 공부하다 / 보다 必用 에서！',
        display: '공원에서 만나요.',
        gloss: '在公园见面。',
        body: '千万别把 살다 和 앉다 的规律瞎扩大！像 만나다（见面）、공부하다（学习）、일하다（工作）、영화를 보다（看电影）、밥을 먹다（吃饭）这些在空间里展开过程或双人互动的动作，前面地点 100% 必须用 에서：공원에서 만나요.（在公园见面）、도서관에서 책을 봐요.（在图书馆看书）。绝不能说 공원에 만나요.！',
        diagram: null,
        audio: demoAudio('공원에서 만나요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '一句话记住“着陆点 에”和“活动舞台 에서”的底层逻辑',
          body: '把 에 当成“坐标点/着陆点”（人在哪、去哪、坐到哪、站到哪、定居哪），把 에서 当成“活动舞台”（在这个舞台上见面、吃饭、看电影、读书、生活）。只要先在脑子里放一遍电影画面，95% 以上的句子都能一秒选准！',
          backStep: 3
        }
      ],
      traps: [
        {
          id: 'sit-stand-eseo-trap',
          title: '给 앉다（坐）/ 서다（站）的落脚点错用 에서',
          body: '椅子、沙发、车站前是身体坐下或站立的落脚位置，属于着陆点，原则用 에（如 의자에 앉아요.）。',
          counterExample: '의자에서 앉아요.（不自然）→ 의자에 앉아요.（地道规范）。',
          backStep: 3
        },
        {
          id: 'meet-study-e-trap',
          title: '给 만나다（见面）/ 보다（看电影）/ 공부하다（学习）错用 에',
          body: '见面、学习、看电影都是在某场所内展开的互动或活动，前面必须用 에서，绝不能用 에。',
          counterExample: '공원에 만나요.（错！）→ 공원에서 만나요.（对）。',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '앉아요 里的 ㄵ 双收音怎么读？',
        a: '按第 122 课和专题 R06 的规律：双收音 ㄵ 遇元音 아 时左留右移，ㄴ 留在前格，ㅈ 滑过去连读，读作 [안자요]，写字保留双收音 앉아요.！'
      },
      {
        q: '如果一句话同时有大场所和小落脚点（比如“在咖啡馆坐在椅子上”），怎么区分？',
        a: '大舞台用 에서，小落脚点用 에：카페에서 의자에 앉아요.！看，是不是瞬间觉得这套画面逻辑超级清晰？'
      }
    ],
    l1Trap: '中文“坐在沙发上”“在公园见面”“住在釜山”清一色用“在”，初学者很难凭中文直觉分清；记住“着陆点用 에（坐/站）、活动舞台用 에서（见面/学习/看电影）、居住 살다 两者皆可”。',
    compareJa: {
      text: '和日语高度一致！日语同样说「いすに座ります（의자에 앉아요，用 に）」「公園で会います（공원에서 만나요，用 で）」「ソウルに住んでいます（서울에 살아요，用 に）」。',
      examples: [
        ['いすに座ります。', '의자에 앉아요.'],
        ['公園で会います。', '공원에서 만나요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 3,
        trapId: 'sit-stand-eseo-trap',
        prompt: '想用最自然规范的韩语说“坐在椅子上”，应该选哪一句？',
        audio: null,
        choices: [
          choice('의자에 앉아요.', true, '非常准确！椅子是身体坐下后的落脚着陆点，配用 에。', 3),
          choice('의자에서 앉아요.', false, '椅子是着陆位置而不是展开活动的舞台，配 앉다 时通常不用 에서。请改用着陆点助词 에。回看第 3 步。', 3),
          choice('의자를 앉아요.', false, '앉다 是自动词，椅子不是宾语。表示坐落的位置请改贴空间助词 에。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'meet-study-e-trap',
        prompt: '想约朋友“在公园见面”，下面哪一句语法正确？',
        audio: null,
        choices: [
          choice('공원에서 만나요.', true, '完全正确！“见面”是在公园这个场所内发生的互动动作，必须用 에서。', 4),
          choice('공원에 만나요.', false, '만나다 属于互动动作动词，不能用静态助词 에。把地点助词换成 에서。回看第 4 步。', 4),
          choice('공원을 만나요.', false, '把公园贴宾格会变成“去见公园本人”。表达见面场所请贴 에서。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 1,
        trapId: 'sit-stand-eseo-trap',
        prompt: '关于「서울에 살아요.」和「서울에서 살아요.」，哪一项判断正确？',
        audio: null,
        choices: [
          choice('两句都正确：前者偏居住坐标，后者偏在首尔展开生活', true, '彻底消除困惑！以后看到或听到这两种说法都能一眼看懂。', 1),
          choice('只有 서울에 살아요. 对，서울에서 살아요. 是错句', false, '살다 是少数两者皆可的动词。强调“在某地展开生活”时用 에서 完全正确且自然。回看第 2 步。', 2),
          choice('只有 서울에서 살아요. 对，서울에 살아요. 是错句', false, '你把两者皆通的动词判成了非黑即白。强调定居点或住址时 서울에 살아요. 甚至更常见简洁。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 3,
      trapId: 'sit-stand-eseo-trap',
      prompt: '场景判别写作：用完整日常礼貌体写出“坐在沙发上。”（沙发 + 合适助词 + 坐，句末加半角句号）',
      accepted: ['소파에 앉아요.'],
      acceptableNotes: '沙发是身体落脚点，紧贴 에；“坐”保留双收音 ㄵ 接阳性礼貌尾。',
      hint: '“坐下”的落脚位置用着陆点助词，注意“坐”是双收音 ㄵ 阳性词干。',
      modelWhy: '着陆点沙发贴 에，앉다 接 -아요 保留双收音 ㄵ。',
      rubric: ['落脚点准确选用 에。', '双收音拼写、空格与句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'meet-study-e-trap',
        prompt: '延时回忆：用完整日常礼貌体写出“在咖啡馆见老师。”（咖啡馆 + 合适助词 + 老师 + 宾语助词 + 见面）',
        accepted: ['카페에서 선생님을 만나요.'],
        acceptableNotes: '见面场所必用 에서，“老师”有收音贴 을，“见面”合体缩约。',
        hint: '“见面”是互动动作，场所必须用 에서。',
        modelWhy: '互动场所用 에서，闭音节宾语贴 을，만나다 缩约成 만나요。',
        rubric: ['见面场所准确选用 에서。', '宾格助词与动词缩约规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'sit-stand-eseo-trap',
        prompt: '间隔复测：用日常礼貌体写出“住在釜山。”（釜山 + 居住空间助词 + 居住）',
        accepted: ['부산에 살아요.', '부산에서 살아요.'],
        acceptableNotes: '살다 配 에 或 에서 均完全成立，两种自然答法均接受；注意 해요체 保留 ㄹ。',
        hint: '살다 搭配居住地时 에 和 에서 都成立，注意 해요체 里 ㄹ 不脱落。',
        modelWhy: '살다 允许 에（居住地）或 에서（生活地），阳性 ㄹ 词干接 -아요 保留 ㄹ。',
        rubric: ['空间助词紧贴地名。', '살아요. 保留 ㄹ 且句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'meet-study-e-trap',
        prompt: '远期保持：用日常礼貌体写出“在宿舍学习。”（宿舍 + 合适助词 + 学习，用 하다 动词）',
        accepted: ['기숙사에서 공부해요.'],
        acceptableNotes: '学习动作场所必用 에서，하다 动词变 해요。',
        hint: '在场所内展开学习动作，选活动舞台助词。',
        modelWhy: '动作发生地用 에서，공부하다 变 공부해요。',
        rubric: ['准确选用 에서。', '动词变形与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'sit-stand-eseo-trap',
        prompt: '错后变式：用日常礼貌体写出“站在车站前面。”（车站 + 空格 + 前面 + 合适助词 + 站）',
        accepted: ['역 앞에 서요.'],
        acceptableNotes: '“车站”与“前面”空一格，落脚位置贴 에，“站”词干 ㅓ 合体留 요。',
        hint: '“站立”的落脚位置用着陆点助词，“站（서다）”遇 -어요 合体成 서요。',
        modelWhy: '参照物与方位词空格隔开，落脚位置贴 에，서다 缩约成 서요。',
        rubric: ['方位空格与 에 准确。', '서요. 变形与句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'meet-study-e-trap',
        prompt: '错后变式：用日常礼貌体写出“在电影院看电影。”（电影院 + 合适助词 + 电影 + 宾语助词 + 看）',
        accepted: ['극장에서 영화를 봐요.'],
        acceptableNotes: '观影场所用 에서，“电影”无收音贴 를，“看”缩约成 봐요。',
        hint: '在电影院里展开看电影的活动，地点后贴活动舞台助词。',
        modelWhy: '动作发生地用 에서，无收音宾语贴 를，보다 缩约成 봐요。',
        rubric: ['场所助词与宾格助词准确。', '动词缩约与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：에 vs 에서 边界动词高频辨析', '阅读：生活场所与动作匹配']
    }
  },

  // Lesson 141: l1-demonstratives-triad — 指示体系 이 / 그 / 저 全家桶
  {
    lessonNo: 141,
    lessonId: 'l1-demonstratives-triad',
    stage: 'topik1-1',
    unitId: 'u1-05',
    edition: 1,
    title: '指示体系 이 / 그 / 저 全家桶',
    focus: '韩语严格三分距离（이 近我 / 그 近你或上文已提 / 저 离双方都远），覆盖物、地、人与修饰名词',
    goal: '彻底跳出中文“这/那”二分习惯，按距离与上下文准确选用 이/그/저 及其全家桶（이것/거기/저기/이분 等）。',
    prerequisites: ['s19-what-where', 'l1-position-nouns'],
    register: ['해요체'],
    vocabNew: [
      { ko: '이것', pos: '代词', zh: '这个东西（口语常缩 이거）', role: 'productive', hanja: null, reading: '[이걷]', ruleRef: '标准发音法第 9 条（收音 ㅅ 代表音 ㄷ）' },
      { ko: '그것', pos: '代词', zh: '那个东西（近听者/上文已提，口语 그거）', role: 'productive', hanja: null, reading: '[그걷]', ruleRef: '标准发音法第 9 条（收音 ㅅ 代表音 ㄷ）' },
      { ko: '저것', pos: '代词', zh: '远处那个东西（口语 저거）', role: 'productive', hanja: null, reading: '[저걷]', ruleRef: '标准发音法第 9 条（收音 ㅅ 代表音 ㄷ）' },
      { ko: '거기', pos: '代词', zh: '那里（近听者/上文已提的地点）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '저기', pos: '代词', zh: '远处那里（离双方都远）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '이분', pos: '代词', zh: '这位（尊称）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '건물', pos: '名词', zh: '建筑物、大楼', role: 'productive', hanja: '建物', reading: null, ruleRef: null },
      { ko: '제', pos: '冠形词', zh: '我的（저의 缩略，谦称）', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '打破中文“这/那”二分：韩语把“那”严格劈成 그 和 저！',
        display: '이 책이 재미있어요.',
        gloss: '这本书很有趣。',
        body: '中文只有“这”和“那”两档，但韩语指示词严格分三档：① 이（近说话人，相当于“这”：이 책 这本书）；② 그（离听话人近，或者双方眼前看不见、刚才聊天提过的那个：그 카페 那家咖啡馆）；③ 저（离说话人和听话人都远、但双方抬眼能看见：저 건물 远处那栋大楼）。注意 이 / 그 / 저 修饰名词时，和后面的名词之间必须空一格！',
        diagram: [
          'matrix',
          '이 / 그 / 저 三分全家桶总览',
          ['类别', '이（近我）', '그（近你 / 上文已提）· 저（离双方远）'],
          ['修饰名词（必空格）', '이 책（这本书）', '그 카페（那家店）· 저 건물（远处那栋楼）'],
          ['指物（书面 / 口语）', '이것 / 이거', '그것·그거 / 저것·저거'],
          ['指地点', '여기（这里）', '거기（那里）· 저기（远处那里）'],
          ['指人（尊称 / 普通）', '이분 / 이 사람', '그분·그 사람 / 저분·저 사람']
        ],
        audio: demoAudio('이 책이 재미있어요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '头号必背铁律：眼前看不见、刚聊到过的事物，只能用 그，绝不用 저！',
        display: '그 카페가 깨끗해요.',
        gloss: '（刚才提到的）那家咖啡馆很干净。',
        body: '这是中文母语者最容易踩的大坑！如果朋友刚跟你说起一家不在眼前的咖啡馆，或你刚去过的一家餐厅，你接着评价“那家店真干净”，韩语 100% 必须用 그（그 카페가 깨끗해요.）——绝不能用 저！저 只指现在双方都能用眼睛望见的远处实物。记准这条铁律，将来 4 级看长篇阅读指代题能直接拿满分！',
        diagram: null,
        audio: demoAudio('그 카페가 깨끗해요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '指着远处的楼或景点：双方都远且看得见 → 用 저 / 저기',
        display: '저 건물이 도서관이에요.',
        gloss: '远处那栋大楼是图书馆。',
        body: '你和同学一起站在校门口，抬手指着马路对面很远的一栋楼介绍：“远处那栋大楼是图书馆。”因为大楼离你们两个人都很远，又就在视线里，这时候亮出 저：저 건물이 도서관이에요.！同理，指远处那个地方用 저기（저기에 카페가 있어요.）。',
        diagram: null,
        audio: demoAudio('저 건물이 도서관이에요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '介绍身边的老师或长辈：用尊称 이분（这位），别随便叫 이 사람',
        display: '이분은 김 선생님이에요.',
        gloss: '这位是金老师。',
        body: '最后看指人的礼貌细节：介绍同龄朋友或普通人可以说 이 사람（这个人），但向别人介绍老师、教授、长辈或客户时，请把 사람 换成尊称 분——이분（这位）、그분（那位）、저분（远处那位）！而且 이분 / 그분 / 저분 已经合成一个词，中间不空格：이분은 김 선생님이에요.。',
        diagram: null,
        audio: demoAudio('이분은 김 선생님이에요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '이것 贴上主格 이 和宾格 을 时，口语常怎么缩？',
          body: '完整书面形是 이것이（这个作主语）、이것을（这个作宾语）、이것은（至于这个）；口语里大家常缩成 이게（이것이）、이걸（이것을）、이건（이것은）！本课先把完整规范形 이것 / 그것 / 저것 和口语基础形 이거 / 그거 / 저거 认准，口语缩约 2 级会系统带练。',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'geu-vs-jeo-trap',
          title: '把上文刚提到、眼前看不见的事物误用成 저',
          body: '只要事物不在眼前、只是刚聊到或心里共知，一律只能用 그 / 거기 / 그것，绝不用 저 / 저기 / 저것！',
          counterExample: '朋友刚推荐一家餐厅，你说 저 식당（错，看不见）→ 그 식당（对）。',
          backStep: 2
        },
        {
          id: 'dem-noun-space',
          title: '修饰名词时漏掉空格（如 이책），或把 이것/이분 拆开写',
          body: '이/그/저 + 普通名词必须空一格（이 책、그 카페、저 건물）；但合成代词 이것/그것/저것、이분/그분/저분 连写不空格！',
          counterExample: '이책（漏空）→ 이 책（对）；이 것（多空）→ 이것（对）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '이것（这个）贴上主格 이 时怎么读？',
        a: '이것 的 ㅅ 收音遇元音 이 直接滑过去连读成 [이거시]（不会变代表音 [ㄷ]），但书写永远是 이것이！'
      },
      {
        q: '“我的手表”里的 제 后面要空格吗？',
        a: '要空一格！제（我的）修饰后面的名词，写作 제 시계（我的手表）、제 이름（我的名字），和 이 책 一样中间留一格空格。'
      }
    ],
    l1Trap: '中文只有“这/那”两档，初学者最容易把“那”全部随手翻成 저，导致聊起不在眼前的事情时说错；只要记住“看得见的远处用 저，近你或聊起过的用 그”，三档立刻泾渭分明。',
    compareJa: {
      text: '和日语的「こ・そ・あ」体系（これ/それ/あれ、ここ/そこ/あそこ、この/その/あの）100% 完美对应！이 = こ、그 = そ、저 = あ，连“上文已提只能用 그/そ”这条规则都分毫不差！',
      examples: [
        ['この本は面白いです。', '이 책이 재미있어요.'],
        ['あの建物は図書館です。', '저 건물이 도서관이에요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'geu-vs-jeo-trap',
        prompt: '朋友刚才向你推荐了一家不在眼前的咖啡馆，你接着问“那家咖啡馆干净吗？”，应该用哪一个指示词？',
        audio: null,
        choices: [
          choice('그 카페가 깨끗해요?', true, '满分判断！不在眼前、只是上文刚提到过的事物，韩语只能用 그。', 2),
          choice('저 카페가 깨끗해요?', false, '저 只指双方现在都能用眼睛望见的远处实物，不能指代不在眼前的上文话题。请改用 그。回看第 2 步。', 2),
          choice('이 카페가 깨끗해요?', false, '이 指离说话人很近的眼前事物，不符合刚才提及的远方门店。上文已提请改用 그。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'spacing',
        backStep: 1,
        trapId: 'dem-noun-space',
        prompt: '下面哪一组指示词的空格完全符合韩文正字法规范？',
        audio: null,
        choices: [
          choice('이 책 / 이것 / 이분', true, '全部规范！修饰独立名词时空格（이 책），合成代词连写不空格（이것 / 이분）。', 1),
          choice('이책 / 이 것 / 이 분', false, '正好把该空格和不该空格的地方全写反了。记住 이+普通名词空一格，이것/이분 连写。回看第 1 步。', 1),
          choice('이책 / 이것 / 이분', false, '이것 和 이분 对了，但 이 和普通名词 책 之间漏了空格。在 이 与 책 之间补一格空格。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'register',
        backStep: 4,
        trapId: 'dem-noun-space',
        prompt: '向新同学礼貌介绍站在你身边的金老师，哪一句称呼最得体？',
        audio: null,
        choices: [
          choice('이분은 김 선생님이에요.', true, '敬重自然！介绍身边老师用尊称 이분，姓与头衔间留一格空格。', 4),
          choice('이 사람은 김 선생님이에요.', false, '对老师用普通指人的 이 사람 显得不够尊重。介绍老师或长辈请把 사람 换成尊称 분。回看第 4 步。', 4),
          choice('저분은 김 선생님이에요.', false, '老师正站在你身边而不是远处，不应该用远指 저분。近在身边请换用 이분。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'dem-noun-space',
      prompt: '手里拎着自己身边的书包，用完整日常礼貌体写出：“这个书包大。”（这 + 空格 + 书包 + 主格助词 + 大，加半角句号）',
      accepted: ['이 가방이 커요.'],
      acceptableNotes: '指示冠形词 이 与名词“书包”间空一格，“书包”有收音贴 이，“大”完成 ㅡ 脱落。',
      hint: '在自己身边的事物用近指指示词，与名词之间留一格空格。',
      modelWhy: '近指 이 空一格修饰 가방，闭音节主语贴 이，크다 脱 ㅡ 变 커요。',
      rubric: ['이 与名词之间留一格空格。', '主格助词、动词变形与句号无误。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'geu-vs-jeo-trap',
        prompt: '延时回忆：朋友刚聊到昨天吃的一道菜（不在眼前），你接着说：“那道食物好吃。”（那 + 空格 + 食物 + 主格助词 + 好吃）',
        accepted: ['그 음식이 맛있어요.'],
        acceptableNotes: '上文已提、不在眼前必须用 그，与名词间空一格，“食物”有收音贴 이。',
        hint: '眼前看不见、刚聊到过的事物只能用哪一个指示词？',
        modelWhy: '上文指代用 그 空一格接 음식，闭音节贴 이，맛있다 变 맛있어요。',
        rubric: ['准确选用 그 而非 저。', '空格、助词与形容词拼写无误。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'geu-vs-jeo-trap',
        prompt: '间隔复测：你和朋友一起望向远处的大楼，写出：“（远处）那栋大楼是医院。”（那 + 空格 + 大楼 + 主格助词 + 医院 + 肯定判断尾）',
        accepted: ['저 건물이 병원이에요.'],
        acceptableNotes: '双方都能看见的远处大楼用 저，与“大楼”间空一格；“医院”有收音紧贴 이에요。',
        hint: '离双方都远但就在视野里，用远指指示词；注意“大楼”和“医院”都有收音。',
        modelWhy: '远指 저 修饰 건물，闭音节主语贴 이，闭音节名词紧贴 이에요。',
        rubric: ['准确选用 저 并留空格。', '主格助词与判断句尾收音匹配无误。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'geu-vs-jeo-trap',
        prompt: '远期保持：朋友刚提到他家附近（不在眼前），你说：“那里有银行。”（那里 + 空间助词 + 银行 + 主格助词 + 有）',
        accepted: ['거기에 은행이 있어요.'],
        acceptableNotes: '上文提到的地点用 거기 紧贴 에，“银行”有收音贴 이。',
        hint: '不在眼前、刚提到的“那里”用 거기，后面紧贴静态空间助词。',
        modelWhy: '中指地点代词 거기 紧贴 에，存在物 은행 贴闭音节主格 이。',
        rubric: ['准确选用 거기 紧贴 에。', '存在句助词与句号无误。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'geu-vs-jeo-trap',
        prompt: '错后变式：指着马路远方看得见的绿地，写出：“（远处）那里有公园。”（远处那里 + 空间助词 + 公园 + 主格助词 + 有）',
        accepted: ['저기에 공원이 있어요.'],
        acceptableNotes: '远指地点代词 저기 紧贴 에，“公园”有收音贴 이。',
        hint: '离双方都远且看得见的“那里”用 저기，紧贴静态存在助词。',
        modelWhy: '远指地点 저기 紧贴 에，存在物 공원 贴闭音节主格 이。',
        rubric: ['准确选用 저기 并紧贴 에。', '存在句结构与句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'dem-noun-space',
        prompt: '错后变式：用完整形指物代词说出：“这个是我的手表。”（完整形“这个”+ 主格助词 + 我的 + 空格 + 手表 + 肯定判断尾）',
        accepted: ['이것이 제 시계예요.'],
        acceptableNotes: '合成指物代词连写并贴闭音节主格，“我的”与“手表”间空一格，“手表”无收音紧贴开音节肯定判断尾。',
        hint: '本题用完整形指物代词（连写不空格，末格有收音），再接“我的 + 空格 + 手表”。',
        modelWhy: '完整形指物代词连写贴闭音节主格，“我的”空一格修饰无收音名词并紧贴开音节判断句尾。',
        rubric: ['合成指物代词连写与“我的”后空格均规范。', '主格与判断句尾收音匹配无误。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：이/그/저 距离与篇章指代选择', '阅读：指示代词回指确认']
    }
  },

  // Lesson 142: l1-scene-campus-office — 场景 2：校园课堂、办公空间定位与“用韩语问韩语”
  {
    lessonNo: 142,
    lessonId: 'l1-scene-campus-office',
    stage: 'topik1-1',
    unitId: 'u1-05',
    edition: 1,
    title: '场景 2：校园办公定位与“用韩语问韩语”',
    focus: '整合校园/办公高频词与方位定位，并掌握自学者最强元交际句「이거 한국어로 뭐예요?」',
    goal: '在教室、图书馆与办公室里独立寻人找物、礼貌提问，并从此具备“直接用韩语向韩国人问生词”的自主学习超能力。',
    prerequisites: ['l1-greetings-chunks', 'l1-position-nouns', 'l1-e-vs-eseo-faq', 'l1-demonstratives-triad'],
    register: ['해요체'],
    vocabNew: [
      { ko: '질문', pos: '名词', zh: '问题、提问', role: 'productive', hanja: '質問', reading: null, ruleRef: null },
      { ko: '사무실', pos: '名词', zh: '办公室', role: 'productive', hanja: '事務室', reading: null, ruleRef: null },
      { ko: '화장실', pos: '名词', zh: '洗手间、卫生间', role: 'productive', hanja: '化粧室', reading: null, ruleRef: null },
      { ko: '공책', pos: '名词', zh: '笔记本、练习本', role: 'productive', hanja: '空冊', reading: null, ruleRef: null },
      { ko: '칠판', pos: '名词', zh: '黑板', role: 'productive', hanja: '漆板', reading: null, ruleRef: null },
      { ko: '한국어로', pos: '副词短语', zh: '用韩语（整块先用，1.8 单元详拆 로）', role: 'productive', hanja: '韓國語로', reading: '[한구거로]', ruleRef: '标准发音法第 13 条（连读）' },
      { ko: '잠깐만', pos: '副词', zh: '稍微、请等一下', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '기다리다', pos: '动词', zh: '等待', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '赋予自学者超能力：直接用韩语问韩语「이거 한국어로 뭐예요?」',
        display: '이거 한국어로 뭐예요?',
        gloss: '这个用韩语怎么说？',
        body: '恭喜来到阶段 1 第二个实战场景！在真实校园、公司或旅行中，最能让你的韩语突飞猛进的一句救命问话就是：이거 한국어로 뭐예요?（这个用韩语是什么/怎么说？）。한국어로 意思是“用韩语”（工具/语言助词 로 将在单元 1.8 展开，今天先整块拿下！）。看见不认识的东西，随手指着问一句，韩国朋友和老师就是你最好的活词典！',
        diagram: [
          'flow',
          '校园 / 办公四大高频实战句',
          ['用韩语问词义', '이거 한국어로 뭐예요?', '把 이거 换 그거/저거 即可问远处'],
          ['课堂举手发问', '질문이 있어요.', '礼貌示意自己有疑问'],
          ['寻人找场所', '화장실이 어디에 있어요?', '套用「场所이/가 어디에 있어요?」'],
          ['请对方稍等', '잠깐만 기다려 주세요.', '整块先用，礼貌缓冲']
        ],
        audio: demoAudio('이거 한국어로 뭐예요?')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '课堂与会议举手示意：질문이 있어요.',
        display: '질문이 있어요.',
        gloss: '我有问题（想提问）。',
        body: '上课时没听懂，或开会时想插话请教，先礼貌叫一声头衔，再说 질문이 있어요.（我有问题）。复盘第 120 课铁律：질문（问题）是存在物，前面紧贴闭音节主格助词 이，绝不贴宾格 을！',
        diagram: null,
        audio: demoAudio('질문이 있어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '找洗手间、办公室与教室：场所이/가 어디에 있어요?',
        display: '화장실이 어디에 있어요?',
        gloss: '洗手间在哪里？',
        body: '到了新校区、图书馆或写字楼，张口就能用的万能寻路问句：화장실이 어디에 있어요?（洗手间在哪里？）、교실이 어디에 있어요?（教室在哪里？）。听懂对方回答时，耳朵立刻抓本单元刚练熟的方位词（옆에 旁边、앞에 前面、뒤에 后面、안에 里面），就能一步找准！',
        diagram: [
          'matrix',
          '一问一答：校园与办公定位模板',
          ['问位置', '화장실이 어디에 있어요?', '场所 + 이/가 + 어디에 있어요?'],
          ['答相对位置', '도서관 옆에 있어요.', '参照物 + 空格 + 方位词에 있어요.'],
          ['答物品定位', '책이 탁자 위에 있어요.', '物品 + 이/가 + 参照物 ␣ 方位词에 있어요.']
        ],
        audio: demoAudio('화장실이 어디에 있어요?')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '请对方稍等片刻的礼貌缓冲句：잠깐만 기다려 주세요.',
        display: '잠깐만 기다려 주세요.',
        gloss: '请稍等一下。',
        body: '在办公室帮同事查资料，或在柜台找证件时，顺口说一句 잠깐만 기다려 주세요.（请稍微等一下），瞬间让对话从容礼貌。기다리다（等待）遇上礼貌请求结构 -아/어 주세요 缩约成 기다려 주세요.（请求句体系将在单元 1.12 完整推导，今天先整块听懂跟说，能立刻派上用场！）。',
        diagram: null,
        audio: demoAudio('잠깐만 기다려 주세요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么在校园里问“黑板在哪”“笔记本在哪”有时用 이/가，有时用 은/는？',
          body: '如果你先指着刚聊到的特定对象问“至于洗手间嘛，在哪儿呢？”，韩国人也常说 화장실은 어디에 있어요?（带话题承接）；首次客观询问则用 화장실이 어디에 있어요?。两个都自然地道，正好呼应上一单元的焦点原理！',
          backStep: 3
        }
      ],
      traps: [
        {
          id: 'meta-question-space',
          title: '把 이거 한국어로 뭐예요? 漏掉空格，或把 한국어로 写成 한국어에',
          body: '“用某种语言”固定用 한국어로（不加空格粘在语言名后），与前后的 이거 和 뭐예요? 各留一格空格。',
          counterExample: '이거 한국어에 뭐예요?（错）→ 이거 한국어로 뭐예요?（对）。',
          backStep: 1
        },
        {
          id: 'campus-particle-trap',
          title: '问位置或提问题时漏掉主格助词，或把 질문 误贴宾格 을',
          body: '질문이 있어요. 和 화장실이 어디에 있어요? 都是存在句，主语必须贴 이/가，绝不能写 질문을 있어요.。',
          counterExample: '질문을 있어요.（错）→ 질문이 있어요.（对）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '如果问的对象是老师本人“老师在办公室吗？”，以后要换敬语吗？',
        a: '非常敏锐！现阶段还没系统学主语敬语 -(으)시- 和 계시다 完整搭配，所以本课先用普通存在句练稳地点定位结构；到了单元 1.13（第 186 课）就会升级成更敬重的 선생님이 사무실에 계세요.！'
      },
      {
        q: '“请稍等”里的 잠깐만 可以只说 잠깐만요! 吗？',
        a: '可以！日常口语里赶着叫住别人或请人停一下，常简短说 잠깐만요!（等一下！），完整礼貌请求则说 잠깐만 기다려 주세요.。'
      }
    ],
    l1Trap: '中文“这个用韩语怎么说”里有“用”和“怎么说”，初学者容易直译塞进 어떻게；韩语最地道、最简短的说法反而是“这个用韩语是什么？”——이거 한국어로 뭐예요?！',
    compareJa: {
      text: '和日语「これは韓国語で何ですか（이거 한국어로 뭐예요?）」完全对应！日语用「で」表语言工具，韩语用「로」（한국어로）；提问“有什么问题”也同样用主格「質問があります（질문이 있어요.）」。',
      examples: [
        ['これは韓国語で何ですか。', '이거 한국어로 뭐예요?'],
        ['トイレはどこにありますか。', '화장실이 어디에 있어요?']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'register',
        backStep: 1,
        trapId: 'meta-question-space',
        prompt: '你在首尔文具店看见一样不认识的东西，想直接用韩语问店员“这个用韩语怎么说？”，选哪一句最地道？',
        audio: null,
        choices: [
          choice('이거 한국어로 뭐예요?', true, '满分地道！以后在韩国随时随地都能用这句自主学新词。', 1),
          choice('이거 한국어에 뭐예요?', false, '你把表语言工具的 로 错写成了地点助词 에。表示“用韩语”请记牢 한국어로。回看第 1 步。', 1),
          choice('이거 한국어로 어디예요?', false, '你把疑问词用成了“哪里”，句意不通。询问词义名称请用“什么（뭐예요?）”。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'campus-particle-trap',
        prompt: '课堂上想礼貌示意“我有问题”，下面哪一句语法完全正确？',
        audio: null,
        choices: [
          choice('질문이 있어요.', true, '标准！存在物“问题”末格有收音，配闭音节主格助词 이。', 2),
          choice('질문을 있어요.', false, '你照中文“有+宾语”错贴了宾格助词 을。存在词 있어요 前面永远贴主格助词。回看第 2 步。', 2),
          choice('질문가 있어요.', false, '질문 末格 문 底下有收音 ㄴ，不能贴无收音主格 가。有收音请换贴 이。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'spacing',
        backStep: 3,
        trapId: 'campus-particle-trap',
        prompt: '同事向你打听办公室在哪，对方问“洗手间在哪里？”的规范完整写法是？',
        audio: null,
        choices: [
          choice('화장실이 어디에 있어요?', true, '全部规范！主语贴闭音节主格 이，地点疑问词紧贴 에，词块间空格清晰。', 3),
          choice('화장실이 어디에서 있어요?', false, '询问静态所在位置不能用动作场所助词 에서。静态存在请改用 에。回看第 3 步。', 3),
          choice('화장실이 어디 에 있어요?', false, '你在地点疑问词和助词 에 之间多留了空格。助词永远紧贴前词不空格。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 3,
      trapId: 'campus-particle-trap',
      prompt: '校园/办公实战：用完整日常礼貌体询问“办公室在哪里？”（办公室 + 主格助词 + 哪里 + 空间助词 + 在，加半角问号）',
      accepted: ['사무실이 어디에 있어요?'],
      acceptableNotes: '“办公室”有收音贴闭音节主格，“哪里”紧贴静态空间助词 에，句末加半角问号。',
      hint: '套用第 3 步万能寻路句「场所 + 主格助词 + 어디에 있어요?」。',
      modelWhy: '闭音节主语贴 이，静态位置询问用 어디에 있어요?。',
      rubric: ['主格助词与静态空间助词无误。', '空格与半角问号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'meta-question-space',
        prompt: '延时回忆：指着对方手里的物品，用口语指示词问：“那个用韩语怎么说？”（口语“那个”+ 用韩语 + 什么 + 日常判断尾，加半角问号）',
        accepted: ['그거 한국어로 뭐예요?'],
        acceptableNotes: '近听者用中指口语代词，空一格接“用韩语”副词短语，再空一格接口语疑问判断尾。',
        hint: '物体靠近听话人时把“这个”换成中指口语代词，后面照套本课救命问句。',
        modelWhy: '中指口语代词配语言工具短语与口语疑问判断尾，三块间各空一格。',
        rubric: ['中指口语代词选用无误。', '三处词块空格与半角问号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'campus-particle-trap',
        prompt: '间隔复测：回答同学寻物，用完整日常礼貌体写出：“笔记本在桌子上。”（笔记本 + 主格助词 + 桌子 + 空格 + 上面 + 助词 + 在）',
        accepted: ['공책이 탁자 위에 있어요.'],
        acceptableNotes: '“笔记本”有收音贴 이，“桌子”与“上面”空一格，助词 에 紧贴方位词。',
        hint: '主语“笔记本”末格有收音，后面套用「参照物 + 空格 + 方位词에 있어요.」。',
        modelWhy: '存在物贴闭音节主格 이，定位结构遵循「N ␣ 方位词에」规范。',
        rubric: ['主格助词与方位空格无误。', '拼写与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'campus-particle-trap',
        prompt: '远期保持：课堂上举手礼貌示意：“老师，我有问题。”（用「老师头衔, 问题 + 主格助词 + 有.」格式）',
        accepted: ['선생님, 질문이 있어요.'],
        acceptableNotes: '头衔后紧跟半角逗号和空格，“问题”有收音贴闭音节主格 이。',
        hint: '先写老师头衔加半角逗号和空格，再写出存在句“有问题”。',
        modelWhy: '称呼后加逗号空格，存在物 질문 贴闭音节主格 이 接 있어요。',
        rubric: ['逗号空格与主格助词准确。', '拼写与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'campus-particle-trap',
        prompt: '错后变式：给新同学指路，用完整礼貌体写出：“洗手间在图书馆旁边。”（洗手间 + 主格助词 + 图书馆 + 空格 + 旁边 + 助词 + 在）',
        accepted: ['화장실이 도서관 옆에 있어요.'],
        acceptableNotes: '“洗手间”有收音贴 이，“图书馆”与“旁边”间空一格，“旁边”保留 ㅍ 收音紧贴 에。',
        hint: '注意“洗手间”有收音，“旁边”原收音是 ㅍ 且与“图书馆”间留一格空格。',
        modelWhy: '存在物贴闭音节主格 이，方位词 옆 保留 ㅍ 紧贴 에。',
        rubric: ['主格与方位词原收音无误。', '全部空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'campus-particle-trap',
        prompt: '错后变式：告知同学老师的位置，用基础存在句写出：“老师在办公室里。”（老师 + 主格助词 + 办公室 + 静态空间助词 + 在）',
        accepted: ['선생님이 사무실에 있어요.'],
        acceptableNotes: '“老师”有收音贴 이，“办公室”紧贴静态空间助词 에。',
        hint: '静态位置存在句，给“老师”贴闭音节主格，“办公室”紧贴 에。',
        modelWhy: '主语贴闭音节主格 이，静态所在场所紧贴 에 接 있어요。',
        rubric: ['主格与静态空间助词准确。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['口语/语用：校园办公寻人寻物与元交际提问', '听力：室内与建筑方位指引理解']
    }
  },

  // ===========================================================================
  // Unit 1.6 (Lessons 143–147): 否定表达全系统（彻底根治 안 공부해요 顽疾）
  // ===========================================================================

  // Lesson 143: l1-neg-an-short — 主观否定 안 与 N하다 分裂铁律
  {
    lessonNo: 143,
    lessonId: 'l1-neg-an-short',
    stage: 'topik1-1',
    unitId: 'u1-06',
    edition: 1,
    title: '主观否定 안 与 N하다 分裂铁律',
    focus: '短否定 안 放谓词前；名词+하다 动词必须拆开把 안 塞中间（공부 안 해요），形容词性 하다 不拆',
    goal: '把普通动词、名词+하다 动词和形容词准确改成短否定 안，彻底根治中文母语者头号高频病句「안 공부해요」。',
    prerequisites: ['l1-haeyo-haeyo', 'l1-haeyo-eu-drop'],
    register: ['해요체'],
    vocabNew: [
      { ko: '안', pos: '副词', zh: '不（主观意愿或一般事实否定）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '피곤하다', pos: '形容词', zh: '累、疲倦', role: 'productive', hanja: '疲困하다', reading: null, ruleRef: null },
      { ko: '조용하다', pos: '形容词', zh: '安静', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '복잡하다', pos: '形容词', zh: '复杂、拥挤', role: 'productive', hanja: '複雜하다', reading: '[복짜파다]', ruleRef: '标准发音法第 12、23 条' },
      { ko: '공부', pos: '名词', zh: '学习、功课', role: 'productive', hanja: '工夫', reading: null, ruleRef: null },
      { ko: '운동', pos: '名词', zh: '运动、锻炼', role: 'productive', hanja: '運動', reading: null, ruleRef: null },
      { ko: '청소', pos: '名词', zh: '打扫、清扫', role: 'receptive', hanja: '淸掃', reading: null, ruleRef: null },
      { ko: '요리', pos: '名词', zh: '料理、做饭', role: 'receptive', hanja: '料理', reading: null, ruleRef: null, reviewOf: 'l1-formal-vs-polite' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '普通动词与形容词最简单：直接把「안 ␣」放在最前面！',
        display: '안 가요.',
        gloss: '不去。',
        body: '表达主观上“不想做 / 不那样做”或客观上“不贵 / 不大”，最常用的短否定就是副词 안！放在普通动词或形容词正前方，中间空一格即可：안 가요.（不去）、안 먹어요.（不吃）、안 비싸요.（不贵）、안 커요.（不大）。注意 안 与后面的谓词之间必须留一格空格！',
        diagram: [
          'matrix',
          '短否定 안 放哪儿？三类词一眼分清',
          ['词类', '안 放哪里？', '正确示范（对比常见错）'],
          ['普通动/形容词', '안 ␣ 谓词', '안 가요. / 안 비싸요.'],
          ['名词 + 하다 动词', '名词 ␣ 안 ␣ 해요！', '공부 안 해요.（绝不写 안 공부해요！）'],
          ['形容词性 하다 & 좋아하다', '不可拆！안 ␣ 整词', '안 피곤해요. / 안 친절해요. / 안 좋아해요.']
        ],
        audio: demoAudio('안 가요.')
      },
      {
        stepNo: 2,
        kind: 'boundary',
        title: '全网头号中式病句终结者：N하다 动词必须劈开把 안 放中间！',
        display: '공부 안 해요.',
        gloss: '不学习。',
        body: '敲黑板！中文说“不学习”，很多初学者直接把 안 堆在最前面写成 안 공부해요——这是韩语里非常扎眼的病句！为什么？因为 공부（学习）本质是名词，하다（做）才是真正的动作动词，副词 안 只能修饰动词 해요，不能跑去修饰名词！所以必须把 N하다 劈开，把 안 塞在中间：공부 안 해요.（或带宾格 공부를 안 해요.）、청소 안 해요.（不打扫）。',
        diagram: [
          'flow',
          '为什么必须写成 공부 안 해요.？',
          ['拆开看结构', '공부（名词：功课）+ 해요（动词：做）', '안 只能修饰动词 해요'],
          ['正确塞法', '공부 ␣ 안 ␣ 해요.', '也可带宾格：공부를 안 해요.'],
          ['红线禁区', '안 공부해요.（错！）', '副词不能直接站名词前面']
        ],
        audio: demoAudio('공부 안 해요.')
      },
      {
        stepNo: 3,
        kind: 'contrast',
        title: '普通形容词直接前置：안 비싸요.（不贵）',
        display: '안 비싸요.',
        gloss: '不贵。',
        body: '形容词表示状态性质，直接把「안 ␣」贴在形容词前面即可：안 비싸요.（不贵）、안 바빠요.（不忙）、안 멀어요.（不远）。前面加上主语就是完整句，例如 과일이 안 비싸요.（水果不贵）。',
        diagram: null,
        audio: demoAudio('안 비싸요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '关键反例：形容词性 하다（피곤하다/깨끗하다）和 좋아하다 绝不拆开！',
        display: '안 피곤해요.',
        gloss: '不累。',
        body: '千万别一见 하다 就乱劈！像 피곤하다（累）、깨끗하다（干净）、친절하다（亲切）、조용하다（安静）、복잡하다（拥挤）这些形容词，前面的 피곤、깨끗、조용 不是能单独拿来做动作的宾语名词，整词密不可分，所以 안 放最前面：안 피곤해요.、안 복잡해요.！另外动词 좋아하다（喜欢）前面的 좋아 也不是名词，同样不可拆，写 안 좋아해요.！',
        diagram: null,
        audio: demoAudio('안 피곤해요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '一秒分辨一个 하다 词到底能不能拆开塞 안？',
          body: '做个超好用的小测试：看看把 하다 去掉后，前面那块能不能当成“可做的事情”接上 을/를 하다（比如 공부를 하다 学习、운동을 하다 做运动、요리를 하다 做料理、전화를 하다 打电话）？能接 → 就必须劈开塞 안（공부 안 해요.）！不能接（没人说 깨끗을 하다 或 피곤을 하다 或 좋아를 하다）→ 就整词放 안 后面（안 피곤해요. / 안 좋아해요.）！',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'an-gongbuhaeyo-trap',
          title: '忘了拆开 N하다 动词，写出 안 공부해요 / 안 운동해요',
          body: '由“可独立名词 + 하다”构成的动作动词（공부하다、운동하다、요리하다、전화하다、청소하다 等）用短否定 안 时，必须拆开写成「名词 ␣ 안 ␣ 해요」。',
          counterExample: '안 공부해요.（错！）→ 공부 안 해요.（对）。',
          backStep: 2
        },
        {
          id: 'split-adj-hada-trap',
          title: '把形容词性 하다 或 좋아하다 误拆成 피곤 안 해요 / 좋아 안 해요',
          body: '形容词性 하다（피곤하다 / 깨끗하다 / 친절하다 / 조용하다）与 좋아하다 不可拆开，안 必须放在整个词的前面。',
          counterExample: '피곤 안 해요.（错！）→ 안 피곤해요.（对）；좋아 안 해요.（错！）→ 안 좋아해요.（对）。',
          backStep: 4
        },
        {
          id: 'an-space-trap',
          title: '把否定副词 안 和后面的谓词粘连不空格，或用于名词判断句',
          body: '副词 안 前后各留一格空格（안 가요. / 공부 안 해요.）；且名词判断句绝不用 안（不能说 안 학생이에요，必须用 학생이 아니에요.）。',
          counterExample: '안가요.（漏空）→ 안 가요.（规范）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '공부 안 해요. 和 공부를 안 해요. 哪个更对？',
        a: '两个都 100% 正确！日常口语里省略宾格说 공부 안 해요. 更轻快常见，保留宾格说 공부를 안 해요. 更饱满清晰，考试写作两者皆可。'
      },
      {
        q: '如果我碰到生词实在拿不准这个 하다 词能不能拆，有没有百分百不出错的办法？',
        a: '有！下一课学的通用长否定「-지 않아요」（공부하지 않아요 / 피곤하지 않아요）不管什么动词形容词一律不拆，直接粘词干后面，零踩坑！'
      }
    ],
    l1Trap: '中文“不学习 / 不运动 / 不做饭”全部把“不”放最前面，极易诱发 안 공부해요 这类病句；记住“可做之事 N하다 劈开放中间，状态形容词 하다 与 좋아하다 整体放后面”。',
    compareJa: {
      text: '日语把否定接在动词末尾（「勉強しません」「疲れません」），不需要在词中间插否定副词；韩语短否定 안 放在动词前，因此碰到“名词 + 하다”必须劈开插在 해요 前面。',
      examples: [
        ['勉強しません。', '공부 안 해요.'],
        ['疲れません。', '안 피곤해요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'an-gongbuhaeyo-trap',
        prompt: '用短否定「안」表达“不学习”，下面哪一句语法完全正确？',
        audio: null,
        choices: [
          choice('공부 안 해요.', true, '标准地道！名词 공부 和动词 해요 拆开，把副词 안 放在 해요 前面。', 2),
          choice('안 공부해요.', false, '这是最常见的中式病句：안 不能直接站在名词 공부 前面。把名词和 해요 拆开，把 안 放中间。回看第 2 步。', 2),
          choice('공부 안해요.', false, '拆对位置了，但把副词 안 和动词 해요 粘在了一起。副词 안 前后都要留一格空格。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'split-adj-hada-trap',
        prompt: '想用短否定「안」说“不累”，下面哪一句正确？',
        audio: null,
        choices: [
          choice('안 피곤해요.', true, '非常准确！피곤하다 是不可拆的形容词，안 直接放在整词前面。', 4),
          choice('피곤 안 해요.', false, '你把形容词误当成 N하다 动词拆开了。피곤 不能单独当宾语做动作，整词放 안 后面即可。回看第 4 步。', 4),
          choice('안피곤해요.', false, '位置放对了，但漏掉了副词 안 后面的空格。在 안 和 피곤해요 之间补一格空格。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'split-adj-hada-trap',
        prompt: '下面哪一组短否定「안」全部正确（一个都没拆错）？',
        audio: null,
        choices: [
          choice('청소 안 해요. / 안 친절해요. / 안 좋아해요.', true, '全对通关！可拆动作 N하다 塞中间，形容词 하다 与 좋아하다 整体前置。', 4),
          choice('안 청소해요. / 안 친절해요. / 안 좋아해요.', false, '청소하다 是“打扫(名词)+하다”，短否定时不能把 안 堆在最前面。请把 청소 和 해요 拆开。回看第 2 步。', 2),
          choice('청소 안 해요. / 안 친절해요. / 좋아 안 해요.', false, '前两个对了，但 좋아하다 的 좋아 不是名词，绝不能拆成 좋아 안 해요。请改写为 안 좋아해요.。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'an-space-trap',
      prompt: '独立改写：用短否定「안」写出日常礼貌句“不吃饭。”（饭 + 宾语助词 + 不 + 吃，句末加半角句号）',
      accepted: ['밥을 안 먹어요.'],
      acceptableNotes: '普通动词直接把副词 안 放在动词正前方并前后各空一格。',
      hint: '“吃”是普通动词，直接把短否定副词放在动词前面空一格。',
      modelWhy: '普通他动词短否定将副词 안 置于动词前，宾语贴闭音节宾格。',
      rubric: ['宾格助词与短否定位置准确。', '副词前后空格与句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'an-gongbuhaeyo-trap',
        prompt: '延时回忆：用短否定「안」写出“不运动。”（注意 N하다 动词分裂规律，加半角句号）',
        accepted: ['운동 안 해요.', '운동을 안 해요.'],
        acceptableNotes: '必须把名词和 해요 拆开把 안 放中间，省宾格与带宾格均接受。',
        hint: '“运动”是“名词 + 하다”动词，短否定时必须劈开把 안 塞在中间！',
        modelWhy: 'N하다 动词短否定须拆开将 안 置于 해요 前，各词块间空一格。',
        rubric: ['正确拆开 N하다，不误作前置。', '两处空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'split-adj-hada-trap',
        prompt: '间隔复测：用短否定「안」写出“房间不干净。”（房间 + 主格助词 + 不 + 干净）',
        accepted: ['방이 안 깨끗해요.'],
        acceptableNotes: '“干净”是不可拆形容词，안 直接置于整词前面，保留 ㅅ 收音原拼写。',
        hint: '先判断“干净”是不是形容词：形容词性 하다 能不能拆开？',
        modelWhy: '主语贴闭音节主格，不可拆形容词短否定将 안 置于整词前。',
        rubric: ['形容词性 하다 整体不拆。', '主格助词、空格与原拼写无误。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'an-gongbuhaeyo-trap',
        prompt: '远期保持：用短否定「안」写出“不做饭。”（用 하다 动词，注意分裂规律）',
        accepted: ['요리 안 해요.', '요리를 안 해요.'],
        acceptableNotes: '名词“料理”与 해요 拆开，中间放短否定副词，省/带宾格均接受。',
        hint: '“做饭”是可拆的“名词 + 하다”动词，把短否定副词放在 해요 前面。',
        modelWhy: 'N하다 动词短否定劈开将 안 置于 해요 前方。',
        rubric: ['正确分裂 N하다 动词。', '空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'split-adj-hada-trap',
        prompt: '错后变式：用短否定「안」写出“不喜欢咖啡。”（咖啡 + 宾语助词 + 不 + 喜欢）',
        accepted: ['커피를 안 좋아해요.'],
        acceptableNotes: '“喜欢”虽以 하다 结尾但不可拆开，안 必须放整个动词前面。',
        hint: '牢记“喜欢”不是可拆的“名词 + 하다”，短否定放整个动词前。',
        modelWhy: '宾语贴无收音宾格，不可拆动词 좋아하다 前直接置 안。',
        rubric: ['不误拆 좋아하다。', '宾格、空格与句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'split-adj-hada-trap',
        prompt: '错后变式：用短否定「안」写出“图书馆不安静。”（图书馆 + 主格助词 + 不 + 安静）',
        accepted: ['도서관이 안 조용해요.'],
        acceptableNotes: '“安静”是不可拆形容词性 하다，안 放整词前空一格。',
        hint: '“图书馆”末格有收音，“安静”是状态形容词，不拆开。',
        modelWhy: '闭音节主语贴 이，不可拆形容词前直接放 안 空一格。',
        rubric: ['主格与不可拆形容词短否定无误。', '空格与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：短否定 안 位置与 N하다 分裂正误辨析', '写作：基础日常否定表达']
    }
  },

  // Lesson 144: l1-neg-ji-anta — 通用长否定 -지 않다
  {
    lessonNo: 144,
    lessonId: 'l1-neg-ji-anta',
    stage: 'topik1-1',
    unitId: 'u1-06',
    edition: 1,
    title: '通用长否定 -지 않다',
    focus: '词干直连 -지 않아요 / -지 않습니다，万能不拆词，并划清 아니다/없다/모르다 专属否定边界',
    goal: '用「词干 + -지 ␣ 않아요/않습니다」流畅否定任何动词与形容词，同时牢记有专属否定词的三组例外。',
    prerequisites: ['ref-p09-double-nh-lh', 'l1-neg-an-short'],
    register: ['해요체', '하십시오체'],
    vocabNew: [
      { ko: '않다', pos: '补助谓词', zh: '不……（接在 -지 后构成长否定）', role: 'productive', hanja: null, reading: '[안타]', ruleRef: '标准发音法第 12 条（专题 R09）' },
      { ko: '모르다', pos: '动词', zh: '不知道、不懂（알다 的反义否定词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '높다', pos: '形容词', zh: '高（山、建筑、价格等）', role: 'productive', hanja: null, reading: '[놉따]', ruleRef: '标准发音法第 9、23 条' },
      { ko: '넓다', pos: '形容词', zh: '宽敞、宽广', role: 'productive', hanja: null, reading: '[널따]', ruleRef: '标准发音法第 10、23 条（专题 R07）' },
      { ko: '짧다', pos: '形容词', zh: '短', role: 'productive', hanja: null, reading: '[짤따]', ruleRef: '标准发音法第 10、23 条（专题 R07）' },
      { ko: '늦다', pos: '形容词', zh: '晚、迟', role: 'productive', hanja: null, reading: '[늗따]', ruleRef: '标准发音法第 9、23 条' },
      { ko: '일찍', pos: '副词', zh: '早、提早', role: 'receptive', hanja: null, reading: '[일찍]', ruleRef: '标准发音法第 23 条' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '全能省心公式：去 다 → 粘 -지 → 空一格 → 않아요 / 않습니다！',
        display: '먹지 않아요.',
        gloss: '不吃。',
        body: '如果说短否定 안 还要琢磨 N하다 拆不拆，今天学的长否定「-지 않다」简直是全能省心外挂！不管词干有没有收音、是不是阴阳元音、是不是 ㅡ 词干或 ㄹ 词干、是不是 N하다，统统只要把词典形尾巴 다 换成 지，再空一格接 않아요.（正式体 않습니다.）！吃 먹다 → 먹지 않아요.、大 크다 → 크지 않아요.、远 멀다 → 멀지 않아요.（ㄹ 遇 ㅈ 不脱落！）。',
        diagram: [
          'flow',
          '万能长否定 -지 않다 零例外三步',
          ['1. 去掉 다', '먹다 / 크다 / 공부하다 / 멀다', '不管收音和元音，也不脱 ㅡ 或 ㄹ'],
          ['2. 紧贴 -지', '먹지 / 크지 / 공부하지 / 멀지', '-지 直接粘词干后'],
          ['3. 空格接 않다', '먹지 않아요. / 먹지 않습니다.', '读音 [안타 / 아나요]（专题 R09）']
        ],
        audio: demoAudio('먹지 않아요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: 'N하다 和多音节长词用 -지 않다 特别舒服，绝不用操心拆词！',
        display: '공부하지 않아요.',
        gloss: '不学习。',
        body: '碰到 공부하다、운동하다、피곤하다、복잡하다 这类多音节词或偏客观、偏书面的表达，韩国人极爱用 -지 않아요：공부하지 않아요.（不学习）。因为不用劈开词干，也不需要像短否定那样判断是不是可拆名词，既稳重又不会出错！读音复盘专题 R09：않아요 里的 ㅎ 遇元音脱落，顺口读作 [아나요]，但写字永远保留双收音 ㄶ！',
        diagram: null,
        audio: demoAudio('공부하지 않아요.')
      },
      {
        stepNo: 3,
        kind: 'register_switch',
        title: '秒切正式体：把 않아요 换成 않습니다（注意 ㄶ 遇 ㅅ 读 [안씀니다]）',
        display: '크지 않습니다.',
        gloss: '不大（正式体）。',
        body: '在发表、面试或公告里做正式否定，只需把 않아요 换成 않습니다.：크지 않습니다.（不大）、먹지 않습니다.（不吃）。前面词干上的 -지 丝毫不变，语体开关全部集中在最后的 않다 上，特别好记！',
        diagram: null,
        audio: demoAudio('크지 않습니다.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '三条红线边界：名词判断用 아니다，있다 用 없다，알다 用 모르다！',
        display: '잘 몰라요.',
        gloss: '不太知道（모르다 专属否定）。',
        body: '虽然 -지 않다 几乎通吃所有动词形容词，但有三大高频“自带专属否定词”的阵营千万别乱套：① 名词判断句不用 안 / -지 않다，用 N이/가 아니에요.；② “没有”不用 안 있어요 / 있지 않아요，直接用 없어요.；③ “不知道”不用 안 알아요，直接用专属反义词 모르다（日常礼貌体先整块记住 몰라요.，2 级 르 不规则会详拆）！',
        diagram: [
          'matrix',
          '三大专属否定红线（不乱套 안 / -지 않다）',
          ['肯定原形', '错误生造', '地道专属否定'],
          ['N이에요/예요（是）', '안 학생이에요（错）', '학생이 아니에요.'],
          ['있다（有/在）', '안 있어요（错）', '없어요.'],
          ['알다（知道）', '안 알아요（错）', '모르다（몰라요. / 모릅니다.）']
        ],
        audio: demoAudio('잘 몰라요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '短否定 안 和长否定 -지 않다 意思有区别吗？',
          body: '字面意思几乎完全相同！区别只在节奏和语感：短词日常口语偏爱轻快的 안（안 가요、안 먹어요、안 커요）；多音节长词（如 복잡하지 않아요、어렵지 않아요）、书面语和正式发言则更常用稳重清晰的 -지 않아요 / -지 않습니다。',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'ji-anta-space-spell',
          title: '漏掉 -지 和 않아요 之间的空格，或把 않아요 错写成 아나요 / 안아요',
          body: '-지 紧贴词干，后面必须空一格再写 않다；词干永远保留双收音 ㄶ（않아요 / 않습니다），绝不能按读音写 아나요 或写成“抱（안아요）”！',
          counterExample: '먹지않아요.（漏空）→ 먹지 않아요.（对）；먹지 안아요.（变成了“抱”）→ 먹지 않아요.（对）。',
          backStep: 1
        },
        {
          id: 'exclusive-neg-trap',
          title: '对 있다 / 알다 / 名词判断句错套 안 或 -지 않다',
          body: '“没有”固定用 없다，“不知道”固定用 모르다，“不是某物”固定用 N이/가 아니다。',
          counterExample: '잘 안 알아요.（不自然）→ 잘 몰라요.（地道）。',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '为什么不能写成 먹지 안아요？读音不是一样的吗？',
        a: '读音都读 [아나요]，但词义天差地别！안다 是动词“拥抱（안아요）”，않다 才是补助否定词“不……（않아요）”——少写一个 ㅎ，整句就闹笑话了！'
      },
      {
        q: '넓다（宽敞）和 짧다（短）遇上 -지 时，双收音 ㄼ 怎么读？',
        a: '按照专题 R07 的规律，ㄼ 默认念左边 ㄹ 并让后面 ㅈ 紧音化，所以 넓지 读 [널찌]、짧지 读 [짤찌]，书写完整保留 ㄼ！'
      }
    ],
    l1Trap: '中文母语者最容易把 않아요 听成 [아나요] 而漏掉 ㅎ（误写成 안아요“抱”），或把 -지않아요 连写漏空格；记住“词干+지 + 空格 + 双收音 ㄶ 的 않다”。',
    compareJa: {
      text: '长否定 -지 않아요 接在词干末尾的结构，和日语「〜ません / 〜くないです」一样都在句尾完成否定，且不受短否定劈开 N하다 的困扰，对习惯句尾否定的学习者非常友好。',
      examples: [
        ['食べません。', '먹지 않아요.'],
        ['大きくありません。', '크지 않습니다.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'ji-anta-space-spell',
        prompt: '把「먹다（吃）」改成长否定礼貌体，下面哪一项拼写与空格全部正确？',
        audio: null,
        choices: [
          choice('먹지 않아요.', true, '标准满分！-지 紧贴词干，空一格接保留双收音 ㄶ 的 않아요.。', 1),
          choice('먹지 안아요.', false, '你漏写了 ㅎ，안아요 意思变成了“拥抱”。长否定补助词必须保留双收音 ㄶ 写成 않아요.。回看第 1 步。', 1),
          choice('먹지않아요.', false, '拼写正确，但漏掉了 -지 和 않아요 之间的空格。按规范在 -지 后面留一格空格。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'exclusive-neg-trap',
        prompt: '想用最地道的方式说“不太知道”，下面哪一项正确？',
        audio: null,
        choices: [
          choice('잘 몰라요.', true, '地道满分！“知道（알다）”有专属反义词 모르다，日常礼貌体直接说 몰라요.。', 4),
          choice('잘 안 알아요.', false, '알다 有专属反义否定词，日常几乎不说 안 알아요。请改用专属否定词 모르다 的礼貌体。回看第 4 步。', 4),
          choice('잘 알지 안아요.', false, '不仅少用了专属词 모르다，还把 않아요 错写成了“抱（안아요）”。请直接改说 잘 몰라요.。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 1,
        trapId: 'ji-anta-space-spell',
        prompt: '把「크다（大）」和「멀다（远）」改成 -지 않아요 时，下面哪一组完全正确？',
        audio: null,
        choices: [
          choice('크지 않아요. / 멀지 않아요.', true, '全对！遇辅音 ㅈ 时既不发生 ㅡ 脱落，也不发生 ㄹ 脱落，直接去 다 贴 -지。', 1),
          choice('커지 않아요. / 머지 않아요.', false, '你误把 ㅡ 脱落和 ㄹ 脱落套在了 -지 上。遇辅音 ㅈ 时词干原封不动保留 크- 和 멀-。回看第 1 步。', 1),
          choice('크지 아나요. / 멀지 아나요.', false, '你把 ㅎ 脱落后的读音搬进了拼写。长否定句尾必须保留双收音 ㄶ 写作 않아요.。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'ji-anta-space-spell',
      prompt: '独立改写：用长否定「-지 않아요」写出“书包不大。”（书包 + 主格助词 + 大 + 长否定礼貌体，加半角句号）',
      accepted: ['가방이 크지 않아요.'],
      acceptableNotes: '“大”遇 -지 不脱 ㅡ，-지 后空一格接双收音 ㄶ 的 않아요.。',
      hint: '“大（크다）”直接去 다 贴 -지（不脱 ㅡ），空一格再接双收音长否定句尾。',
      modelWhy: '闭音节主语贴 이，크다 遇辅音 -지 保留 ㅡ，空格接 않아요.。',
      rubric: ['크지 不误脱 ㅡ，않아요. 保留双收音 ㄶ。', '两处空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'ji-anta-space-spell',
        prompt: '延时回忆：用长否定「-지 않아요」写出“不运动。”（不拆词，直接用长否定，加半角句号）',
        accepted: ['운동하지 않아요.'],
        acceptableNotes: '把“运动”的词尾 다 换成长否定后缀，再空一格接礼貌长否定词尾。',
        hint: '用长否定时 N하다 完全不用拆开，直接去词尾 다 接长否定后缀再空一格。',
        modelWhy: 'N하다 动词接 -지 않다 无需分裂词干，-지 与 않아요 间空一格。',
        rubric: ['N하다 不拆词，准确接长否定形式。', '空格与双收音 ㄶ 拼写无误。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ji-anta-space-spell',
        prompt: '间隔复测：用长否定「-지 않아요」写出“面包店不远。”（面包店 + 主格助词 + 远 + 长否定礼貌体）',
        accepted: ['빵집이 멀지 않아요.'],
        acceptableNotes: '“远（멀다）”遇 -지 保留 ㄹ 不脱落，空一格接 않아요.。',
        hint: '“面包店”末格有收音，“远”遇辅音 ㅈ 时 ㄹ 不脱落。',
        modelWhy: '闭音节主语贴 이，ㄹ 形容词遇 -지 保留 ㄹ，空格接 않아요.。',
        rubric: ['멀지 保留 ㄹ，않아요. 保留 ㄶ。', '助词、空格与句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'ji-anta-space-spell',
        prompt: '远期保持：用正式体长否定「-지 않습니다」写出“不去学校。”（学校 + 空间助词 + 去 + 正式长否定）',
        accepted: ['학교에 가지 않습니다.'],
        acceptableNotes: '目的地“学校”紧贴 에，“去”去 다 贴 -지，空一格接正式长否定 않습니다.。',
        hint: '正式体长否定只要把 않아요 换成 않습니다. 即可，注意双收音 ㄶ！',
        modelWhy: '目的地贴 에，词干接 -지 空一格接正式体 않습니다.。',
        rubric: ['正式长否定 않습니다. 拼写准确。', '助词与两处空格无误。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ji-anta-space-spell',
        prompt: '错后变式：用长否定「-지 않아요」写出“大楼不高。”（大楼 + 主格助词 + 高 + 长否定礼貌体）',
        accepted: ['건물이 높지 않아요.'],
        acceptableNotes: '“高（높다）”保留 ㅍ 收音接 -지，空一格接 않아요.。',
        hint: '“高”词干收音是 ㅍ，直接贴 -지 再空一格接长否定。',
        modelWhy: '闭音节主语贴 이，높다 保留 ㅍ 贴 -지，空格接 않아요.。',
        rubric: ['높지 与 않아요. 拼写准确。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ji-anta-space-spell',
        prompt: '错后变式：用长否定「-지 않아요」写出“教室不宽敞。”（教室 + 主格助词 + 宽敞 + 长否定礼貌体）',
        accepted: ['교실이 넓지 않아요.'],
        acceptableNotes: '“宽敞（넓다）”保留双收音 ㄼ 接 -지，空一格接 않아요.。',
        hint: '“宽敞”词干是双收音 ㄼ，保留原字形接 -지。',
        modelWhy: '闭音节主语贴 이，넓다 保留双收音 ㄼ 接 -지 空一格接 않아요.。',
        rubric: ['双收音 ㄼ 与 ㄶ 均拼写准确。', '空格与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：-지 않아요 / -지 않습니다 拼写与空格辨析', '阅读：正式体与日常体否定理解']
    }
  },

  // Lesson 145: l1-neg-mot — 能力/客观否定 못 与 -지 못하다
  {
    lessonNo: 145,
    lessonId: 'l1-neg-mot',
    stage: 'topik1-1',
    unitId: 'u1-06',
    edition: 1,
    title: '能力与客观否定 못 / -지 못하다',
    focus: '表“不会/客观条件做不到”的 못 与 -지 못하다；形容词原则不接 못；잘 못 해요 vs 잘못해요 空格大坑',
    goal: '用「못 ␣ 动词 / 名词 ␣ 못 ␣ 해요 / -지 못해요」准确表达“不会或去不了”，并一秒分清“做得不好”与“做错事”。',
    prerequisites: ['l1-neg-an-short', 'l1-neg-ji-anta'],
    register: ['해요체'],
    vocabNew: [
      { ko: '못', pos: '副词', zh: '不会、不能、没法（能力/客观条件否定）', role: 'productive', hanja: null, reading: '[몯]', ruleRef: '标准发音法第 9 条（收音 ㅅ 代表音 ㄷ）' },
      { ko: '수영하다', pos: '动词', zh: '游泳', role: 'productive', hanja: '水泳하다', reading: null, ruleRef: null },
      { ko: '운전하다', pos: '动词', zh: '开车、驾驶', role: 'productive', hanja: '運轉하다', reading: null, ruleRef: null },
      { ko: '수영', pos: '名词', zh: '游泳', role: 'productive', hanja: '水泳', reading: null, ruleRef: null },
      { ko: '운전', pos: '名词', zh: '开车、驾驶', role: 'productive', hanja: '運轉', reading: null, ruleRef: null },
      { ko: '잘못하다', pos: '动词', zh: '做错事、犯错（连写无空格！）', role: 'productive', hanja: null, reading: '[잘모타다]', ruleRef: '标准发音法第 9、12 条' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '能力不足或客观受限：把 안 换成 못（去不了 / 不会）！',
        display: '못 가요.',
        gloss: '去不了（不是不想去，是没法去）。',
        body: '中文里“我不去”和“我去不了 / 我不会游”含义差很多；韩语把后者专门交给副词 못（发 [몯]）！它的摆放位置和 안 一模一样：① 普通动词放前面空一格：못 가요.（去不了）、못 먹어요.（吃不下/不能吃）；② N하다 动词同样必须劈开放中间：수영 못 해요.（不会游泳）、요리 못 해요.（不会做饭）！',
        diagram: [
          'matrix',
          '能力/客观否定 못 的两种形式与边界',
          ['短形（口语高频）', '못 ␣ 动词 / N ␣ 못 ␣ 해요', '못 가요. / 수영 못 해요.'],
          ['长形（不拆词）', '词干 + -지 ␣ 못해요', '운동하지 못해요. / 운전하지 못해요.'],
          ['两大红线', '形容词原则不用 못！', '못 커요（错！）/ 못 알아요（错，用 몰라요）']
        ],
        audio: demoAudio('못 가요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: 'N하다 动词同样劈开：수영 못 해요.（不会游泳）',
        display: '수영 못 해요.',
        gloss: '不会游泳。',
        body: '和第 143 课的 공부 안 해요. 百分百同构：수영（游泳）和 운전（开车）都是可独立使用的名词，用短形 못 时绝不能写成 못 수영해요，必须拆开写成 수영 못 해요.（或 수영을 못 해요.）！',
        diagram: null,
        audio: demoAudio('수영 못 해요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '长形 -지 못해요：同样全能不拆词，语气略正式客观',
        display: '운전하지 못해요.',
        gloss: '不会开车 / 没法开车。',
        body: '就像 안 对应长形 -지 않아요，못 也对应长形「词干 + -지 ␣ 못해요（正式体 -지 못합니다）」！운전하다 → 운전하지 못해요.（不会开车）、가다 → 가지 못해요.（去不了）。注意 못하다 是一个整体补助词，所以 못 和 해요 之间不空格（而短形 수영 못 해요. 里 못 是副词，和 해요 之间要空一格！）。',
        diagram: null,
        audio: demoAudio('운전하지 못해요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '全网超经典空格陷阱：잘 못 해요（做得不好）vs 잘못해요（做错事）！',
        display: '요리를 잘 못 해요.',
        gloss: '不太会做饭（做得不好）。',
        body: '睁大眼睛看这一格空格的威力！① 有空格「잘 ␣ 못 ␣ 해요」= “擅长/好（잘）+ 不能（못 해요）” → 不太擅长、做得不好（요리를 잘 못 해요. 不太会做饭）；② 没空格连写「잘못해요」= 动词 잘못하다 → 犯错、做错事！另外牢记两条红线：形容词原则上不能接 못（绝不说 못 예뻐요、못 커요）；“不知道”绝不说 못 알아요，依然用 몰라요.！',
        diagram: [
          'matrix',
          '一格空格改变整句意思',
          ['잘 못 해요（有空格）', '잘（好）+ 못 해요（不能）', '不太擅长、做得不好'],
          ['잘못해요（连写无空）', '动词 잘못하다（犯错）', '做错事、对不起犯错了']
        ],
        audio: demoAudio('요리를 잘 못 해요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么“못 해요（有空格）”和“-지 못해요（无空格）”空格不一样？',
          body: '在短形里，못 是修饰动词 하다 的独立副词，所以按规矩写作「못 ␣ 해요」（如 수영 못 해요.）；而在长形「-지 못하다」里，못하다 是词典收录的一个整体补助动词，所以写作「-지 ␣ 못해요」（-지 后空一格，못해요 内部连写）！',
          backStep: 3
        }
      ],
      traps: [
        {
          id: 'mot-with-adj-trap',
          title: '给形容词误加 못（如 못 커요 / 못 예뻐요），或生造 못 알아요',
          body: '못 表示“没有能力或客观条件做不到某个动作”，因此只配动词，原则不配形容词；表达“不知道”永远用 몰라요.，不用 못 알아요。',
          counterExample: '방이 못 커요.（错！）→ 방이 안 커요.（对）；못 알아요.（错）→ 몰라요.（对）。',
          backStep: 1
        },
        {
          id: 'jal-mot-space-trap',
          title: '混淆「잘 못 해요」（不太擅长）与「잘못해요」（做错事），或漏劈 N하다',
          body: '表示“不太会、不擅长”时 잘、못、해요 各自空一格；短形 N하다 同样必须劈开把 못 放中间。',
          counterExample: '요리를 잘못해요.（变成了“把做饭做成犯错”）→ 요리를 잘 못 해요.（不太擅长做饭）。',
          backStep: 4
        },
        {
          id: 'ji-mothaeyo-space',
          title: '把长形 -지 못해요 错写成 -지못해요 或把短形 못 해요 漏空格',
          body: '短形副词空一格（수영 못 해요.），长形补助动词在 -지 后空一格且 못해요 连写（운전하지 못해요.）。',
          counterExample: '운전하지못해요.（漏空）→ 운전하지 못해요.（规范）。',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '“我不太会说韩语”是不是只能用 잘 못 해요？',
        a: '这是 1 级最自然、最常用的谦虚说法！以后学到第 169 课还会解锁另一个好搭档 -(으)ㄹ 수 없어요，两个可以换着用。'
      },
      {
        q: '听说高级里偶尔见到给形容词加 -지 못하다 的表达？',
        a: '好眼力！极少数褒义评价形容词在书面高级里可以用 -지 못하다 表示“达不到期望标准（如不够宽大、不够理想）”，但绝不会用短形 못，初级阶段请牢牢守住“못 只配动词”的安全铁律！'
      }
    ],
    l1Trap: '中文“不太会做”和“做错”用字完全不同，韩语却只差 잘 和 못 之间的一格空格；此外中文常说“我不能知道”，千万别直译成 못 알아요，韩语只说 몰라요.！',
    compareJa: {
      text: '日语表达能力否定要先把动词变成可能形再否定（「泳げません」「運転できません」）；韩语则极其干脆，只要在动词前加一个 못（或后接 -지 못해요），所有动词瞬间变成能力/客观否定！',
      examples: [
        ['泳げません。', '수영 못 해요.'],
        ['料理があまり上手ではありません。', '요리를 잘 못 해요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'spacing',
        backStep: 4,
        trapId: 'jal-mot-space-trap',
        prompt: '你想谦虚地说“我不太擅长做饭”，下面哪一句的空格完全正确？',
        audio: null,
        choices: [
          choice('요리를 잘 못 해요.', true, '太精准了！잘、못、해요 各自空一格，意思就是“做得不太好/不太擅长”。', 4),
          choice('요리를 잘못해요.', false, '连写后的 잘못해요 意思是“犯错、做错事”，不是“不太擅长”。在 잘、못、해요 之间留出空格。回看第 4 步。', 4),
          choice('요리를 못 잘 해요.', false, '副词顺序颠倒了：韩语把程度副词 잘 放在否定副词 못 前面。请按「잘 못 해요.」排列。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 1,
        trapId: 'mot-with-adj-trap',
        prompt: '下面哪一句话语法是绝对错误的，应该立刻纠偏？',
        audio: null,
        choices: [
          choice('가방이 못 커요.（给形容词加 못）', true, '一眼抓出病句！못 表示动作能力或客观条件做不到，不能修饰形容词 크다。', 1),
          choice('오늘 못 가요.', false, '这句话完全正确！가다 是动作动词，加 못 表示“今天客观上没法去”。请另找错句。回看第 1 步。', 1),
          choice('수영 못 해요.', false, '这句话完全正确！수영하다 是 N하다 动词，短形 못 劈开放中间表示“不会游泳”。请另找错句。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'spacing',
        backStep: 3,
        trapId: 'ji-mothaeyo-space',
        prompt: '下面哪一组短形和长形能力否定都符合规范？',
        audio: null,
        choices: [
          choice('수영 못 해요. / 운전하지 못해요.', true, '全部规范！短形 N하다 拆开空一格，长形 -지 后空一格且 못해요 连写。', 3),
          choice('못 수영해요. / 운전하지 못해요.', false, '短形里忘了把 N하다 动词劈开，不能把 못 放名词 수영 前面。请改成 수영 못 해요.。回看第 2 步。', 2),
          choice('수영 못 해요. / 운전하지못해요.', false, '长形里漏掉了 -지 后面的空格。按正字法在 -지 和 못해요 之间留一格空格。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'jal-mot-space-trap',
      prompt: '独立造句：用短形能力否定「못」写出“不会开车。”（注意 N하다 分裂与空格，句末加半角句号）',
      accepted: ['운전 못 해요.', '운전을 못 해요.'],
      acceptableNotes: '名词“开车/驾驶”与 해요 拆开，中间放能力否定副词 못 并各留一格空格；带/省宾格均接受。',
      hint: '“开车”是可拆的 N하다 动词，把能力否定副词塞到 해요 前面并留好空格。',
      modelWhy: 'N하다 动词短形能力否定劈开放入 못，各词块间空一格。',
      rubric: ['正确拆开 N하다 动词。', '两处空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'mot-with-adj-trap',
        prompt: '延时回忆：用短形能力/客观否定写出“今天来不了。”（今天 + 空格 + 没法 + 空格 + 来）',
        accepted: ['오늘 못 와요.'],
        acceptableNotes: '“今天”不加助词，副词 못 放“来”的缩约礼貌体前面空一格。',
        hint: '普通动词直接把能力否定副词放前面，“来”注意 ㅗ 缩约。',
        modelWhy: '时间词前置，못 置于动词 와요 前表示客观来不了。',
        rubric: ['动词缩约与 못 位置准确。', '空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'ji-mothaeyo-space',
        prompt: '间隔复测：用长形能力否定「-지 못해요」写出“不会游泳。”（不拆词，加半角句号）',
        accepted: ['수영하지 못해요.'],
        acceptableNotes: '“游泳”动词去 다 紧贴 -지，空一格接连写的补助动词 못해요.。',
        hint: '长形不拆词，-지 后空一格，补助动词 못해요 内部连写。',
        modelWhy: '长形能力否定「词干-지 ␣ 못해요.」，简洁稳重。',
        rubric: ['-지 后空一格且 못해요 连写。', '拼写与句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'jal-mot-space-trap',
        prompt: '远期保持：谦虚表达“韩语不太好（不太擅长）。”（韩语 + 宾语助词 + 好 + 空格 + 不能 + 空格 + 做，注意空格！）',
        accepted: ['한국어를 잘 못 해요.'],
        acceptableNotes: '“韩语”无收音贴 를，“잘 못 해요”三块各自空一格表示不太擅长。',
        hint: '千万别把 잘 和 못 连成一词（连写会变成“做错事”），三块之间都空一格！',
        modelWhy: '宾语贴无收音宾格，잘 ␣ 못 ␣ 해요. 规范表达“不太擅长”。',
        rubric: ['잘、못、해요 三处词块空格准确。', '宾格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'jal-mot-space-trap',
        prompt: '错后变式：用短形客观否定写出“没法学习（客观条件学不了）。”（注意 N하다 分裂）',
        accepted: ['공부 못 해요.', '공부를 못 해요.'],
        acceptableNotes: 'N하다 动词短形劈开将 못 放 해요 前，省/带宾格均接受。',
        hint: '把“学习”的名词部分和 해요 拆开，中间放能力/客观否定副词。',
        modelWhy: 'N하다 动词短形客观否定拆开放入 못。',
        rubric: ['正确分裂 N하다 动词。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'ji-mothaeyo-space',
        prompt: '错后变式：用长形客观否定「-지 못해요」写出“没法吃饭（吃不下饭）。”（饭 + 宾语助词 + 吃 + 长形客观否定）',
        accepted: ['밥을 먹지 못해요.'],
        acceptableNotes: '“饭”有收音贴 을，“吃”去 다 贴 -지，空一格接 못해요.。',
        hint: '宾语贴闭音节宾格，动词接长形 -지 ␣ 못해요.。',
        modelWhy: '闭音节宾语贴 을，长形客观否定 -지 后空一格接连写的 못해요.。',
        rubric: ['宾格与长形空格规范。', '拼写与半角句号准确。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：못 与 -지 못해요 用法及形容词边界', '正字：잘 못 해요 vs 잘못해요 空格辨识']
    }
  },

  // Lesson 146: l1-neg-an-vs-mot — 诊所：안 vs 못，语气差之千里！
  {
    lessonNo: 146,
    lessonId: 'l1-neg-an-vs-mot',
    stage: 'topik1-1',
    unitId: 'u1-06',
    edition: 1,
    title: '诊所：안 vs 못，语气差之千里！',
    focus: '真实社交语用大课：邀约推辞说 안 가요 极易伤人，说 못 가요 委婉礼貌；全套否定手段总检',
    goal: '在饮食习惯、个人能力与社交婉拒等真实场景里准确拿捏 안 与 못 的语气分寸，绝不再因为直译“我不去”而无意得罪人。',
    prerequisites: ['l1-neg-ji-anta', 'l1-neg-mot'],
    register: ['해요체'],
    vocabNew: [
      { ko: '술', pos: '名词', zh: '酒', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '고기', pos: '名词', zh: '肉', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's09-onset-g' },
      { ko: '약', pos: '名词', zh: '药', role: 'productive', hanja: '藥', reading: null, ruleRef: null },
      { ko: '파티', pos: '名词', zh: '派对、聚会', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '감기', pos: '名词', zh: '感冒', role: 'productive', hanja: '感氣', reading: null, ruleRef: null },
      { ko: '회의', pos: '名词', zh: '会议', role: 'receptive', hanja: '會議', reading: null, ruleRef: null, reviewOf: 'l1-formal-statement' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '最小对比感受语气：술을 안 마셔요.（不想喝/习惯不喝）',
        display: '술을 안 마셔요.',
        gloss: '我不喝酒（个人选择、习惯上不喝）。',
        body: '只换一个字，听在韩国人耳朵里的信息完全不同！如果聚餐时你说 술을 안 마셔요.，传达的是“我个人选择不喝（平时就不喝、或者今天不想喝）”。同样，吃素或挑食说“我不吃肉”也是主观选择，用 안！',
        diagram: [
          'matrix',
          '안 vs 못 真实社交潜台词对照',
          ['真实场景', '用 안（主观不想/习惯不）', '用 못（客观不行/不能/去不了）'],
          ['喝酒', '술을 안 마셔요.（我不喝，个人习惯）', '술을 못 마셔요.（我酒量不行/吃药不能喝）'],
          ['别人约你聚会', '파티에 안 가요.（我不想去→生硬伤人！）', '파티에 못 가요.（实在去不了→礼貌委婉！）'],
          ['饮食选择', '빵을 안 먹어요.（不想吃面包）', '고기를 못 먹어요.（过敏/宗教原因不能吃）']
        ],
        audio: demoAudio('술을 안 마셔요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '换成 술을 못 마셔요.：立刻变成“喝不了 / 不能喝”！',
        display: '술을 못 마셔요.',
        gloss: '我喝不了酒（酒量不行、过敏或吃药不能喝）。',
        body: '一换成 술을 못 마셔요.，听话人瞬间秒懂：“哦，不是扫兴不想喝，而是身体喝不了、一喝就过敏或者正吃感冒药不能喝！”在韩国酒桌或饭局上，说 못 마셔요. 往往比生硬说 안 마셔요. 更容易让对方体谅并立刻帮你换饮料！',
        diagram: null,
        audio: demoAudio('술을 못 마셔요.')
      },
      {
        stepNo: 3,
        kind: 'boundary',
        title: '社交避雷核心：拒绝别人热情邀约时，千万用 못 가요.，少说 안 가요.！',
        display: '파티에 못 가요.',
        gloss: '聚会我去不了（委婉礼貌推辞）。',
        body: '这是中文母语者在韩国最容易无意踩雷的社交坑！中文常随口说“我不去了”，如果直接翻成 파티에 안 가요.，听在热情邀约你的韩国朋友耳朵里就像是“我懒得去 / 我不想理你”，显得非常冷漠！就算心里其实不太想去，礼貌的韩国社交辞令也一定要用 못 가요.（实在去不了），最好顺手补一句简短理由（如 시간이 없어요. 没时间 / 바빠요. 很忙）！',
        diagram: null,
        audio: demoAudio('파티에 못 가요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '全套否定工具箱总检：顺手补理由，拒绝自然又体面',
        display: '시간이 없어요.',
        gloss: '没有时间。',
        body: '把第 119–146 课学过的所有否定工具放进一个抽屉复盘：① 主观不做 / 形容词否定 → 안 / -지 않다；② 能力不会 / 客观受限 / 礼貌拒约 → 못 / -지 못하다；③ 三大专属否定词 → 아니다（不是）、없다（没有）、모르다（不知道）。以后拒绝邀请，一句「죄송합니다. 시간이 없어요. 못 가요.」，礼貌满分又地道！',
        diagram: null,
        audio: demoAudio('시간이 없어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么韩语里“吃药”说 약을 먹어요（吃），而不是 마셔요（喝）？',
          body: '在韩语固定搭配里，不管是药片还是中药汤剂，吃药一律用动词 먹다（如 약을 먹어요 吃药），不说 마셔요！记住这个实用生活搭配，后面 2 级就医场景马上会用到。',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'rude-an-refusal',
          title: '推辞朋友或同事的邀约时直译“我不去”写成 안 가요',
          body: '别人盛情邀请你参加聚会、吃饭或开会时，说 안 가요 听起来像“我故意不想去”，极易失礼；请改用委婉礼貌的 못 가요.。',
          counterExample: '朋友邀你来派对，回 파티에 안 가요.（冷漠失礼）→ 파티에 못 가요.（委婉得体）。',
          backStep: 3
        },
        {
          id: 'habit-vs-ability-swap',
          title: '把“个人习惯不吃/不喝”和“能力不会/客观不能”混用',
          body: '个人选择或日常习惯不吃肉、不喝咖啡、不吃药用 안；天生不会游泳、没学过开车、生病没法赴约用 못。',
          counterExample: '因为不会游而说 수영 안 해요（听起来像会游但懒得游）→ 수영 못 해요（不会游）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '如果我确实是不想吃某个食物（比如吃素不吃肉），用主观否定 안 会没礼貌吗？',
        a: '陈述自己的饮食习惯（比如平时不吃肉、不喝咖啡）用 안 먹어요 / 안 마셔요 完全自然正常，不会没礼貌！真正容易显得没礼貌的，是用 안 가요. 去生硬回绝别人的盛情邀请。'
      },
      {
        q: '“感冒了”在韩语里怎么说？',
        a: '常用搭配是 감기에 걸려요（得了感冒，2 级就医会细学），目前先认识名词 감기（感冒）和 약（药），读懂对话理由就够用！'
      }
    ],
    l1Trap: '中文拒绝聚会常随口说“今天我不去了”，直接翻成 안 가요 在韩国社交场合会显得非常冷漠生硬；务必养成“社交推辞用 못 가요，个人习惯用 안”的语用条件反射。',
    compareJa: {
      text: '日语拒绝邀约同样避免生硬的「行きません（我不去）」，而是用「行けません（去不了，对应 못 가요）」或「ちょっと都合が悪くて…」，两国在社交委婉拒绝上的礼貌逻辑高度相通。',
      examples: [
        ['お酒は飲みません（習慣）。', '술을 안 마셔요.'],
        ['お酒は飲めません（体質）。', '술을 못 마셔요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'register',
        backStep: 3,
        trapId: 'rude-an-refusal',
        prompt: '韩国同学热情邀请你今晚参加欢迎派对，但你正好生病去不了。哪一句回复最礼貌得体？',
        audio: null,
        choices: [
          choice('죄송합니다. 파티에 못 가요.', true, '非常得体！用 못 가요 传达“客观条件实在去不了”，礼貌又顾及对方感受。', 3),
          choice('파티에 안 가요.', false, '这样回答听起来像“我不想去你的派对”，很容易伤到热情邀约你的同学。礼貌推辞请换 못 가요.。回看第 3 步。', 3),
          choice('파티에 없어요.', false, '없어요 表示“不在某处”，并不能表达“没法赴约”。表达去不了请使用 못 가요.。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 1,
        trapId: 'habit-vs-ability-swap',
        prompt: '对比「술을 안 마셔요.」和「술을 못 마셔요.」，下面哪项解读准确？',
        audio: null,
        choices: [
          choice('前者表示个人习惯/选择不喝，后者表示酒量不行或身体原因喝不了', true, '彻底读懂语气差！一字之差，背后传达的原因截然不同。', 1),
          choice('两句完全同义，在任何饭局上效果毫无差别', false, '两者传达的潜台词明显不同：안 表主观选择，못 表能力或客观受限。核对第 1–2 步对比。回看第 2 步。', 2),
          choice('술을 못 마셔요. 只能表示“买不到酒”', false, '못 마셔요 最常用于身体酒量不行、酒精过敏或吃药不能喝。再核对第 2 步说明。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'habit-vs-ability-swap',
        prompt: '在全套否定手段总检里，下面哪一组全部符合地道韩语？',
        audio: null,
        choices: [
          choice('시간이 없어요. / 잘 몰라요. / 학생이 아니에요.', true, '全部精准！三大专属否定词一个都没乱套 안 或 못。', 4),
          choice('시간이 안 있어요. / 잘 안 알아요. / 안 학생이에요.', false, '三句全踩了专属否定词的红线。分别应改用 없어요、몰라요、학생이 아니에요。回看第 4 步。', 4),
          choice('시간이 못 있어요. / 잘 못 알아요. / 학생이 아니에요.', false, '前两句误把 못 套给了存在词 있다 和动词 알다。“没有”用 없다，“不知道”用 모르다。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'habit-vs-ability-swap',
      prompt: '陈述个人饮食习惯：你吃素，平时主观上不吃肉。写出“我不吃肉。”（肉 + 宾语助词 + 合适否定副词 + 吃，句末加半角句号）',
      accepted: ['고기를 안 먹어요.'],
      acceptableNotes: '个人饮食选择/习惯用主观否定 안，“肉”无收音贴 를。',
      hint: '表达个人习惯选择“不吃”用哪一个否定副词？注意“肉”末格无收音。',
      modelWhy: '饮食习惯属于主观选择，用 안 置于动词前，无收音宾语贴 를。',
      rubric: ['准确选用主观否定 안。', '宾格、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'rude-an-refusal',
        prompt: '延时回忆：因为发烧生病，需要礼貌告知同事自己没法参加会议：“我去不了会议。”（会议 + 目的地助词 + 合适否定副词 + 去）',
        accepted: ['회의에 못 가요.'],
        acceptableNotes: '客观条件无法参加且需礼貌委婉，必须用 못，“会议”紧贴 에。',
        hint: '生病去不了、礼貌告知同事，务必选用客观否定副词，别用显得冷漠的 안！',
        modelWhy: '客观受限且礼貌推辞用 못，目的地“会议”紧贴 에。',
        rubric: ['准确选用 못 而非 안。', '空间助词、空格与句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'habit-vs-ability-swap',
        prompt: '间隔复测：说明自己客观上缺乏这项技能：“我不会游泳。”（谦称我 + 话题助词 + 游泳 + 宾语助词 + 能力否定副词 + 做）',
        accepted: ['저는 수영을 못 해요.'],
        acceptableNotes: '说明不会某技能用能力否定 못，“游泳”有收音贴 을，与 못、해요 间各空一格。',
        hint: '缺乏能力选 못，本题要求保留“游泳”后的闭音节宾格助词。',
        modelWhy: '能力否定用 못，谦称话题配带闭音节宾格的 N하다 分裂结构。',
        rubric: ['准确选用 못 与闭音节宾格。', '全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'habit-vs-ability-swap',
        prompt: '远期保持：说明个人日常习惯（平时不喝咖啡）：“我不喝咖啡。”（咖啡 + 宾语助词 + 合适否定副词 + 喝）',
        accepted: ['커피를 안 마셔요.'],
        acceptableNotes: '个人平时习惯不喝用主观否定 안，“喝”末格 ㅣ 缩约成 마셔요.。',
        hint: '日常习惯不喝用主观否定副词，“喝”注意 ㅣ 缩约。',
        modelWhy: '个人习惯用 안，无收音宾语贴 를，마시다 缩约成 마셔요。',
        rubric: ['准确选用 안 与宾格。', '动词缩约与句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'rude-an-refusal',
        prompt: '错后变式：朋友邀请你参加今晚派对，但你很忙，请礼貌委婉婉拒：“今天去不了派对。”（今天 + 派对 + 目的地助词 + 合适否定副词 + 去）',
        accepted: ['오늘 파티에 못 가요.'],
        acceptableNotes: '礼貌婉拒邀约必须用 못，“派对”紧贴 에，“今天”不加助词。',
        hint: '拒绝对方邀约时别用显得生硬的 안，换用委婉礼貌的客观否定副词！',
        modelWhy: '礼貌婉拒邀约用 못 가요.，时间词前置不加助词，目的地紧贴 에。',
        rubric: ['准确选用 못 而非 안。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'habit-vs-ability-swap',
        prompt: '错后变式：你感冒了但自己主观不想吃药，说：“我不吃药。”（药 + 宾语助词 + 合适否定副词 + 吃）',
        accepted: ['약을 안 먹어요.'],
        acceptableNotes: '韩语“吃药”固定用 먹다，主观不想吃用 안，“药”有收音贴 을。',
        hint: '韩语“吃药”用动词“吃”，主观不想吃选主观否定副词。',
        modelWhy: '主观意愿拒绝用 안，“药”有收音贴闭音节宾格配 먹어요.。',
        rubric: ['选用 안 与闭音节宾格。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语用：社交婉拒与习惯/能力否定选择', '听力：对话拒绝理由与态度判断']
    }
  },

  // Lesson 147: l1-neg-frequency — 否定常客：별로 / 전혀 / 하나도 / 아직 + 否定呼应
  {
    lessonNo: 147,
    lessonId: 'l1-neg-frequency',
    stage: 'topik1-1',
    unitId: 'u1-06',
    edition: 1,
    title: '否定常客：별로 / 전혀 / 하나도 / 아직',
    focus: '四大必须与否定形式呼应的高频副词（不太 / 完全不 / 一点也不 / 还没），根治漏掉句尾否定的中式错',
    goal: '用「별로 / 전혀 / 하나도 / 아직 + 否定」把否定句说得像母语者一样有层次感，绝不再写出「별로 좋아요」这种病句。',
    prerequisites: ['l1-neg-an-vs-mot'],
    register: ['해요체'],
    vocabNew: [
      { ko: '별로', pos: '副词', zh: '不太、不怎么（必配否定）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '전혀', pos: '副词', zh: '完全（不）、丝毫（不）（必配否定）', role: 'productive', hanja: '全혀', reading: null, ruleRef: null },
      { ko: '하나도', pos: '副词', zh: '一点也（不）、一个也（没有）（必配否定）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '아직', pos: '副词', zh: '还（没）、尚（常配否定）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '돈', pos: '名词', zh: '钱', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '숙제', pos: '名词', zh: '作业', role: 'productive', hanja: '宿題', reading: '[숙쩨]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '어렵다', pos: '形容词', zh: '难、困难（本课配 -지 않아요）', role: 'productive', hanja: null, reading: '[어렵따]', ruleRef: '标准发音法第 23 条（紧音化）' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '委婉表达“不太……”：별로 后面几乎必须配否定！',
        display: '별로 안 비싸요.',
        gloss: '不太贵。',
        body: '平时评价东西如果只说“不贵 / 不好”，语气有时太硬；前面加上 별로（不太、不怎么），立刻变得委婉自然：별로 안 비싸요.（不太贵）、별로 안 바빠요.（不太忙）。死守铁律：별로 是典型的否定呼应副词，后面必须跟着否定（안 / -지 않아요 / 없어요 / 몰라요），绝对不能直接配肯定说 별로 좋아요！',
        diagram: [
          'matrix',
          '四大否定呼应副词梯度速查',
          ['副词', '语气强度', '必须呼应的否定示范'],
          ['별로（不太）', '轻度委婉否定', '별로 안 비싸요.（不太贵）'],
          ['전혀（完全不）', '100% 强烈否定', '전혀 어렵지 않아요.（完全不难）'],
          ['하나도（一点也不）', '归零强调（一个也没有）', '돈이 하나도 없어요.（一分钱也没有）'],
          ['아직（还没）', '截至目前尚未发生', '아직 안 와요.（还没来）']
        ],
        audio: demoAudio('별로 안 비싸요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '斩钉截铁说“完全不 / 丝毫不”：전혀 + 否定',
        display: '전혀 어렵지 않아요.',
        gloss: '完全不难。',
        body: '想把话说得斩钉截铁——“完全不难！”“丝毫不累！”“根本不知道！”——用 전혀 搭配否定：전혀 어렵지 않아요.（完全不难）、전혀 안 피곤해요.（一点也不累）、전혀 몰라요.（完全不知道）。（顺带提示：어렵다 属于 1.13 单元的 ㅂ 不规则，但遇辅音 -지 않아요 时原封不动保留词干 어렵-，放心先用起来！）',
        diagram: null,
        audio: demoAudio('전혀 어렵지 않아요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '强调“一个也没有 / 一点也不”：하나도 + 없어요 / 否定',
        display: '돈이 하나도 없어요.',
        gloss: '一点钱也没有（一分钱都没）。',
        body: '하나（一）加上 도（也）合成副词 하나도，配在否定前面表示“连一个也没有 / 一点也不”：돈이 하나도 없어요.（一分钱也没有）、하나도 안 비싸요.（一点也不贵）。放在存在物主语（돈이 / 시간이）之后、없어요 之前，画面感特别强！',
        diagram: null,
        audio: demoAudio('돈이 하나도 없어요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '表示“截至目前还没……”：아직 + 안 / 못 / 없어요',
        display: '아직 안 와요.',
        gloss: '还没来。',
        body: '等公交、等朋友或者还没做作业时，超高频词就是 아직（还、尚）！和否定搭配就是“还没……”：아직 안 와요.（还没来）、아직 출발 안 해요.（还没出发）、아직 몰라요.（还不知道）。（注：아직 也可偶尔配肯定表示“依然还……”，如 아직 있어요 还在，但初级高频核心是「아직 + 否定」表“还没”）。',
        diagram: null,
        audio: demoAudio('아직 안 와요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么在 TOPIK 1 级听力里听见 별로 / 전혀 / 하나도 就能秒判答案？',
          body: '因为这三个词几乎百分百锁死“否定结局”！即使句子末尾读得很快，只要耳朵抓到开头的 별로 / 전혀 / 하나도，你立刻就能排除掉所有肯定选项——这是 1 级听力非常实用的抓关键词技巧。',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'missing-neg-pair',
          title: '写了 별로 / 전혀 / 하나도 却忘了句尾补否定（如 별로 좋아요）',
          body: '中文“不太”里自带“不”字，所以很多人误以为 별로 本身就够否定了，漏掉了后面的 안 或 -지 않아요！务必保证句尾出现明确否定！',
          counterExample: '별로 비싸요.（错！漏了否定）→ 별로 안 비싸요.（对）；전혀 어려워요.（错）→ 전혀 어렵지 않아요.（对）。',
          backStep: 1
        },
        {
          id: 'eoryeopda-stem-trap',
          title: '在 어렵지 않아요 里把 어렵다 错改词干，或漏掉副词空格',
          body: '어렵다 遇 -지 않아요 时原封不动保留词干 어렵-；별로、전혀、하나도、아직 都是独立副词，前后各空一格。',
          counterExample: '전혀어렵지 않아요.（漏空）→ 전혀 어렵지 않아요.（规范）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '“还不错”或“一般般”口语里听说韩国人单独回一句 별로예요，那怎么没加 안？',
        a: '太敏锐了！那是唯一常见的口语固定用法：별로 直接接判断词 예요（별로예요. 不怎么样、一般般），因为 별로 本身带否定评价色彩。但只要后面接动词或形容词（贵、难、喜欢、好玩），就必须老老实实配否定（별로 안 비싸요 / 별로 재미있지 않아요）！'
      },
      {
        q: '单元 1.6 学完了，下一步学什么？',
        a: '恭喜打通全部基础否定体系！下一个单元 1.7（第 148–155 课）我们将把阶段 0 学过的数词、量词、钟点和日期全面升级到任意大数、电话号码、完整量词和便利店/售票窗实战盲听！'
      }
    ],
    l1Trap: '中文“不太贵”里的“不太”已经含了“不”，初学者因此极易把“不太贵”漏写成 별로 비싸요；牢记 별로/전혀/하나도 只是加强或缓和副词，句尾必须配齐 안 / -지 않아요 / 없어요 / 몰라요！',
    compareJa: {
      text: '和日语的否定呼应副词「あまり〜ない（별로）」「ぜんぜん〜ない（전혀）」「ひとつも〜ない（하나도）」「まだ〜ない（아직）」100% 一一对应，同样严禁漏掉句尾否定！',
      examples: [
        ['あまり高くありません。', '별로 안 비싸요.'],
        ['ぜんぜん難しくありません。', '전혀 어렵지 않아요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'missing-neg-pair',
        prompt: '想用委婉语气表达“不太贵”，下面哪一句语法完全正确？',
        audio: null,
        choices: [
          choice('별로 안 비싸요.', true, '完全正确！별로 后面稳稳配齐了短否定 안 비싸요.。', 1),
          choice('별로 비싸요.', false, '你误以为 별로 自己已经含“不”，漏掉了句尾的否定。별로 接形容词时后面必须补上 안 或 -지 않아요。回看第 1 步。', 1),
          choice('별로 못 비싸요.', false, '你不仅给形容词误用了能力否定 못，还混淆了否定类型。形容词否定请改用 안 或 -지 않아요。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'missing-neg-pair',
        prompt: '下面哪一句话最能表达“100% 完全不难”的强烈否定？',
        audio: null,
        choices: [
          choice('전혀 어렵지 않아요.', true, '精准有力！전혀 配长否定 -지 않아요，干脆表达“丝毫不难”。', 2),
          choice('별로 어렵지 않아요.', false, '별로 只是轻度委婉的“不太难”，达不到“100% 完全不难”的强度。强烈否定请换 전혀。回看第 2 步。', 2),
          choice('전혀 어려워요.', false, '전혀 是否定呼应副词，后面漏掉否定会变成病句。请补全长否定 -지 않아요。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 3,
        trapId: 'missing-neg-pair',
        prompt: '想强调“一分钱也没有”，下面哪一句最地道自然？',
        audio: null,
        choices: [
          choice('돈이 하나도 없어요.', true, '地道满分！하나도 紧跟主语后与 없어요 呼应，强调彻底归零。', 3),
          choice('돈이 하나도 있어요.', false, '하나도 必须与否定呼应，不能配肯定词 있어요。把句尾换成反义存在词 없어요.。回看第 3 步。', 3),
          choice('돈을 하나도 없어요.', false, '存在词 없어요 前面不能用宾格助词 을。把“钱”的助词改回闭音节主格 이。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'missing-neg-pair',
      prompt: '独立造句：用委婉否定呼应写出“韩语不太难。”（韩语 + 主格助词 + 不太 + 难的长否定礼貌体，句末加半角句号）',
      accepted: ['한국어가 별로 어렵지 않아요.'],
      acceptableNotes: '“韩语”无收音贴 가，별로 后必须配齐长否定 어렵지 않아요.。',
      hint: '别忘了 별로 后面必须配否定！用“难（어렵다）”的长否定 -지 않아요。',
      modelWhy: '无收音主语贴 가，否定呼应副词 별로 配长否定 어렵지 않아요.。',
      rubric: ['별로 与句尾长否定呼应完整。', '全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'missing-neg-pair',
        prompt: '延时回忆：用强调归零的副词写出“一点时间也没有。”（时间 + 主格助词 + 一点也 + 没有）',
        accepted: ['시간이 하나도 없어요.'],
        acceptableNotes: '“时间”有收音贴闭音节主格 이，后接 하나도 与 없어요.。',
        hint: '套用第 3 步句型，注意存在物“时间”后面贴闭音节主格。',
        modelWhy: '闭音节主语贴 이，하나도 与专属反义存在词 없어요. 呼应。',
        rubric: ['主格助词与 하나도 拼写准确。', '双收音 없어요. 与空格句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'missing-neg-pair',
        prompt: '间隔复测：用委婉否定呼应写出“电影不太有趣。”（电影 + 主格助词 + 不太 + 有趣的长否定礼貌体）',
        accepted: ['영화가 별로 재미있지 않아요.'],
        acceptableNotes: '“电影”无收音贴 가，별로 配 재미있다 的长否定 재미있지 않아요.。',
        hint: '把“有趣（재미있다）”去 다 贴 -지 再空一格接 않아요.，前面加 별로。',
        modelWhy: '无收音主语贴 가，별로 与长否定 재미있지 않아요. 完整呼应。',
        rubric: ['별로 与长否定呼应完整。', '재미있지 않아요. 拼写与空格规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'missing-neg-pair',
        prompt: '远期保持：用“还没”副词写出“朋友还没来。”（朋友 + 主格助词 + 还没 + 短否定 + 来）',
        accepted: ['친구가 아직 안 와요.'],
        acceptableNotes: '“朋友”无收音贴 가，아직 空一格接短否定 안 와요.。',
        hint: '依次排列「主语 + 还没 + 短否定 + 来的缩约礼貌体」，词块间各空一格。',
        modelWhy: '无收音主语贴 가，아직 与短否定 안 와요. 呼应表“还没来”。',
        rubric: ['副词与短否定顺序及空格准确。', '动词缩约与句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'eoryeopda-stem-trap',
        prompt: '错后变式：用强烈否定呼应写出“作业完全不难。”（作业 + 主格助词 + 完全 + 难的长否定礼貌体）',
        accepted: ['숙제가 전혀 어렵지 않아요.'],
        acceptableNotes: '“作业”无收音贴 가，전혀 空一格接 어렵지 않아요.。',
        hint: '“完全不”用 전혀，后接“难”的长否定 -지 않아요.。',
        modelWhy: '无收音主语贴 가，전혀 与长否定 어렵지 않아요. 呼应表强烈否定。',
        rubric: ['전혀 与长否定拼写无误。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'missing-neg-pair',
        prompt: '错后变式：用委婉否定呼应写出“书包不太大。”（书包 + 主格助词 + 不太 + 短否定 + 大）',
        accepted: ['가방이 별로 안 커요.'],
        acceptableNotes: '“书包”有收音贴 이，별로 后接短否定 안 커요.。',
        hint: '记住 별로 后不能漏掉短否定副词，“大”注意单音节 ㅡ 脱落。',
        modelWhy: '闭音节主语贴 이，별로 与短否定 안 커요. 呼应。',
        rubric: ['不漏短否定 안，커요 拼写准确。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：별로/전혀/하나도/아직 否定呼应填空', '听力：抓否定副词快速预判句意']
    }
  },

  // ===========================================================================
  // Unit 1.7 (Lessons 148–155): 两套数词深化、量词、时间、日期、金钱与场景 3
  // ===========================================================================

  // Lesson 148: l1-sino-numbers — 汉字词数词深化：百千位、楼层门牌与电话号码
  {
    lessonNo: 148,
    lessonId: 'l1-sino-numbers',
    stage: 'topik1-1',
    unitId: 'u1-07',
    edition: 1,
    title: '汉字词数词深化：百千位、楼层门牌与电话号码',
    focus: '11–9999 的组合铁律（不读 일십/일백/일천）、십육[심뉵] ㄴ 添音暗礁，以及电话号码 공 与连字符 에',
    goal: '在 S38 已会基础汉字数词之上，流利读写任意四位数、楼层（층）、房间号（호）与手机号码，不再在 16、26 等 ㄴ 添音处听懵。',
    prerequisites: ['s38-sino-prices', 'ref-p13-n-insertion'],
    register: ['해요체'],
    vocabNew: [
      { ko: '영', pos: '数词', zh: '零（用于分数、温度、数学）', role: 'productive', hanja: '零', reading: null, ruleRef: null },
      { ko: '공', pos: '数词', zh: '零（用于电话号码、房间号、编号）', role: 'productive', hanja: '空', reading: null, ruleRef: null },
      { ko: '십', pos: '数词', zh: '十', role: 'productive', hanja: '十', reading: null, ruleRef: null, reviewOf: 's38-sino-prices' },
      { ko: '백', pos: '数词', zh: '百', role: 'productive', hanja: '百', reading: null, ruleRef: null, reviewOf: 's38-sino-prices' },
      { ko: '천', pos: '数词', zh: '千', role: 'productive', hanja: '千', reading: null, ruleRef: null, reviewOf: 's38-sino-prices' },
      { ko: '층', pos: '量词', zh: '层（楼层，配汉字数词）', role: 'productive', hanja: '層', reading: null, ruleRef: null },
      { ko: '호', pos: '量词', zh: '号（房间号/地铁线号，配汉字数词）', role: 'productive', hanja: '號', reading: null, ruleRef: null },
      { ko: '전화번호', pos: '名词', zh: '电话号码', role: 'productive', hanja: '電話番號', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '11–9999 拼接铁律：10、100、1000 前面绝不加 일！',
        display: '백이십삼',
        gloss: '123（一百二十三）。',
        body: '中文母语者学韩语汉字词数词简直是开挂，因为 1–9（일 이 삼 사 오 육 칠 팔 구）和十百千（십 백 천）的读音与汉语高度同源！唯一要牢记的拼数铁律是：只要十位、百位或千位上是“1”，韩语一律省掉开头的 일！所以 11 是 십일（不是 일십일），123 是 백이십삼（不是 일백이십삼），1500 是 천오백（不是 일천오백）！',
        diagram: [
          'matrix',
          '汉字词数词四位拼接与省 일 铁律',
          ['数字', '正确韩语拼写', '中文母语者最常踩坑'],
          ['11 / 19', '십일 / 십구', '绝不说 일십일'],
          ['123', '백이십삼', '百位是 1，绝不加 일백'],
          ['1,500', '천오백', '千位是 1，绝不加 일천'],
          ['302', '삼백이', '中间的 0 不读出来！（不读 삼백영이）']
        ],
        audio: demoAudio('백이십삼')
      },
      {
        stepNo: 2,
        kind: 'boundary',
        title: '发音大暗礁：16（십육）读 [심뉵]，不是 [시뷱]！',
        display: '십육 층이에요.',
        gloss: '在 16 层（是 16 层）。',
        body: '电梯里听见“16 层”或“26 号”，很多初学者直接听傻——明明写着 십육，为什么耳朵听见的是 [심뉵]？！这就用上了专题 R13 的 ㄴ 添音：前字有收音 ㅂ，后字是 ㅠ（육），先添出 ㄴ 变成 십뉵，再触发鼻音化 ㅂ+ㄴ→ㅁ+ㄴ，于是 16 读 [심뉵]、26 读 [이심뉵]、36 读 [삼심뉵]！写字时依然老老实实写 십육，只是耳朵和嘴巴要提前记住这个真音！',
        diagram: [
          'flow',
          '십육 [심뉵] 两步变音拆解',
          ['原拼写', '십 + 육', '收音 ㅂ 遇 ㅠ（半元音 y）'],
          ['第一步：ㄴ 添音', '십뉵', '自动添出 ㄴ 声母'],
          ['第二步：鼻音化', '[심뉵]', 'ㅂ 遇 ㄴ 变 ㅁ，与 26/36 同理']
        ],
        audio: demoAudio('십육 층이에요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '报楼层（층）与房间号（호）：中间的 0 直接跳过不念',
        display: '삼백이 호예요.',
        gloss: '是 302 号房。',
        body: '楼层（층）和门牌房号（호）一律搭配汉字词数词，且按正字法在数词和量词之间空一格。像 302 号房，中文会念“三百零二”，但韩语百位和个位之间的 0 完全不念，直接念 삼백이 호예요.（302 号）！如果是按位拆读（比如报 3-0-2），才把 0 念成 공（삼공이 호）！',
        diagram: null,
        audio: demoAudio('삼백이 호예요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '报手机号码：0 必须读 공，连字符“-”自然读作 에！',
        display: '공일공에 이삼사오에 육칠팔구예요.',
        gloss: '是 010-2345-6789。',
        body: '韩国手机号清一色以 010 开头，报电话号码时记住两条黄金法则：① 里面的 0 全部读 공（绝不读 영！영 留给零度 영도、零分 영점）；② 号码中间的两条短横线“-”在口语里习惯读成助词 에 来自然停顿分节：010-2345-6789 就顺口念成 공일공에 이삼사오에 육칠팔구예요.！',
        diagram: null,
        audio: demoAudio('공일공에 이삼사오에 육칠팔구예요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么数字 0 在韩语里有 영 和 공 两个词？',
          body: '영（零）偏向表示“数量归零”或数学/温度刻度（如 0 度 영도、0 分 영점）；공（空）偏向表示编号、密码、电话号码、房号里的“空位占位符”（如 010 공일공）。日常报手机号、房间编号，一律用 공 最地道。',
          backStep: 4
        }
      ],
      traps: [
        {
          id: 'extra-il-trap',
          title: '受中文“一百、一千”影响多写出 일백 / 일천 / 일십',
          body: '韩语中十、百、千位是 1 时不读也不写 일；只有在百位以上的 10000 才有时说 일만，10/100/1000 永远直接写 십/백/천。',
          counterExample: '일백이십삼（错）→ 백이십삼（对，123）。',
          backStep: 1
        },
        {
          id: 'zero-middle-or-phone',
          title: '百位与个位间的 0 照中文念出 영，或报电话把 0 念成 영',
          body: '按位数读 302 时跳过中间的 0 直接写 삼백이；报手机号逐位读时 0 一律用 공，短横线处可读 에。',
          counterExample: '삼백영이 호예요.（错）→ 삼백이 호예요.（对，302 号）。',
          backStep: 3
        },
        {
          id: 'simnyuk-spell-trap',
          title: '按读音 [심뉵] 把 16 错拼成 심뉵，或漏掉量词空格',
          body: '16 听起来虽是 [심뉵]，规范拼写永远是 십육；且汉字数词后接 층/호 时原则空一格。',
          counterExample: '심뉵 층이에요.（错拼读音）→ 십육 층이에요.（规范正字）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '为什么 6 单独读 육，遇上 십 却要读 [심뉵]？',
        a: '因为 육 原先在汉字音里带 ㄴ 声母（古读 륙/뉵），在首尔标准音的复合词里遇前字收音时会“复活”出 ㄴ 添音（십+육→십뉵），接着 ㅂ 遇 ㄴ 发生鼻音化变成 [심뉵]。同理，26（이십육）读 [이심뉵]、36（삼십육）读 [삼심뉵]！'
      },
      {
        q: '电话号码里的“1”和“2”有时候听起来很像，韩国人怎么防听错？',
        a: '真实生活里韩国人常把 2（이）拉长一点或故意放慢节奏，而且 010-XXXX-XXXX 的三段停顿（에）本身就帮耳朵做好了分组！如果真没听清，到第 155 课还会学最实用的“请再说一遍”救命句。'
      }
    ],
    l1Trap: '中文读 123 说“一百二十三”、读 302 说“三百零二”，套进韩语极易多写 일백 和 영；记住两条剪刀口诀：“十百千头不加 일，数中夹零直接跳”。',
    compareJa: {
      text: '日语同样不读「一十/一百/一千」（「百二十三」ひゃくにじゅうさん）且跳过 302 中间的 0（「三百二」），和韩语汉字词数词的构数逻辑几乎完全一致！',
      examples: [
        ['百二十三', '백이십삼'],
        ['三百二号室です。', '삼백이 호예요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'extra-il-trap',
        prompt: '数字“123”和“302 号房”在韩语里怎样读写才规范？',
        audio: null,
        choices: [
          choice('백이십삼 / 삼백이 호예요.', true, '全对！百位是 1 省去 일，百位和个位之间的 0 也干净跳过。', 1),
          choice('일백이십삼 / 삼백이 호예요.', false, '受中文“一百”影响在 백 前面多加了 일。韩语 10/100/1000 开头都不加 일。回看第 1 步。', 1),
          choice('백이십삼 / 삼백영이 호예요.', false, '按中文习惯把 302 中间的 0 读成了 영。按位读整百数时跳过中间的 0 直接写 삼백이。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'read',
        backStep: 2,
        trapId: 'simnyuk-spell-trap',
        prompt: '在电梯里听见广播报“16 层”，实际读音和规范拼写分别是什么？',
        audio: null,
        choices: [
          choice('读作 [심뉵 층이에요]，规范拼写为 십육 층이에요.', true, '完美避开 ㄴ 添音+鼻音化暗礁！耳朵听 [심뉵]，落笔写 십육。', 2),
          choice('读作 [시뷱 층이에요]，规范拼写为 십육 층이에요.', false, '你忘了 십육 会触发 ㄴ 添音和鼻音化，不会直接连读成 [시뷱]。核对两步变音图解。回看第 2 步。', 2),
          choice('读作 [심뉵 층이에요]，规范拼写也写成 심뉵 층이에요.', false, '读音记对了，但不能把音变结果直接搬进正字拼写。正字必须保留原词形 십육。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'register',
        backStep: 4,
        trapId: 'zero-middle-or-phone',
        prompt: '向韩国同学报自己的手机号开头“010-”，哪一种读法最地道自然？',
        audio: null,
        choices: [
          choice('공일공에', true, '地道满分！电话号码里的 0 读 공，短横线“-”自然读作 에 分节。', 4),
          choice('영일영에', false, '영 用于温度零度或考试零分，报手机号几乎不用 영。把电话号码中的 0 全部换读 공。回看第 4 步。', 4),
          choice('하나공하나에', false, '电话号码全部使用汉字词数词，不能混入固有词 하나。把 1 改回汉字词 일。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'simnyuk-spell-trap',
      prompt: '独立表达：用韩文写出“是 5 层。”（汉字数词 5 + 空格 + 楼层量词 + 判断句日常礼貌体，加半角句号）',
      accepted: ['오 층이에요.'],
      acceptableNotes: '汉字数词 5 后空一格接有收音量词 층，配闭音节判断词 이에요.。',
      hint: '“5”用汉字词数词，空一格接楼层量词，注意 층 有收音 ㅇ。',
      modelWhy: '楼层配汉字数词，数词与量词间空一格，闭音节量词贴 이에요.。',
      rubric: ['数词与量词拼写准确。', '空格、判断词与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'zero-middle-or-phone',
        prompt: '延时回忆：用韩文写出“是 205 号房。”（跳过中间的 0，汉字数词 + 空格 + 房间量词 + 判断句礼貌体）',
        accepted: ['이백오 호예요.'],
        acceptableNotes: '205 跳过中间的 0，空一格接无收音房间量词与开音节判断词。',
        hint: '205 中间的 0 不读不写，房间量词无收音，贴开音节判断词。',
        modelWhy: '百位与个位间跳过 0，无收音房间量词贴开音节判断词。',
        rubric: ['不误加 영，房间量词正确。', '空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'extra-il-trap',
        prompt: '间隔复测：用韩文写出“是 3400。”（三千四百 + 判断句日常礼貌体，加半角句号）',
        accepted: ['삼천사백이에요.'],
        acceptableNotes: '3400 连写汉字数词 삼천사백，末格 백 有收音贴 이에요.。',
        hint: '按“三千四百”顺序连写四字，看末格 백 有收音配判断词。',
        modelWhy: '四位以内汉字数词连写，末格闭音节贴 이에요.。',
        rubric: ['汉字数词拼写无误。', '判断词与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'simnyuk-spell-trap',
        prompt: '远期保持：用韩文写出“是 46 层。”（严守正字拼写，不按 [심뉵] 读音错拼！）',
        accepted: ['사십육 층이에요.'],
        acceptableNotes: '46 严守正字原形（虽按音变读 [사심뉵]），空一格接闭音节楼层量词与判断词。',
        hint: '46 里的 16 虽触发 ㄴ 添音，落笔一定要保留原字形，不按读音拼写！',
        modelWhy: '严守原字形正字，空一格接闭音节楼层量词与闭音节判断词。',
        rubric: ['십육 拼写严守正字不写音变。', '空格与句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'extra-il-trap',
        prompt: '错后变式：用韩文写出“是 780。”（七百八十 + 判断句日常礼貌体）',
        accepted: ['칠백팔십이에요.'],
        acceptableNotes: '780 写作 칠백팔십，末格 십 有收音贴 이에요.。',
        hint: '依次拼出“七百八十”，末格有收音 ㅂ 配闭音节判断词。',
        modelWhy: '百十位连写，末格闭音节贴 이에요.。',
        rubric: ['汉字数词拼写准确。', '判断词与句号无误。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'zero-middle-or-phone',
        prompt: '错后变式：用韩文写出“是 901 号房。”（跳过中间的 0，加半角句号）',
        accepted: ['구백일 호예요.'],
        acceptableNotes: '901 跳过中间的 0 但保留个位 1，空一格接无收音房间量词与开音节判断词。',
        hint: '901 里的 0 直接跳过不写，个位 1 正常保留，再空一格接房间量词。',
        modelWhy: '跳过中间 0 且保留个位 1，无收音房间量词贴开音节判断词。',
        rubric: ['准确跳过中间 0 且不漏 일。', '空格与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['听力：楼层、房间号与电话号码定位', '正字：십육 音变辨听与百千位去 일']
    }
  },

  // Lesson 149: l1-sino-large-money — 万与韩元实战：만 / 원 / 다 합해서 얼마예요?
  {
    lessonNo: 149,
    lessonId: 'l1-sino-large-money',
    stage: 'topik1-1',
    unitId: 'u1-07',
    edition: 1,
    title: '万与韩元实战：만 / 원 / 모두 얼마예요?',
    focus: '4 位一节的 만/억 计数体系（与中文完全同步！）、以 만 为单位空格规范，以及任意零散韩元价位读写',
    goal: '把韩元千位、万位报价变成肌肉反应，轻松核对便利店、餐厅和商场账单总价，并严格遵守韩文数字空格规范。',
    prerequisites: ['l1-sino-numbers'],
    register: ['해요체'],
    vocabNew: [
      { ko: '만', pos: '数词', zh: '万（4 位一节，每万空一格）', role: 'productive', hanja: '萬', reading: null, ruleRef: null },
      { ko: '억', pos: '数词', zh: '亿（8 位一节）', role: 'receptive', hanja: '億', reading: null, ruleRef: null },
      { ko: '원', pos: '量词', zh: '韩元（货币单位，前空一格）', role: 'productive', hanja: '원', reading: null, ruleRef: null, reviewOf: 's38-sino-prices' },
      { ko: '가격', pos: '名词', zh: '价格', role: 'productive', hanja: '價格', reading: null, ruleRef: null },
      { ko: '모두', pos: '副词', zh: '全部、一共', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '얼마', pos: '代词', zh: '多少、多少钱', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's38-sino-prices' },
      { ko: '합계', pos: '名词', zh: '合计、总计', role: 'receptive', hanja: '合計', reading: '[합께]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '계산하다', pos: '动词', zh: '结账、计算', role: 'productive', hanja: '計算하다', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '中文母语者的终极福利：韩语也是 4 位一节（만 / 억）！',
        display: '만 이천팔백 원이에요.',
        gloss: '是 12,800 韩元。',
        body: '欧美学习者换算韩元常常抓狂，因为他们按 3 位（千）分节；而中文和韩语一样，都是 4 位一节：만（万）、억（亿）！所以看见 12,800 元，直接从右边数 4 位切一刀 → 1 万 + 2800 → 만 이천팔백 원이에요.！并且看清《韩文正字法》第 44 条空格规范：大数写韩文时，每到 만 后面空一格，货币单位 원 前面也空一格！',
        diagram: [
          'matrix',
          '韩元金额 4 位切分与空格规范',
          ['价签金额', '4 位切分思路', '规范韩文写法（注意 만 后与 원 前空格）'],
          ['1,500원', '千位是 1 省 일', '천오백 원이에요.'],
          ['12,800원', '1 万(省 일) ␣ 2800 ␣ 원', '만 이천팔백 원이에요.'],
          ['50,000원', '5 万 ␣ 원', '오만 원이에요.'],
          ['120,000원', '12 万 ␣ 원', '십이만 원이에요.']
        ],
        audio: demoAudio('만 이천팔백 원이에요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '日常小额（1,000–9,900 韩元）：同样省掉千位的 일！',
        display: '천오백 원이에요.',
        gloss: '是 1,500 韩元。',
        body: '在韩国便利店买瓶水、买个三角紫菜包饭，最常听见的就是一千多到九千多韩元：1,500 元是 천오백 원（千位省 일！），2,500 元是 이천오백 원，4,500 元是 사천오백 원。注意 원 末格有收音 ㄴ，所以接日常判断词永远是 이에요.（원이에요.）！',
        diagram: null,
        audio: demoAudio('천오백 원이에요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '万元大钞与正字空格：10,000 也习惯直接说 만 원！',
        display: '오만 원이에요.',
        gloss: '是 50,000 韩元（5 万韩元）。',
        body: '韩国市面上最大面额纸币是 50,000 韩元（오만 원，俗称“五万块”），其次是 10,000 韩元（만 원，不读 일만 원，除非在银行柜台或正式合同里防篡改才偶读 일만）。看见整万价格时，直接说「几 + 만 ␣ 원이에요.」，干脆利落！',
        diagram: null,
        audio: demoAudio('오만 원이에요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '收银台必问句：모두 얼마예요?（一共多少钱？）',
        display: '모두 얼마예요?',
        gloss: '一共多少钱？',
        body: '把好几样东西放到收银台，除了单问 얼마예요?（多少钱？），加上副词 모두（全部、一共）就是最实用的一句：모두 얼마예요?（一共多少钱？），口语里也常听见更完整的 다 합해서 얼마예요?（全部合起来多少钱？）。听完店员报出大数后，心里默切 4 位，立刻核对账单！',
        diagram: null,
        audio: demoAudio('모두 얼마예요?')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '快速换算韩元的小心法：为什么韩国物价动辄几千几万？',
          body: '韩元没有角和分，1,000 韩元（천 원）大概相当于一瓶矿泉水或公交起步价区间。耳朵听到“천”就对应千位，听到“만”就立刻意识到进万位，千万别把 이천 원（2,000）和 이만 원（20,000）听混差了十倍！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'man-space-trap',
          title: '写万位韩文金额时漏掉 만 后面的空格，或漏掉 원 前面的空格',
          body: '按《韩文正字法》第 44 条，韩文大数以 만/억 为单位分段空格，且数词与量词 원 之间空一格。',
          counterExample: '만이천팔백원이에요.（全粘一起）→ 만 이천팔백 원이에요.（规范分写）。',
          backStep: 1
        },
        {
          id: 'ilman-ilcheon-trap',
          title: '在 1,500 或 12,800 里多写 일천 / 일만',
          body: '日常口语与标准报价里，1,000 说 천、10,000 说 만，省去开头的 일 更自然地道。',
          counterExample: '일천오백 원이에요.（生硬多余）→ 천오백 원이에요.（地道自然）。',
          backStep: 2
        },
        {
          id: 'won-copula-trap',
          title: '把 원이에요. 错拼成 원예요.',
          body: '货币单位 원 末格有收音 ㄴ，必须配闭音节判断词 이에요.（正式体 입니다）。',
          counterExample: '오만 원예요.（错！）→ 오만 원이에요.（对）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '写阿拉伯数字“12,800원”的时候，数字和 원 之间要空格吗？',
        a: '按《韩文正字法》原则上写作「12,800 원」（空一格），但实际招牌、标价签和网购页面为了排版紧凑，规范也容许阿拉伯数字紧贴量词写成「12,800원」。而用纯韩文字母拼写时，务必规范写出空格（만 이천팔백 원）！'
      },
      {
        q: '如果价签上是 100,000 韩元，韩语怎么读？',
        a: '同样从右边数 4 位切一刀：10 | 0000 → 10 万 → 십만 원（十万韩元）！完全和中文一模一样，毫无转换负担！'
      }
    ],
    l1Trap: '最大的失分点不是算错数，而是①把 만 后和 원 前的空格全粘成一团；②听力和读数时把 천（千）和 만（万）混掉差十倍！',
    compareJa: {
      text: '日语同样以 4 位一节（「万・億」），但日语 1 万必须读「いちまん（一万）」，韩语日常报价 1 万习惯省掉 일 直接说 만 원！',
      examples: [
        ['一万二千八百ウォンです。', '만 이천팔백 원이에요.'],
        ['全部でいくらですか。', '모두 얼마예요?']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'spacing',
        backStep: 1,
        trapId: 'man-space-trap',
        prompt: '在收银台标价“12,800 韩元”，用纯韩文规范书写是哪一项？',
        audio: null,
        choices: [
          choice('만 이천팔백 원이에요.', true, '满分规范！以 만 为单位空一格，货币量词 원 前空一格，闭音节贴 이에요.。', 1),
          choice('만이천팔백원이에요.', false, '你把万位、千百位和货币单位全粘在一起了。按正字法在 만 后面和 원 前面各留一格空格。回看第 1 步。', 1),
          choice('일만 이천팔백 원예요.', false, '不仅开头多余加了 일，句尾还给有收音的 원 错配了 예요.。删去 일 并把句尾改回 이에요.。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'read',
        backStep: 3,
        trapId: 'ilman-ilcheon-trap',
        prompt: '收银员说「오만 원이에요.」，对照下面的价签实际是多少韩元？',
        audio: null,
        choices: [
          choice('50,000 韩元（5 万韩元）', true, '秒算准确！오（5）+ 만（万）= 50,000 韩元。', 3),
          choice('5,000 韩元（5 千韩元）', false, '你把 만（万）误听成 천（千）了，整整差了十倍。5,000 韩元应当是 오천 원이에요.。回看第 3 步。', 3),
          choice('500,000 韩元（50 万韩元）', false, '你多进了一位，50 万韩元是 오십만 원이에요.。오만 对应 5 万即 50,000。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'won-copula-trap',
        prompt: '买完几件商品准备一起结账，你想问“一共多少钱？”，哪一句最地道？',
        audio: null,
        choices: [
          choice('모두 얼마예요?', true, '地道又自然！모두（一共）+ 얼마예요?（多少钱？）是收银台必胜金句。', 4),
          choice('모두 얼마이에요?', false, '얼마 末格 마 没有收音，不能贴闭音节判断词 이에요。把句尾改回开音节判断词 예요?。回看第 4 步。', 4),
          choice('모두 몇 원예요?', false, '不仅问总价通常用 얼마，而且 원 有收音不能贴 예요。改用最自然的 모두 얼마예요?。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'ilman-ilcheon-trap',
      prompt: '独立报价：用纯韩文写出“是 3,500 韩元。”（千百位连写 + 空格 + 韩元 + 礼貌判断词，加半角句号）',
      accepted: ['삼천오백 원이에요.'],
      acceptableNotes: '3,500 四位以内连写汉字数词，空一格接货币单位与闭音节判断词。',
      hint: '四位以内连写，注意货币单位前空一格且末格有收音 ㄴ。',
      modelWhy: '千百位连写，货币单位前空一格并配闭音节判断词。',
      rubric: ['数字拼写准确无误。', '量词空格、判断词与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'man-space-trap',
        prompt: '延时回忆：用纯韩文写出“是 15,000 韩元。”（1 万省 일，注意 만 后与 원 前两处空格！）',
        accepted: ['만 오천 원이에요.'],
        acceptableNotes: '15,000 切分为万位、千位、货币判断词三段，两处空格不可漏。',
        hint: '从右边数 4 位切开：万位是 1 省去开头的 1，万位后空一格，货币单位前再空一格。',
        modelWhy: '1 万省去开头 1 且以万为单位空格，货币单位前空一格贴闭音节判断词。',
        rubric: ['만 后与 원 前两处空格均准确。', '不冗余写 일만，句尾无误。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'man-space-trap',
        prompt: '间隔复测：用纯韩文写出“是 23,000 韩元。”（注意以 만 为单位空格！）',
        accepted: ['이만 삼천 원이에요.'],
        acceptableNotes: '23,000 按四位一节分写为万位、千位与货币判断词三段。',
        hint: '先写“二万”，空一格写“三千”，再空一格接货币单位与闭音节判断词。',
        modelWhy: '按 4 位一节在万位后空格，货币单位前空格并配闭音节判断词。',
        rubric: ['两处空格与数字拼写准确。', '判断词与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'man-space-trap',
        prompt: '远期保持：用纯韩文写出“是 42,000 韩元。”（规范空格 + 半角句号）',
        accepted: ['사만 이천 원이에요.'],
        acceptableNotes: '42,000 按四位一节切分为万位、千位与货币判断词三段。',
        hint: '4 位切分：四万空一格、两千空一格、货币单位配闭音节判断词。',
        modelWhy: '规范遵守万位与量词空格，闭音节判断词无误。',
        rubric: ['数字拼写与两处空格准确。', '句尾判断词与句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'won-copula-trap',
        prompt: '错后变式：用纯韩文写出“是 8,000 韩元。”（规范空格 + 半角句号）',
        accepted: ['팔천 원이에요.'],
        acceptableNotes: '8,000 写汉字千位数词，空一格接货币单位与闭音节判断词。',
        hint: '“八千”后空一格接货币单位与闭音节判断词。',
        modelWhy: '千位与量词间空一格，货币单位末格有收音配闭音节判断词。',
        rubric: ['数字与空格准确。', '判断词与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ilman-ilcheon-trap',
        prompt: '错后变式：用纯韩文写出“是 11,000 韩元。”（1 万和 1 千都省去 일！）',
        accepted: ['만 천 원이에요.'],
        acceptableNotes: '11,000 切分为万位、千位与货币判断词三段，万位和千位均不加 1。',
        hint: '把 11,000 切成“一万”和“一千”，两边都省掉开头的 1 并留好两处空格！',
        modelWhy: '万位与千位为 1 时均省去开头的 1，按规范留出两处空格。',
        rubric: ['不写 일만/일천，两处空格准确。', '判断词与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['听力：商店/餐厅报价与总价核对', '正字：万位大数空格规范']
    }
  },

  // Lesson 150: l1-native-numbers — 固有词数词深化：11–99 与口语切回汉字词的现实边界
  {
    lessonNo: 150,
    lessonId: 'l1-native-numbers',
    stage: 'topik1-1',
    unitId: 'u1-07',
    edition: 1,
    title: '固有词数词深化：11–99 与口语切回汉字词的现实边界',
    focus: '固有整十 스물(20)/서른(30)/마흔(40)/쉰(50) 与 11–99 拼接、스물→스무 缩约、여덟[여덜] 复盘，以及大数切回汉字词的真实习惯',
    goal: '把 S37 的 1–10 固有数词顺滑扩充到 11–99（重点攻克最常用的 11–59 岁数与计数），同时坦诚掌握韩国人真实口语切回汉字词的实用边界。',
    prerequisites: ['s37-native-counters', 'ref-p07-double-lb-exceptions', 'l1-sino-numbers'],
    register: ['해요체'],
    vocabNew: [
      { ko: '열', pos: '数词', zh: '十（固有词数词）', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's37-native-counters' },
      { ko: '스물', pos: '数词', zh: '二十（固有词，遇量词缩成 스무）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '서른', pos: '数词', zh: '三十（固有词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '마흔', pos: '数词', zh: '四十（固有词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '쉰', pos: '数词', zh: '五十（固有词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '스무', pos: '数词', zh: '二十（스물 遇量词时的必缩形）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '나이', pos: '名词', zh: '年龄、岁数', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '살', pos: '量词', zh: '岁（配固有词数词！）', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '11–19 超好拼：열（十）直接贴 1–9（하나~아홉）！',
        display: '열하나, 열둘, 열셋.',
        gloss: '十一、十二、十三（固有词数词）。',
        body: 'S37 我们已经背熟了固有词 1–10（하나, 둘, 셋, 넷, 다섯, 여섯, 일곱, 여덟, 아홉, 열）。往下数到 11–19 零门槛：只要把 열（十）放前面，直接连上 1–9 就行！比如 11=열하나、12=열둘、13=열셋、18=열여덟、19=열아홉。而且记住：固有词数词没有 0，也没有 100，最大只数到 99（아흔아홉）！',
        diagram: [
          'matrix',
          '固有词整十全景（高频必背 10–50 + 认读 60–90）',
          ['数值', '固有词整十', '实战记忆与使用频率'],
          ['10 / 20 / 30', '열 / 스물 / 서른', '超高频！年龄、钟点、日常计数必会'],
          ['40 / 50', '마흔 / 쉰', '高频！聊父母/老师年龄常听见'],
          ['60 / 70', '예순 / 일흔', '以认读为主，口语常改用 육십/칠십'],
          ['80 / 90', '여든 / 아흔', '以认读为主，超过 99 一律用汉字词']
        ],
        audio: demoAudio('열하나, 열둘, 열셋.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '20–50 整十攻克 + 说句大实话：现实中大数常切回汉字词！',
        display: '스물, 서른, 마흔, 쉰.',
        gloss: '二十、三十、四十、五十。',
        body: '很多教材逼着零基础死背 60–90（예순, 일흔, 여든, 아흔）导致劝退。今天先把最真有用的 20–50（스물, 서른, 마흔, 쉰）背顺，因为聊年轻人和中年人年龄、买一二十件东西天天用！而真实韩国生活里，一旦超过 30–40 个物品（尤其是 60 岁以上以外的场合），很多韩国人自己也会自然切回汉字词（육십, 칠십, 백）。60–90 做到听见认识就完全够用！',
        diagram: null,
        audio: demoAudio('스물, 서른, 마흔, 쉰.')
      },
      {
        stepNo: 3,
        kind: 'morphology',
        title: '第 5 个必缩形登场：스물 遇量词 살/개 必须缩成 스무！',
        display: '스무 살이에요.',
        gloss: '是 20 岁。',
        body: '还记得 S37 的 1–4 遇量词缩约（하나→한、둘→두、셋→세、넷→네）吗？固有词全系里一共只有 5 个数会缩约，第 5 个就是今天的 20（스물）：单独数数说 스물，但一旦紧跟量词（比如 20 岁），收音 ㄹ 脱落变成 스무 → 스무 살이에요.（20 岁）！而 21 岁、25 岁因为个位在后面，스물 远离量词，所以恢复原形 스물：스물한 살（21 岁，只缩最后的 하나→한！）、스물다섯 살（25 岁）！',
        diagram: [
          'parts',
          '스물 缩约与不缩约精准对比',
          ['正好 20 岁', '스물 + 살 → 스무 살', '스물 紧贴量词，必缩成 스무！'],
          ['21 / 22 岁', '스물 + 한/두 + 살', '스물 不缩，轮到末位 1/2 缩成 한/두！'],
          ['32 岁', '서른 + 두 + 살', '整十 서른 不缩，末位 둘 缩成 두！']
        ],
        audio: demoAudio('스무 살이에요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '复盘双收音 ㄼ 顽固词：여덟 永远读 [여덜]，绝不读 [여덥]！',
        display: '여덟 개예요.',
        gloss: '是 8 个。',
        body: '最后顺手清掉一个 1 级听力高频雷区：数字 8（여덟）的双收音是 ㄼ。按专题 R07 的规律，ㄼ 默认念左边 ㄹ，所以 여덟 单独或遇辅音开头的量词（개 / 살）时都清脆读作 [여덜]（여덟 개예요. [여덜 깨예요]），只有极少数遇元音助词（여덟이）时右边的 ㅂ 才连读出来变成 [여덜비]！拼写时可千万别忘了把 ㄼ 写完整！',
        diagram: null,
        audio: demoAudio('여덟 개예요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '问“几岁”用固有词 살，那书面或正式场合的“岁”呢？',
          body: '日常口语问岁数一律用固有词 + 살（스무 살, 서른두 살）。在新闻报道、身份证统计或很正式的书面语里，也会见到汉字词数词 + 세（20 세 = 이십 세）。日常聊天请稳用固有词 + 살！',
          backStep: 3
        }
      ],
      traps: [
        {
          id: 'seumu-contraction-trap',
          title: '20 岁漏缩写成 스물 살，或把 21 岁错缩成 스무한 살',
          body: '只有当 스물 紧挨着量词（正好 20）时才缩成 스무（스무 살）；21–29 之间由个位紧挨量词，因此十位保持原形 스물，只有末位 1–4 缩约（스물한 살 / 스물두 살）。',
          counterExample: '스물 살이에요.（错）→ 스무 살이에요.（对）；스무한 살（错）→ 스물한 살（对）。',
          backStep: 3
        },
        {
          id: 'age-sino-mix',
          title: '给量词 살 错配汉字词数词（如 이십 살）',
          body: '量词 살（岁）只配固有词数词，汉字词数词要配 세（이십 세）；两套数词和量词绝不能乱搭。',
          counterExample: '이십 살이에요.（错搭）→ 스무 살이에요.（对，20 岁）。',
          backStep: 3
        },
        {
          id: 'yeodeol-spell-trap',
          title: '受读音 [여덜] 影响把 8 错写成 여덜（漏掉双收音 ㄼ）',
          body: '8 的规范拼写带双收音 ㄼ（여덟），虽然遇辅音读 [여덜]，落笔绝不能少写 ㅂ。',
          counterExample: '여덜 개예요.（错）→ 여덟 개예요.（对，8 个）。',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '为什么 30 岁说 서른 살，서른 的 ㄴ 收音没有脱落？',
        a: '因为整个固有词数词系统里，只有五个词遇量词会缩约：하나→한、둘→두、셋→세、넷→네、스물→스무！서른、마흔、쉰 都不在缩约名单里，原样照用就行（서른 살, 마흔 살, 쉰 살）！'
      },
      {
        q: '如果有人说自己“99 岁”再往后到 100 岁，怎么说？',
        a: '因为固有词根本没有 100，到了 100 岁只能说 백 살（或 백 세），直接切到汉字词 백！'
      }
    ],
    l1Trap: '中文“二十岁”和“二十一岁”都用“二十”，学习者因此容易在韩语里写错 스물 살 或 스무한 살；记住铁律：“谁紧贴量词，谁才看缩不缩！”',
    compareJa: {
      text: '日语的固有数词（「ひとつ・ふたつ…」）一般只用到 10，往后基本都用汉字音读；而韩语固有数词至少在年龄（살）和 11–12 点钟（열한 시/열두 시）里高频用到 50 以上，因此 11–50 必须扎实掌握！',
      examples: [
        ['二十歳です。', '스무 살이에요.'],
        ['八個です。', '여덟 개예요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 3,
        trapId: 'seumu-contraction-trap',
        prompt: '下面哪一组“20 岁”和“22 岁”的韩语写法全部正确？',
        audio: null,
        choices: [
          choice('스무 살이에요. / 스물두 살이에요.', true, '完美拿捏缩约边界！正好 20 缩成 스무，22 则十位回原形 스물、末位缩成 두。', 3),
          choice('스물 살이에요. / 스물두 살이에요.', false, '正好 20 岁时 스물 紧贴量词 살，忘记把 ㄹ 缩掉了。20 岁请写成 스무 살이에요.。回看第 3 步。', 3),
          choice('스무 살이에요. / 스무두 살이에요.', false, '22 岁时紧贴量词的是个位，十位 스물 不能缩成 스무。把 22 岁改回 스물두 살이에요.。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 3,
        trapId: 'age-sino-mix',
        prompt: '想在日常对话里说“30 岁”，下面哪一句符合两套数词分工？',
        audio: null,
        choices: [
          choice('서른 살이에요.', true, '正确！量词 살 配固有词数词 서른，且 서른 不在 5 个缩约词之列。', 2),
          choice('삼십 살이에요.', false, '你给固有量词 살 混搭了汉字词数词 삼십。搭配 살 时请使用固有词 서른。回看第 2 步。', 2),
          choice('서르 살이에요.', false, '서른 并不属于遇量词缩约的 5 个词，不能去掉 ㄴ 收音。保留完整拼写 서른 살이에요.。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 4,
        trapId: 'yeodeol-spell-trap',
        prompt: '关于数字 8（여덟），下面哪一项拼写与读音说明完全正确？',
        audio: null,
        choices: [
          choice('规范拼写为 여덟，在 여덟 개예요. 中读作 [여덜]', true, '双收音功底扎实！ㄼ 默认念左 ㄹ，但拼写绝不漏掉 ㅂ。', 4),
          choice('因为读作 [여덜]，所以规范拼写直接写 여덜', false, '你把发音习惯当成了拼写规范，丢掉了双收音里的 ㅂ。规范正字必须写成 여덟。回看第 4 步。', 4),
          choice('여덟 里的 ㄼ 要念右边 ㅂ，读作 [여덥]', false, '여덟 不属于“踩”那类念右例外，不会念成 [여덥]。它遵循 ㄼ 默认念左规则读作 [여덜]。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 3,
      trapId: 'seumu-contraction-trap',
      prompt: '独立表达：用固有词数词写出“是 25 岁。”（25 + 空格 + 岁 + 判断句日常礼貌体，加半角句号）',
      accepted: ['스물다섯 살이에요.'],
      acceptableNotes: '25 中十位和个位均不缩约，空一格接闭音节岁数量词与闭音节判断词。',
      hint: '先拼固有词“二十”原形再连“五”，空一格接岁数量词和闭音节判断词。',
      modelWhy: '25 时十位远离量词保持原形，个位 5 不缩约，岁数量词有收音贴闭音节判断词。',
      rubric: ['固有数词 25 拼写正确不误缩。', '空格、判断词与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'yeodeol-spell-trap',
        prompt: '延时回忆：用固有词数词写出“是 18 岁。”（注意 8 的双收音 ㄼ 拼写！）',
        accepted: ['열여덟 살이에요.'],
        acceptableNotes: '18 由固有词 10 连 8（保留双收音 ㄼ），空一格接岁数量词与判断词。',
        hint: '把固有词“十”和“八”连写，千万别把“八”的双收音 ㄼ 漏成 ㄹ！',
        modelWhy: '固有十与八连写并保留双收音 ㄼ，空一格接岁数量词与闭音节判断词。',
        rubric: ['18 的双收音 ㄼ 拼写准确。', '空格与判断词规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'seumu-contraction-trap',
        prompt: '间隔复测：用固有词数词写出“是 32 岁。”（注意末位 2 紧贴量词时的缩约！）',
        accepted: ['서른두 살이에요.'],
        acceptableNotes: '30 原形不变，紧贴量词的个位 2 必须缩约，空一格接岁数量词与判断词。',
        hint: '“三十”不缩约，紧贴量词的固有词 2 必须缩成一格！',
        modelWhy: '整十保留原形，紧贴量词的 2 缩约成一格，空一格接岁数量词与判断词。',
        rubric: ['32 末位缩约准确。', '空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'seumu-contraction-trap',
        prompt: '远期保持：用固有词数词写出“是 21 岁。”（看清谁缩约、谁不缩约！）',
        accepted: ['스물한 살이에요.'],
        acceptableNotes: '21 中十位 20 不缩，紧贴量词的个位 1 缩约成一格，空一格接岁数量词与判断词。',
        hint: '21 岁不是正好 20 岁：十位保原形，只有紧贴量词的“一”缩约！',
        modelWhy: '21 岁时十位保留原形，个位 1 缩约成一格，空一格接岁数量词与判断词。',
        rubric: ['精准区分十位不缩与末位 1 缩约。', '空格与判断词无误。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'age-sino-mix',
        prompt: '错后变式：用固有词数词写出“是 40 岁。”（四十 + 空格 + 岁 + 判断句礼貌体）',
        accepted: ['마흔 살이에요.'],
        acceptableNotes: '固有词 40 不在缩约名单内，空一格接岁数量词与闭音节判断词。',
        hint: '40 的固有词不在 5 个缩约词之列，原样写完空一格接“岁”。',
        modelWhy: '岁数量词配固有词 40，闭音节量词贴闭音节判断词。',
        rubric: ['固有词 40 拼写无误。', '空格与句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'age-sino-mix',
        prompt: '错后变式：用固有词数词写出“是 19 岁。”（十九 + 空格 + 岁 + 判断句礼貌体）',
        accepted: ['열아홉 살이에요.'],
        acceptableNotes: '19 由固有词 10 连 9，空一格接岁数量词与闭音节判断词。',
        hint: '固有词“十”直连“九”，空一格接量词“岁”和闭音节判断词。',
        modelWhy: '固有词十与九拼接构成 19，空一格接岁数量词与判断词。',
        rubric: ['固有词 19 拼写准确。', '空格、判断词与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：固有词 11–50 拼写与 5 大缩约辨析', '听力：人物年龄与数量识别']
    }
  },

  // Lesson 151: l1-counters-contraction — 完整量词表与两套量词分工
  {
    lessonNo: 151,
    lessonId: 'l1-counters-contraction',
    stage: 'topik1-1',
    unitId: 'u1-07',
    edition: 1,
    title: '完整量词表与两套量词分工',
    focus: '高频固有量词（개/명/분/마리/병/권/장/잔）vs 汉字词量词（원/층/호/인분）、语序「名词 + 数词 ␣ 量词」与助词挂载位置',
    goal: '在水果店、书店、咖啡馆和餐厅里选对量词、守住 5 个必缩形与量词空格，并自由掌握名词与量词的语序和助词摆法。',
    prerequisites: ['s37-native-counters', 'ref-p16-spacing-punct', 'l1-native-numbers'],
    register: ['해요체'],
    vocabNew: [
      { ko: '개', pos: '量词', zh: '个（万能物品量词，配固有词）', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's37-native-counters' },
      { ko: '명', pos: '量词', zh: '名、位（人数普通量词，配固有词）', role: 'productive', hanja: '名', reading: null, ruleRef: null },
      { ko: '분', pos: '量词', zh: '位（人数敬称量词，配固有词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '마리', pos: '量词', zh: '只、头、条（动物量词，配固有词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '병', pos: '量词', zh: '瓶（瓶装饮品量词，配固有词）', role: 'productive', hanja: '甁', reading: null, ruleRef: null },
      { ko: '권', pos: '量词', zh: '本、册（书籍本子量词，配固有词）', role: 'productive', hanja: '卷', reading: null, ruleRef: null },
      { ko: '장', pos: '量词', zh: '张（纸、票、照片量词，配固有词）', role: 'productive', hanja: '張', reading: null, ruleRef: null },
      { ko: '잔', pos: '量词', zh: '杯（杯装饮品量词，配固有词）', role: 'productive', hanja: '盞', reading: null, ruleRef: null, reviewOf: 's37-native-counters' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '核心语序反过来：中文“一个苹果”，韩语“苹果 ␣ 一个”！',
        display: '사과 한 개 주세요.',
        gloss: '请给我一个苹果。',
        body: '中文习惯先说数量再说东西（“一个苹果”“两杯咖啡”）；韩语最自然、最高频的语序刚好把核心名词放前面，数量跟在后面：「名词 ␣ 数词 ␣ 量词」！所以“一个苹果”说 사과 한 개（绝不写 하나 개，也不漏空格写成 한개！）。买东西点单时，直接把「东西 + 缩约数词 + 量词 + 주세요.」说出来就行！',
        diagram: [
          'matrix',
          'TOPIK 1 级高频量词与数词搭档速查',
          ['配固有词（한/두/세/네/스무 缩约！）', '适用对象', '常见示范'],
          ['개 / 병 / 잔', '通用物品 / 瓶装 / 杯装', '사과 한 개 / 물 네 병 / 커피 한 잔'],
          ['명 / 분 / 마리', '普通人数 / 敬称人数 / 动物', '친구 두 명 / 선생님 한 분 / 강아지 한 마리'],
          ['권 / 장 / 대 / 벌', '书本 / 纸票 / 车辆电器 / 衣服', '책 세 권 / 표 두 장 / 차 한 대'],
          ['配汉字词（일/이/삼/사…）', '钱 / 楼层 / 房号 / 人份', '천 원 / 삼 층 / 이백오 호 / 이 인분']
        ],
        audio: demoAudio('사과 한 개 주세요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '数人数与小动物：명（普通）、분（敬称）、마리（动物）',
        display: '친구가 두 명 있어요.',
        gloss: '有两个朋友。',
        body: '数人时，平辈、朋友或普通场合用 명（친구가 두 명 있어요. 有两个朋友），对老师、教授、客人、长辈等需要尊敬的对象用 분（선생님이 한 분 계세요. 有一位老师）；数猫狗鱼鸟等一切动物都用 마리（强记：绝不能拿 마리 去数人，也不能拿 명 去数小狗！）。',
        diagram: null,
        audio: demoAudio('친구가 두 명 있어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '数书本纸票与助词摆法：助词挂名词或挂量词，两者皆通！',
        display: '책 세 권을 읽어요.',
        gloss: '读三本书。',
        body: '书、笔记本、词典用 권（本）；纸、车票、门票、照片用 장（张）。这里揭晓一个自学论坛被问爆的问题：“读三本书”的宾格助词 을 到底贴在 책 后面还是 권 后面？答案超友好——两种都完全正确！책 세 권을 읽어요. 和 책을 세 권 읽어요. 都是地道韩语！只是注意：数词与量词之间永远保留空格（세 권）！',
        diagram: [
          'parts',
          '数量短语的助词双轨摆法（均规范！）',
          ['挂在量词后（整体作宾语）', '책 세 권을 읽어요.', '把“三本书”打包后统一贴 을'],
          ['挂在名词后（数量作副词补充）', '책을 세 권 읽어요.', '先交代读“书”，再补充数量“三本”'],
          ['正字红线（专题 R16）', '세 권（有空格！）', '不可漏空写成 세권 或未缩约 셋 권']
        ],
        audio: demoAudio('책 세 권을 읽어요.')
      },
      {
        stepNo: 4,
        kind: 'contrast',
        title: '瓶（병）vs 杯（잔）与两套量词边界：餐厅“人份”用汉字词！',
        display: '물 네 병을 사요.',
        gloss: '买四瓶水。',
        body: '瓶装饮品用 병（물 네 병 四瓶水），杯装饮品用 잔（커피 한 잔 一杯咖啡）。再把“汉字词量词阵营”钉死在脑子里：只要是钱（원）、楼层（층）、房号（호）、电话/序号（번）、餐厅几人份（인분，如 이 인분 两人份），统统配汉字词数词！别在烤肉店说出 두 인분 哦，要说 이 인분！',
        diagram: null,
        audio: demoAudio('물 네 병을 사요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 명（名）、병（瓶）、권（卷）、장（张）明明是汉字词，却偏偏配固有词数词？',
          body: '这是一个超经典误区！决定配哪套数词的不是“量词本身是不是汉字来源”，而是现代韩语的习惯分工：凡是具体可数实物、人、动物、瓶杯书张（개/명/병/권/장/잔/마리/살），大多配固有词；凡是度量衡、货币、编号、日期、分钟、楼层、人份（원/층/호/분(分)/인분/킬로그램），配汉字词！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'uncontracted-counter',
          title: '量词前漏掉 1–4 缩约（写 하나 개 / 둘 명 / 셋 권 / 넷 병）或漏空格',
          body: '하나/둘/셋/넷 紧贴量词时强制缩成 한/두/세/네，且数词和量词之间必须空一格（专题 R16 依存名词空格规范）。',
          counterExample: '사과 하나 개 / 사과 한개（均错）→ 사과 한 개（规范）。',
          backStep: 1
        },
        {
          id: 'wrong-counter-choice',
          title: '把瓶装（병）/杯装（잔）/书本（권）/动物（마리）/人数（명）张冠李戴',
          body: '书和笔记本用 권、动物用 마리、杯装咖啡用 잔、瓶装水用 병、人数用 명（敬称 분）；实在想不起冷门物品量词时才用万能 개 救急（但绝不能用 개 数人或动物！）。',
          counterExample: '책 세 개를 읽어요.（不地道）→ 책 세 권을 읽어요.（地道）。',
          backStep: 3
        },
        {
          id: 'chinese-order-trap',
          title: '照搬中文语序把数词量词硬放名词前面（如 한 개 사과）',
          body: '韩语数量表达的标准自然语序是「名词 + 数词 ␣ 量词」，名词放前面最地道。',
          counterExample: '한 개 사과 주세요.（翻译腔）→ 사과 한 개 주세요.（地道自然）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '“분”怎么既出现在本课里（一位老师），又在下一课表示“分钟”？',
        a: '它们是同形异义词，搭配的数词体系刚好相反！表示“位（敬称人数）”配固有词（한 분, 두 분）；表示“分钟”配汉字词（일 분, 이십 분）！看前面的数词一秒就能分清！'
      },
      {
        q: '“번”也分两套数词吗？',
        a: '太聪明了！配固有词表示“次数”（한 번 一次、두 번 两次）；配汉字词表示“编号/路车”（일 번 1 号、이 번 2 号）！以后在场景 3 和地铁场景马上用得到！'
      }
    ],
    l1Trap: '中文母语者最常连踩三坑：① 照中文语序说 두 병 물（应说 물 두 병）；② 漏掉缩约或空格（둘 병 / 두병）；③ 看 명/권/병 有汉字来源就错配汉字词数词 이 명 / 삼 권！',
    compareJa: {
      text: '日语数数时量词也会引发大量音变（「一冊いっさつ、一本いっぽん」），韩语反而规律得多——量词本身不变形，只需记住前面 5 个数词缩约（한/두/세/네/스무）！语序同样常把数量放名词后面（「りんごを一個ください」）。',
      examples: [
        ['りんごを一個ください。', '사과 한 개 주세요.'],
        ['本を三冊読みます。', '책 세 권을 읽어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'spacing',
        backStep: 1,
        trapId: 'uncontracted-counter',
        prompt: '在水果店想买“一个苹果”，下面哪一句语序、缩约与空格完全规范？',
        audio: null,
        choices: [
          choice('사과 한 개 주세요.', true, '满分标准！名词前置，하나 缩成 한，数词与量词之间留出空格。', 1),
          choice('사과 하나 개 주세요.', false, '하나 紧贴量词 개 时忘了缩约。请把 하나 缩成 한 并保留空格。回看第 1 步。', 1),
          choice('사과 한개 주세요.', false, '缩约做对了，但漏掉了数词和量词之间的规范空格。按依存名词分写规则在 한 和 개 之间空一格。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 3,
        trapId: 'wrong-counter-choice',
        prompt: '下面哪一组“名词 + 量词 + 对应数词”全部搭配正确？',
        audio: null,
        choices: [
          choice('강아지 두 마리 / 책 세 권 / 물 네 병', true, '全部精准！动物用 마리、书本用 권、瓶装用 병，且全部正确配了缩约固有数词。', 3),
          choice('강아지 두 명 / 책 세 권 / 물 네 병', false, '명 是数人的量词，不能用来数小狗。数动物请一律换用 마리。回看第 2 步。', 2),
          choice('강아지 두 마리 / 책 삼 권 / 물 사 병', false, '권 和 병 虽然有汉字词源，但现代韩语一律配固有词数词，不配 삼/사。请改用 세 권 与 네 병。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 3,
        trapId: 'chinese-order-trap',
        prompt: '关于句子「책 세 권을 읽어요.」和「책을 세 권 읽어요.」，哪项判断准确？',
        audio: null,
        choices: [
          choice('两句都完全正确自然，助词既可以挂在量词后，也可以挂在名词后', true, '彻底搞懂双轨摆法！以后听见和写出这两种结构都能游刃有余。', 3),
          choice('只有 책 세 권을 읽어요. 正确，책을 세 권 읽어요. 是病句', false, '把宾格助词挂在名词后、数量放在动词前也是韩语极常见的地道说法。两句均完全成立。回看第 3 步。', 3),
          choice('两句语序都错了，应该把 세 권 放到 책 前面', false, '把数量硬塞到名词前面反而是中式翻译腔。韩语标准自然语序就是「名词 + 数词 ␣ 量词」。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'wrong-counter-choice',
      prompt: '独立造句：写出“有两只小狗。”（小狗 + 主格助词 + 2 缩约 + 动物量词 + 有，加半角句号）',
      accepted: ['강아지가 두 마리 있어요.'],
      acceptableNotes: '“小狗”无收音贴 가，2 缩约成 두，空一格接动物量词 마리，再接 있어요.。',
      hint: '“小狗”贴开音节主格，数量放名词后面，动物用专属量词 마리！',
      modelWhy: '无收音主语贴 가，缩约固有词 두 配动物量词 마리 并规范空格。',
      rubric: ['正确选用动物量词 마리 与缩约形 두。', '全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'uncontracted-counter',
        prompt: '延时回忆：写出“喝两杯咖啡。”（咖啡 + 2 缩约 + 杯 + 宾语助词 + 喝，日常礼貌体）',
        accepted: ['커피 두 잔을 마셔요.'],
        acceptableNotes: '“杯（잔）”有收音 ㄴ，贴闭音节宾格 을，“喝”注意 ㅣ 缩约成 마셔요.。',
        hint: '按「咖啡 + 两 + 杯 + 宾格 + 喝」排列，注意“杯”有收音、“喝”要缩约。',
        modelWhy: '杯装饮品配 두 잔，闭音节量词贴 을，마시다 缩约成 마셔요.。',
        rubric: ['数词缩约、量词 잔 与宾格准确。', '动词缩约与全部空格规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'wrong-counter-choice',
        prompt: '间隔复测：写出“买四本笔记本。”（笔记本 + 4 缩约 + 本 + 宾语助词 + 买，日常礼貌体）',
        accepted: ['공책 네 권을 사요.'],
        acceptableNotes: '4 缩约成 네，书籍本子量词 권 有收音贴 을，“买”缩约成 사요.。',
        hint: '笔记本是本册类，用专属量词 권，注意 4 要缩约、量词前后空格。',
        modelWhy: '本册类用 네 권，闭音节量词贴 을，사다 变 사요.。',
        rubric: ['缩约形 네 与量词 권 拼写准确。', '空格、助词与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'wrong-counter-choice',
        prompt: '远期保持：写出“有五名学生。”（学生 + 主格助词 + 5 + 普通人数量词 + 有）',
        accepted: ['학생이 다섯 명 있어요.'],
        acceptableNotes: '“学生”有收音贴 이，5（다섯）不缩约，空一格接普通人数量词 명。',
        hint: '5 不在缩约名单里原样写完，空一格接普通人数量词 명！',
        modelWhy: '闭音节主语贴 이，固有数词 다섯 空格接人数量词 명 配 있어요.。',
        rubric: ['人数量词 명 与 다섯 拼写准确。', '助词、空格与句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'uncontracted-counter',
        prompt: '错后变式：写出“买一瓶果汁。”（果汁 + 1 缩约 + 瓶 + 宾语助词 + 买）',
        accepted: ['주스 한 병을 사요.'],
        acceptableNotes: '1 缩约成 한，瓶装量词 병 有收音贴 을，“买”变 사요.。',
        hint: '把 1 缩约后空一格接瓶装量词 병，注意 병 有收音 ㅇ。',
        modelWhy: '瓶装饮品用 한 병，闭音节量词贴 을 配 사요.。',
        rubric: ['한 병 缩约与空格规范。', '宾格与半角句号准确。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'uncontracted-counter',
        prompt: '错后变式：写出“吃三个苹果。”（苹果 + 3 缩约 + 个 + 宾语助词 + 吃）',
        accepted: ['사과 세 개를 먹어요.'],
        acceptableNotes: '3 缩约成 세，无收音量词 개 贴 를，“吃”变 먹어요.。',
        hint: '3 紧贴量词 개 必须缩成一格，개 无收音贴开音节宾格。',
        modelWhy: '缩约数词 세 空一格接开音节量词 개 与 를，配 먹어요.。',
        rubric: ['세 개 缩约与空格准确。', '宾格、动词与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：量词选择与 5 个固有数词缩约', '阅读：购物清单与数量核对']
    }
  },

  // Lesson 152: l1-telling-time — 任意几点几分深化与 시 vs 시간
  {
    lessonNo: 152,
    lessonId: 'l1-telling-time',
    stage: 'topik1-1',
    unitId: 'u1-07',
    edition: 1,
    title: '任意几点几分深化与 시 vs 시간',
    focus: '1–12 点（固有词 + 시）配 1–59 分（汉字词 + 분）、时刻点助词 에，以及死锁 한 시（点钟）vs 한 시간（小时）',
    goal: '在 S41 基础上流利报出和听懂任意几点几分，准确给时刻点贴上 에，并彻底杜绝“一点钟”和“一小时”混用。',
    prerequisites: ['s41-clock-time', 'l1-loc-e-static', 'l1-counters-contraction'],
    register: ['해요체'],
    vocabNew: [
      { ko: '시', pos: '量词', zh: '点钟（时刻，配固有词 1–12！）', role: 'productive', hanja: '時', reading: null, ruleRef: null, reviewOf: 's41-clock-time' },
      { ko: '분', pos: '量词', zh: '分钟（配汉字词 1–59！）', role: 'productive', hanja: '分', reading: null, ruleRef: null, reviewOf: 's41-clock-time' },
      { ko: '반', pos: '名词', zh: '半（30 分，如 세 시 반）', role: 'productive', hanja: '半', reading: null, ruleRef: null, reviewOf: 's41-clock-time' },
      { ko: '오전', pos: '名词', zh: '上午（AM）', role: 'productive', hanja: '午前', reading: null, ruleRef: null },
      { ko: '오후', pos: '名词', zh: '下午（PM）', role: 'productive', hanja: '午後', reading: null, ruleRef: null },
      { ko: '몇', pos: '冠形词', zh: '几、多少（如 몇 시 几点）', role: 'productive', hanja: null, reading: '[멷]', ruleRef: '标准发音法第 9 条（收音 ㅊ 代表音 ㄷ）' },
      { ko: '지금', pos: '名词', zh: '现在', role: 'productive', hanja: '只今', reading: null, ruleRef: null },
      { ko: '저녁', pos: '名词', zh: '傍晚、晚上；晚饭', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '双轨混搭黄金公式：小时用固有词（시），分钟用汉字词（분）！',
        display: '세 시 사십오 분이에요.',
        gloss: '是 3 点 45 分。',
        body: '韩语报时是全书最需要“左右脑协作”的地方：前面“几点”永远用固有词 1–12（한/두/세/네/다섯/여섯/일곱/여덟/아홉/열/열한/열두 + 시），后面“几分”永远用汉字词 1–59（일~오십구 + 분），30 分还可以偷懒直接说 반（半）！把 11 点（열한 시）和 12 点（열두 시）的末位缩约一并牢记！',
        diagram: [
          'matrix',
          '钟点（固有词 + 시）vs 分钟（汉字词 + 분）与时长对比',
          ['含义', '正确结构', '典型示范'],
          ['几点几分', '固有词(1–12) ␣ 시 ␣ 汉字词(1–59) ␣ 분', '세 시 사십오 분이에요.'],
          ['时刻点（在几点）', '时刻 + 에（贴在 시 或 분 后！）', '오전 아홉 시에 출발해요.'],
          ['时长（几小时）', '固有词 ␣ 시간（绝不用 시！）', '한 시간 공부해요.（学 1 小时）'],
          ['问几点', '몇 ␣ 시예요? / 몇 ␣ 시에 ~?', '지금 몇 시예요? / 몇 시에 만나요?']
        ],
        audio: demoAudio('세 시 사십오 분이에요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '在某时刻做某事：把时间助词 에 紧贴在最后那个时间词上！',
        display: '오전 아홉 시에 출발해요.',
        gloss: '上午 9 点出发。',
        body: '第 137 课学过 에 表示地点，今天解锁 에 的另一大支柱用法——精确时间点“在几点”！前面加上 오전（上午）/ 오후（下午）/ 저녁（晚上）都不需要加 에，只要在最末尾的 시（或 분）后面紧贴一个 에 就够了：오전 아홉 시에 출발해요.（上午 9 点出发）、오후 다섯 시 이십 분에 만나요.（下午 5 点 20 分见）！',
        diagram: null,
        audio: demoAudio('오전 아홉 시에 출발해요.')
      },
      {
        stepNo: 3,
        kind: 'contrast',
        title: '死锁高频易混对（一）：한 시（1 点钟，时刻点）',
        display: '한 시에 만나요.',
        gloss: '1 点钟见面。',
        body: '中文里说“一点”和“一小时”一眼就能分清，韩语初学者却极易把 시 和 시간 搞混！记住：시 只代表钟表指针指到的那个“点钟”（한 시 = 1 点钟、세 시 = 3 点钟），后面接动作时要加时间点助词 에：한 시에 만나요.（1 点钟见）。',
        diagram: null,
        audio: demoAudio('한 시에 만나요.')
      },
      {
        stepNo: 4,
        kind: 'contrast',
        title: '死锁高频易混对（二）：한 시간（1 小时，持续时长，不加 에！）',
        display: '한 시간 공부해요.',
        gloss: '学习 1 个小时。',
        body: '一旦表示持续了多久（“1 个小时”“3 个小时”），必须换成 시간（时间/小时）：한 시간（1 小时）、두 시간（2 小时）、세 시간（3 小时）！而且注意两条细节：① 시간 配的依然是固有词缩约数词（한/두/세/네 시간）；② 表示“持续多久”的时长后面直接接动词，绝不加时间点助词 에！',
        diagram: null,
        audio: demoAudio('한 시간 공부해요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么“1 点钟”和“1 小时”都是固有词，只有“分钟”用汉字词？',
          body: '传统农耕时代人们按十二时辰（1–12）粗略报时，因此 1–12 的点数沿用固有词；而精确到 1–60 分钟的机械钟表刻度是近代引入的精密计量概念，因此“分（분）”和“秒（초）”全部采用汉字词数词！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'si-vs-sigan-trap',
          title: '把“几点钟（시）”和“几小时（시간）”混用，或给时长乱加 에',
          body: '钟表刻度用 시（配 에），持续时长用 시간（不配 에）。说“学习两小时”不能写 두 시 공부해요 或 두 시간에 공부해요。',
          counterExample: '한 시 공부해요.（错！像“一点学习”）→ 한 시간 공부해요.（学 1 小时）。',
          backStep: 4
        },
        {
          id: 'time-sino-native-mix',
          title: '把几点说成汉字词（삼 시），或把几分说成固有词（다섯 분）',
          body: '时刻固定“前固有 + 시，后汉字 + 분”。삼 시（错）应写 세 시；다섯 분 意思会变成“五位客人”，而不是“五分钟”！',
          counterExample: '삼 시 다섯 분（错！）→ 세 시 오 분（3 点 5 分）。',
          backStep: 1
        },
        {
          id: 'hour-contraction-space',
          title: '11 点/12 点漏缩约（열하나 시），或漏掉数词与 시/분 之间的空格',
          body: '1/2/3/4 和 11/12 点全部缩约（한/두/세/네/열한/열두 시），且数词与 시、분 之间规范空一格。',
          counterExample: '열하나시에 만나요.（漏缩又漏空）→ 열한 시에 만나요.（规范）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '说“上午 9 点 30 分”的时候，오전 后面要加 에 吗？',
        a: '不用！在一连串从大到小排列的时间短语（如 오전 아홉 시 삼십 분）里，时间助词 에 只需要紧贴在最末尾的那个时间单位上（오전 아홉 시 삼십 분에），千万不要每个词后面都贴 에！'
      },
      {
        q: '问“现在几点了？”为什么 지금 后面不加 에？',
        a: '因为 지금（现在）是相对时间词，和 오늘（今天）、내일（明天）一样，一般直接放在句首不加 에：지금 몇 시예요?（现在几点了？）。'
      }
    ],
    l1Trap: '中文“三点”和“三分”用的都是同一套“三”，韩语却必须瞬间切轨（세 시 vs 삼 분）；另外千万警惕 다섯 분 是“五位客人”，五分钟必须是 오 분！',
    compareJa: {
      text: '日语报时“时”和“分”全部用汉字音读（「三時四十五分」），但同样严格区分时刻「一時（한 시）」与时长「一時間（한 시간）」！',
      examples: [
        ['三時四十五分です。', '세 시 사십오 분이에요.'],
        ['一時間勉強します。', '한 시간 공부해요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'time-sino-native-mix',
        prompt: '手表显示“3 点 45 分”，哪一句正确切分了固有词与汉字词？',
        audio: null,
        choices: [
          choice('세 시 사십오 분이에요.', true, '双轨完美！点钟用固有缩约 세 시，分钟用汉字词 사십오 분。', 1),
          choice('삼 시 사십오 분이에요.', false, '点钟误用了汉字词 삼。1–12 点钟必须用固有词，把 삼 改成 세。回看第 1 步。', 1),
          choice('세 시 마흔다섯 분이에요.', false, '分钟误用了固有词 마흔다섯，那样意思会变成“四十五位客人”。分钟一律改用汉字词 사십오。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'si-vs-sigan-trap',
        prompt: '你想表达“每天学习 1 个小时”（持续时长），哪一句正确？',
        audio: null,
        choices: [
          choice('한 시간 공부해요.', true, '精准无误！持续时长用 시간，且后面不加时间点助词 에。', 4),
          choice('한 시 공부해요.', false, '한 시 表示钟表上的“1 点钟”，不是“1 个小时”。表达持续时长请改用 한 시간。回看第 4 步。', 4),
          choice('한 시간에 공부해요.', false, '시간 表示时长，后面直接接动词，不能像时刻点那样贴 에。去掉助词 에 即可。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'spacing',
        backStep: 2,
        trapId: 'hour-contraction-space',
        prompt: '你想告诉同学“上午 11 点见面”，下面哪一句缩约与助词位置均正确？',
        audio: null,
        choices: [
          choice('오전 열한 시에 만나요.', true, '全部规范！11 点缩成 열한 시，时间点助词 에 只贴在末尾的 시 后面。', 2),
          choice('오전에 열하나 시에 만나요.', false, '不仅给 오전 多余加了 에，11 点也忘了把 하나 缩约成 한。请改写成 오전 열한 시에 만나요.。回看第 2 步。', 2),
          choice('오전 십일 시에 만나요.', false, '点钟不能用汉字词 십일。11 点必须用固有词缩约形 열한 시。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'time-sino-native-mix',
      prompt: '独立报时：用纯韩文写出“是下午 2 点 10 分。”（下午 + 2 点 + 10 分 + 判断句礼貌体，加半角句号）',
      accepted: ['오후 두 시 십 분이에요.'],
      acceptableNotes: '“2 点”用固有缩约，“10 分”用汉字数词，分钟量词有收音贴闭音节判断词。',
      hint: '记住“前固有配点钟，后汉字配分钟”，每个词块间规范空一格，分钟量词有收音！',
      modelWhy: '下午后依次接固有词点钟、汉字词分钟及闭音节判断词。',
      rubric: ['两套数词切换准确，2 缩约无误。', '空格、判断词与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'hour-contraction-space',
        prompt: '延时回忆：用纯韩文写出“10 点 30 分见面。”（用汉字词 30 分，在末尾贴时间助词 에！）',
        accepted: ['열 시 삼십 분에 만나요.'],
        acceptableNotes: '10 点用固有词，30 分用汉字词，时间助词紧贴末尾分钟量词后，接见面礼貌体。',
        hint: '10 点用固有词，30 分用汉字词，时间助词贴在最后的时间单位上。',
        modelWhy: '固有词点钟配汉字词分钟，末尾紧贴时间助词后接动词礼貌体。',
        rubric: ['热练两套数词切换与 에 位置。', '全部空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'si-vs-sigan-trap',
        prompt: '间隔复测：写出“运动两个小时。”（2 缩约 + 小时 + 运动，不加 에！）',
        accepted: ['두 시간 운동해요.'],
        acceptableNotes: '时长用 두 시간（不加 에），空一格接 운동해요.。',
        hint: '表示持续时长用 시간 而非 시，且后面绝不贴助词 에！',
        modelWhy: '缩约固有词 두 配时长词 시간，直接接动词礼貌体。',
        rubric: ['准确使用 시간 且不误加 에。', '缩约、空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'hour-contraction-space',
        prompt: '远期保持：用日常礼貌体提问“几点出发？”（几 + 空格 + 点钟 + 时间助词 + 空格 + 出发，加半角问号）',
        accepted: ['몇 시에 출발해요?'],
        acceptableNotes: '疑问冠形词“几”空一格接时刻量词与时间助词，再空一格接出发礼貌体和问号。',
        hint: '先写疑问词“几”再空一格接点钟量词并贴上时间助词，最后接出发礼貌体。',
        modelWhy: '疑问词空一格接时刻量词与时间助词，配出发礼貌体构成问句。',
        rubric: ['疑问词拼写与时间助词无误。', '空格与半角问号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'time-sino-native-mix',
        prompt: '错后变式：用纯韩文写出“是 7 点 20 分。”（7 点固有词 + 20 分汉字词 + 判断句礼貌体）',
        accepted: ['일곱 시 이십 분이에요.'],
        acceptableNotes: '7 点用固有词，20 分用汉字词，分钟量词有收音贴闭音节判断词。',
        hint: '7 用固有词，20 用汉字词，注意量词前后空格与闭音节判断词。',
        modelWhy: '固有词点钟配汉字词分钟与闭音节判断词。',
        rubric: ['两套数词准确无混。', '空格、判断词与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'si-vs-sigan-trap',
        prompt: '错后变式：写出“学习三个小时。”（3 缩约 + 小时 + 学习，不加 에）',
        accepted: ['세 시간 공부해요.'],
        acceptableNotes: '3 缩约成一格，配时长词（不加时间助词），空一格接学习礼貌体。',
        hint: '持续时长用“小时”而非“点钟”，3 缩约成一格，不贴时间助词。',
        modelWhy: '缩约固有词配时长词直接修饰动词，不加时间助词。',
        rubric: ['时长短语拼写与不加助词正确。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['听力：约会时刻与营业时间定位', '语法：시 vs 시간 辨析与两套数词混搭']
    }
  },

  // Lesson 153: l1-dates-days — 年月日、星期与两个特殊月份（유월 / 시월）
  {
    lessonNo: 153,
    lessonId: 'l1-dates-days',
    stage: 'topik1-1',
    unitId: 'u1-07',
    edition: 1,
    title: '年月日、星期与两个特殊月份（유월 / 시월）',
    focus: '年/月/日汉字数词、六月 유월 与十月 시월 强制去收音、永远写 며칠（不写 몇 일）、星期一至日及 오늘/내일 不接 에 边界',
    goal: '零失误读写任意日期、生日和星期安排，彻底告别 육월、십월、몇 일 与 오늘에 这四大 TOPIK 1 级头号失分坑。',
    prerequisites: ['s42-days-open-hours', 'ref-p13-n-insertion', 'l1-sino-numbers', 'l1-telling-time'],
    register: ['해요체'],
    vocabNew: [
      { ko: '년', pos: '量词', zh: '年（配汉字词数词）', role: 'productive', hanja: '年', reading: null, ruleRef: null },
      { ko: '월', pos: '量词', zh: '月（配汉字词数词）', role: 'productive', hanja: '月', reading: null, ruleRef: null, reviewOf: 's42-days-open-hours' },
      { ko: '유월', pos: '名词', zh: '六月（特殊拼写，绝不写 육월！）', role: 'productive', hanja: '六月', reading: null, ruleRef: null },
      { ko: '시월', pos: '名词', zh: '十月（特殊拼写，绝不写 십월！）', role: 'productive', hanja: '十月', reading: null, ruleRef: null },
      { ko: '며칠', pos: '名词', zh: '几号、几天（永远写 며칠，绝不写 몇 일！）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '요일', pos: '名词', zh: '星期、周几', role: 'productive', hanja: '曜日', reading: null, ruleRef: null, reviewOf: 's42-days-open-hours' },
      { ko: '생일', pos: '名词', zh: '生日', role: 'productive', hanja: '生日', reading: null, ruleRef: null },
      { ko: '주말', pos: '名词', zh: '周末', role: 'productive', hanja: '週末', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '日期全用汉字词，但“六月”必须写读 유월！（绝不写 육월）',
        display: '유월 오 일이에요.',
        gloss: '是 6 月 5 日。',
        body: '韩语日期顺序和中文一模一样，从大到小排「年 → 月 → 日」，而且全部使用汉字词数词！但 12 个月份里藏着两个必须背死的特殊拼写：第一个就是 6 月——为了让发音顺滑，육 的收音 ㄱ 直接去掉，不管写字还是说话都必须是 유월，千万别保留 ㄱ 收音！',
        diagram: [
          'matrix',
          '12 个月份速查：记住两个去收音特例！',
          ['月份区间', '标准拼写', '关键提醒'],
          ['1–5 月', '보통: 일월, 이월, 삼월, 사월, 오월', '直接用汉字数词拼月份后缀'],
          ['6 月（特例！）', '유월', '去掉 육 的收音，绝不保留 ㄱ！'],
          ['7–9 月', '칠월, 팔월, 구월', '直接用汉字数词拼月份后缀'],
          ['10 月（特例！） / 11–12 月', '시월 / 십일월, 십이월', '10 月去掉 십 的收音 ㅂ，绝不写 십월！']
        ],
        audio: demoAudio('유월 오 일이에요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '第二个特殊月份：“十月”必须写读 시월！（绝不写 십월）',
        display: '시월 구 일이에요.',
        gloss: '是 10 月 9 日（韩文节！）。',
        body: '第二个特殊月份是 10 月：십 的收音 ㅂ 同样去掉，变成 시월（绝不能写成 십월！）——比如 10 月 9 日韩国的韩文节就是 시월 구 일이에요.！但请睁大眼睛看 11 月和 12 月：因为 십 后面紧跟着 일 和 이，不是直接碰 월，所以 11 月是 십일월、12 月是 십이월，收音 ㅂ 稳稳保留！',
        diagram: null,
        audio: demoAudio('시월 구 일이에요.')
      },
      {
        stepNo: 3,
        kind: 'boundary',
        title: '正字法必考铁律：问“几号 / 几天”永远写 며칠，绝不写 몇 일！',
        display: '오늘이 몇 월 며칠이에요?',
        gloss: '今天是几月几号？',
        body: '这是韩国本土小学生和 TOPIK 考生都会考到的超级经典正字法！问“几月”写作 몇 월（读 [며둴]），但问“几号”或“几天”时，按《韩文正字法》第 27 条，永远一律写成一个词 며칠，绝对不能拆成 몇 일！把整句问法背成肌肉记忆：오늘이 몇 월 며칠이에요?（今天几月几号？）。',
        diagram: null,
        audio: demoAudio('오늘이 몇 월 며칠이에요?')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '星期七天（월·화·수·목·금·토·일 + 요일）与 에 的挂载边界',
        display: '토요일에 만나요.',
        gloss: '星期六见面。',
        body: '韩语星期七天跟中文“日月水火木金土”七曜完全对应：把「월（一）· 화（二）· 수（三）· 목（四）· 금（五）· 토（六）· 일（日）」分别拼接后缀 요일 即可——如 월요일（周一）、화요일（周二）、수요일（周三）、토요일（周六）、일요일（周日）；周四（목）和周五（금）同样在后面拼上星期后缀，读音直接连读成 [모교일 / 그묘일]（不发生 ㄴ 添音，复盘 R13！）。最后牢记 에 的边界：具体星期和日期（토요일에 / 유월 오 일에）要贴 에；而相对时间词 오늘 / 어제 / 지금 / 내일 / 언제 直接说事情何时发生时，通常不接 에！',
        diagram: [
          'matrix',
          '时间助词 에 贴与不贴分界表',
          ['时间词类别', '是否贴 에', '地道示范'],
          ['具体星期 / 日期 / 时刻', '通常要贴 에', '토요일에 만나요. / 세 시에 출발해요.'],
          ['오늘 / 어제 / 지금 / 내일 / 언제', '直接表时间时不贴 에', '내일 오후 세 시에 만나요.（에 只贴最后！）'],
          ['주말（周末） / 아침 / 저녁', '可贴 에（주말에）', '주말에 공원에서 쉬어요.']
        ],
        audio: demoAudio('토요일에 만나요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么“오늘（今天）”通常不贴 에，却有人在书里见过 오늘에 이르다？',
          body: '依据韩国国立国语院解答：回答“什么时候做某事”时，오늘/내일/어제/지금/언제 作为时间副词/名词不接 에（绝不说 오늘에 만나요）。只有在“直到今天（오늘에 이르다）”这类高级书面固定短语里才会出现 오늘에，初级阶段请牢守不加 에 的核心规律！',
          backStep: 4
        }
      ],
      traps: [
        {
          id: 'yuwol-siwol-trap',
          title: '按普通数词拼出 육월（6 月）或 십월（10 月），或把 11/12 月误删 ㅂ',
          body: '6 月必须写 유월、10 月必须写 시월；但 11 月（십일월）和 12 月（십이월）保留 ㅂ 不删。',
          counterExample: '육월 오 일 / 십월 구 일（均错！）→ 유월 오 일 / 시월 구 일（规范）。',
          backStep: 1
        },
        {
          id: 'myeochil-spell-trap',
          title: '把“几号（며칠）”按字面拆写成 몇 일',
          body: '无论是问“几号”还是“几天”，《韩文正字法》规定一律连写为 며칠，绝不写 몇 일。',
          counterExample: '오늘 몇 월 몇 일이에요?（错！）→ 오늘이 몇 월 며칠이에요?（规范）。',
          backStep: 3
        },
        {
          id: 'time-e-boundary',
          title: '给 오늘/지금/내일 误加 에，或给具体星期/日期漏掉 에',
          body: '今天/明天/现在/什么时候直接作时间状语时不加 에；具体的某星期几或几月几日则贴上 에（如 토요일에）。',
          counterExample: '내일에 학교에 가요.（错！）→ 내일 학교에 가요.（对）；토요일 만나요.（漏 에）→ 토요일에 만나요.（规范）。',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '写“6 月 5 日”的时候，오 和 일 之间为什么空一格，유월 里面却不空格？',
        a: '유월 和 시월 是词典收录的固定月份名（连写）；而纯韩文写“几号”时，数词（오）和日期依存量词按规范空一格写作 오 일（用阿拉伯数字记日期时则容许数字紧贴量词）！'
      },
      {
        q: '问“今天星期几？”用韩语怎么说？',
        a: '用疑问词 무슨（什么，修饰名词）：오늘이 무슨 요일이에요?（今天星期几？）。注意问几月几号用 몇（몇 월 며칠），问星期几用 무슨（무슨 요일）！'
      }
    ],
    l1Trap: '中文母语者写日期有四大高频雷区：写 육월、写 십월、写 몇 일、给 오늘/내일 加 에！把“六 유 十 시 几号 며칠，今明不加 에”背成口诀，一劳永逸！',
    compareJa: {
      text: '日语星期七天「月・火・水・木・金・土・日 + 曜日（ようび）」与韩语「월・화・수・목・금・토・일 + 요일」汉字和顺序 100% 一模一样！唯一留神的是韩语 6 月（유월）和 10 月（시월）的去收音拼写。',
      examples: [
        ['六月五日です。', '유월 오 일이에요.'],
        ['土曜日に会いましょう。', '토요일에 만나요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'yuwol-siwol-trap',
        prompt: '下面哪一组月份拼写全部符合《韩文正字法》？',
        audio: null,
        choices: [
          choice('유월（6 月）/ 시월（10 月）/ 십일월（11 月）', true, '全部规范！6 月和 10 月去收音，11 月则完整保留 십일월。', 1),
          choice('육월（6 月）/ 십월（10 月）/ 십일월（11 月）', false, '6 月和 10 月漏掉了强制去收音规范。请分别改写成 유월 和 시월。回看第 1 步。', 1),
          choice('유월（6 月）/ 시월（10 月）/ 시일월（11 月）', false, '你把 10 月的去收音过度套用到了 11 月里。11 月和 12 月中 십 不紧贴 월，必须保留 ㅂ 写 십일월。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'spacing',
        backStep: 3,
        trapId: 'myeochil-spell-trap',
        prompt: '想问“今天是几月几号？”，下面哪一句拼写 100% 正确？',
        audio: null,
        choices: [
          choice('오늘이 몇 월 며칠이에요?', true, '正字满分！“几月”写作 몇 월，“几号”永远连写为 며칠。', 3),
          choice('오늘이 몇 월 몇 일이에요?', false, '你把“几号”按字面拆成了 몇 일，这是考试扣分重灾区。无论几号还是几天都必须写 며칠。回看第 3 步。', 3),
          choice('오늘에 몇 월 며칠이에요?', false, '不仅主语助词用错了，而且 오늘 直接表时间时通常不贴 에。把开头改回 오늘이 或 오늘。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'time-e-boundary',
        prompt: '下面哪一句关于时间助词 에 的用法完全地道？',
        audio: null,
        choices: [
          choice('내일 오후 세 시에 만나요.', true, '完美！相对时间词 내일 和 오전/오후 不贴 에，只在最末尾的具体时刻 세 시 后贴一个 에。', 4),
          choice('내일에 오후에 세 시에 만나요.', false, '给每个时间词都贴上了 에，且 내일 不应贴 에。只在最后一个具体时刻后保留一个 에。回看第 4 步。', 4),
          choice('오늘에 토요일이에요.', false, '今天直接作话题或主语时不用 오늘에，应写作 오늘은 或 오늘이。请去掉多余的 에。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'yuwol-siwol-trap',
      prompt: '独立表达：用纯韩文写出“是 6 月 12 日。”（注意 6 月的特殊拼写！空一格接 12、再空一格接日和判断词）',
      accepted: ['유월 십이 일이에요.'],
      acceptableNotes: '6 月必须用特殊去收音拼写，12 用汉字词，空一格接日期量词与闭音节判断词。',
      hint: '6 月绝不能按普通规则带 ㄱ 收音！去收音写完后，按空格规范接汉字词 12、日期量词与判断词。',
      modelWhy: '特殊去收音 6 月后接汉字数词 12 与日期量词，闭音节贴判断词。',
      rubric: ['特殊 6 月拼写准确不带 ㄱ 收音。', '空格、判断词与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'yuwol-siwol-trap',
        prompt: '延时回忆：用纯韩文写出“是 10 月 3 日。”（注意 10 月的特殊拼写！）',
        accepted: ['시월 삼 일이에요.'],
        acceptableNotes: '10 月必须用去收音特殊拼写，3 用汉字词，空一格接日期量词与闭音节判断词。',
        hint: '10 月要去掉收音 ㅂ，再接汉字数词 3 与闭音节日期量词。',
        modelWhy: '特殊去收音 10 月接汉字数词 3 与日期量词，配闭音节判断词。',
        rubric: ['特殊 10 月拼写准确不带 ㅂ 收音。', '空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'time-e-boundary',
        prompt: '间隔复测：写出“星期一去学校。”（星期一 + 时间助词 + 学校 + 目的地助词 + 去）',
        accepted: ['월요일에 학교에 가요.'],
        acceptableNotes: '具体星期一紧贴时间助词，目的地“学校”紧贴空间助词，句末接“去”的礼貌体。',
        hint: '周一对应七曜中的“月”配星期后缀，具体星期后面紧贴时间助词。',
        modelWhy: '具体星期贴时间助词，目的地贴空间助词，句末接礼貌体。',
        rubric: ['星期一拼写与时间助词无误。', '空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'time-e-boundary',
        prompt: '远期保持：写出“星期日在公园休息。”（星期日 + 时间助词 + 公园 + 动作场所助词 + 休息）',
        accepted: ['일요일에 공원에서 쉬어요.'],
        acceptableNotes: '星期日（일요일）贴时间助词 에，动作发生地“公园”贴 에서，“休息”不省 어 写 쉬어요.。',
        hint: '星期日对应“日（일）+ 요일”，在公园里休息是动作场所用 에서，“休息”不能省掉 어！',
        modelWhy: '时间点贴 에、动作场所贴 에서，쉬다 规范变 쉬어요.。',
        rubric: ['时间助词 에 与场所助词 에서 分工准确。', '쉬어요. 拼写与空格规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'yuwol-siwol-trap',
        prompt: '错后变式：用纯韩文写出“是 5 月 8 日。”（纯韩文汉字数词 + 判断句礼貌体）',
        accepted: ['오월 팔 일이에요.'],
        acceptableNotes: '5 月为常规汉字月份，8 用汉字词，空一格接日期量词与闭音节判断词。',
        hint: '5 月不是特例，直接按常规汉字月份拼写，再空一格接汉字词 8 与日期量词。',
        modelWhy: '常规汉字月份接汉字数词 8 与日期量词，闭音节贴判断词。',
        rubric: ['数字与月份拼写准确。', '空格、判断词与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'time-e-boundary',
        prompt: '错后变式：写出“星期三去图书馆。”（星期三 + 时间助词 + 图书馆 + 目的地助词 + 去）',
        accepted: ['수요일에 도서관에 가요.'],
        acceptableNotes: '星期三对应“水（수）+ 요일”，贴时间助词 에，目的地图书馆贴 에。',
        hint: '周三对应“水（수）”，具体星期贴 에，目的地“图书馆”也贴 에。',
        modelWhy: '具体星期贴 에、目的地贴 에，句末接 가요.。',
        rubric: ['수요일에 拼写准确。', '两处助词、空格与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['正字：유월/시월 与 며칠 必考拼写', '阅读：活动海报日期、星期与营业时间提取']
    }
  },

  // Lesson 154: l1-duration-from-to — 起止与时长：부터~까지 vs 에서~까지
  {
    lessonNo: 154,
    lessonId: 'l1-duration-from-to',
    stage: 'topik1-1',
    unitId: 'u1-07',
    edition: 1,
    title: '起止与时长：부터~까지 vs 에서~까지',
    focus: '时间起止 부터~까지、空间起止 에서~까지、持续期间 동안 与耗时动词 걸리다（30 분 걸려요）',
    goal: '能看懂商店营业牌与地铁通勤时间图，准确说出“从几点到几点、从哪到哪、持续多久、路上花几分钟”，不再把时间起点错写成 에서。',
    prerequisites: ['l1-loc-eseo-action', 'l1-telling-time', 'l1-dates-days'],
    register: ['해요체'],
    vocabNew: [
      { ko: '부터', pos: '助词', zh: '从……起（主用于时间起点，紧贴前词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '까지', pos: '助词', zh: '到……为止（时间、空间终点通用！）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '동안', pos: '名词', zh: '期间、长达……（前空一格，不加 에！）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '걸리다', pos: '动词', zh: '花费（时间）→ 礼貌体 걸려요', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '보통', pos: '名词', zh: '通常、一般（常作副词用）', role: 'productive', hanja: '普通', reading: null, ruleRef: null },
      { ko: '출근하다', pos: '动词', zh: '上班', role: 'productive', hanja: '出勤하다', reading: null, ruleRef: null },
      { ko: '퇴근하다', pos: '动词', zh: '下班', role: 'productive', hanja: '退勤하다', reading: null, ruleRef: null },
      { ko: '약', pos: '冠形词', zh: '大约（与“药”同形，如 약 이십 분）', role: 'receptive', hanja: '約', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '时间起止黄金搭档：부터（从）~ 까지（到）！',
        display: '아홉 시부터 여섯 시까지 일해요.',
        gloss: '从 9 点工作到 6 点。',
        body: '商店牌子上写着“9:00 ~ 18:00”，或者聊自己的上班时间，韩语把“从……到……”拆成一对紧贴在名词后面的助词：时间起点用 부터，终点用 까지！记住两件事：① 助词无论前面有没有收音都不变形，永远紧贴着写（아홉 시부터、여섯 시까지、월요일부터）；② 时间起点通常只用 부터，绝不能把空间出发点 에서 搬过来写成 아홉 시에서！',
        diagram: [
          'matrix',
          '부터~까지 vs 에서~까지 分工与边界',
          ['场景', '起点助词', '终点助词与示范'],
          ['时间区间（几点到几点/周几到周几）', '必用 부터（不用 에서！）', '까지 → 아홉 시부터 여섯 시까지'],
          ['空间区间（从 A 地到 B 地）', '首选 에서（也可用 부터）', '까지 → 집에서 회사까지'],
          ['持续一段时间（长达……）', '时长 ␣ 동안（不加 에！）', '두 시간 동안 공부해요.'],
          ['耗时多久（需要花……）', '时长 + 걸려요.', '삼십 분 걸려요.（걸리다 → 걸려요）']
        ],
        audio: demoAudio('아홉 시부터 여섯 시까지 일해요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '空间起止 + 耗时动词 걸리다：从家到公司要 20 分钟！',
        display: '집에서 회사까지 이십 분 걸려요.',
        gloss: '从家到公司要花 20 分钟。',
        body: '说完时间区间，再看空间路线：起点紧贴 에서（第 139 课学过的出发点！），终点同样紧贴 까지：집에서 회사까지（从家到公司）。后面接上通勤超高频动词 걸리다（花费时间）——词干末格 리 是无收音 ㅣ，遇 -어요 缩约成 ㅕ，变成 걸려요.（이십 분 걸려요. 花 20 分钟）！',
        diagram: null,
        audio: demoAudio('집에서 회사까지 이십 분 걸려요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '强调“持续长达多久”：时长 + 空格 + 동안（绝不加 에！）',
        display: '두 시간 동안 공부해요.',
        gloss: '持续学习两个小时。',
        body: '第 152 课可以直接说 두 시간 공부해요.，如果想把“在这整整两小时期间”的持续感拉满，只要在时长后面空一格加上名词 동안（期间）就行：두 시간 동안 공부해요.（学了整整两小时）、삼 일 동안 쉬어요.（休息三天）。注意 동안 是独立名词所以前面必须空一格，且后面通常直接接动词不加 에！',
        diagram: null,
        audio: demoAudio('두 시간 동안 공부해요.')
      },
      {
        stepNo: 4,
        kind: 'morphology',
        title: '单独报通勤耗时：삼십 분 걸려요.（要花 30 分钟）',
        display: '삼십 분 걸려요.',
        gloss: '要花 30 分钟。',
        body: '别人问你“从这儿去机场要多久呀？（얼마나 걸려요?）”，你直接回答「时长 + 걸려요.」就超地道！比如 삼십 분 걸려요.（30 分钟）、한 시간 걸려요.（1 小时）。顺带注意 걸리다（花时间）在表示花费时长时，前面的时间名词不用贴 을/를，直接说 삼십 분 걸려요. 或 삼십 분이 걸려요.！',
        diagram: null,
        audio: demoAudio('삼십 분 걸려요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '空间起点能不能用 부터？（比如 서울부터 부산까지）',
          body: '可以！부터 除了专管时间起点，在表示“从 A 一路覆盖到 B”（如 서울부터 부산까지 从首尔一直到釜山）时也可以用于空间起点；但反过来 에서 不能用于时间起点！所以记一条最省心的安全原则：“时间起止用 부터~까지，空间通勤首选 에서~까지”！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'eseo-for-time-trap',
          title: '把时间起点错写成 에서（如 아홉 시에서 여섯 시까지）',
          body: '에서 只管空间出发点，时间起点必须用 부터！千万不要中式直译“从”而把时间地点混为一谈。',
          counterExample: '아홉 시에서 여섯 시까지（错！）→ 아홉 시부터 여섯 시까지（对）。',
          backStep: 1
        },
        {
          id: 'dongan-space-or-e',
          title: '把 동안 当作助词粘在前面，或在 동안 后多余加 에',
          body: '동안 是独立名词，前面必须空一格（두 시간 동안）；而 부터、까지 是助词，必须紧贴前词不空格！',
          counterExample: '두 시간동안（漏空）→ 두 시간 동안（规范）；아홉 시 부터（多空）→ 아홉 시부터（规范）。',
          backStep: 3
        },
        {
          id: 'geollida-conj-trap',
          title: '把 걸리다 错写成 걸리어요 或 걸러요，或给耗时误贴 을/를',
          body: '걸리다 词干末格是无收音 ㅣ，遇 -어요 发生 ㅣ 缩约变成 걸려요.；前面直接接时长，不贴宾格 을/를。',
          counterExample: '삼십 분을 걸리어요.（错）→ 삼십 분 걸려요.（规范地道）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '“약（大约）”和第 146 课学的“약（药）”长得一模一样，怎么区分？',
        a: '看它站在谁前面一秒分清！放在数量或时长前面（如 약 이십 분 大约 20 分钟、약 삼만 원 大约 3 万韩元）就是汉字“约（大约）”；作宾语配动词 먹다（약을 먹어요 吃药）就是汉字“药”！'
      },
      {
        q: '如果只想说“从上午 8 点开始”，后面不提结束时间，可以单独用 부터 吗？',
        a: '完全可以！부터 和 까지 既可以成对出现，也可以拆开单用：오전 아홉 시부터 일해요.（从上午 9 点开始工作）、다섯 시까지 기다려요.（等到 5 点）。'
      }
    ],
    l1Trap: '中文里时间和空间都说“从……到……”，初学者极易把时间写成 아홉 시에서；牢记“时间起点必 부터，空间通勤 에서，终点通用 까지”！',
    compareJa: {
      text: '日语时间与空间起点都用同一个「から」、终点都用「まで」；而韩语把起点分成了时间 부터 与空间 에서，终点则像「まで」一样全由 까지 统一承接！',
      examples: [
        ['九時から六時まで働きます。', '아홉 시부터 여섯 시까지 일해요.'],
        ['家から会社まで二十分かかります。', '집에서 회사까지 이십 분 걸려요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'eseo-for-time-trap',
        prompt: '下面哪一组时间起止和空间起止的助词搭配完全地道正确？',
        audio: null,
        choices: [
          choice('아홉 시부터 여섯 시까지 / 집에서 회사까지', true, '完美分界！时间起点用 부터，空间出发点用 에서，终点统一用 까지。', 1),
          choice('아홉 시에서 여섯 시까지 / 집에서 회사까지', false, '你在时间起点“9 点”后误用了空间助词 에서。时间起点必须改用 부터。回看第 1 步。', 1),
          choice('아홉 시부터 여섯 시에 / 집에서 회사에', false, '表示“到……为止”的终点应该用 까지，不能用一般时间/空间助词 에 替代。把两处终点助词换回 까지。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'spacing',
        backStep: 3,
        trapId: 'dongan-space-or-e',
        prompt: '关于助词 부터/까지 和名词 동안 的空格规则，哪一项完全规范？',
        audio: null,
        choices: [
          choice('아홉 시부터 / 두 시간 동안（助词紧贴，동안 前空一格）', true, '空格基本功超硬！助词粘着前词走，独立名词 동안 必须空一格。', 3),
          choice('아홉 시 부터 / 두 시간 동안', false, '你把助词 부터 错误地空开了。助词必须紧贴在前面名词 시 的后面写作 시부터。回看第 1 步。', 1),
          choice('아홉 시부터 / 두 시간동안', false, '동안 是独立名词，不能像助词一样粘在 시간 后面。在 시간 和 동안 之间留出一格空格。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 2,
        trapId: 'geollida-conj-trap',
        prompt: '把动词「걸리다（花时间）」变成日常礼貌体，说出“要花 30 分钟”，哪一句正确？',
        audio: null,
        choices: [
          choice('삼십 분 걸려요.', true, '标准地道！걸리다 发生 ㅣ 缩约变成 걸려요.，且时长后不加宾格助词。', 4),
          choice('삼십 분을 걸리어요.', false, '不仅时长后多余加了宾格 을，而且 걸리다 遇 -어요 应缩约成 걸려요.。去掉 을 并完成缩约。回看第 2 步。', 2),
          choice('삼십 분 걸러요.', false, '걸리다 的词干是 걸리-，不是 르 不规则词。按 ㅣ 缩约规则应写作 걸려요.。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'eseo-for-time-trap',
      prompt: '独立造句：用纯韩文写出“从 10 点学习到 12 点。”（注意 12 点缩约、助词紧贴与空格，加半角句号）',
      accepted: ['열 시부터 열두 시까지 공부해요.'],
      acceptableNotes: '10 点紧贴时间起点助词，12 点缩约后紧贴终点助词，空一格接学习礼貌体。',
      hint: '时间起止助词紧贴点钟量词后面，注意 12 点的末位 2 必须缩约！',
      modelWhy: '时间起止助词紧贴点钟后，12 点准确缩约，空一格接动词礼貌体。',
      rubric: ['时间起止助词紧贴且 12 点缩约准确。', '全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'geollida-conj-trap',
        prompt: '延时回忆：用纯韩文写出“从家到学校要花 15 分钟。”（家~学校空间起止 + 15 分 + 걸리다 礼貌体）',
        accepted: ['집에서 학교까지 십오 분 걸려요.'],
        acceptableNotes: '空间起止用起点与终点助词，15 分用汉字数词，耗时动词发生 ㅣ 缩约。',
        hint: '空间起止用对应空间助词，分钟用汉字词，耗时动词遇 -어요 发生 ㅣ 缩约。',
        modelWhy: '空间起止助词配汉字分钟与缩约耗时动词。',
        rubric: ['空间起止助词与分钟数词准确。', '动词缩约与全部空格规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'dongan-space-or-e',
        prompt: '间隔复测：写出“休息三个小时期间（持续休息三小时）。”（3 缩约 + 小时 + 空格 + 동안 + 休息）',
        accepted: ['세 시간 동안 쉬어요.'],
        acceptableNotes: '3 缩约成一格，期间名词前空一格且不加时间助词，“休息”保留 어 拼写。',
        hint: '记住“期间”是独立名词，前面空一格且不加时间助词，“休息”不能省掉 어！',
        modelWhy: '缩约固有词配时长、期间名词与休息礼貌体。',
        rubric: ['期间名词前后空格准确且不加时间助词。', '休息礼貌体拼写与句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'eseo-for-time-trap',
        prompt: '远期保持：写出“从星期一工作到星期三。”（星期一 부터 + 星期三 까지 + 工作）',
        accepted: ['월요일부터 수요일까지 일해요.'],
        acceptableNotes: '星期区间属于时间起止，紧贴 부터 和 까지，空一格接 일해요.。',
        hint: '星期一（月）和星期三（水）都是时间词，紧贴时间起止助词 부터 和 까지。',
        modelWhy: '时间起止助词 부터/까지 紧贴星期词后，空一格接 일해요.。',
        rubric: ['星期名称与 부터/까지 紧贴无误。', '空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'eseo-for-time-trap',
        prompt: '错后变式：写出“从上午 8 点开始工作。”（上午 + 8 点 + 부터 + 工作，注意 8 的双收音！）',
        accepted: ['오전 여덟 시부터 일해요.'],
        acceptableNotes: '8 保留双收音 ㄼ，点钟量词紧贴时间起点助词，空一格接工作礼貌体。',
        hint: '单用时间起点助词即可，“8”的固有词别漏双收音 ㄼ！',
        modelWhy: '上午后接固有词 8 点与时间起点助词，再接工作礼貌体。',
        rubric: ['8 的双收音与起点助词紧贴准确。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'geollida-conj-trap',
        prompt: '错后变式：写出“从车站到公园要花 10 分钟。”（车站~公园空间起止 + 10 分 + 걸리다 礼貌体）',
        accepted: ['역에서 공원까지 십 분 걸려요.'],
        acceptableNotes: '空间起止从车站到公园，10 分用汉字数词，接缩约耗时动词。',
        hint: '“车站”是单字词，紧贴空间起点助词，终点公园紧贴终点助词。',
        modelWhy: '空间起止助词接汉字分钟与缩约耗时动词。',
        rubric: ['空间助词与汉字分钟无误。', '动词缩约、空格与句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['阅读：营业时间表与地铁通勤耗时题', '语法：부터~까지 vs 에서~까지 选择']
    }
  },

  // Lesson 155: l1-numbers-clinic — 场景 3（生存桥）：听不清怎么办？+ 便利店与售票窗实战
  {
    lessonNo: 155,
    lessonId: 'l1-numbers-clinic',
    stage: 'topik1-1',
    unitId: 'u1-07',
    edition: 1,
    title: '场景 3：听不清怎么办？+ 便利店与售票窗实战',
    focus: '先掌三大听不清救命句（다시 한 번 말씀해 주세요 / 천천히 말해 주세요 / 잘 못 들었어요），再实战便利店购物与售票窗核对数量、总价、小票',
    goal: '把单元 1.7 全套两套数词、量词、金额与时间放进真实收银台和售票窗，遇到韩国店员语速飞快也能从容礼貌请对方重说并核清账单。',
    prerequisites: ['l1-sino-large-money', 'l1-telling-time', 'l1-dates-days', 'l1-duration-from-to'],
    register: ['해요체'],
    vocabNew: [
      { ko: '다시', pos: '副词', zh: '再、重新', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '천천히', pos: '副词', zh: '慢慢地', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '말하다', pos: '动词', zh: '说、讲话', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '말씀', pos: '名词', zh: '话语（말 的敬称）', role: 'productive', hanja: null, reading: '[말씀]', ruleRef: '标准发音法第 23 条（紧音原字）' },
      { ko: '편의점', pos: '名词', zh: '便利店', role: 'productive', hanja: '便宜店', reading: null, ruleRef: null },
      { ko: '표', pos: '名词', zh: '票（车票、门票、电影票）', role: 'productive', hanja: '票', reading: null, ruleRef: null },
      { ko: '영수증', pos: '名词', zh: '小票、收据', role: 'productive', hanja: '領收證', reading: '[영수증]', ruleRef: '韩国语基础词典 68406' },
      { ko: '카드', pos: '名词', zh: '卡（银行卡、交通卡）', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '进柜台前先领第一张保命符：请您再说一遍！',
        display: '다시 한 번 말씀해 주세요.',
        gloss: '请您再说一遍。',
        body: '真实韩国便利店和售票窗里的店员语速往往飞快，连串数字一闪而过太正常了！千万不要因为没听清就慌张瞎点头——开口先亮出这张最礼貌的救命卡：다시 한 번 말씀해 주세요.（请您再说一遍）！拆开看全是你认识的积木：다시（再）+ 한 번（一次，固有词配次数 번！）+ 말씀해 주세요（请您说，말씀 是对对方话语的敬称）！',
        diagram: [
          'matrix',
          '三大听不清救命句速查卡（整块先会用！）',
          ['救命场景', '地道韩语救命句', '语气与使用提示'],
          ['没听清价格/时间', '다시 한 번 말씀해 주세요.', '最礼貌通用，“请您再说一遍”'],
          ['对方语速太快', '천천히 말해 주세요.', '礼貌请求“请慢一点说”'],
          ['直接告知没听清', '죄송하지만 잘 못 들었어요.', '“不好意思没太听清”（듣다 过去时留 1.13 细拆）']
        ],
        audio: demoAudio('다시 한 번 말씀해 주세요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '第二张保命符：请慢一点说！（천천히 말해 주세요.）',
        display: '천천히 말해 주세요.',
        gloss: '请慢一点说。',
        body: '如果对方重复一遍还是太快，微笑补上这一句：천천히 말해 주세요.（请慢一点说），也可以把刚才的 말씀 换进来显得更恭敬（천천히 말씀해 주세요.）。只要说出这两句，绝大多数韩国店员都会立刻放慢语速，甚至指着收银屏幕上的数字给你确认！',
        diagram: null,
        audio: demoAudio('천천히 말해 주세요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '便利店实战：组合场所 에서 + 量词 병 + 结账要小票',
        display: '편의점에서 우유 두 병을 사요.',
        gloss: '在便利店买两瓶牛奶。',
        body: '现在走进韩国 24 小时便利店（편의점）！动作在店里发生用 에서，瓶装饮品用固有词缩约 + 병：편의점에서 우유 두 병을 사요.（在便利店买两瓶牛奶）。结账时韩国店员常飞快问一句「영수증 드릴까요?（要给您小票吗？）」，想要小票就礼貌向对方要小票，不要就说 아니요, 괜찮아요.（不用了，没关系）！',
        diagram: [
          'flow',
          '便利店 / 售票窗 4 步实战微对话',
          ['1. 说明品项与数量', '표 두 장 주세요. / 우유 두 병 주세요.', '名词 + 缩约固有数词 ␣ 量词'],
          ['2. 核对总价', '모두 얼마예요? → 만 육천 원이에요.', '4 位切分核对 만/천'],
          ['3. 没听清立刻救场', '다시 한 번 말씀해 주세요.', '绝不硬猜金额！'],
          ['4. 付款与小票', '카드로 계산해요. / 영수증 필요해요.', '卡结算、按需索要小票']
        ],
        audio: demoAudio('편의점에서 우유 두 병을 사요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '售票窗实战：按单位计价助词 에（표 두 장에 만 육천 원이에요.）',
        display: '표 두 장에 만 육천 원이에요.',
        gloss: '两张票一共 16,000 韩元。',
        body: '去美术馆、电影院或大巴站买票（표，量词用 장 张），收银员经常会说「数量 + 에 + 金额」：표 두 장에 만 육천 원이에요.（两张票 16,000 韩元）——这里的 에 就是“按这个数量合算、每……多少钱”的意思！瞬间把固有词量词（두 장）和汉字词金额（만 육천 원）丝滑串联在一句话里！',
        diagram: null,
        audio: demoAudio('표 두 장에 만 육천 원이에요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么“다시 한 번”里的 한 번 要空一格？',
          body: '还记得第 151 课吗？번 作“次、遍”讲时是依存量词，前面配固有词缩约形 한，按规范必须空一格写作 한 번（一次）、두 번（两次）！（只有极少数表“试一下”的副词化用法偶尔见连写，但“再说一遍”明确指一次，规范必写 한 번！）',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'ticket-counter-mix',
          title: '数车票/门票错用 개 或把“一张票”漏缩约成 표 하나 장',
          body: '扁平纸张、车票、门票、照片统一用专属量词 장，且 1–4 必须缩约并留出空格（표 한 장 / 표 두 장）。',
          counterExample: '표 하나 장 주세요.（错）→ 표 한 장 주세요.（规范）。',
          backStep: 4
        },
        {
          id: 'rescue-phrase-mix',
          title: '混淆“一次（한 번）”的数词体系，把“再说一遍”错写成 다시 일 번',
          body: '表示次数“一遍/一次”用固有词 한 번；汉字词 일 번 意思是“1 号”（如 1 号窗口、1 号出口）！',
          counterExample: '다시 일 번 말씀해 주세요.（变成“再说 1 号”）→ 다시 한 번 말씀해 주세요.（再说一遍）。',
          backStep: 1
        },
        {
          id: 'unit-price-space',
          title: '报票价总价时漏掉 만 后空格或 원 前空格，或给 원 错贴 예요',
          body: '纯韩文金额务必保留 만 后与 원 前的空格，且闭音节 원 永远贴 이에요.。',
          counterExample: '표 두 장에 만육천원예요.（多处违规）→ 표 두 장에 만 육천 원이에요.（完全规范）。',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '“잘 못 들었어요（没太听清）”里面的 들었어요 是什么词？',
        a: '它是动词 듣다（听）的过去时礼貌体！듣다 属于单元 1.13（第 191 课）要精讲的 ㄷ 不规则词（ㄷ→ㄹ），今天先当成实用生存整块记住发音和意思就行，到第 191 课你就会彻底看穿它的变形逻辑！'
      },
      {
        q: '单元 1.7 学完了，下一个单元 1.8 会解锁哪些超实用功能？',
        a: '恭喜打通全套数字、量词、钟点、日期与便利店/售票窗生存关！单元 1.8（第 156–162 课）我们将解锁连接助词（和/与）、补助词（也/只）、给谁/从谁那儿、交通工具与方向 (으)로、比较 보다，立刻进入地铁公交出行实战（场景 4），并用一节 0 新词流利度桥把前半程练顺！'
      }
    ],
    l1Trap: '真实听不懂数字时很多人不好意思开口求助，结果买错票或给错钱；把 다시 한 번 말씀해 주세요. 和 천천히 말해 주세요. 练到脱口而出，才是语言学习最值钱的生存技能！',
    compareJa: {
      text: '日语救命句「もう一度お願いします（다시 한 번 말씀해 주세요）」「ゆっくり話してください（천천히 말해 주세요）」与韩语场景逻辑一脉相承；计价助词「二枚で（두 장에）」也高度对应！',
      examples: [
        ['もう一度おっしゃってください。', '다시 한 번 말씀해 주세요.'],
        ['ゆっくり話してください。', '천천히 말해 주세요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'register',
        backStep: 1,
        trapId: 'rescue-phrase-mix',
        prompt: '售票员报价语速太快你没听清，想最礼貌地请对方“再说一遍”，选哪一句？',
        audio: null,
        choices: [
          choice('다시 한 번 말씀해 주세요.', true, '礼貌又地道！次数用固有缩约 한 번，配敬称 말씀해 주세요，任何柜台都适用。', 1),
          choice('다시 일 번 말씀해 주세요.', false, '일 번 是汉字词编号“1 号”，不能用来表示“一遍/一次”。请把 일 번 改回固有词 한 번。回看第 1 步。', 1),
          choice('다시 안 말해 주세요.', false, '加了否定副词 안 意思全反了，而且禁止句不是这样造的。请求重说请用 다시 한 번 말씀해 주세요.。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'ticket-counter-mix',
        prompt: '在电影院售票窗听见「표 두 장에 만 육천 원이에요.」，你立刻核对出的正确信息是？',
        audio: null,
        choices: [
          choice('两张票，一共 16,000 韩元', true, '双轨数字一秒解码！두 장 是两张票，만 육천 원 是 16,000 韩元。', 4),
          choice('两张票，一共 6,000 韩元', false, '你漏听了前面的 만（1 万），少了整整 10,000 韩元。만 육천 对应 16,000。回看第 4 步。', 4),
          choice('十二张票，一共 16,000 韩元', false, '두 是固有词 2 的缩约形，12 张应当是 열두 장。표 두 장 就是两张票。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'spacing',
        backStep: 3,
        trapId: 'unit-price-space',
        prompt: '在便利店买完东西准备刷卡，并说出自己买了两瓶牛奶，下面哪一组完全规范？',
        audio: null,
        choices: [
          choice('편의점에서 우유 두 병을 사요. / 카드로 계산해요.', true, '满分通关！动作场所用 에서，瓶装量词 두 병 缩约且空格准确，结账表达自然。', 3),
          choice('편의점에 우유 둘 병을 사요. / 카드로 계산해요.', false, '不仅动作场所错用了 에，而且 2 紧贴量词 병 时忘了缩约。请改用 편의점에서 和 두 병。回看第 3 步。', 3),
          choice('편의점에서 우유 이 병을 사요. / 카드로 계산해요.', false, '瓶装量词 병 必须搭配固有词数词，不能用汉字词 이。请把 이 병 改回 두 병。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'rescue-phrase-mix',
      prompt: '实战救命句：合并副词“慢慢地”和“再”，写出“请慢一点再说一遍。”（慢慢地 + 再 + 说 + 请给我，加半角句号）',
      accepted: ['천천히 다시 말해 주세요.'],
      acceptableNotes: '两个副词各自空一格，后接礼貌请求“请说”并加句号。',
      hint: '依次排列「慢慢地 + 再 + 说（해요 形）+ 请给我」，四块间各空一格。',
      modelWhy: '双副词修饰礼貌请求短语，委婉化解语速过快困扰。',
      rubric: ['两处副词与礼貌请求短语拼写准确。', '全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'ticket-counter-mix',
        prompt: '延时回忆：在售票窗礼貌买票，写出“请给我三张票。”（票 + 3 缩约 + 张 + 请给我）',
        accepted: ['표 세 장 주세요.'],
        acceptableNotes: '票配专属量词“张”，3 缩约成一格，四词块间各空一格。',
        hint: '“票”是单字词，量词用“张”，3 紧贴量词必缩约！',
        modelWhy: '名词前置，缩约数词空一格接专属量词，配礼貌请求词尾。',
        rubric: ['缩约数词与量词选用准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'unit-price-space',
        prompt: '间隔复测：结账时店员问要不要小票，你礼貌回复“请给我小票。”（小票 + 空格 + 请给我）',
        accepted: ['영수증 주세요.'],
        acceptableNotes: '名词“小票”空一格接礼貌请求“请给我”。',
        hint: '写出本课新学的“小票”一词，空一格接礼貌请求句尾。',
        modelWhy: '收银台高频实用短句，名词空一格接礼貌请求。',
        rubric: ['小票词形拼写准确无误。', '空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'unit-price-space',
        prompt: '远期保持：用纯韩文写出收银员报出的总价：“一共是 14,000 韩元。”（一共 + 1 万 + 4 千 + 韩元 + 判断词）',
        accepted: ['모두 만 사천 원이에요.'],
        acceptableNotes: '1 万省 일，만 后空一格、원 前空一格，闭音节 원 贴 이에요.。',
        hint: '开头写“一共（모두）”，14,000 切分成「만 ␣ 사천 ␣ 원」，注意两处金额空格！',
        modelWhy: '모두 领起总价，遵守 4 位切分空格规范与闭音节判断词 이에요.。',
        rubric: ['만 后与 원 前空格准确且不写 일만。', '拼写、判断词与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'ticket-counter-mix',
        prompt: '错后变式：写出“在便利店买三瓶水。”（便利店 + 场所助词 + 水 + 3 缩约 + 瓶 + 宾语助词 + 买）',
        accepted: ['편의점에서 물 세 병을 사요.'],
        acceptableNotes: '动作场所贴 에서，3 缩约成 세，闭音节量词 병 贴 을，接 사요.。',
        hint: '在便利店里买东西是动作场所用 에서，“瓶（병）”有收音贴闭音节宾格。',
        modelWhy: '场所助词 에서 配缩约量词 세 병을 与动词 사요.。',
        rubric: ['편의점에서 与 세 병을 均准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'unit-price-space',
        prompt: '错后变式：用计价助词 에 写出“一张票 9,000 韩元。”（票 + 1 缩约 + 张 + 에 + 9 千 + 韩元 + 判断词）',
        accepted: ['표 한 장에 구천 원이에요.'],
        acceptableNotes: '1 缩约成 한，计价助词 에 紧贴 장 后，9,000 写作 구천 ␣ 원이에요.。',
        hint: '套用第 4 步计价结构「표 ␣ 数量 + 에 ␣ 金额 원이에요.」。',
        modelWhy: '固有量词 한 장 紧贴计价助词 에，串联汉字金额 구천 원이에요.。',
        rubric: ['한 장에 与 구천 원이에요. 拼写准确。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['听力：便利店与售票窗交易数字、数量及总价听辨', '语用：请求重说与礼貌核对']
    }
  },

  // ===========================================================================
  // Unit 1.8 (Lessons 156–162): 连接/对象/工具/比较助词、场景 4 与中程流利度桥
  // ===========================================================================

  // Lesson 156: l1-conj-wa-hago-rang — 连接两个名词：书面并列 vs 하고 vs (이)랑
  {
    lessonNo: 156,
    lessonId: 'l1-conj-wa-hago-rang',
    stage: 'topik1-1',
    unitId: 'u1-08',
    edition: 1,
    title: '连接两个名词：책과 / 사과와 vs 하고 vs (이)랑',
    focus: '三套不同语域的“和/与”（书面闭音节 책과 / 开音节 와、通用口语 하고、亲切口语 이랑/랑），以及“一起” 같이[가치] 与 함께',
    goal: '在书面汇报和朋友聊天之间自如切换三套名词连接助词，牢记它们只连名词绝不连动词或句子，并熟练复盘 같이[가치] 腭化读音。',
    prerequisites: ['s30-liaison-palatal', 'ref-p02-palatal-bounds', 'l1-formal-vs-polite'],
    register: ['해요체', '하십시오체'],
    vocabNew: [
      { ko: '책과', pos: '词组', zh: '书和……（演示闭音节书面并列助词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '와', pos: '助词', zh: '和、与（无收音名词后，书面/正式）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '하고', pos: '助词', zh: '和、与（不分收音，通用口语）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '랑', pos: '助词', zh: '和、与（无收音名词后，亲切口语）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '이랑', pos: '助词', zh: '和、与（有收音名词后，亲切口语）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '같이', pos: '副词', zh: '一起（腭化读 [가치]，口语高频）', role: 'productive', hanja: null, reading: '[가치]', ruleRef: '标准发音法第 17 条（腭化）', reviewOf: 's30-liaison-palatal' },
      { ko: '함께', pos: '副词', zh: '一起、共同（较书面/礼貌）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '과일', pos: '名词', zh: '水果', role: 'productive', hanja: '果實', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '书面/正式“和”：有收音贴 책과，无收音贴 사과와！（注意别跟 이/가 记反！）',
        display: '책과 연필을 사요.',
        gloss: '买书和铅笔。',
        body: '中文里一个“和”字走天下，韩语则按场合轻重分出三套“和”，而且全部作为助词紧贴在第一个名词后面！第一套偏书面、正式或新闻报道：前面名词有收音（如 책 书、빵 面包）贴带 ㄱ 声母的那一个（책과 연필 书和铅笔）；前面名词无收音（如 우유 牛奶、사과 苹果）贴 와（우유와 사과 牛奶和苹果）！千万注意：这套有/无收音方向正好和 이/가 相反！',
        diagram: [
          'matrix',
          '三套名词连接助词（“和/与”）全景对照',
          ['助词组', '收音分工', '语域与典型示范'],
          ['书面/正式组', '有收音 책과 / 无收音 우유와', '演讲、写作、正式句：책과 연필을 사요.'],
          ['通用口语 하고', '全能不分收音！', '日常最省心：커피하고 빵을 먹어요.'],
          ['亲切口语 (이)랑', '有收音 책이랑 / 无收音 우유랑', '朋友聊天超高频：우유랑 사과를 사요.']
        ],
        audio: demoAudio('책과 연필을 사요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '最省心的通用口语：하고 完全不用管有没有收音！',
        display: '커피하고 빵을 먹어요.',
        gloss: '吃咖啡和面包。',
        body: '日常说话不想一秒钟判断收音？直接祭出全能王 하고！不管前面名词有没有收音，一律紧贴 하고 就完事：커피하고 빵（咖啡和面包）、책하고 연필（书和铅笔）、친구하고（和朋友）！它在日常会话里既自然又礼貌，点餐、聊天都能放心用。',
        diagram: null,
        audio: demoAudio('커피하고 빵을 먹어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '朋友聊天最高频的亲切口语：有收音 이랑 / 无收音 랑',
        display: '우유랑 사과를 사요.',
        gloss: '买牛奶和苹果。',
        body: '韩剧和韩国年轻人日常聊天里听见最多的其实是 (이)랑！规则和判断词一样好记：前面无收音直接贴 랑（우유랑 牛奶和、친구랑 和朋友），前面有收音先垫个 이 再贴 랑（책이랑 书和、밥이랑 饭和）。语气轻松亲切，但在正式面试或书面报告里记得换回第一套书面并列组！',
        diagram: null,
        audio: demoAudio('우유랑 사과를 사요.')
      },
      {
        stepNo: 4,
        kind: 'contrast',
        title: '表达“和某人一起做某事”：配副词 같이[가치] 或 함께！（绝不能连动词！）',
        display: '친구랑 같이 영화를 봐요.',
        gloss: '和朋友一起看电影。',
        body: '这三套助词除了连“A 和 B”两样东西，贴在人称后面配副词 같이（口语高频）或 함께（书面礼貌），就能自然说出“和谁一起做什么”：친구랑 같이 영화를 봐요.（和朋友一起看电影）、선생님과 함께 공부해요.（和老师一起学习）。顺手复盘 S30 与专题 R02：같이 触发腭化（ㅌ+ㅣ→치），永远清脆读作 [가치]！最后划死红线：今天这三套助词只能连名词，绝对不能拿来连接两个动词或形容词（连句子要留给第 174 课的 -고）！',
        diagram: null,
        audio: demoAudio('친구랑 같이 영화를 봐요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么书面并列组（책과 vs 우유와）的收音方向和 이/가 刚好相反？',
          body: '从发音顺滑度一眼看透：이/가 是为了避免两个辅音撞车才给闭音节配元音 이；而书面并列组里带 ㄱ 声母的形态是历史本形，在无收音元音后 ㄱ 弱化脱落成了 와（우유와），在有收音辅音后保留了 ㄱ（책과）！记口诀：“有收音贴 책과，无收音贴 우유와”就绝不会反！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'wa-gwa-reverse',
          title: '把书面并列组的收音方向记反（写出 책와 或 사과과），或把 (이)랑 收音配错',
          body: '有收音名词后用 책과 / 책이랑，无收音名词后用 우유와 / 우유랑；拿不准时通用口语 하고 不分收音最稳妥。',
          counterExample: '책와 연필（错！）→ 책과 연필（对）；친구이랑（错！）→ 친구랑（对）。',
          backStep: 1
        },
        {
          id: 'conj-verb-trap',
          title: '把名词连接助词拿去连接动词或形容词（如 싸와 맛있어요）',
          body: '今天的三套助词是“名词专用胶水”，只能粘在名词后面；连接“便宜又好吃”或两个动作必须用连接词尾 -고（第 174 课）。',
          counterExample: '싸하고 맛있어요.（错！）→ 只用于名词并列（如 빵하고 우유）。',
          backStep: 4
        },
        {
          id: 'gachi-palatal-trap',
          title: '把 같이 照字面读成 [가티]，或错把助词与前面名词空开',
          body: '같이 按腭化规则读作 [가치]；助词必须紧贴前面名词不空格，副词 같이 与前后词之间各空一格。',
          counterExample: '친구 랑 같이（多空）→ 친구랑 같이（规范，读 [친구랑 가치]）。',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '“책과 연필”这种两个名词并列时，宾格助词 을/를 贴在哪儿？',
        a: '贴在最后一个名词的后面，把两个名词当成一整包：책과 연필을 사요.（买书和铅笔）。前面的 책 已经贴了连接助词，就不再贴宾格助词！'
      },
      {
        q: '亲切口语 (이)랑 有时候在最后一个名词后面也会再贴一个吗？',
        a: '好眼力！口语里列举两样东西时，有时能听见「빵이랑 우유랑 사요.」两头都贴，意思更随性；但在标准规范句里，只贴在两个名词中间（빵이랑 우유를 사요.）最清晰规矩！'
      }
    ],
    l1Trap: '中文“和”不分书面口语也不看收音，初学者最容易把书面组记反（把闭音节贴成 와）以及拿 하고 去连接形容词！记住“闭音节 책과、开音节 우유와，只连名词不连动作”。',
    compareJa: {
      text: '日语名词并列助词「と」（本と鉛筆）相当于韩语的书面组与 하고/랑，同样严格只连接名词，绝不能直接连接动词或形容词（连谓词日语用「て形」，韩语用 -고）！',
      examples: [
        ['本と鉛筆を買います。', '책과 연필을 사요.'],
        ['友達と一緒に映画を見ます。', '친구랑 같이 영화를 봐요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'wa-gwa-reverse',
        prompt: '在正式书面句里分别连接“书和铅笔”、“牛奶和苹果”，哪一组完全正确？',
        audio: null,
        choices: [
          choice('책과 연필 / 우유와 사과', true, '完全准确！有收音 책 贴闭音节并列助词，无收音 우유 贴 와，方向一点没记反。', 1),
          choice('책와 연필 / 우유과 사과', false, '你把书面并列组的收音方向正好记反了。记住有收音贴 책과、无收音贴 우유와。回看第 1 步。', 1),
          choice('책과 연필 / 우유이랑 사과', false, '第二组不仅混进了亲切口语，而且无收音 우유 后面不能加 이랑。无收音应直接贴 와 或 랑。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'conj-verb-trap',
        prompt: '下面哪一句话违反了名词连接助词的词性红线？',
        audio: null,
        choices: [
          choice('사과가 싸하고 맛있어요.（拿 하고 去连形容词）', true, '火眼金睛！하고 和 (이)랑 只能连接名词，绝对不能连接形容词或动词。', 4),
          choice('커피하고 빵을 먹어요.', false, '这句话完全正确！커피 和 빵 都是名词，하고 不分收音连接很地道。请另找病句。回看第 2 步。', 2),
          choice('친구랑 같이 영화를 봐요.', false, '这句话完全正确！친구 无收音贴 랑，搭配副词 같이 表“和朋友一起”。请另找病句。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 4,
        trapId: 'gachi-palatal-trap',
        prompt: '关于句子「친구랑 같이 영화를 봐요.」，哪项说明全部正确？',
        audio: null,
        choices: [
          choice('랑 紧贴无收音名词 친구，같이 触发腭化读作 [가치]', true, '语音与正字双满分！助词紧贴名词，같이 读 [가치] 不读 [가티]。', 4),
          choice('같이 照字面读作 [가티]，且 랑 要和 친구 空一格', false, '两处都不对：같이 会腭化成 [가치]，而且助词 랑 必须紧贴前词不空格。核对第 4 步示范。回看第 4 步。', 4),
          choice('친구랑 只能在正式面试和书面报告里使用', false, '(이)랑 属于亲切日常口语，正式书面场合应改用书面并列组或 함께。核对语域对照表。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'wa-gwa-reverse',
      prompt: '独立造句：用书面并列助词写出“买面包和牛奶。”（面包有收音 + 书面并列助词 + 牛奶 + 宾语助词 + 买，加半角句号）',
      accepted: ['빵과 우유를 사요.'],
      acceptableNotes: '“面包”有收音 ㅇ 贴闭音节书面并列助词，“牛奶”无收音贴开音节宾格，接“买”的礼貌体。',
      hint: '“面包”末格有收音，选用书面并列组的闭音节形式紧贴其后，再接“牛奶”和“买”。',
      modelWhy: '闭音节名词后接书面并列助词，末项无收音贴开音节宾格配动词礼貌体。',
      rubric: ['书面并列助词收音匹配准确。', '宾格、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'wa-gwa-reverse',
        prompt: '延时回忆：用书面并列助词写出“吃苹果和梨。”（苹果无收音 + 书面并列助词 + 梨 + 宾语助词 + 吃）',
        accepted: ['사과와 배를 먹어요.'],
        acceptableNotes: '“苹果”末格无收音贴开音节书面并列助词，“梨”无收音贴开音节宾格，接“吃”的礼貌体。',
        hint: '“苹果”末格没有收音，选书面并列组的开音节形式紧贴其后！',
        modelWhy: '无收音名词紧贴开音节书面并列助词，末项贴开音节宾格配动词礼貌体。',
        rubric: ['无收音书面并列助词选用准确。', '宾格、空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'gachi-palatal-trap',
        prompt: '间隔复测：用通用口语助词 하고 与副词“一起（口语）”写出“和朋友一起学习。”（加半角句号）',
        accepted: ['친구하고 같이 공부해요.'],
        acceptableNotes: '“朋友”紧贴通用口语连接助词，空一格接腭化副词“一起”，再空一格接学习礼貌体。',
        hint: '先写“朋友”紧贴通用口语助词，再空一格接口语高频副词“一起”和“学习”。',
        modelWhy: '通用口语助词紧贴名词，配口语副词“一起”与 하다 动词礼貌体。',
        rubric: ['助词紧贴且副词“一起”拼写准确。', '两处空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'wa-gwa-reverse',
        prompt: '远期保持：用亲切口语助词 (이)랑 写出“买书和笔记本。”（书有收音 + 亲切口语助词 + 笔记本 + 宾语助词 + 买）',
        accepted: ['책이랑 공책을 사요.'],
        acceptableNotes: '“书”有收音先垫 이 再贴 랑，“笔记本”有收音贴闭音节宾格，接“买”的礼貌体。',
        hint: '“书”末格有收音 ㄱ，选亲切口语的有收音形式紧贴其后，“笔记本”也有收音！',
        modelWhy: '闭音节名词配亲切口语有收音助词，末项闭音节宾语贴闭音节宾格。',
        rubric: ['有收音亲切口语助词与闭音节宾格均准确。', '空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'wa-gwa-reverse',
        prompt: '错后变式：用通用口语助词 하고 写出“有果汁和水。”（果汁 + 通用口语助词 + 水 + 主格助词 + 有）',
        accepted: ['주스하고 물이 있어요.'],
        acceptableNotes: '“果汁”紧贴通用口语连接助词，“水”有收音贴闭音节主格，接存在词。',
        hint: '通用口语连接助词不分收音紧贴“果汁”后，存在词前的“水”贴闭音节主格！',
        modelWhy: '通用口语助词连接两项存在物，末项闭音节贴主格配存在词。',
        rubric: ['连接助词与闭音节主格准确。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'gachi-palatal-trap',
        prompt: '错后变式：用亲切口语助词 (이)랑 与口语副词“一起”写出“和朋友一起吃饭。”',
        accepted: ['친구랑 같이 밥을 먹어요.'],
        acceptableNotes: '“朋友”无收音直接贴开音节亲切助词，空一格接口语副词“一起”，再接“吃饭”。',
        hint: '“朋友”末格无收音，直接贴亲切口语单字形式，再接“一起 + 饭 + 宾格 + 吃”。',
        modelWhy: '开音节名词紧贴亲切口语助词，搭配口语副词“一起”和动宾礼貌体。',
        rubric: ['助词无收音形式与副词拼写准确。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：三套名词连接助词收音与语域选择', '语音：같이[가치] 腭化听辨']
    }
  },

  // Lesson 157: l1-particle-do-man — 补助词 도（也）与 만（只）的叠加规则
  {
    lessonNo: 157,
    lessonId: 'l1-particle-do-man',
    stage: 'topik1-1',
    unitId: 'u1-08',
    edition: 1,
    title: '补助词 도（也）与 만（只）的替换与叠加',
    focus: '도/만 遇主格 이/가、宾格 을/를 必须替换，遇空间助词 에/에서 叠在后面（집에도 / 학교에서만），以及语义焦点贴位',
    goal: '告别 저가도、커피를만 等初学者高频硬伤，精准把 도 和 만 贴到真正新增或限定的那个名词上。',
    prerequisites: ['l1-topic-contrast-object', 'l1-loc-eseo-action'],
    register: ['해요체'],
    vocabNew: [
      { ko: '도', pos: '助词', zh: '也、都（补助词，不分收音）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '만', pos: '助词', zh: '只、仅仅（补助词，不分收音）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '오렌지', pos: '名词', zh: '橙子', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '녹차', pos: '名词', zh: '绿茶', role: 'productive', hanja: '綠茶', reading: '[녹차]', ruleRef: '韩国语基础词典 28579' },
      { ko: '노래', pos: '名词', zh: '歌、歌曲', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '춤', pos: '名词', zh: '舞、舞蹈', role: 'receptive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '铁律 1（替换规则）：도 和 만 遇上 이/가/은/는/을/를，直接顶掉它们！',
        display: '저도 학생이에요.',
        gloss: '我也是学生。',
        body: '今天认识两个超级省心、不分收音的补助词：도（也）和 만（只）！第 136 课我们见过话题助词 은/는 的脾气——도 和 만 跟它一模一样！遇到主格 이/가、话题 은/는、宾格 을/를 时，必须直接把原助词顶掉换上 도 或 만：저는 → 저도（我也，绝不能写 저가도 或 저는도！）、물을 → 물만（只喝水，绝不能写 물을만！）！',
        diagram: [
          'matrix',
          '도（也）/ 만（只）替换 vs 叠加全景表',
          ['原助词阵营', '遇 도 / 만 怎么变？', '正确示范 vs 绝对错例'],
          ['이/가 · 은/는 · 을/를', '直接替换！（原助词消失）', '저도 / 물만（绝不写 저가도 / 물을만！）'],
          ['에 / 에서 / 에게 / 한테', '乖乖叠在后面！（保留原助词）', '집에도 / 학교에서만（绝不写 집도에！）'],
          ['双项列举（既…又…）', 'N1도 ~ N2도 ~', '사과도 오렌지도 맛있어요.']
        ],
        audio: demoAudio('저도 학생이에요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '宾语上的限定与追加：贴在谁身上，焦点就落在谁身上！',
        display: '물만 마셔요.',
        gloss: '只喝水。',
        body: '中文的“也”和“只”往往固定放在动词前面（“我也喝茶”“我只喝水”），但韩语的 도 和 만 是精确的聚焦探照灯——哪个词是新增的或被限定的，就贴在哪个词后面！对比这两句：① 朋友喝茶，你也喝茶（人变了）→ 저도 차를 마셔요.（我也喝茶）；② 你刚喝了咖啡，现在又喝茶（饮品变了）→ 저는 차도 마셔요.（我也喝茶）！同理，“只喝水”限定的是“水”，所以贴在 물 后面顶掉 을：물만 마셔요.！',
        diagram: null,
        audio: demoAudio('물만 마셔요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '铁律 2（叠加规则）：遇上空间助词 에，保留 에 再把 도/만 叠在后面！',
        display: '집에도 있어요.',
        gloss: '家里也有。',
        body: '为什么遇上 에 和 에서 不能顶掉呢？因为如果把 에 删掉只剩 집도，听话人就不知道是“家也是……”还是“在家里也有……”了！所以遇到表示地点、时间、对象的 에 / 에서 / 에게 时，原助词稳稳留在里面，도 和 만 乖乖叠在最外面：집 + 에 + 도 → 집에도 있어요.（家里也有）！',
        diagram: null,
        audio: demoAudio('집에도 있어요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '叠在动作场所 에서 后面：학교에서만 공부해요.（只在学校学习）',
        display: '학교에서만 공부해요.',
        gloss: '只在学校学习。',
        body: '同理，“只在学校里学习”（不在家学，也不在咖啡馆学），先写动作场所 학교에서，再把限定助词 만 稳稳叠在最外层：학교에서만 공부해요.！千万别把顺序颠倒成 학교만에서——记住“位置/场所助词贴里面，도/만 永远站最外层”！',
        diagram: null,
        audio: demoAudio('학교에서만 공부해요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '口语里有时听见“너만이 / 물만을”，不是说 만 要顶掉 이/가/을/를 吗？',
          body: '非常敏锐！도 遇到 이/가/을/를 是 100% 强制顶掉，绝对不叠加；而 만 在绝大多数日常句里也直接顶掉（물만 마셔요. 最地道），只是在书面强强调时偶尔会见到 만이 / 만을（만 在里、이/을 在外）。初级阶段统一记住“도/만 顶掉主宾格，叠在 에/에서 外面”最干净、最地道！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'double-subj-obj-trap',
          title: '把 도 或 만 叠在 이/가/을/를 后面（如 저가도 / 커피를만）',
          body: '도 和 만 遇到主格、话题、宾格助词时直接替换原助词，绝不叠加出 저가도、저는도、커피를만。',
          counterExample: '저가도 학생이에요.（错！）→ 저도 학생이에요.（对）；물을만 마셔요.（错！）→ 물만 마셔요.（对）。',
          backStep: 1
        },
        {
          id: 'stack-order-trap',
          title: '与 에/에서 叠加时顺序写反（写 집도에 / 학교만에서），或误删 에/에서',
          body: '表示“在某地也/只在某地”必须保留 에/에서 在内层，도/만 叠在最外层（집에도 / 학교에서만）。',
          counterExample: '학교만에서 공부해요.（序反）→ 학교에서만 공부해요.（规范）。',
          backStep: 4
        },
        {
          id: 'focus-attachment-trap',
          title: '受中文“我也……”语序影响，把本该贴在宾语上的 도 误贴到主语 저 上',
          body: '新增的是人就贴人（저도），新增的是食物/饮品就贴食物/饮品（차도），贴错词意思就完全跑偏！',
          counterExample: '已喝咖啡再喝绿茶：저도 녹차를 마셔요.（变成“我也喝绿茶”）→ 저는 녹차도 마셔요.（我也喝绿茶）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '“도”和“만”需要区分前面名词有没有收音吗？',
        a: '完全不用！无论前面是有收音（책도, 물만）还是无收音（저도, 차만），一律原样直接紧贴，零变形超友好！'
      },
      {
        q: '“也”能不能同时贴在两个并列名词上表示“既……又……”？',
        a: '当然可以，而且超级地道！比如 사과도 오렌지도 맛있어요.（苹果和橙子都很好吃）、노래도 춤도 좋아해요.（既喜欢唱歌也喜欢跳舞）！'
      }
    ],
    l1Trap: '中文不管新增的是主语还是宾语，习惯统一把“也”放动词前（“我也喝绿茶”），初学者因此常一律写成 저도；在韩语里一定要问自己一句：“究竟是人新增了，还是东西新增了？”',
    compareJa: {
      text: '日语补助词「も（도）」和「だけ（만）」的规则与韩语高度镜像：遇主宾「が・を」直接替换（「私も」「水だけ」），遇场所「に・で」叠在后面（「家にも」「学校だけで」）！',
      examples: [
        ['私も学生です。', '저도 학생이에요.'],
        ['学校だけで勉強します。', '학교에서만 공부해요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'double-subj-obj-trap',
        prompt: '下面哪一组关于 도 和 만 的替换与叠加全部正确？',
        audio: null,
        choices: [
          choice('저도 / 물만 / 집에도 / 학교에서만', true, '四项全对！遇主宾格干脆替换，遇 에/에서 稳稳叠在最外层。', 1),
          choice('저가도 / 물을만 / 집에도 / 학교에서만', false, '前两项错把 도 和 만 叠在了主格 가 和宾格 을 后面。遇主宾格必须直接替换成 저도 和 물만。回看第 1 步。', 1),
          choice('저도 / 물만 / 집도에 / 학교만에서', false, '后两项把叠加顺序写反了。记住空间助词 에/에서 在内层，도/만 永远叠在最外层。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'focus-attachment-trap',
        prompt: '你刚说自己喜欢咖啡，现在想补充说“我也喜欢绿茶”（新增的是饮品），哪一句最精准？',
        audio: null,
        choices: [
          choice('저는 녹차도 좋아해요.', true, '探照灯打得太准了！新增的是“绿茶”，所以 도 紧贴 녹차 顶掉 를。', 2),
          choice('저도 녹차를 좋아해요.', false, '把 도 贴在 저 上意思会变成“别人喜欢绿茶，我也喜欢绿茶”。新增饮品应把 도 贴在 녹차 上。回看第 2 步。', 2),
          choice('저는 녹차를도 좋아해요.', false, '贴对位置了，但忘了把宾格助词 를 顶掉。도 遇 을/를 时必须直接替换成 녹차도。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 3,
        trapId: 'stack-order-trap',
        prompt: '想表达“图书馆里也有电脑，家里也有”，表示“家里也有”的正确说法是？',
        audio: null,
        choices: [
          choice('집에도 있어요.', true, '完全正确！保留表示静态存在地点的 에，再把 도 叠在外面。', 3),
          choice('집도 있어요.', false, '删掉 에 后，집도 있어요. 会变成“也有房子”（拥有房产），不是“家里也有”。保留 에 写成 집에도 있어요.。回看第 3 步。', 3),
          choice('집도에 있어요.', false, '叠加顺序写反了，助词 도 不能夹在名词和 에 中间。把 도 放到 에 的后面。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'double-subj-obj-trap',
      prompt: '独立造句：写出“朋友也喜欢韩语。”（朋友 + 补助词“也”替换主格 + 韩语 + 宾语助词 + 喜欢，加半角句号）',
      accepted: ['친구도 한국어를 좋아해요.'],
      acceptableNotes: '“也”直接顶掉主格助词紧贴在“朋友”后，“韩语”贴开音节宾格，接“喜欢”礼貌体。',
      hint: '记住“也”遇主格助词直接替换，绝不写成 친구가도！',
      modelWhy: '补助词替换主格紧贴主语，宾语贴开音节宾格配 하다 动词礼貌体。',
      rubric: ['准确用补助词替换主格不叠加。', '宾格、动词、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'double-subj-obj-trap',
        prompt: '延时回忆：写出“只喝咖啡。”（咖啡 + 补助词“只”替换宾格 + 喝，日常礼貌体）',
        accepted: ['커피만 마셔요.'],
        acceptableNotes: '“只”直接替换宾格紧贴在“咖啡”后，“喝”发生 ㅣ 缩约。',
        hint: '限定的是“咖啡”，把补助词“只”紧贴其后顶掉宾格，“喝”注意 ㅣ 缩约。',
        modelWhy: '限定补助词替换宾格紧贴宾语，动词发生 ㅣ 缩约。',
        rubric: ['准确替换宾格不叠加。', '动词缩约、空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'stack-order-trap',
        prompt: '间隔复测：写出“图书馆里人也多。”（图书馆 + 静态存在助词 + 补助词“也” + 人 + 主格助词 + 多）',
        accepted: ['도서관에도 사람이 많아요.'],
        acceptableNotes: '图书馆后先保留静态存在助词，再在外层叠加“也”；“人”有收音贴闭音节主格，“多”保留 ㄶ。',
        hint: '记住空间助词在内层、补助词“也”在外层，形容词“多”保留双收音 ㄶ！',
        modelWhy: '空间存在助词外叠补助词“也”，主语贴闭音节主格配形容词礼貌体。',
        rubric: ['空间助词与“也”叠加顺序准确。', '主格、双收音 ㄶ 与空格规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'stack-order-trap',
        prompt: '远期保持：写出“只在家里休息。”（家 + 动作场所助词 + 补助词“只” + 休息）',
        accepted: ['집에서만 쉬어요.'],
        acceptableNotes: '动作场所助词在内层，“只”叠在最外层，“休息”保留 어 拼写。',
        hint: '在家休息是动作场所用 에서，再把“只”叠在最外层，“休息”绝不省掉 어！',
        modelWhy: '动作场所助词外叠限定补助词，句末接规则礼貌体。',
        rubric: ['动作场所助词与“只”叠加顺序正确。', '休息礼貌体与句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'focus-attachment-trap',
        prompt: '错后变式：刚夸完橙子，现在补充说“苹果也好吃。”（苹果 + 补助词“也”替换主格 + 好吃）',
        accepted: ['사과도 맛있어요.'],
        acceptableNotes: '“也”直接替换主格紧贴“苹果”后，“好吃”保留原拼写接阴性礼貌尾。',
        hint: '新增对象是“苹果”，直接用补助词“也”替换主格助词。',
        modelWhy: '补助词替换主格紧贴名词，配形容词礼貌体。',
        rubric: ['准确替换主格且形容词拼写无误。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'double-subj-obj-trap',
        prompt: '错后变式：写出“只吃面包。”（面包 + 补助词“只”替换宾格 + 吃）',
        accepted: ['빵만 먹어요.'],
        acceptableNotes: '“只”直接替换宾格紧贴“面包”后，接“吃”的日常礼貌体。',
        hint: '限定对象是“面包”，用补助词“只”直接顶掉宾格助词。',
        modelWhy: '限定补助词替换宾格，配闭音节阴性动词礼貌体。',
        rubric: ['不残留宾格助词。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：도/만 替换与叠加辨析', '阅读：语义焦点定位（谁也 / 什么也 / 只在哪）']
    }
  },

  // Lesson 158: l1-particle-ege-hante — 给谁/从谁那儿：에게 / 한테 / 께 与 에게서 / 한테서
  {
    lessonNo: 158,
    lessonId: 'l1-particle-ege-hante',
    stage: 'topik1-1',
    unitId: 'u1-08',
    edition: 1,
    title: '给谁与从谁那儿：에게 / 한테 / 께 与来源',
    focus: '有生命对象（人/动物）用 에게(通用)/한테(口语)/께(敬语配 드리다)，来源加 서（에게서/한테서），无生命机构必用 에',
    goal: '准确区分给朋友、给教授、给小狗和给公司打电话/送东西所用的对象助词，彻底不再把 에게 误用到银行或公司上。',
    prerequisites: ['l1-pronouns-names', 'l1-loc-e-static'],
    register: ['해요체'],
    vocabNew: [
      { ko: '에게', pos: '助词', zh: '给、向（人/动物，通用/书面）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '한테', pos: '助词', zh: '给、向（人/动物，口语高频）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '께', pos: '助词', zh: '向、给（长辈/老师等敬语对象！）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '에게서', pos: '助词', zh: '从某人处（通用/书面）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '한테서', pos: '助词', zh: '从某人处（口语高频）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '주다', pos: '动词', zh: '给（平辈/晚辈/动物）→ 礼貌体 줘요', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '드리다', pos: '动词', zh: '敬献、给（长辈/老师）→ 礼貌体 드려요', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '편지', pos: '名词', zh: '信、书信', role: 'productive', hanja: '便紙', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '有生命对象（人/动物）通用书面版：에게（不分收音！）',
        display: '친구에게 사진을 보내요.',
        gloss: '给朋友发照片。',
        body: '第 137 课学过方向终点用 에（학교에 가요 去学校），但一旦动作的接收对象变成“有生命的人或动物”（给朋友发照片、给小狗喂饭），就必须升级成有生命专属助词！通用书面版是 에게（不分收音，紧贴名词）：친구에게 사진을 보내요.（给朋友发照片）、강아지에게 밥을 줘요.（给小狗喂饭）！',
        diagram: [
          'matrix',
          '动作接收对象（给谁）与来源（从谁那儿）分工总表',
          ['对象类别', '给 / 向（方向）', '从某人处（来源）'],
          ['普通人 / 动物（书面通用）', '에게（친구에게）', '에게서（친구에게서 받아요）'],
          ['普通人 / 动物（日常口语）', '한테（친구한테）', '한테서（친구한테서 받아요）'],
          ['长辈 / 老师 / 教授（敬语）', '께 + 드리다（선생님께 드려요）', '께（선생님께 받아요，不加 서！）'],
          ['无生命机构 / 植物（铁律！）', '只能用 에！（회사에 전화해요）', '에서（회사에서 연락이 와요）']
        ],
        audio: demoAudio('친구에게 사진을 보내요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '日常口语版 한테 + 动词 주다（给 → 줘요）',
        display: '친구한테 선물을 줘요.',
        gloss: '给朋友送礼物。',
        body: '和朋友面对面聊天时，韩国人更常把 에게 换成更轻快顺口的 한테（同样不分收音）：친구한테 선물을 줘요.（给朋友送礼物）。顺带看动词 주다（给）：词干末格 주 是无收音 ㅜ，遇 -어요 按第 123 课规则缩约成 ㅝ → 줘요.！而想表达“从朋友那儿收到……”时，只要在 에게/한테 后面顺手补一个 서：친구에게서 / 친구한테서 받아요.（从朋友那儿收到）！',
        diagram: null,
        audio: demoAudio('친구한테 선물을 줘요.')
      },
      {
        stepNo: 3,
        kind: 'register_switch',
        title: '对象是老师/教授/长辈：助词升级 께，动词“给”升级 드리다（드려요）！',
        display: '선생님께 선물을 드려요.',
        gloss: '给老师献上礼物。',
        body: '韩语非常看重对象礼貌：当动作对象是老师、教授、父母、上司等需要尊敬的人，绝不能用口语 한테（写 선생님한테 很失礼！），必须把助词换成敬语专属的 께！并且，如果动作是“给”，动词也要同步把 주다 升级成谦敬动词 드리다（词干 드리- 遇 -어요 发生 ㅣ 缩约变成 드려요.）：선생님께 선물을 드려요.（给老师送礼物）、선생님께 전화해요.（给老师打电话）！',
        diagram: null,
        audio: demoAudio('선생님께 선물을 드려요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '绝对红线：公司、银行、学校、花草等无生命对象，一律只用 에！',
        display: '회사에 전화해요.',
        gloss: '给公司打电话。',
        body: '这是中文母语者最容易踩的过度类推坑！中文里“给朋友打电话”和“给公司打电话”都用“给”，但韩语里公司（회사）、银行（은행）、医院（병원）、花（꽃）都是无生命机构或植物，绝对不能用 에게 或 한테，一律老老实实回归 에：회사에 전화해요.（给公司打电话）、꽃에 물을 줘요.（给花浇水）！',
        diagram: null,
        audio: demoAudio('회사에 전화해요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么“从老师那儿收到”是 선생님께 받아요，而不是 선생님께서 받아요？',
          body: '太关键的细节！께서 是主语敬语助词（相当于 이/가 的敬语，第 186 课详学），意思会变成“老师（作为主语）收到了”！所以要表达“从长辈那儿收到/听到”，绝不加 서，直接用 선생님께 받아요.（或 선생님께 배워요 向老师学）！',
          backStep: 3
        }
      ],
      traps: [
        {
          id: 'inanimate-ege-trap',
          title: '给公司、银行、学校等无生命机构误用 에게 或 한테',
          body: '에게 / 한테 / 께 严格限定于“有生命的人或动物”；无生命机构和植物一律用 에（회사에 전화해요 / 병원에 전화해요）。',
          counterExample: '회사에게 전화해요.（错！）→ 회사에 전화해요.（对）。',
          backStep: 4
        },
        {
          id: 'honorific-kke-mismatch',
          title: '对老师/教授误用口语 한테 或动词 주다，或把 께 误写成 께서 表来源',
          body: '对尊敬的长辈或老师用 께（配动词 드리다→드려요）；从朋友处收到用 에게서 / 한테서，从长辈处收到只用 께。',
          counterExample: '선생님한테 선물을 줘요.（失礼）→ 선생님께 선물을 드려요.（礼貌得体）。',
          backStep: 3
        },
        {
          id: 'source-vs-target-mix',
          title: '漏掉来源后缀 서，把“从朋友那儿收信”和“给朋友寄信”搞混',
          body: '寄给/送给用 에게 / 한테，从某人那儿收到（받다）加上 서 变成 에게서 / 한테서（口语虽偶省 서，书面与考试写完整 에게서/한테서 最清晰）。',
          counterExample: '给朋友寄用 에게 보내요，从朋友那儿收用 에게서 받아요。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '动物（如小狗 강아지）算有生命对象吗？用 에 还是 에게？',
        a: '算！人和动物都属于有生命对象，所以“给小狗喂饭”地道说法是 강아지에게 밥을 줘요.（口语 강아지한테 밥을 줘요.）；而植物（花、树）通常视作无生命，用 꽃에 물을 줘요.！'
      },
      {
        q: '给朋友“发照片”和“打电话”在韩语里对象助词一样吗？',
        a: '完全一样！给朋友发照片（친구에게/한테 사진을 보내요.）、给朋友打电话（친구에게/한테 전화해요.）都把朋友作为有生命接收对象；给老师打电话则升级成 선생님께 전화해요.！'
      }
    ],
    l1Trap: '中文里给朋友、给教授、给银行打电话全用一个“给”，韩语却必须按“有生命平辈(에게/한테) / 有生命长辈(께) / 无生命机构(에)”精准分流三轨！',
    compareJa: {
      text: '日语“给谁”统一用「に」（友達に・先生に・会社に）不做有生命/无生命拆分；韩语把「に」精细劈成 에게/한테（平辈有生命）、께（长辈敬语）和 에（无生命机构）三档，切记不要照日语全部写 에！',
      examples: [
        ['友達に写真を送ります。', '친구에게 사진을 보내요.'],
        ['先生にプレゼントを差し上げます。', '선생님께 선물을 드려요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'register',
        backStep: 3,
        trapId: 'honorific-kke-mismatch',
        prompt: '教师节你想送一份礼物给老师，哪一句助词和动词搭配最礼貌得体？',
        audio: null,
        choices: [
          choice('선생님께 선물을 드려요.', true, '满分礼貌！敬语对象助词 께 搭配谦敬动词 드리다 的缩约形 드려요.，无可挑剔。', 3),
          choice('선생님한테 선물을 줘요.', false, '한테 是平辈口语助词，줘요 对老师也缺少谦敬。请同时升级成 께 和 드려요.。回看第 3 步。', 3),
          choice('선생님에 선물을 드려요.', false, '에 不能用于有生命的人作接收对象。对老师请改用敬语对象助词 께。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'inanimate-ege-trap',
        prompt: '下面哪一句话给无生命机构或动物选对了对象助词？',
        audio: null,
        choices: [
          choice('회사에 전화해요. / 강아지에게 밥을 줘요.', true, '彻底分清有生命与无生命！公司是无生命机构用 에，小狗是有生命动物用 에게。', 4),
          choice('회사에게 전화해요. / 강아지에게 밥을 줘요.', false, '公司是无生命机构，不能使用有生命对象助词 에게。把第一句改回 회사에 전화해요.。回看第 4 步。', 4),
          choice('회사에 전화해요. / 강아지께 밥을 줘요.', false, '께 是尊敬人类长辈的敬语助词，不能用来称呼小狗。把小狗后面的助词改回 에게 或 한테。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 2,
        trapId: 'source-vs-target-mix',
        prompt: '想表达“从朋友那儿收到书”，下面哪一句准确表达了来源方向？',
        audio: null,
        choices: [
          choice('친구한테서 책을 받아요.', true, '精准到位！在口语对象助词 한테 后加上 서 就明确标出了来源“从朋友那儿”。', 2),
          choice('친구에서 책을 받아요.', false, '에서 只用于地点出发点，不能直接接在人称名词后表来源。请改用 친구에게서 或 친구한테서。回看第 2 步。', 2),
          choice('친구한테 책을 보내요.', false, '这句话意思是“给朋友寄书”，方向刚好反了。表达从某人处收到用 한테서 和 받아요.。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 2,
      trapId: 'source-vs-target-mix',
      prompt: '独立造句：用口语对象助词写出“给朋友寄信。”（朋友 + 口语对象助词 + 信 + 宾语助词 + 寄，加半角句号）',
      accepted: ['친구한테 편지를 보내요.'],
      acceptableNotes: '朋友后紧贴口语有生命对象助词，“信”无收音贴开音节宾格，接“寄”礼貌体。',
      hint: '对朋友的日常口语对象助词是 한테，“信”末格无收音，“寄（보내다）”ㅐ 缩约不重加 어。',
      modelWhy: '有生命平辈口语用 한테，无收音宾语贴开音节宾格配动词礼貌体。',
      rubric: ['口语对象助词与宾格准确。', '动词缩约、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'honorific-kke-mismatch',
        prompt: '延时回忆：用敬语对象助词写出“给教授打电话。”（教授 + 敬语对象助词 + 打电话）',
        accepted: ['교수님께 전화해요.'],
        acceptableNotes: '教授是尊敬长辈，紧贴敬语对象助词，空一格接打电话礼貌体。',
        hint: '对象是教授，用单字敬语对象助词紧贴其后，再空一格接 하다 动词礼貌体。',
        modelWhy: '尊敬对象贴敬语助词 께，搭配 하다 动词礼貌体。',
        rubric: ['准确选用敬语助词 께。', '空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'source-vs-target-mix',
        prompt: '间隔复测：用通用书面来源助词写出“从朋友那儿收到信。”（朋友 + 书面来源助词 + 信 + 宾语助词 + 收到）',
        accepted: ['친구에게서 편지를 받아요.'],
        acceptableNotes: '书面来源助词紧贴“朋友”后，“信”无收音贴开音节宾格，接“收到”阳性礼貌体。',
        hint: '在书面通用对象助词后加上表示来源的 서，“收到（받다）”是阳性有收音动词。',
        modelWhy: '有生命书面来源助词紧贴名词，配开音节宾格与规则阳性动词。',
        rubric: ['书面来源助词拼写完整准确。', '宾格、动词、空格与句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'inanimate-ege-trap',
        prompt: '远期保持：写出“给银行打电话。”（注意银行是无生命机构！）',
        accepted: ['은행에 전화해요.'],
        acceptableNotes: '银行属于无生命机构，必须贴空间/无生命对象助词 에，绝不用 에게。',
        hint: '先判断“银行”有没有生命！无生命机构一律回用最简洁的单字助词。',
        modelWhy: '无生命机构对象严格使用 에，后接打电话礼貌体。',
        rubric: ['准确对无生命机构选用 에 而非 에게。', '空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'inanimate-ege-trap',
        prompt: '错后变式：用书面通用对象助词写出“给小狗喂水。”（小狗 + 书面对象助词 + 水 + 宾语助词 + 给）',
        accepted: ['강아지에게 물을 줘요.'],
        acceptableNotes: '动物是有生命对象，贴书面通用对象助词，“水”有收音贴闭音节宾格，“给”发生 ㅜ 缩约。',
        hint: '小狗是有生命动物，用书面通用对象助词；“给（주다）”遇 -어요 发生 ㅜ 缩约！',
        modelWhy: '有生命动物贴 에게，闭音节宾语贴 을，주다 缩约成 줘요.。',
        rubric: ['正确选用有生命对象助词与 ㅜ 缩约。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'honorific-kke-mismatch',
        prompt: '错后变式：用敬语对象助词和谦敬动词写出“给老师献上信（送去信）。”',
        accepted: ['선생님께 편지를 드려요.'],
        acceptableNotes: '老师后紧贴敬语对象助词，“信”贴开音节宾格，动词“给”升级为谦敬动词并发生 ㅣ 缩约。',
        hint: '对象是老师，助词用敬语版，动词“给”也同步升级为谦敬动词 드리다 的礼貌体！',
        modelWhy: '敬语对象助词 께 呼应谦敬动词 드리다 的 ㅣ 缩约礼貌体。',
        rubric: ['敬语助词与谦敬动词同步升级准确。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：에게/한테/께 与无生命 에 辨析', '语用：敬语对象与谦敬动词 드리다 搭配']
    }
  },

  // Lesson 159: l1-particle-euro — 方向、交通工具、材料与菜单选择：(으)로
  {
    lessonNo: 159,
    lessonId: 'l1-particle-euro',
    stage: 'topik1-1',
    unitId: 'u1-08',
    edition: 1,
    title: '方向、工具、交通与点餐选择：(으)로',
    focus: '形态铁律（无收音与 ㄹ 收音直接接 로！其他收音接 으로）与四大核心用法：交通/工具/语言、方向、材料、点餐选择',
    goal: '一课解锁“坐地铁、用铅笔、往右走、点拌饭”四大超高频生活句型，彻底根治把 ㄹ 收音错写成 지하철으로 / 연필으로 的顽疾。',
    prerequisites: ['s15-coda-ng-l', 'l1-loc-e-static', 'l1-counters-contraction'],
    register: ['해요체'],
    vocabNew: [
      { ko: '으로', pos: '助词', zh: '往、用、乘、选（除 ㄹ 外有收音名词后）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '로', pos: '助词', zh: '往、用、乘、选（无收音或 ㄹ 收音名词后！）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '오른쪽', pos: '名词', zh: '右边', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '왼쪽', pos: '名词', zh: '左边', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '택시', pos: '名词', zh: '出租车', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '비빔밥', pos: '名词', zh: '拌饭', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '젓가락', pos: '名词', zh: '筷子', role: 'productive', hanja: null, reading: '[젇까락]', ruleRef: '标准发音法第 9、23 条' },
      { ko: '숟가락', pos: '名词', zh: '勺子', role: 'receptive', hanja: null, reading: '[숟까락]', ruleRef: '标准发音法第 23 条（紧音化）' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '全书头号形态铁律：无收音与 ㄹ 收音，全部直接接 로！（绝不加 으！）',
        display: '지하철로 가요.',
        gloss: '坐地铁去。',
        body: '助词 (으)로 是 TOPIK 1 级实用度排名前三的万能助词，但它的收音规则藏着一个超级重要的特殊法则：① 前面名词无收音 → 直接接 로（버스 → 버스로 坐公交、택시 → 택시로 坐出租车）；② 前面名词有 ㄹ 收音 → 同样直接接 로，绝对不加 으！（지하철 → 지하철로 坐地铁、연필 → 연필로 用铅笔，读作流音化 [지하철로 / 연필로]！）；③ 其余一切收音（ㄱ/ㄴ/ㅁ/ㅂ 等）→ 接 으로（오른쪽 → 오른쪽으로 往右、비빔밥 → 비빔밥으로 点拌饭）！',
        diagram: [
          'matrix',
          '(으)로 收音接续规则与四大核心功能',
          ['词尾形态', '接续条件', '四大核心场景示范'],
          ['로（无 으）', '无收音名词', '버스로 가요.（交通）/ 영어로 말해요.（语言）'],
          ['로（ㄹ 特例！）', 'ㄹ 收音名词（绝不写 으로！）', '지하철로 가요.（地铁）/ 서울로 가요.（方向）'],
          ['으로', '除 ㄹ 外的一切收音', '오른쪽으로 가요.（方向）/ 비빔밥으로 주세요.（点单选择）']
        ],
        audio: demoAudio('지하철로 가요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '功能 1（交通/工具/语言/付款方式）：坐公交、用筷子、用韩语、刷卡！',
        display: '버스로 학교에 가요.',
        gloss: '坐公交车去学校。',
        body: '只要表达“凭借某种手段、工具、交通方式、语言或支付方式”，统统交给 (으)로：버스로 학교에 가요.（坐公交去学校）、카드로 계산해요.（刷卡结账）、숟가락으로 먹어요.（用勺子吃）！还记得场景 2 的 이거 한국어로 뭐예요?（这个用韩语怎么说？）吗？现在你彻底看懂里面的 로 了！',
        diagram: null,
        audio: demoAudio('버스로 학교에 가요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '功能 2（移动方向）：오른쪽으로 가요.（往右边走）',
        display: '오른쪽으로 가요.',
        gloss: '往右边走。',
        body: '对比方向终点 에 和朝向 (으)로：에 锁定精确的目的地点（학교에 가요 到学校），而 (으)로 表示朝着某个大致方向前进（오른쪽으로 가요. 往右边走、서울 쪽으로 가요. 朝首尔方向去）。注意 오른쪽 和 왼쪽 末格收音都是 ㄱ（不是 ㄹ），所以都要接 으로！',
        diagram: null,
        audio: demoAudio('오른쪽으로 가요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '功能 3（餐厅点餐神句！）：비빔밥으로 주세요.（请给我来份拌饭！）',
        display: '비빔밥으로 주세요.',
        gloss: '请给我来份拌饭（我选拌饭）。',
        body: '在韩国餐厅或咖啡馆从菜单里“选定某一样”，韩国人最地道、最高频的说法并不是只说 비빔밥 주세요，而是在菜名后面加上表示“选定为……”的 (으)로：비빔밥으로 주세요.（我要拌饭！）、아이스 커피로 주세요.（我要冰咖啡！）。听起来立刻自带本地人熟客气质！（另外 (으)로 也可表制作原料，如 쌀로 만들어요 用大米做。）',
        diagram: null,
        audio: demoAudio('비빔밥으로 주세요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 ㄹ 收音名词偏偏直接接 로，而不是 으로？',
          body: '因为 ㄹ 收音和 로 的声母 ㄹ 相遇时，舌尖根本不用重新起跳，顺嘴就滑出极其流畅的长流音 [ㄹㄹ]（지하철로 [지하철로]），反而硬塞一个 으 变成 지하철으로 听起来拖沓又拗口！这也是为什么后面学的 -(으)ㄹ、-(으)러、-(으)면 遇上 ㄹ 词干统统不加 으 的共同语音底层！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'l-coda-euro-trap',
          title: '给 ㄹ 收音名词误加 으（写出 지하철으로 / 연필으로 / 서울으로）',
          body: 'ㄹ 收音名词（지하철/연필/서울/교실/칠판）接 (으)로 时全部直接贴 로，绝对不写 으로！',
          counterExample: '지하철으로 가요.（错！）→ 지하철로 가요.（对）；서울으로 가요.（错！）→ 서울로 가요.（对）。',
          backStep: 1
        },
        {
          id: 'coda-lo-trap',
          title: '给非 ㄹ 收音的闭音节名词漏掉 으（写出 오른쪽로 / 비빔밥로 / 젓가락로）',
          body: '除了无收音和 ㄹ 收音外，其余一切有收音名词（ㄱ/ㄴ/ㄷ/ㅁ/ㅂ/ㅇ）必须补 으 写作 으로！',
          counterExample: '비빔밥로 주세요.（错！）→ 비빔밥으로 주세요.（对）。',
          backStep: 4
        },
        {
          id: 'left-right-mix',
          title: '把 오른쪽（右边）和 왼쪽（左边）记混，或把 젓가락 读错音',
          body: '오른쪽 是右边（联想“正手/右手”），왼쪽 是左边；筷子 젓가락 读作 [젇까락]，勺子 숟가락 读作 [숟까락]。',
          counterExample: '左转找 왼쪽으로，右转找 오른쪽으로，切勿弄反方向！',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '“坐地铁去（지하철로 가요）”和下一课要学的“坐地铁（지하철을 타요）”有什么区别？',
        a: '超好区分！(으)로 表示“用地铁这种方式去某地”（修饰去/来 가요/와요）；而下一课的 타다（乘坐）是及物动词，直接把交通工具作宾语贴 을/를（지하철을 타요 乘地铁）！两个经常接力用！'
      },
      {
        q: '“숟가락（勺子）”和“젓가락（筷子）”为什么拼写收音一个是 ㄷ 一个是 ㅅ？',
        a: '因为 숟가락 的词根收音是 ㄷ（술 的变体），젓가락 的词根带间音 ㅅ（저+ㅅ+가락），虽然两者受代表音和紧音化规则读起来分别像 [숟까락 / 젇까락]，拼写时记住“勺 ㄷ 筷 ㅅ”就不会写错！'
      }
    ],
    l1Trap: '中文母语者刚学完“有收音加 으、无收音不加 으”，90% 都会顺手写出 지하철으로 和 연필으로！把“ㄹ 是 로 的亲兄弟，见面直接贴 로 不加 으”刻在脑子里！',
    compareJa: {
      text: '日语的工具/交通/材料助词「で」（地下鉄で・鉛筆で）、方向「へ」（右へ）以及点餐神句「ビビンバにします / ビビンバでお願いします」，在韩语里几乎全由一个万能的 (으)로 统一包办！',
      examples: [
        ['地下鉄で行きます。', '지하철로 가요.'],
        ['ビビンバでお願いします。', '비빔밥으로 주세요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'l-coda-euro-trap',
        prompt: '下面哪一组名词搭配 (으)로 全部遵守了无收音、ㄹ 收音与普通收音规则？',
        audio: null,
        choices: [
          choice('버스로 / 지하철로 / 오른쪽으로', true, '100% 满分！无收音和 ㄹ 收音直接贴 로，ㄱ 收音补 으 写 으로。', 1),
          choice('버스로 / 지하철으로 / 오른쪽으로', false, '你踩中了 ㄹ 收音头号大坑：지하철 末格收音是 ㄹ，不能加 으。把 지하철으로 改成 지하철로。回看第 1 步。', 1),
          choice('버스로 / 지하철로 / 오른쪽로', false, '오른쪽 末格收音是 ㄱ（不是 ㄹ），不能直接贴 로。请补上 으 写成 오른쪽으로。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'coda-lo-trap',
        prompt: '在韩国餐厅点一份拌饭，最地道自然且形态正确的说法是哪一句？',
        audio: null,
        choices: [
          choice('비빔밥으로 주세요.', true, '熟客级地道！비빔밥 收音为 ㅂ，贴 으로 表示“我选拌饭”。', 4),
          choice('비빔밥로 주세요.', false, '밥 的收音是 ㅂ 而不是 ㄹ，不能直接贴 로。请补上 으 写成 비빔밥으로 주세요.。回看第 4 步。', 4),
          choice('비빔밥에서 주세요.', false, '에서 表示动作场所或出发点，不能用于点餐选定菜品。点餐选择请改用 으로。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 2,
        trapId: 'l-coda-euro-trap',
        prompt: '想表达“用铅笔写、用筷子吃”，哪一组助词搭配完全正确？',
        audio: null,
        choices: [
          choice('연필로 / 젓가락으로', true, '无懈可击！연필 是 ㄹ 收音直接贴 로，젓가락 是 ㄱ 收音贴 으로。', 1),
          choice('연필으로 / 젓가락으로', false, '연필 末格收音是 ㄹ，不能加 으。把 연필으로 改回 연필로。回看第 1 步。', 1),
          choice('연필로 / 젓가락로', false, '젓가락 末格收音是 ㄱ，不能漏掉 으。把 젓가락로 改回 젓가락으로。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'l-coda-euro-trap',
      prompt: '独立造句：写出“用铅笔写。”（注意“铅笔”的 ㄹ 收音特例 + 动词“写”的 ㅡ 脱落礼貌体，加半角句号）',
      accepted: ['연필로 써요.'],
      acceptableNotes: '“铅笔”末格收音是 ㄹ，直接贴 로 不加 으；单音节 ㅡ 动词“写”脱落 ㅡ 变 써요.。',
      hint: '“铅笔”末格收音是 ㄹ，千万别加 으！“写（쓰다）”是单音节 ㅡ 脱落动词。',
      modelWhy: 'ㄹ 收音名词直接贴 로 表工具，쓰다 发生单音节 ㅡ 脱落。',
      rubric: ['ㄹ 收音直接贴 로 不误加 으。', '动词 ㅡ 脱落、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'coda-lo-trap',
        prompt: '延时回忆：写出“坐出租车去机场。”（出租车 + 交通方式助词 + 机场 + 目的地助词 + 去）',
        accepted: ['택시로 공항에 가요.'],
        acceptableNotes: '“出租车”无收音直接贴 로，目的地“机场”紧贴 에，句末接“去”礼貌体。',
        hint: '交通方式助词紧贴无收音名词“出租车”后，目的地“机场”贴空间终点助词。',
        modelWhy: '无收音交通名词贴 로，目的地贴 에，配动词礼貌体。',
        rubric: ['交通助词与目的地助词均准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'left-right-mix',
        prompt: '间隔复测：指路表达“往左边走。”（左边 + 方向助词 + 去/走，加半角句号）',
        accepted: ['왼쪽으로 가요.'],
        acceptableNotes: '“左边”末格收音是 ㄱ（非 ㄹ），补 으 接方向助词，空一格接“走”礼貌体。',
        hint: '辨清“左边”一词，末格收音是 ㄱ 所以要补 으，再接“去/走”。',
        modelWhy: 'ㄱ 收音方向词贴 으로，空一格接动词礼貌体。',
        rubric: ['方向词与 으로 接续准确。', '空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'coda-lo-trap',
        prompt: '远期保持：餐厅点单神句——“请给我来份紫菜包饭（我选紫菜包饭）。”（紫菜包饭 + 点餐选择助词 + 请给我）',
        accepted: ['김밥으로 주세요.'],
        acceptableNotes: '“紫菜包饭”末格收音为 ㅂ，补 으 接点餐选择助词，空一格接礼貌请求。',
        hint: '“紫菜包饭”末格收音是 ㅂ，按普通闭音节接点餐选择助词，再接 주세요.。',
        modelWhy: '闭音节菜名贴 으로 表点单选定，空一格接礼貌请求词尾。',
        rubric: ['ㅂ 收音准确接 으로。', '空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'coda-lo-trap',
        prompt: '错后变式：写出“用筷子吃。”（筷子 + 工具助词 + 吃，注意筷子的收音 ㅅ！）',
        accepted: ['젓가락으로 먹어요.'],
        acceptableNotes: '“筷子”末格收音 ㄱ 补 으 接工具助词，接“吃”的日常礼貌体。',
        hint: '注意“筷子”第一格收音是 ㅅ（不是 ㄷ），末格收音是 ㄱ 接 으로。',
        modelWhy: 'ㄱ 收音工具词贴 으로，配闭音节阴性动词礼貌体。',
        rubric: ['筷子拼写与 으로 接续准确。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'l-coda-euro-trap',
        prompt: '错后变式：写出“用韩语说。”（韩语 + 工具/语言助词 + 说，日常礼貌体）',
        accepted: ['한국어로 말해요.'],
        acceptableNotes: '“韩语”末格无收音直接贴 로，“说（말하다）”为 하다 动词变礼貌体。',
        hint: '“韩语”末格无收音，直接贴语言工具助词，再接“说（말하다）”的礼貌体。',
        modelWhy: '无收音语言名词贴 로，配 하다 动词礼貌体。',
        rubric: ['语言工具助词与动词变形准确。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：(으)로 的 ㄹ 收音特例与四大义项', '听力：通勤交通方式与点餐选择听辨']
    }
  },

  // Lesson 160: l1-particle-boda — 比较助词 보다 与 더 / 제일(가장)
  {
    lessonNo: 160,
    lessonId: 'l1-particle-boda',
    stage: 'topik1-1',
    unitId: 'u1-08',
    edition: 1,
    title: '比较助词 보다 与更/最（더 / 제일 / 가장）',
    focus: '보다 紧贴被比下去的基准项（A보다 B가 더 ~）、比较句双语序灵活切换，以及最高级 제일（口语）/ 가장（书面）',
    goal: '彻底避免中文“A 比 B 大”直译成 A보다 B 的错序灾难，自然流畅地对比商品价格、季节天气、食物味道，并准确说出“最……”。',
    prerequisites: ['l1-topic-vs-subject-core', 'l1-particle-do-man'],
    register: ['해요체'],
    vocabNew: [
      { ko: '보다', pos: '助词', zh: '比……（比较助词，紧贴被比的基准项后！）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '더', pos: '副词', zh: '更、更加（常与 보다 搭配）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '제일', pos: '副词', zh: '最（口语超高频最高级）', role: 'productive', hanja: '第一', reading: null, ruleRef: null },
      { ko: '가장', pos: '副词', zh: '最（书面/通用最高级）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '여름', pos: '名词', zh: '夏天', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '겨울', pos: '名词', zh: '冬天', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '수박', pos: '名词', zh: '西瓜', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '딸기', pos: '名词', zh: '草莓', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '防错序头号铁律：보다 贴在“被比下去的基准项”后面！',
        display: '사과가 배보다 커요.',
        gloss: '苹果比梨大。',
        body: '中文母语者写比较句最容易翻车的地方就是把谁放前面、谁贴 보다 搞反！看清核心规律：韩语助词永远贴在它修饰的词后面，所以中文的“比梨”在韩语里就是「梨 + 보다 = 배보다」！因此“苹果比梨大”的主角是苹果（사과가），被比下去的基准是梨（배보다），合起来就是 사과가 배보다 커요.！顺带注意：这个助词 보다 和动词“看（보다）”长得一样，但紧贴在名词后面没有空格，一秒就能分清！',
        diagram: [
          'matrix',
          '比较句双语序与最高级结构速查',
          ['句型', '正确结构（两种语序完全等价！）', '示范句与中文意思'],
          ['语序一（主角在前）', '主角 이/가 + 基准 보다 + (더) 谓词', '사과가 배보다 커요.（苹果比梨大）'],
          ['语序二（基准在前）', '基准 보다 + 主角 이/가 + (더) 谓词', '배보다 사과가 더 커요.（比起梨，苹果更大）'],
          ['最高级（最……）', '主角 이/가 + 제일 / 가장 + 谓词', '수박이 제일 맛있어요.（西瓜最好吃）']
        ],
        audio: demoAudio('사과가 배보다 커요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '双语序自由切换 + 副词 더（更）：배보다 사과가 더 커요.',
        display: '배보다 사과가 더 커요.',
        gloss: '比起梨，苹果更大。',
        body: '因为韩语靠助词标角色，所以「사과가 배보다 커요.」和「배보다 사과가 더 커요.」表达的是完全一样的事实（都是苹果大、梨小！）——只要盯死“谁贴着 이/가，谁就是大的那个；谁贴着 보다，谁就是被当成参照基准的那个”，语序怎么换都绝不会看错！在形容词前面加上副词 더（更），对比语气会更清晰自然。',
        diagram: null,
        audio: demoAudio('배보다 사과가 더 커요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '对比价格与偏好：커피가 차보다 더 비싸요.（咖啡比茶更贵）',
        display: '커피가 차보다 더 비싸요.',
        gloss: '咖啡比茶更贵。',
        body: '逛街买东西或点单对比两样商品时，直接套进「A이/가 B보다 더 + 形容词」就超顺嘴：커피가 차보다 더 비싸요.（咖啡比茶更贵）、오렌지가 사과보다 더 싸요.（橙子比苹果更便宜）。记住 보다 同样不分收音，有收音无收音一律直接紧贴名词！',
        diagram: null,
        audio: demoAudio('커피가 차보다 더 비싸요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '表达“最……”：口语用 제일，书面通用用 가장！',
        display: '수박이 제일 맛있어요.',
        gloss: '西瓜最好吃。',
        body: '从两样比较升级到“全部里面最……”，只要在形容词或动词前面放副词 제일（汉字“第一”，口语超高频）或 가장（偏书面，口语书面通用）：수박이 제일 맛있어요.（西瓜最好吃）、여름을 가장 좋아해요.（最喜欢夏天）。两者后面都不加助词，空一格直接修饰谓词！',
        diagram: null,
        audio: demoAudio('수박이 제일 맛있어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么有时候句子里看不到“比谁（A보다）”，只出现一个 더？',
          body: '因为当对比对象已经在上下文里不言自明时，韩语经常省略 A보다，直接用 더 表示“更……一点”！比如试衣服时说「더 큰 거 있어요?（有更大的吗？）」，或者喝完水说「물 좀 더 주세요.（请再多给点水）」，非常灵活！',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'boda-swap-trap',
          title: '照中文“苹果比梨大”直译成 사과보다 배가 커요.（意思完全颠倒！）',
          body: '보다 永远贴在中文“比”字后面的那个名词上！“苹果比梨大”的基准是梨，所以必须贴在 배 后（배보다），主角苹果贴 가（사과가）。',
          counterExample: '想说“苹果比梨大”却写成 사과보다 배가 커요.（变成了“梨比苹果大”！）→ 사과가 배보다 커요.。',
          backStep: 1
        },
        {
          id: 'boda-space-trap',
          title: '把助词 보다 与前面名词空开，或把副词 더 / 제일 与后面形容词粘连',
          body: '보다 是助词，必须紧贴在基准名词后面（배보다）；더、제일、가장 是独立副词，前后各空一格（더 커요 / 제일 맛있어요）。',
          counterExample: '배 보다 더커요.（空格全错）→ 배보다 더 커요.（完全规范）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '“제일”和“가장”能不能连在一起说成 제일 가장？',
        a: '绝对不能！它们俩意思完全一样（都是“最”），放在一起属于语意重复病句，每次选一个就够了：日常聊天多用 제일，写作演讲多用 가장！'
      },
      {
        q: '除了形容词，보다 和 제일 也能修饰动词 좋아하다（喜欢）吗？',
        a: '完全可以！比如「저는 겨울보다 여름을 더 좋아해요.（比起冬天我更喜欢夏天）」、「과일 중에서 딸기를 제일 좋아해요.（水果里我最喜欢草莓）」，只要是带程度强弱的心理动词都很自然！'
      }
    ],
    l1Trap: '中文“A 比 B 大”里“比”夹在 A 和 B 中间，初学者一紧张就把 보다 贴在了 A 后面（A보다 B가 커요），结果把大小完全说反！牢记口诀：“中文‘比 B’= 韩语 B보다”！',
    compareJa: {
      text: '日语比较助词「より」与韩语 보다 100% 同构（「りんごは梨より大きいです」= 사과가 배보다 커요.），最高级「一番（いちばん）」也正好对应韩语汉字词 제일（第一）！',
      examples: [
        ['りんごは梨より大きいです。', '사과가 배보다 커요.'],
        ['スイカが一番おいしいです。', '수박이 제일 맛있어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'boda-swap-trap',
        prompt: '看信息卡片：“西瓜重 5 公斤，苹果重 0.3 公斤”。想准确表达“西瓜比苹果大”，哪一句没把大小说反？',
        audio: null,
        choices: [
          choice('사과보다 수박이 더 커요.', true, '稳稳拿捏！被比下去的基准“苹果”紧贴 보다，大的主角“西瓜”贴主格 이。', 2),
          choice('수박보다 사과가 더 커요.', false, '你把大小说反了，这句变成了“苹果比西瓜更大”。把 보다 贴到较小的基准“苹果”后面。回看第 1 步。', 1),
          choice('수박이 사과 보다 더 커요.', false, '大小方向对了，但把助词 보다 错误地空开了。助词必须紧贴前词写作 사과보다。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'read',
        backStep: 2,
        trapId: 'boda-swap-trap',
        prompt: '对比「커피가 차보다 더 비싸요.」和「차보다 커피가 더 비싸요.」，哪项理解正确？',
        audio: null,
        choices: [
          choice('两句意思完全相同，都是“咖啡比茶更贵”', true, '彻底看透助词逻辑！不管基准项在前还是在后，贴 이/가 的咖啡永远是更贵的那个。', 2),
          choice('第一句是咖啡贵，第二句变成了茶贵', false, '韩语不靠词序定大小，而靠助词定角色。两句里贴 보다 的都是茶，所以都是咖啡更贵。回看第 2 步。', 2),
          choice('第二句语序不规范，韩语不能把 보다 放句首', false, '把基准项 A보다 放在句首同样是韩语极其地道的高频语序。两句完全等价规范。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'boda-space-trap',
        prompt: '想在日常对话里说“西瓜最好吃”，下面哪一句拼写与空格最自然规范？',
        audio: null,
        choices: [
          choice('수박이 제일 맛있어요.', true, '地道又规范！제일 前后空一格修饰 맛있어요.，不叠加重复副词。', 4),
          choice('수박이 제일 가장 맛있어요.', false, '제일 和 가장 都是“最”，叠用在一起会造成语义重复病句。只保留其中一个即可。回看第 4 步。', 4),
          choice('수박이 제일맛있어요.', false, '제일 是独立副词，不能和后面的形容词粘连在一起。在 제일 和 맛있어요 之间留出一格空格。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'boda-swap-trap',
      prompt: '独立造句：用语序一（主角在前）写出“西瓜比苹果大。”（西瓜 + 主格助词 + 苹果 + 比较助词 + 大，加半角句号）',
      accepted: ['수박이 사과보다 커요.'],
      acceptableNotes: '主角“西瓜”有收音贴闭音节主格，基准“苹果”紧贴比较助词，“大”发生单音节 ㅡ 脱落。',
      hint: '记住中文“比苹果”就是把比较助词紧贴在“苹果”后面，“西瓜”末格有收音！',
      modelWhy: '主角贴闭音节主格，基准项紧贴比较助词，配 ㅡ 脱落形容词礼貌体。',
      rubric: ['主格与比较助词挂载位置不颠倒。', '形容词变形、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'boda-space-trap',
        prompt: '延时回忆：写出“草莓比苹果更甜。”（草莓 + 主格 + 苹果 + 比较助词 + 更 + 甜，日常礼貌体）',
        accepted: ['딸기가 사과보다 더 달아요.'],
        acceptableNotes: '“草莓”无收音贴开音节主格，“苹果”紧贴比较助词，副词“更”前后空一格，“甜（달다）”在 해요체 保留 ㄹ。',
        hint: '注意“甜（달다）”遇 -아요 时收音 ㄹ 保留不脱落，副词“更”前后各空一格！',
        modelWhy: '开音节主语贴主格，基准项贴比较助词，副词“更”修饰规则 ㄹ 形容词。',
        rubric: ['比较助词紧贴基准项且“更”空格准确。', '달아요. 保留 ㄹ 与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'boda-swap-trap',
        prompt: '间隔复测：用语序二（基准在前）写出“比起夏天，冬天更好。”（夏天 + 比较助词 + 冬天 + 主格 + 更 + 好）',
        accepted: ['여름보다 겨울이 더 좋아요.'],
        acceptableNotes: '基准“夏天”紧贴比较助词放句首，主角“冬天”有收音贴闭音节主格，接“更 + 好”。',
        hint: '把“比起夏天”放最前面，“冬天”末格有收音 ㄹ，“好”保留 ㅎ 拼写。',
        modelWhy: '基准项前置紧贴比较助词，主角贴闭音节主格配“更 + 好”。',
        rubric: ['基准前置语序与助词方向完全准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'boda-space-trap',
        prompt: '远期保持：用口语最高级副词写出“拌饭最好吃。”（拌饭 + 主格助词 + 最(口语) + 好吃）',
        accepted: ['비빔밥이 제일 맛있어요.'],
        acceptableNotes: '“拌饭”有收音贴闭音节主格，口语最高级副词前后空一格，接“好吃”礼貌体。',
        hint: '口语最高级选汉字“第一”对应的副词，前后各空一格！',
        modelWhy: '闭音节主语贴主格，口语最高级副词修饰形容词礼貌体。',
        rubric: ['口语最高级副词选用与空格准确。', '主格、形容词与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'boda-swap-trap',
        prompt: '错后变式：写出“书包比手表贵。”（书包 + 主格 + 手表 + 比较助词 + 贵）',
        accepted: ['가방이 시계보다 비싸요.'],
        acceptableNotes: '“书包”有收音贴闭音节主格，基准“手表”紧贴比较助词，“贵”为 ㅏ 缩约形容词。',
        hint: '主角“书包”有收音，基准“手表”紧贴比较助词，“贵（비싸다）”直接合体缩约。',
        modelWhy: '主角贴闭音节主格，基准贴比较助词，配缩约形容词礼貌体。',
        rubric: ['比较方向与主格助词无误。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'boda-space-trap',
        prompt: '错后变式：用书面通用最高级副词写出“韩语最有趣。”（韩语 + 主格 + 最(书面通用) + 有趣）',
        accepted: ['한국어가 가장 재미있어요.'],
        acceptableNotes: '“韩语”无收音贴开音节主格，书面通用最高级副词前后空一格，接“有趣”礼貌体。',
        hint: '选用书面通用最高级副词（不是 제일），前后各空一格修饰“有趣”。',
        modelWhy: '开音节主语贴主格，书面最高级副词修饰形容词礼貌体。',
        rubric: ['书面最高级副词拼写与空格准确。', '形容词与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：보다 挂载方向与 제일/가장 填空', '阅读：价格、尺码与喜好对比图表题']
    }
  },

  // Lesson 161: l1-scene-transport — 场景 4：地铁、公交与出租车出行实战
  {
    lessonNo: 161,
    lessonId: 'l1-scene-transport',
    stage: 'topik1-1',
    unitId: 'u1-08',
    edition: 1,
    title: '场景 4：地铁、公交与出租车出行实战',
    focus: '上车 을/를 타다 vs 下车 에서 내리다 vs 换乘 (으)로 갈아타다，地铁线路 호선、出口 출구、交通卡充值与 1 级前半程助词总复盘',
    goal: '把刚学完的 (으)로、에서~까지、걸리다 和数词放进首尔地铁与公交出行实战，彻底分清上车、下车和换乘各配什么助词。',
    prerequisites: ['l1-sino-numbers', 'l1-duration-from-to', 'l1-particle-euro', 'l1-particle-boda'],
    register: ['해요체'],
    vocabNew: [
      { ko: '타다', pos: '动词', zh: '乘坐、搭乘（配 을/를！）→ 礼貌体 타요', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '내리다', pos: '动词', zh: '下车（配 에서！）→ 礼貌体 내려요', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '갈아타다', pos: '动词', zh: '换乘、转车 → 礼貌体 갈아타요', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '호선', pos: '量词', zh: '号线（地铁线路，配汉字词数词！）', role: 'productive', hanja: '號線', reading: null, ruleRef: null },
      { ko: '출구', pos: '名词', zh: '出口（如 삼 번 출구 3 号出口）', role: 'productive', hanja: '出口', reading: '[출구]', ruleRef: '标准发音法第 23 条边界（不紧音）' },
      { ko: '정류장', pos: '名词', zh: '公交车站、站点', role: 'productive', hanja: '停留場', reading: '[정뉴장]', ruleRef: '标准发音法第 19 条（鼻音化）' },
      { ko: '교통카드', pos: '名词', zh: '交通卡（如 T-money）', role: 'productive', hanja: '交通카드', reading: null, ruleRef: null },
      { ko: '충전하다', pos: '动词', zh: '充值；充电', role: 'productive', hanja: '充塡하다', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '上车与坐几号线：交通工具配宾格 을/를 타다，线路 호선 配汉字数词！',
        display: '지하철 이 호선을 타요.',
        gloss: '坐地铁 2 号线。',
        body: '来到韩国地铁站或公交站，先牢记三动词的专属助词分工！第一个动作“上车/乘坐（타다 → 타요）”把车或线路当作宾语，所以前面贴宾格 을/를：버스를 타요.（坐公交）、지하철 이 호선을 타요.（坐地铁 2 号线，注意 호선 是编号量词，必须配汉字数词 일/이/삼！）。如果交代在哪里上车，地点加 에서：역 앞에서 버스를 타요.（在车站前坐公交）！',
        diagram: [
          'matrix',
          '出行三大核心动词助词分工（极易混！）',
          ['动作', '专属助词搭配', '真实首尔出行示范'],
          ['上车 / 乘坐（타다）', '交通工具 을/를 타다', '지하철 이 호선을 타요.（坐 2 号线）'],
          ['下车（내리다）', '下车站点 에서 내리다！（不用 에！）', '서울역에서 내려요.（在首尔站下车）'],
          ['换乘（갈아타다）', '目标线路 (으)로 갈아타다', '삼 호선으로 갈아타요.（换乘 3 号线）'],
          ['出口与出租车停靠', '汉字词 번 출구 / 여기에서 내려 주세요', '삼 번 출구（3 号出口）/ 请在这儿下车']
        ],
        audio: demoAudio('지하철 이 호선을 타요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '高频避坑动作“下车（내리다 → 내려요）”：下车地点必用 에서！',
        display: '서울역에서 내려요.',
        gloss: '在首尔站下车。',
        body: '很多初学者直译中文“在首尔站下车”时习惯用 에，但韩语里下车（내리다，ㅣ 缩约变 내려요.）意味着“从车上离开该站点”，标准规范助词是 에서！比如 서울역에서 내려요.（在首尔站下车）、정류장에서 내려요.（在公交站下车）。打出租车快到目的地时，微笑对司机说一句「여기에서 내려 주세요.（请在这儿让我下车）」，实用度拉满！',
        diagram: null,
        audio: demoAudio('서울역에서 내려요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '换乘（갈아타다）：用刚学完的 (으)로 指向要换乘的新线路！',
        display: '삼 호선으로 갈아타요.',
        gloss: '换乘 3 号线。',
        body: '在首尔坐地铁免不了换乘（갈아타다 → 갈아타요.）！说“换成几号线”正好无缝衔接第 159 课的方向/变更助词 (으)로：호선 末格收音是 ㄴ（不是 ㄹ），所以接 으로 → 삼 호선으로 갈아타요.（换乘 3 号线）！如果想补上在哪个站换乘，同样在站名后加 에서：서울역에서 삼 호선으로 갈아타요.（在首尔站换乘 3 号线）！',
        diagram: null,
        audio: demoAudio('삼 호선으로 갈아타요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '出门必备：给交通卡充值（교통카드를 충전해요.）与出口编号',
        display: '교통카드를 충전해요.',
        gloss: '给交通卡充值。',
        body: '坐地铁和公交刷交通卡（교통카드），余额不足时去便利店或地铁站自助机充值就是 교통카드를 충전해요.（给交通卡充值）。下地铁找出口（출구）时，几号出口同样配汉字数词 + 번：일 번 출구（1 号出口）、삼 번 출구（3 号出口）！顺手扫一遍前半程助词总槽位：谁做（은/는·이/가）→ 何时（에·부터~까지）→ 何地（에·에서）→ 用何方式（(으)로）→ 动作收尾！',
        diagram: null,
        audio: demoAudio('교통카드를 충전해요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么公交站“정류장”明明写着 류，听起来却像 [정뉴장]？',
          body: '还记得专题 R11 的鼻音化第 19 条吗？收音 ㅇ 遇上流音 ㄹ 时，ㄹ 会同化成 ㄴ，所以 정류장 听起来是 [정뉴장]！在公交报站广播里听见 [정뉴장] 立刻就能反应过来是“站点”！',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'alight-particle-trap',
          title: '在某站下车错用 에（如 서울역에 내려요），或上车错用 에서（버스에서 타요）',
          body: '上车宾语用 을/를 타다（在哪上车才加地点 에서），下车站点规范用 에서 내리다，换乘目标线路用 (으)로 갈아타다。',
          counterExample: '서울역에 내려요.（不规范）→ 서울역에서 내려요.（规范）；버스에서 타요.（错！）→ 버스를 타요.（对）。',
          backStep: 2
        },
        {
          id: 'line-number-system',
          title: '给地铁线路 호선 或出口 번 출구 错配固有词（如 두 호선 / 세 번 출구）',
          body: '地铁几号线（호선）和几号出口（번 출구）都是编号，一律配汉字词数词（이 호선 / 삼 번 출구）！',
          counterExample: '두 호선을 타요.（错！）→ 이 호선을 타요.（坐 2 号线）。',
          backStep: 1
        },
        {
          id: 'naerida-conj-trap',
          title: '把 내리다（下车）礼貌体漏缩约写成 내리어요，或把 호선으로 漏 으',
          body: '내리다 词干末格为无收音 ㅣ，遇 -어요 必缩约成 내려요.；호선 收音为 ㄴ，接 (으)로 必写 호선으로。',
          counterExample: '서울역에서 내리어요.（生硬未缩约）→ 서울역에서 내려요.（地道自然）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '“내려 주세요（请停一下让我下车）”和“내려요（我下车）”什么时候各自用？',
        a: '坐地铁或公交自己下车陈述事实用 내려요.（서울역에서 내려요. 我在首尔站下车）；坐出租车请司机在前面停靠让自己下车时，加上礼貌请求 주세요：여기에서 내려 주세요.（请在这儿让我下车）！'
      },
      {
        q: '“서울역（首尔站）”的读音是不是也会发生 ㄴ 添音？',
        a: '太棒的联想！专题 R13 讲过 서울（ㄹ 收音）+ 역（ㅕ 开头）触发 ㄴ 添音加流音化，所以 서울역 读作 [서울력]！你之前学过的语音专题现在全在真实生活里串起来了！'
      }
    ],
    l1Trap: '中文“坐车”和“下车”前面都可以接“在某站”，初学者因此极易把“在学校门口下车”写成 학교 앞에 내려요；牢记韩语“上车 을/를 타다，下车 에서 내리다，换乘 으로 갈아타다”！',
    compareJa: {
      text: '日语上车用「に乗る（に）」、下车用「で降りる（で）」；韩语上车是及物宾格 을/를 타다（不同于日语「に」），下车则在站点后用 에서 내리다（与日语「駅で降りる」高度对应）！',
      examples: [
        ['地下鉄二号線に乗ります。', '지하철 이 호선을 타요.'],
        ['ソウル駅で降ります。', '서울역에서 내려요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'alight-particle-trap',
        prompt: '下面哪一组“上车 / 下车 / 换乘”的助词搭配全部规范？',
        audio: null,
        choices: [
          choice('지하철 이 호선을 타요. / 서울역에서 내려요. / 삼 호선으로 갈아타요.', true, '全套出行助词完美通关！上车 을/를、下车 에서、换乘 으로，一字不差。', 1),
          choice('지하철 이 호선에서 타요. / 서울역에 내려요. / 삼 호선으로 갈아타요.', false, '上车和下车的助词刚好用拧了。乘坐几号线用宾格 을/를 타요，下车站点用 에서 내려요。回看第 2 步。', 2),
          choice('지하철 두 호선을 타요. / 서울역에서 내려요. / 세 호선으로 갈아타요.', false, '地铁线路 호선 是编号，不能搭配固有词 두/세。请一律换回汉字词 이 호선 与 삼 호선。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 1,
        trapId: 'line-number-system',
        prompt: '在地铁站约朋友见面，你说“在 3 号出口见”，数字应该配哪一套？',
        audio: null,
        choices: [
          choice('삼 번 출구（汉字词编号）', true, '完全正确！几号出口、几号线、几路公交全属编号，统统配汉字词。', 1),
          choice('세 번 출구（固有词次数）', false, '세 번 意思是“三次”，不是“3 号”。表示出口编号请改用汉字词 삼 번 출구。回看第 1 步。', 1),
          choice('셋 번 출구', false, '不仅选错了固有词体系，连缩约也漏掉了。出口编号请一律使用汉字词 삼 번 출구。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 2,
        trapId: 'naerida-conj-trap',
        prompt: '坐公交听见报站提到「정류장」，并且你想在下一站下车，下面哪项读音与变形都准确？',
        audio: null,
        choices: [
          choice('정류장 读作 [정뉴장]，下车动词 내리다 变礼貌体为 내려요.', true, '听力与形态双精通！ㅇ+ㄹ 鼻音化读 [정뉴장]，내리다 发生 ㅣ 缩约变 내려요.。', 2),
          choice('정류장 照字面读作 [정류장]，내리다 变礼貌体为 내리어요.', false, 'ㅇ 后遇 ㄹ 会发生鼻音化读成 [정뉴장]。同时 내리다 遇 -어요 应缩约成 내려요.。回看第 2 步。', 2),
          choice('정류장 意思是“出口”，下车时前面接助词 에', false, '정류장 是公交站点（出口是 출구），而且下车站点前规范接 에서。核对第 2 步。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'alight-particle-trap',
      prompt: '独立造句：写出“在家门前坐公交车。”（家 + 前面 + 动作场所助词 + 公交车 + 宾语助词 + 乘坐，加半角句号）',
      accepted: ['집 앞에서 버스를 타요.'],
      acceptableNotes: '在某地上车用动作场所助词，“公交车”无收音贴开音节宾格，“乘坐”缩约成 타요.。',
      hint: '“家门前”是上车动作发生地，贴动作场所助词；乘坐工具贴宾格助词！',
      modelWhy: '方位名词后贴动作场所助词，交通工具贴开音节宾格配乘坐礼貌体。',
      rubric: ['上车场所助词与工具宾格均准确。', '全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'alight-particle-trap',
        prompt: '延时回忆：写出“在学校门前下车。”（学校 + 前面 + 下车助词 + 下车，注意下车专用助词与 ㅣ 缩约！）',
        accepted: ['학교 앞에서 내려요.'],
        acceptableNotes: '下车地点用 에서（不用 에），“下车”发生 ㅣ 缩约变礼貌体。',
        hint: '下车站点规范用动作/离开助词 에서，动词 내리다 遇 -어요 发生 ㅣ 缩约！',
        modelWhy: '方位词后紧贴下车场所助词，动词发生 ㅣ 缩约。',
        rubric: ['准确选用 에서 而非 에。', '动词缩约、空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'line-number-system',
        prompt: '间隔复测：用纯韩文写出“换乘 2 号线。”（汉字词 2 + 空格 + 号线 + 换乘助词 + 换乘）',
        accepted: ['이 호선으로 갈아타요.'],
        acceptableNotes: '线路编号用汉字词 2，호선 收音为 ㄴ 接 으로，接换乘动词礼貌体。',
        hint: '线路编号配汉字词，호선 末格收音是 ㄴ（不是 ㄹ）要补 으！',
        modelWhy: '汉字词编号空一格接线路变更助词，搭配换乘动词礼貌体。',
        rubric: ['汉字词编号与 으로 接续准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'alight-particle-trap',
        prompt: '远期保持：写出“在便利店给交通卡充值。”（便利店 + 场所助词 + 交通卡 + 宾语助词 + 充值）',
        accepted: ['편의점에서 교통카드를 충전해요.'],
        acceptableNotes: '便利店后贴动作场所助词，交通卡无收音贴开音节宾格，接充值 하다 动词礼貌体。',
        hint: '便利店是动作发生场所，“交通卡”无收音，“充值”以 하다 结尾。',
        modelWhy: '动作场所助词配开音节宾格与 하다 动词礼貌体。',
        rubric: ['场所助词、宾格与充值动词拼写无误。', '两处空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'line-number-system',
        prompt: '错后变式：用纯韩文写出“坐 1 号线。”（汉字词 1 + 空格 + 号线 + 宾语助词 + 乘坐）',
        accepted: ['일 호선을 타요.'],
        acceptableNotes: '地铁线路用汉字词 1，호선 有收音 ㄴ 贴闭音节宾格，接乘坐礼貌体。',
        hint: '线路编号用汉字词 1（绝不用固有词 1），호선 有收音贴闭音节宾格！',
        modelWhy: '汉字词编号空一格接闭音节宾格，搭配乘坐动词礼貌体。',
        rubric: ['汉字词编号与闭音节宾格准确。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'naerida-conj-trap',
        prompt: '错后变式：写出“在医院门前下车。”（医院 + 前面 + 下车助词 + 下车）',
        accepted: ['병원 앞에서 내려요.'],
        acceptableNotes: '下车站点用 에서，“下车”发生 ㅣ 缩约变礼貌体。',
        hint: '“医院门前”后贴下车专用助词 에서，动词注意 ㅣ 缩约。',
        modelWhy: '方位词后贴 에서，动词缩约成日常礼貌体。',
        rubric: ['下车助词与动词缩约均无误。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['听力：地铁换乘、公交站点与出口通知理解', '阅读：交通路线图与乘车步骤核对']
    }
  },

  // Lesson 162: l1-midstage-fluency-bridge — 中程流利度与泛读桥（0 新词！）
  {
    lessonNo: 162,
    lessonId: 'l1-midstage-fluency-bridge',
    stage: 'topik1-1',
    unitId: 'u1-08',
    edition: 1,
    title: '中程流利度与泛读桥（0 新词！）',
    focus: '零新词零新语法！把第 117–161 课学过的助词、否定、数词、时间与出行表达真正练顺练快，衔接「听读小馆」实景泛读',
    goal: '在不增加任何新词记忆负担的前提下，把前半程零散知识点编织成流畅多块长句，提升常速听懂率与脱口而出的流利度。',
    prerequisites: ['l1-scene-intro', 'l1-scene-campus-office', 'l1-neg-frequency', 'l1-numbers-clinic', 'l1-scene-transport'],
    register: ['해요체'],
    vocabNew: [
      { ko: '주말', pos: '名词', zh: '周末（复习熟词，本课 0 新词）', role: 'receptive', hanja: '週末', reading: null, ruleRef: null, reviewOf: 'l1-dates-days' },
      { ko: '지하철', pos: '名词', zh: '地铁（复习熟词，本课 0 新词）', role: 'receptive', hanja: '地下鐵', reading: null, ruleRef: null, reviewOf: 'l1-e-vs-eseo-faq' },
      { ko: '편의점', pos: '名词', zh: '便利店（复习熟词，本课 0 新词）', role: 'receptive', hanja: '便宜店', reading: null, ruleRef: null, reviewOf: 'l1-numbers-clinic' },
      { ko: '걸리다', pos: '动词', zh: '花费时间（复习熟词，本课 0 新词）', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-duration-from-to' },
      { ko: '같이', pos: '副词', zh: '一起（复习熟词，本课 0 新词）', role: 'receptive', hanja: null, reading: '[가치]', ruleRef: '标准发音法第 17 条（腭化）', reviewOf: 'l1-conj-wa-hago-rang' },
      { ko: '별로', pos: '副词', zh: '不太（复习熟词，本课 0 新词）', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-neg-frequency' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '流利度第 1 步（时间 + 场所 + 动作）：一口气读顺整句不卡顿！',
        display: '저는 주말에 도서관에서 공부해요.',
        gloss: '我周末在图书馆学习。',
        body: '恭喜走到阶段 1 半程！今天践行语言学大师 Paul Nation 的“第四股流利度训练”：全课 0 新词、0 新语法，专门把你已经认识的熟词连成自然长句读顺、听快！先听这句 4 块组合：저는（话题）+ 주말에（时间点）+ 도서관에서（动作场所）+ 공부해요.（动作）。先点 0.8× 听清每块助词，再立刻切回 1.0× 常速影子跟读 3 遍，直到像说母语一样一口气滑出来！',
        diagram: [
          'flow',
          '阶段 1 前半程长句万能“五节小火车”槽位',
          ['1. 主角 / 话题', '저는 / 친구가', '确定谈谁（은/는 或 이/가）'],
          ['2. 时间 / 区间', '주말에 / 아홉 시부터', '具体时间贴 에，区间贴 부터~까지'],
          ['3. 地点 / 方式', '도서관에서 / 지하철로', '动作地 에서，工具方向 (으)로'],
          ['4. 宾语 / 否定 / 谓词', '우유 두 병을 사요.', '宾格、量词、否定与句末礼貌体收尾']
        ],
        audio: demoAudio('저는 주말에 도서관에서 공부해요.')
      },
      {
        stepNo: 2,
        kind: 'text_analysis',
        title: '流利度第 2 步（起止 + 交通 + 耗时）：一口气说出完整通勤路线！',
        display: '집에서 학교까지 지하철로 이십 분 걸려요.',
        gloss: '从家到学校坐地铁要花 20 分钟。',
        body: '听听这句 6 词块地道韩语——你现在已经完全不需要查字典就能 100% 秒懂每个字！집에서 학교까지（空间起止，154 课）+ 지하철로（ㄹ 收音直贴 로，159 课）+ 이십 분（汉字词分钟，152 课）+ 걸려요.（ㅣ 缩约耗时，154 课）。跟读时别按字蹦，而是按意群三口气读完：「집에서 학교까지 / 지하철로 / 이십 분 걸려요.」！',
        diagram: null,
        audio: demoAudio('집에서 학교까지 지하철로 이십 분 걸려요.')
      },
      {
        stepNo: 3,
        kind: 'contrast',
        title: '流利度第 3 步（话题对比 + 否定体系）：两句连读听出语气对比！',
        display: '차는 마셔요. 술은 안 마셔요.',
        gloss: '茶喝。酒不喝。',
        body: '把第 132 课的话题对比 은/는 和第 146 课的饮食习惯否定 안 串成真实社交自我介绍：차는 마셔요. 술은 안 마셔요.（茶倒是喝，酒是不喝的）。朗读时在 차는 和 술은 处稍微重读，韩语的天然对比语调立刻就出来了！',
        diagram: null,
        audio: demoAudio('차는 마셔요. 술은 안 마셔요.')
      },
      {
        stepNo: 4,
        kind: 'text_analysis',
        title: '流利度第 4 步（约会全要素 + 衔接「听读小馆」真人泛读！）',
        display: '토요일 오후 두 시에 친구랑 같이 만나요.',
        gloss: '星期六下午两点和朋友一起见面。',
        body: '把日期（토요일）、时刻（오후 두 시에，에 只贴末尾！）、亲切连接助词（친구랑）和腭化副词（같이[가치]）揉进这一句约会常速句，1.0× 常速跟读 3 遍！练完本课后，强烈推荐打开顶部导航的「听读小馆」，选读两篇 1–2 级真人录音小故事——《山羊、狗和牛搭出租车（0004）》和《读给谁听呢？（0087）》，享受完全脱离课本也能听懂韩语小故事的成就感！',
        diagram: null,
        audio: demoAudio('토요일 오후 두 시에 친구랑 같이 만나요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么在学到一半时专门安排一节“0 新词”流利度课？',
          body: '第二语言习得研究（Paul Nation 四股活动理论）证实：只顾着每天塞新词新语法，大脑永远处在“慢速翻译查表”状态，真正开口就卡壳。定期停下来用 100% 熟词做常速听读与整句组装，才能把知识真正自动化成语感！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'word-by-word-trap',
          title: '读长句时逐字断开蹦读，或把时间/地点/方式助词混在一起贴错槽位',
          body: '按“谁 / 何时 / 何地或何方式 / 做什么”四块意群连贯朗读和拼写；注意一串时间词只在最末尾贴一个 에，ㄹ 收音交通工具直接贴 로。',
          counterExample: '토요일에 오후에 두 시에（堆叠 3 个 에）→ 토요일 오후 두 시에（只在末尾贴一个 에）。',
          backStep: 4
        },
        {
          id: 'multi-particle-mix',
          title: '在长句综合运用里回潮旧坑（如 지하철으로 / 별로 먹어요 / 공원에 산책해요）',
          body: '长句综合最考验“不回潮”：ㄹ 交通工具贴 로、별로 必配句尾否定、动作场所用 에서、时间区间用 부터~까지。',
          counterExample: '저는 빵을 별로 먹어요.（漏否定）→ 저는 빵을 별로 안 먹어요.（完整呼应）。',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '跟读 1.0× 常速还是有点跟不上嘴巴打结，怎么办？',
        a: '超级正常！把长句按意群切成 2–3 小段（比如先只读 집에서 학교까지 3 遍，再读 지하철로 이십 분 걸려요. 3 遍，最后合成整句），这是专业同传和外语流利度训练最有效的“分块组装法”！'
      },
      {
        q: '前半程（单元 1.1–1.8）全部通关后，后半程学什么？',
        a: '现在你已经能自如谈论“现在”和“日常规律”了！从下一个单元 1.9（第 163–167 课）开始，我们将正式开启时间轴——学习过去时（昨天做了什么）、进行态（正在做什么）和写自己的第一篇韩语周末日记！'
      }
    ],
    l1Trap: '中程阶段最怕“单点题全对、合成长句就忘助词或漏否定”；养成按“主角 → 时间 → 地点/方式 → 宾语/否定 → 动词”五节小火车顺手自检的习惯，长句一次成型！',
    compareJa: {
      text: '韩语长句的五节小火车语序（「私は / 週末に / 図書館で / 勉強します」）与日语语序高度一致，熟练后几乎可以直接按同样的思维节奏流畅输出长句！',
      examples: [
        ['私は週末に図書館で勉強します。', '저는 주말에 도서관에서 공부해요.'],
        ['家から学校まで地下鉄で二十分かかります。', '집에서 학교까지 지하철로 이십 분 걸려요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'multi-particle-mix',
        prompt: '在综合长句“从家到学校坐地铁要花 20 分钟”里，下面哪一句完全没有旧坑回潮？',
        audio: null,
        choices: [
          choice('집에서 학교까지 지하철로 이십 분 걸려요.', true, '全套语法零回潮！空间起止 에서~까지、ㄹ 收音直贴 로、汉字词分钟与 ㅣ 缩约全部满分。', 2),
          choice('집부터 학교까지 지하철으로 이십 분 걸려요.', false, '地铁路线把 ㄹ 收音错写成了 지하철으로，且通勤起点首选 에서。请改成 집에서 和 지하철로。回看第 2 步。', 2),
          choice('집에서 학교까지 지하철로 스무 분 걸려요.', false, '分钟必须配汉字词数词，不能用固有词 스무（스무 분 会变成“二十位客人”）。把分钟改回 이십 분。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'word-by-word-trap',
        prompt: '把“星期六、下午、两点”连成一个时间短语表达“在周六下午两点见面”，哪一句最地道规范？',
        audio: null,
        choices: [
          choice('토요일 오후 두 시에 친구랑 같이 만나요.', true, '非常地道！一串由大到小的时间词只在最末尾的 두 시 后面贴一个 에。', 4),
          choice('토요일에 오후에 두 시에 친구랑 같이 만나요.', false, '三个时间词后面叠贴了三次 에，听起来累赘不地道。只需在末尾的 두 시 后保留一个 에。回看第 4 步。', 4),
          choice('토요일 오후 이 시에 친구이랑 같이 만나요.', false, '不仅点钟误用了汉字词 이，而且无收音 친구 后误贴了 이랑。请改回 두 시에 和 친구랑。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 3,
        trapId: 'multi-particle-mix',
        prompt: '下面哪一句综合表达同时守住了否定呼应、宾格与对比助词规则？',
        audio: null,
        choices: [
          choice('차는 마셔요. 술은 안 마셔요.', true, '对比语调清晰自然！话题助词标出对比项，习惯否定用 안 精准收尾。', 3),
          choice('차는 마셔요. 술은 별로 마셔요.', false, '第二句用了否定呼应副词 별로 却漏掉了句尾的 안。记住 별로 后面必须配否定。回看第 3 步。', 3),
          choice('차는 마셔요. 술은 못 마시어요.', false, '不仅个人习惯应优先用 안，而且 마시다 日常礼貌体应缩约成 마셔요.。核对第 3 步示范。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'word-by-word-trap',
      prompt: '流利组装：用熟词一口气写出“我坐公交车去公司（经常去/上班通勤）。”（谦称我 + 话题助词 + 公交车 + 方式助词 + 公司 + 终点助词 + 来往于 다니다）',
      accepted: ['저는 버스로 회사에 다녀요.'],
      acceptableNotes: '五节小火车顺排：谦称话题 + 无收音交通方式 + 目的地终点 + 动词“来往于”ㅣ 缩约礼貌体。',
      hint: '依次组装「我(话题) + 坐公交(方式) + 去公司(终点) + 来往于(다니다 缩约)」。',
      modelWhy: '综合运用话题助词、交通方式助词、目的地助词与 ㅣ 缩约动词。',
      rubric: ['三处助词分工全部准确无回潮。', '动词缩约、全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'word-by-word-trap',
        prompt: '延时流利回忆：写出“周末和朋友看电影。”（周末 + 时间助词 + 朋友 + 亲切连接助词 + 电影 + 宾语助词 + 看）',
        accepted: ['주말에 친구랑 영화를 봐요.'],
        acceptableNotes: '时间词贴时间助词，“朋友”无收音贴亲切口语助词，“电影”贴开音节宾格，“看”发生 ㅗ 缩约。',
        hint: '按“何时 + 和谁 + 看什么 + 动作”四节顺排，注意“朋友”无收音用单字亲切助词。',
        modelWhy: '时间助词、亲切连接助词、宾格助词与 ㅗ 缩约动词自然串联。',
        rubric: ['各助词与 ㅗ 缩约均准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'multi-particle-mix',
        prompt: '间隔流利复测：用纯韩文写出“从 9 点工作到 5 点。”（9 点 + 时间起点 + 5 点 + 终点 + 工作）',
        accepted: ['아홉 시부터 다섯 시까지 일해요.'],
        acceptableNotes: '点钟用固有词 9 与 5，时间起止助词紧贴点钟量词后，接工作礼貌体。',
        hint: '时间起止用 부터~까지 且紧贴点钟量词后，点钟用固有词！',
        modelWhy: '固有词时刻配时间起止助词，空一格接 하다 动词礼貌体。',
        rubric: ['固有词时刻与时间起止助词紧贴准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'multi-particle-mix',
        prompt: '远期流利保持：写出“在便利店买两杯咖啡。”（便利店 + 动作场所助词 + 咖啡 + 2 缩约 + 杯 + 宾语助词 + 买）',
        accepted: ['편의점에서 커피 두 잔을 사요.'],
        acceptableNotes: '便利店后贴动作场所助词，2 缩约后空一格接有收音量词“杯”与闭音节宾格，接“买”。',
        hint: '综合检查四处细节：动作场所用 에서、2 缩约成一格、量词前空格、“杯”有收音贴闭音节宾格！',
        modelWhy: '场所助词、固有缩约量词、闭音节宾格与动词礼貌体无缝串联。',
        rubric: ['场所助词、数词缩约与量词空格全对。', '宾格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'multi-particle-mix',
        prompt: '错后变式：用纯韩文写出“从家到公园要花 10 分钟。”（家~公园空间起止 + 10 分汉字词 + 耗时动词）',
        accepted: ['집에서 공원까지 십 분 걸려요.'],
        acceptableNotes: '空间起止用 에서~까지，分钟用汉字词 10，耗时动词发生 ㅣ 缩约。',
        hint: '空间起止用对应空间助词，10 分钟用汉字数词，耗时动词缩约成礼貌体。',
        modelWhy: '空间起止助词配汉字词分钟与 ㅣ 缩约耗时动词。',
        rubric: ['空间助词与汉字分钟无误。', '动词缩约、空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'multi-particle-mix',
        prompt: '错后变式：写出“我不太吃肉。”（谦称我 + 话题助词 + 肉 + 宾语助词 + 不太 + 短否定 + 吃）',
        accepted: ['저는 고기를 별로 안 먹어요.'],
        acceptableNotes: '谦称话题领起，“肉”无收音贴开音节宾格，否定呼应副词“不太”后必须配齐短否定。',
        hint: '记住否定呼应副词 별로 后面绝不能漏掉短否定副词！',
        modelWhy: '话题、宾格、否定呼应副词与短否定完整呼应。',
        rubric: ['별로 与句尾短否定完整呼应。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['综合：长句多助词槽位流利组装', '泛读：衔接听读小馆 1–2 级真人录音小故事']
    }
  },

  // ===========================================================================
  // Unit 1.9 (Lessons 163–167): 过去时、进行态与实战场景 5（日常作息与周末日记）
  // ===========================================================================

  // Lesson 163: l1-past-verb-adj — 过去时 -았어요 / -었어요 / -했어요 推导
  {
    lessonNo: 163,
    lessonId: 'l1-past-verb-adj',
    stage: 'topik1-1',
    unitId: 'u1-09',
    edition: 1,
    title: '过去时全推导：-았어요 / -었어요 / -했어요',
    focus: '100% 复用单元 1.2 元音和谐与缩约法则——把 해요체 末尾的 요 换成 ㅆ어요（正式体 ㅆ습니다），附 갔다[갇따] vs 갔어요[가써요]',
    goal: '零额外记忆负担，一秒把所有已学动词和形容词的日常礼貌体切换成过去时，顺畅说出昨天和上周做过的事。',
    prerequisites: ['s29-seven-codas', 'l1-haeyo-eu-drop', 'l1-formal-statement'],
    register: ['해요체', '하십시오체'],
    vocabNew: [
      { ko: '어제', pos: '名词', zh: '昨天（通常不加 에）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '지난주', pos: '名词', zh: '上周', role: 'productive', hanja: '지난週', reading: null, ruleRef: null },
      { ko: '아까', pos: '副词', zh: '刚才、刚刚', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '기분', pos: '名词', zh: '心情、情绪', role: 'productive', hanja: '氣分', reading: null, ruleRef: null },
      { ko: '어젯밤', pos: '名词', zh: '昨晚', role: 'receptive', hanja: null, reading: '[어젣빰]', ruleRef: '标准发音法第 30 条（间音 ㅅ 紧音化）' },
      { ko: '주말', pos: '名词', zh: '周末', role: 'receptive', hanja: '週末', reading: null, ruleRef: null, reviewOf: 'l1-dates-days' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '过去时超级省力大招：把 해요체 末尾的 요 换成 ㅆ어요！',
        display: '어제 집에 갔어요.',
        gloss: '昨天回家了。',
        body: '好消息！如果你已经掌握了单元 1.2（第 122–125 课）的 해요체 变形，那韩语过去时对你来说只需 10 秒钟！因为过去时用的完全是同一套元音和谐、同一套缩约、同一套 ㅡ 脱落——你只需要把现在时礼貌体去掉末尾的 요，在最后一个字下面塞进双收音 ㅆ，再接 어요（正式体接 습니다）就行了！比如：가요 → 갔어요.（去了）、와요 → 왔어요.（来了）、먹어요 → 먹었어요.（吃了）！',
        diagram: [
          'matrix',
          '现在时 해요체 → 过去时 1 秒切换总表',
          ['词干类型', '现在时（해요체）', '去 요 + ㅆ어요（过去时！）'],
          ['阳性 / ㅏ·ㅗ 缩约', '가요 / 와요 / 봐요 / 좋아요', '갔어요 / 왔어요 / 봤어요 / 좋았어요'],
          ['阴性 / ㅣ·ㅜ 缩约', '먹어요 / 마셔요 / 배워요', '먹었어요 / 마셨어요 / 배웠어요'],
          ['하다 动词 / 形容词', '공부해요 / 깨끗해요', '공부했어요 / 깨끗했어요'],
          ['ㅡ 脱落', '커요 / 바빠요 / 예뻐요', '컸어요 / 바빴어요 / 예뻤어요']
        ],
        audio: demoAudio('어제 집에 갔어요.')
      },
      {
        stepNo: 2,
        kind: 'morphology',
        title: '缩约与读音透视：봤어요[봐써요]（连读）vs 갔다[갇따]（紧音化）',
        display: '영화를 봤어요.',
        gloss: '看了电影。',
        body: '看清楚缩约动词的过去时：보다 → 봐요 → 去 요 加 ㅆ어요 → 봤어요.（看了），마시다 → 마셔요 → 마셨어요.（喝了），绝对不能退回去写成 보았어요 或 마시었어요（口语里缩约形最自然地道！）。顺带对比双收音 ㅆ 的两种声音：① 遇元音 어요 时 ㅆ 直接连读到下一格：봤어요 读 [봐써요]、갔어요 读 [가써요]；② 遇辅音 다/습니다 时 ㅆ 先代表音成 ㄷ 再紧音化：갔다 读 [갇따]、갔습니다 读 [갇씀니다]！',
        diagram: null,
        audio: demoAudio('영화를 봤어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '하다 动词与形容词的过去时：把 해요 换成 했어요（正式体 했습니다）！',
        display: '한국어를 공부했어요.',
        gloss: '学了韩语。',
        body: '全部 하다 动词和形容词更是爽快：공부해요 → 공부했어요.（学了）、운동해요 → 운동했어요.（运动了）、요리해요 → 요리했어요.（做饭了）、피곤해요 → 피곤했어요.（累了）。正式书面体只要把 어요 换成 습니다：공부했습니다.（读 [공부핻씀니다]）！',
        diagram: null,
        audio: demoAudio('한국어를 공부했어요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '形容词也有过去时！날씨가 좋았어요.（天气很好）',
        display: '날씨가 좋았어요.',
        gloss: '（昨天/那时）天气很好。',
        body: '中文说“昨天天气很好”往往靠时间词“昨天”体现过去，形容词“好”本身不变形；但韩语形容词和动词一样有严格过去时！描述昨天的天气、心情、电影或食物，一定要把形容词也改成过去时：날씨가 좋았어요.（天气很好）、영화가 재미있었어요.（电影很好看）、어제 정말 바빴어요.（昨天真的很忙）！',
        diagram: null,
        audio: demoAudio('날씨가 좋았어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么过去时双收音永远是 ㅆ，后面接的永远是 어요（没有 았아요）？',
          body: '因为决定 았 还是 었 的元音和谐只看前面词干（좋 → 좋았-，먹 → 먹었-）；而一旦收尾到 았/었/했 之后，给它加礼貌尾时，历史规范统一固定接 -어요（갔어요 / 좋았어요 / 먹었어요），永远没有 좋았아요 这种写法！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'past-harmony-typo',
          title: '搞错 았/었 元音和谐（写出 먹았어요 / 읽았어요），或漏缩约（만나았어요 / 바쁘었어요）',
          body: '牢记 1 秒法：先想出正确的 해요체，再把末尾的 요 换成 ㅆ어요！먹어요→먹었어요、만나요→만났어요、바빠요→바빴어요，绝不会错！',
          counterExample: '먹았어요 / 바쁘었어요（均错！）→ 먹었어요 / 바빴어요（完全正确）。',
          backStep: 1
        },
        {
          id: 'past-ss-pron-trap',
          title: '把 갔어요 漏写双收音 ㅆ 成 갔어요→가서요，或误把过去时结尾写成 았아요',
          body: '过去时核心标志就是双收音 ㅆ + 어요（갔어요 / 좋았어요），少写一笔变成 ㅅ 就变成了完全不同的连接词尾 -아서/어서！',
          counterExample: '어제 집에 가서요.（变成连接词尾！）→ 어제 집에 갔어요.（昨天回家了）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '“어제（昨天）”和“오늘（今天）”一样，后面通常不加时间助词 에 吗？',
        a: '完全正确！어제、오늘、지금、내일、언제 直接说事情发生时间时一律不加 에：어제 집에 갔어요.（绝不说 어제에 집에 갔어요.）！'
      },
      {
        q: '如果动词本身有收音（如 먹다、읽다），过去时还要拆词吗？',
        a: '不用拆词！먹어요 去 요 变成 먹어-，在 어 下方加 ㅆ 再接 어요 就是 먹었어요.；읽어요 → 읽었어요.。全部遵循同一条“去 요 加 ㅆ어요”万能公式！'
      }
    ],
    l1Trap: '中文形容词没有过去时变形（“昨天很忙”的“忙”不变），初学者写韩语日记常把动词变了过去时，却把形容词漏成现在时 바빠요；切记描述过去的状态时形容词也必变过去时！',
    compareJa: {
      text: '日语动词过去时（た形）有五段音变、形容词还要变「かった」，变化分支多；韩语动词和形容词走完全同一套「去 요 + ㅆ어요」公式，只要会 해요체 就能 100% 一秒推出过去时！',
      examples: [
        ['昨日家に帰りました。', '어제 집에 갔어요.'],
        ['天気がよかったです。', '날씨가 좋았어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'past-harmony-typo',
        prompt: '用“去 요 加 ㅆ어요”推导 먹다（吃）、마시다（喝）、바쁘다（忙）的过去时，哪一组全对？',
        audio: null,
        choices: [
          choice('먹었어요 / 마셨어요 / 바빴어요', true, '全部精准！100% 复用 해요체 的元音和谐、ㅣ 缩约和 ㅡ 脱落。', 1),
          choice('먹았어요 / 마시었어요 / 바빴어요', false, '前两词出错：먹다 是阴性元音应接 었，마시다 缩约形为 마셨어요。先想 해요체 再换 ㅆ어요。回看第 1 步。', 1),
          choice('먹었어요 / 마셨어요 / 바쁘었어요', false, '第三个词忘了 ㅡ 脱落规律。바쁘다 的 해요체 是 바빠요，去 요 加 ㅆ어요 应为 바빴어요。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'past-ss-pron-trap',
        prompt: '描述“昨天天气很好”，下面哪一句拼写与助词完全规范？',
        audio: null,
        choices: [
          choice('어제 날씨가 좋았어요.', true, '完美！相对时间词 어제 不加 에，形容词 좋다 变过去时 좋았어요.。', 4),
          choice('어제에 날씨가 좋았아요.', false, '两处错：어제 直接表时间不加 에，而且过去时结尾永远接 어요（没有 았아요）。请改为 어제 날씨가 좋았어요.。回看第 4 步。', 4),
          choice('어제 날씨가 좋아서요.', false, '你把双收音 ㅆ 少写了一笔，좋아서요 意思是“因为好”，不是过去时。请补全双收音 ㅆ 写成 좋았어요.。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 2,
        trapId: 'past-ss-pron-trap',
        prompt: '关于过去时双收音 ㅆ 在「갔어요」和「갔습니다」中的读音，哪项准确？',
        audio: null,
        choices: [
          choice('갔어요 连读作 [가써요]，갔습니다 紧音化读作 [갇씀니다]', true, '语音规律彻底打通！遇元音 ㅆ 直接移过去读 [써]，遇辅音 ㅅ 先代表音 ㄷ 再紧音化。', 2),
          choice('两句里的 ㅆ 都念成 [ㄷ]，所以 갔어요 读作 [가더요]', false, '遇元音开头的 어요 时 ㅆ 不代表音，直接整块连读到后一格变成 [가써요]。核对第 2 步说明。回看第 2 步。', 2),
          choice('갔습니다 里的 ㅂ 不发生鼻音化，照字面读 [갇씁니다]', false, '收音 ㅂ 遇上鼻音 ㄴ 必须发生鼻音化变成 ㅁ。因此 습니다 永远读作 [씀니다]，不照字面读 [씁니다]。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'past-harmony-typo',
      prompt: '独立改写：把“吃”改成过去时，写出“昨天吃饭了。”（昨天 + 饭 + 宾语助词 + 吃过去时，加半角句号）',
      accepted: ['어제 밥을 먹었어요.'],
      acceptableNotes: '“昨天”不加时间助词，“饭”有收音贴闭音节宾格，“吃”为阴性元音去 요 加 ㅆ어요。',
      hint: '先想出“吃”的日常礼貌体，再把末尾的 요 换成 ㅆ어요，“昨天”不加 에！',
      modelWhy: '时间词前置不加助词，闭音节宾语贴宾格，阴性动词规范变过去时。',
      rubric: ['어제 不误加 에，阴性过去时 었어요. 无误。', '宾格、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'past-harmony-typo',
        prompt: '延时回忆：写出“喝了果汁。”（果汁 + 宾语助词 + 喝的缩约过去时）',
        accepted: ['주스를 마셨어요.'],
        acceptableNotes: '“果汁”无收音贴开音节宾格，“喝”先 ㅣ 缩约再加过去时双收音 ㅆ어요。',
        hint: '先想出“喝（마시다）”的缩约礼貌体，把末尾的 요 换成 ㅆ어요！',
        modelWhy: '开音节宾语贴宾格，ㅣ 缩约动词规范切换为过去时。',
        rubric: ['ㅣ 缩约过去时拼写准确。', '宾格、空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'past-harmony-typo',
        prompt: '间隔复测：写出“见了朋友。”（朋友 + 宾语助词 + 见面的过去时）',
        accepted: ['친구를 만났어요.'],
        acceptableNotes: '“朋友”无收音贴开音节宾格，“见面（만나다）”ㅏ 缩约后加双收音 ㅆ어요。',
        hint: '“见面”是 ㅏ 合体缩约动词，在缩约礼貌体基础上去 요 换 ㅆ어요！',
        modelWhy: '开音节宾语贴宾格，ㅏ 缩约动词规范变过去时。',
        rubric: ['ㅏ 缩约过去时不重加 ㅏ。', '宾格、空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'past-harmony-typo',
        prompt: '远期保持：用形容词过去时写出“昨天很忙。”（昨天 + 忙的 ㅡ 脱落过去时）',
        accepted: ['어제 바빴어요.'],
        acceptableNotes: '“昨天”不加助词，“忙（바쁘다）”先 ㅡ 脱落变阳性再加过去时双收音 ㅆ어요。',
        hint: '先回忆“忙”的 ㅡ 脱落礼貌体，再去 요 换成 ㅆ어요！',
        modelWhy: '时间词前置，ㅡ 脱落形容词规范切为过去时。',
        rubric: ['ㅡ 脱落过去时拼写准确。', '空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'past-harmony-typo',
        prompt: '错后变式：写出“读书了（读了书）。”（书 + 宾语助词 + 读的过去时）',
        accepted: ['책을 읽었어요.'],
        acceptableNotes: '“书”有收音贴闭音节宾格，“读（읽다）”保留双收音 ㄺ，阴性元音接过去时。',
        hint: '“读”的词干元音是阴性 ㅣ，保留双收音 ㄺ 再变阴性过去时！',
        modelWhy: '闭音节宾语贴宾格，双收音 ㄺ 阴性动词规范变过去时。',
        rubric: ['双收音 ㄺ 与阴性过去时无误。', '宾格、空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'past-ss-pron-trap',
        prompt: '错后变式：用 N + 宾格 + 했어요 写出“运动了（做了运动）。”（运动 + 宾语助词 + 做的过去时）',
        accepted: ['운동을 했어요.'],
        acceptableNotes: '“运动”有收音贴闭音节宾格，“做（하다）”过去时写作 했어요.。',
        hint: '本题拆开写“运动 + 闭音节宾格 + 空格 + 做的过去时”！',
        modelWhy: '名词加闭音节宾格配 하다 动词过去时 했어요.。',
        rubric: ['闭音节宾格与 했어요. 拼写准确。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：过去时 -았/었/했어요 形态推导', '阅读：昨日经历与过去事件理解']
    }
  },

  // Lesson 164: l1-past-ida-anida — 名词过去时：이었어요 / 였어요 与 이/가 아니었어요
  {
    lessonNo: 164,
    lessonId: 'l1-past-ida-anida',
    stage: 'topik1-1',
    unitId: 'u1-09',
    edition: 1,
    title: '名词过去时：이었어요 / 였어요 与 아니었어요',
    focus: '有收音名词 이었어요（이었습니다）、无收音名词 였어요（였습니다）与否定过去 이/가 아니었어요，根治 예었어요/이였어요 错拼',
    goal: '准确谈论去年、以前或昨天的身份、日期与职业，彻底攻克无收音名词过去时 였어요 的拼写大坑。',
    prerequisites: ['l1-ida-anida', 'l1-past-verb-adj'],
    register: ['해요체', '하십시오체'],
    vocabNew: [
      { ko: '작년', pos: '名词', zh: '去年（鼻音化读 [장년]）', role: 'productive', hanja: '昨年', reading: '[장년]', ruleRef: '标准发音法第 18 条（鼻音化）' },
      { ko: '올해', pos: '名词', zh: '今年', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '내년', pos: '名词', zh: '明年', role: 'productive', hanja: '來年', reading: null, ruleRef: null },
      { ko: '전', pos: '名词', zh: '以前、之前（如 일 년 전 一年前）', role: 'productive', hanja: '前', reading: null, ruleRef: null },
      { ko: '의사', pos: '名词', zh: '医生', role: 'productive', hanja: '醫師', reading: null, ruleRef: null, reviewOf: 's27-compound-vowels' },
      { ko: '어머니', pos: '名词', zh: '妈妈、母亲', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '有收音名词过去时：紧贴 이었어요（去年是学生）',
        display: '작년에 학생이었어요.',
        gloss: '去年是学生。',
        body: '第 119 课我们学过判断句现在时：有收音贴 이에요（학생이에요），无收音贴 예요（의사예요）。今天把判断句切到过去时！先看有收音名词（학생、회사원、토요일）：把 이다 的词干 이 变阴性过去时，紧贴名词就是 이었어요 → 작년에 학생이었어요.（去年是学生）！顺手提醒：작년（去年）触发 ㄱ+ㄴ 鼻音化，读作 [장년]！',
        diagram: [
          'matrix',
          '判断句现在时 vs 过去时完整对照表',
          ['条件', '现在时（해요체）', '过去时（해요체 / 하십시오체）'],
          ['有收音名词', '학생이에요.', '학생이었어요. / 학생이었습니다.'],
          ['无收音名词（特警！）', '의사예요.', '의사였어요. / 의사였습니다.（绝不写 예었어요！）'],
          ['否定判断（不看收音）', '학생이 아니에요.', '학생이 아니었어요. / 학생이 아니었습니다.']
        ],
        audio: demoAudio('작년에 학생이었어요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '无收音名词过去时头号大坑：必须写 였어요，绝不写 예었어요 或 이였어요！',
        display: '어머니는 의사였어요.',
        gloss: '妈妈以前是医生。',
        body: '睁大眼睛盯死这一格！很多初学者看到现在时是 의사예요，机械套上一课公式就造出了 의사예었어요——大错特错！因为无收音名词后 이+었 缩约成了 였，所以无收音名词的过去时永远是 였어요（의사였어요. 以前是医生、가수였어요. 曾是歌手），正式体是 였습니다！同时注意有收音名词是 이었어요，绝不能写成 이였어요！',
        diagram: null,
        audio: demoAudio('어머니는 의사였어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '否定判断过去时：“以前不是……”一律是 N이/가 아니었어요.',
        display: '학생이 아니었어요.',
        gloss: '（以前）不是学生。',
        body: '否定的“不是（아니다）”更省心：不管前面名词有没有收音，一律先按收音配主格助词 이/가，再空一格接 아니었어요.（绝不写成 아니였어요！）——학생이 아니었어요.（不是学生）、의사가 아니었어요.（不是医生）。',
        diagram: null,
        audio: demoAudio('학생이 아니었어요.')
      },
      {
        stepNo: 4,
        kind: 'register_switch',
        title: '正式体名词过去时：把 어요 换成 습니다（이었습니다 / 였습니다）',
        display: '회사원이었습니다.',
        gloss: '（以前）是公司职员（正式体）。',
        body: '面试做自我介绍、讲过去工作履历时，把 이었어요 / 였어요 末尾的 어요 换成 습니다 就立刻变成庄重得体的正式体：有收音写 이었습니다（회사원이었습니다. 曾是公司职员），无收音写 였습니다（의사였습니다. 曾是医生）！',
        diagram: null,
        audio: demoAudio('회사원이었습니다.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么无收音现在时是 예요（ㅖ），过去时却是 였어요（ㅕ）？',
          body: '因为判断词原形就是 이다：现在时 이+어요 在口语里合体缩成 예요；而过去时 이+었어요 合体时，元音 ㅣ 与 ㅓ 缩约成 ㅕ，下面接双收音 ㅆ，就自然写成了 였어요！一听原理，你这辈子都不会再写成 예었어요！',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'yeo-vs-ye-past-trap',
          title: '无收音名词过去时误写 예었어요，或有收音/아니 误写 이였어요 / 아니였어요',
          body: '死守三字诀：有收音 이었어요（不是 이였어요）、无收音 였어요（不是 예었어요）、否定 아니었어요（不是 아니였어요）！',
          counterExample: '의사예었어요 / 학생이였어요 / 아니였어요（全错！）→ 의사였어요 / 학생이었어요 / 아니었어요（全对）。',
          backStep: 2
        },
        {
          id: 'noun-past-coda-swap',
          title: '搞混有收音（이었어요）和无收音（였어요），或忘记给 아니었어요 前加 이/가',
          body: '判断词过去时严格看前面名词末格有没有收音；否定过去时前面必须留出主格助词 이/가 并空一格。',
          counterExample: '회사원였어요.（漏 이）→ 회사원이었어요.（对）；학생 아니었어요.（漏主格）→ 학생이 아니었어요.（规范）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '“작년（去年）”和“어제（昨天）”为什么 작년 后面常加 에（작년에），而 어제 不加 에？',
        a: '超细心！어제 / 오늘 / 내일 是指代“天”的高频指示时间词，日常不加 에；而 작년（去年）、올해（今年）、내년（明年）常看作某一个年度时间段，说“去年发生的事”时作 작년에 非常自然（口语也可省 에）！'
      },
      {
        q: '说“昨天是星期日”也要把判断句改成过去时吗？',
        a: '必须改！일요일 末格 일 有收音 ㄹ，所以“昨天是星期日”就是 어제는 일요일이었어요.！'
      }
    ],
    l1Trap: '全网初学者写名词过去时的头号翻车点就是把 의사예요 照推成 의사예었어요，以及把 아니었어요 多加一横写成 아니였어요！牢记“只有无收音肯定用 였，其余一律用 었”！',
    compareJa: {
      text: '日语名词过去时无论词尾一律加「でした / じゃありませんでした」；韩语则按收音分出 이었어요（闭）和 였어요（开），否定统一用 이/가 아니었어요。',
      examples: [
        ['去年は学生でした。', '작년에 학생이었어요.'],
        ['母は医者でした。', '어머니는 의사였어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'yeo-vs-ye-past-trap',
        prompt: '把“学生（학생）”“医生（의사）”“不是学生”全部改成过去时，哪一组 100% 拼写规范？',
        audio: null,
        choices: [
          choice('학생이었어요. / 의사였어요. / 학생이 아니었어요.', true, '完美避开全部三连坑！有收音 이었、无收音 였、否定 아니었，一笔不差。', 2),
          choice('학생이었어요. / 의사예었어요. / 학생이 아니었어요.', false, '第二句踩了最大坑：无收音名词过去时绝不能写 예었어요。把 의사예었어요 改成 의사였어요.。回看第 2 步。', 2),
          choice('학생이였어요. / 의사였어요. / 학생이 아니였어요.', false, '第一句和第三句都在 이 后面多写了一横变成 였。记住只有无收音肯定用 였，其余一律写 었。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'register',
        backStep: 4,
        trapId: 'noun-past-coda-swap',
        prompt: '在正式面试中介绍“以前是公司职员 / 以前是医生”，哪一组正式体过去时完全准确？',
        audio: null,
        choices: [
          choice('회사원이었습니다. / 의사였습니다.', true, '正式又标准！有收音配 이었습니다，无收音配 였습니다。', 4),
          choice('회사원였습니다. / 의사였습니다.', false, '회사원 末格有收音 ㄴ，不能直接贴 였습니다。请补上 이 写作 회사원이었습니다.。回看第 4 步。', 4),
          choice('회사원이었습니다. / 의사이었습니다.', false, '의사 末格无收音，正式体过去时通常缩约写作 였습니다 更地道自然。请改用 의사였습니다.。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 1,
        trapId: 'noun-past-coda-swap',
        prompt: '关于时间词「작년（去年）」的读音与判断句搭配，哪一项说法准确？',
        audio: null,
        choices: [
          choice('ㄱ 遇 ㄴ 鼻音化读作 [장년]，搭配学生过去时写作 작년에 학생이었어요.', true, '语音与语法双精准！작년 读 [장년]，闭音节名词配 이었어요.。', 1),
          choice('작년 照字面读作 [작년]，不发生鼻音化', false, '收音 ㄱ 遇上鼻音 ㄴ 必须发生鼻音化变成 ㅇ。작년 应读作 [장년]。回看第 1 步。', 1),
          choice('작년 后不能加 에，必须写成 작년 학생이였어요.', false, '작년에 非常自然，而且学生过去时不能写成 이였어요。请改成 작년에 학생이었어요.。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'noun-past-coda-swap',
      prompt: '独立造句：写出“去年是公司职员。”（去年 + 时间助词 + 公司职员 + 过去判断词日常礼貌体，加半角句号）',
      accepted: ['작년에 회사원이었어요.'],
      acceptableNotes: '“去年”贴时间助词，“公司职员”有收音 ㄴ，紧贴闭音节过去判断词（绝不写 였）。',
      hint: '“公司职员”末格有收音 ㄴ，选有收音专用的过去判断词，注意不是 이였어요！',
      modelWhy: '年度时间词贴 에，闭音节名词紧贴 이었어요.。',
      rubric: ['闭音节过去判断词拼写准确不写 였。', '空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'yeo-vs-ye-past-trap',
        prompt: '延时回忆：写出“朋友以前是厨师。”（朋友 + 话题助词 + 厨师 + 无收音过去判断词，加半角句号）',
        accepted: ['친구는 요리사였어요.'],
        acceptableNotes: '“朋友”贴话题助词，“厨师”末格无收音紧贴开音节过去判断词 였어요.（绝不写 예었어요）。',
        hint: '“厨师（요리사）”末格无收音！牢记无收音名词过去时必须用 였，绝不写 예！',
        modelWhy: '话题助词领起，无收音名词紧贴 였어요.。',
        rubric: ['无收音过去判断词 였어요. 拼写准确。', '话题助词、空格与句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'yeo-vs-ye-past-trap',
        prompt: '间隔复测：写出“我以前不是记者。”（谦称我 + 话题助词 + 记者 + 主格助词 + 否定过去时）',
        accepted: ['저는 기자가 아니었어요.'],
        acceptableNotes: '“记者”无收音贴开音节主格，空一格接否定过去时（绝不写 아니였어요）。',
        hint: '否定判断词前记得给“记者”贴开音节主格，过去时用 었 不用 였！',
        modelWhy: '谦称话题领起，无收音名词贴 가 配 아니었어요.。',
        rubric: ['主格助词与 아니었어요. 拼写无误。', '两处空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'noun-past-coda-swap',
        prompt: '远期保持：写出“昨天是星期六。”（昨天 + 话题助词 + 星期六 + 过去判断词日常礼貌体）',
        accepted: ['어제는 토요일이었어요.'],
        acceptableNotes: '“昨天”贴话题助词，“星期六”末格有收音 ㄹ，紧贴闭音节过去判断词。',
        hint: '“星期六”末格有收音 ㄹ，紧贴闭音节过去判断词！',
        modelWhy: '时间话题领起，闭音节星期词紧贴 이었어요.。',
        rubric: ['星期六与闭音节过去判断词拼写准确。', '空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'noun-past-coda-swap',
        prompt: '错后变式：用正式体过去时写出“（以前）是护士。”（护士 + 正式体无收音过去判断词）',
        accepted: ['간호사였습니다.'],
        acceptableNotes: '“护士”末格无收音，紧贴正式体无收音过去判断词并加半角句号。',
        hint: '“护士”末格无收音，直接紧贴无收音正式体过去判断词！',
        modelWhy: '无收音职业名词紧贴正式体无收音过去判断词。',
        rubric: ['正式体无收音过去判断词拼写无误。', '半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'yeo-vs-ye-past-trap',
        prompt: '错后变式：写出“（以前）不是歌手。”（歌手 + 主格助词 + 否定过去判断词）',
        accepted: ['가수가 아니었어요.'],
        acceptableNotes: '“歌手”无收音贴开音节主格，空一格接否定过去时 아니었어요.。',
        hint: '“歌手”无收音贴开音节主格，空一格接否定过去时（用 었 不用 였）。',
        modelWhy: '无收音名词贴 가，空一格接 아니었어요.。',
        rubric: ['主格与 아니었어요. 拼写准确。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：이었어요 / 였어요 / 아니었어요 拼写辨析', '阅读：履历与过去身份信息提取']
    }
  },

  // Lesson 165: l1-progressive-go-itta — 正在进行 -고 있다 与穿戴状态陷阱
  {
    lessonNo: 165,
    lessonId: 'l1-progressive-go-itta',
    stage: 'topik1-1',
    unitId: 'u1-09',
    edition: 1,
    title: '正在进行 -고 있다 与“正穿着/戴着”状态',
    focus: '动词词干 + -고 있어요（过去进行 -고 있었어요）、禁用于形容词，以及全网高频穿戴动词（입다/신다/쓰다）状态陷阱',
    goal: '生动描述此刻正在进行的动作与人物外貌穿着，并彻底避开把 -고 있어요 误套给形容词或漏空格的常见失误。',
    prerequisites: ['l1-itta-eopta-exist', 'l1-past-verb-adj'],
    register: ['해요체'],
    vocabNew: [
      { ko: '안경', pos: '名词', zh: '眼镜', role: 'productive', hanja: '眼鏡', reading: null, ruleRef: null },
      { ko: '모자', pos: '名词', zh: '帽子', role: 'productive', hanja: '帽子', reading: null, ruleRef: null },
      { ko: '구두', pos: '名词', zh: '皮鞋', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 's10-onset-bd' },
      { ko: '신다', pos: '动词', zh: '穿（鞋、袜）', role: 'productive', hanja: null, reading: '[신따]', ruleRef: '标准发音法第 24 条（谓词 ㄴ+ㄷ 紧音化）' },
      { ko: '입다', pos: '动词', zh: '穿（衣服、裤子、裙子）', role: 'productive', hanja: null, reading: '[입따]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '옷', pos: '名词', zh: '衣服', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '듣다', pos: '动词', zh: '听（遇辅音 -고 不变：듣고！）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '쓰다', pos: '动词', zh: '戴（帽子、眼镜）；写；打伞', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-haeyo-eu-drop' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '万能省心进行态：动词词干直连 -고 ␣ 있어요（零变形、全规则！）',
        display: '지금 밥을 먹고 있어요.',
        gloss: '现在正在吃饭。',
        body: '想说“此刻正在做某事”，韩语的做法简单到让人开心：任何动词去掉 다，直接贴上 -고，再空一格接 있어요.（过去进行接 있었어요.）！因为 -고 是辅音 ㄱ 开头，所以既没有元音和谐，也没有缩约，连 ㅡ/ㄹ/ㅂ/ㄷ 不规则也统统不触发！먹다 → 먹고 있어요.（正在吃）、가다 → 가고 있어요.（正在去）、기다리다 → 기다리고 있어요.（正在等）！',
        diagram: [
          'matrix',
          '-고 있다 的两大核心含义与绝对禁区',
          ['用法类型', '句式与特点', '地道示范'],
          ['1. 动作正在进行', '动词词干 + -고 ␣ 있어요', '지금 밥을 먹고 있어요.（正在吃饭）'],
          ['2. 穿戴持续状态（高频！）', '穿戴动词 + -고 ␣ 있어요', '안경을 쓰고 있어요.（戴着眼镜）'],
          ['3. 过去进行态', '动词词干 + -고 ␣ 있었어요', '어제 책을 읽고 있었어요.（当时正在看书）'],
          ['绝对禁区！', '形容词不可用 -고 있어요！', '크고 있어요 / 예쁘고 있어요（全错！）']
        ],
        audio: demoAudio('지금 밥을 먹고 있어요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '辅音 -고 的超级福利：连 듣다（听）都稳稳保留词干写作 듣고 있어요.！',
        display: '음악을 듣고 있어요.',
        gloss: '正在听音乐。',
        body: '今天提前认识超高频动词 듣다（听）：以后到第 191 课我们会学它在元音前是不规则词，但因为今天的 -고 是辅音开头，所以 듣다 原封不动保留词干，直接写成 음악을 듣고 있어요.（正在听音乐）！注意 -고 和 있어요 之间按规范空一格！',
        diagram: null,
        audio: demoAudio('음악을 듣고 있어요.')
      },
      {
        stepNo: 3,
        kind: 'boundary',
        title: '全网最高频 FAQ 穿戴陷阱：안경을 쓰고 있어요. = “戴着眼镜”（状态！）',
        display: '안경을 쓰고 있어요.',
        gloss: '（正）戴着眼镜。',
        body: '中文里“正在戴眼镜（动作）”和“戴着眼镜（状态）”说得不一样，初学者因此常把 안경을 쓰고 있어요. 误理解成“正用手往鼻梁上架眼镜”！其实在韩语里，穿戴类动词——입다（穿衣）、신다（穿鞋袜）、쓰다（戴帽/戴眼镜）——加上 -고 있어요. 时，最常用来描述“已经穿在身上、戴在脸上保持着的状态”！所以看图描述某人外貌“戴着眼镜、穿着皮鞋”，全用 -고 있어요.！',
        diagram: [
          'parts',
          '韩语“穿/戴”动词精准分工（别都用 입다！）',
          ['衣服 / 裤子 / 外套', '입다', '옷을 입고 있어요.（穿着衣服）'],
          ['鞋 / 袜子', '신다', '구두를 신고 나가요.（穿着皮鞋出门）'],
          ['帽子 / 眼镜 / 口罩', '쓰다', '안경을 쓰고 있어요.（戴着眼镜）']
        ],
        audio: demoAudio('안경을 쓰고 있어요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '接电话汇报状态 & 形容词禁区：친구를 기다리고 있어요.',
        display: '친구를 기다리고 있어요.',
        gloss: '正在等朋友。',
        body: '接电话说“我正等朋友呢”“我正往那边去呢”，用 -고 있어요. 超级自然：친구를 기다리고 있어요.（正在等朋友）。最后划死红线：-고 있어요 只配动作动词，绝对不能配形容词——千万别受“越来越大/正漂亮着”影响造出 크고 있어요 或 예쁘고 있어요！',
        diagram: null,
        audio: demoAudio('친구를 기다리고 있어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 -고 있어요 既能表示“正在戴”，又能表示“戴着”？怎么分？',
          body: '靠语境一秒分清！如果照片里一个戴眼镜的老师正站着讲课，안경을 쓰고 있어요. 自然就是“戴着眼镜”的外貌状态；如果有人正对着镜子试戴眼镜，则是“正在戴”。考试里看图找人物题（TOPIK 1 级必考！），95% 都是考“穿着/戴着”的状态！',
          backStep: 3
        }
      ],
      traps: [
        {
          id: 'adj-progressive-trap',
          title: '给形容词误加 -고 있어요（如 크고 있어요 / 예쁘고 있어요）',
          body: '-고 있다 仅适用于动作动词，绝不能直接接在形容词词干后表示状态。',
          counterExample: '가방이 크고 있어요.（错！）→ 가방이 커요.（对）。',
          backStep: 1
        },
        {
          id: 'go-itta-space-wear',
          title: '漏掉 -고 与 있어요 之间的空格，或用 입다 去穿鞋/戴眼镜',
          body: '按正字法原则在 -고 和 있어요 之间空一格；穿衣用 입다、穿鞋用 신다、戴帽戴眼镜用 쓰다，三者不可混用。',
          counterExample: '안경을 입고 있어요.（错用穿衣动词！）→ 안경을 쓰고 있어요.（戴着眼镜）。',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '“쓰다”之前学过是“写（文章）”，今天怎么又变成了“戴（帽子/眼镜）”？',
        a: '쓰다 是韩语著名的多义超人词！看前面的宾语瞬间分清：글/편지를 쓰다（写字/写信）、모자/안경을 쓰다（戴帽子/戴眼镜）、돈/시간을 쓰다（花钱/花时间），甚至作形容词还是“苦（药苦）”！配对记忆一点不乱！'
      },
      {
        q: '“正在做饭/正在学习”用 N하다 动词怎么变 -고 있어요？',
        a: '直接把 하다 变成 하고 있어요 就行：요리하고 있어요.（或 요리를 하고 있어요.）、공부하고 있어요.！因为不是短否定 안/못，所以可连写也可加宾格拆写，两种都完全地道！'
      }
    ],
    l1Trap: '中文“穿衣服、穿鞋”都用“穿”，初学者极易说出 구두를 입고 있어요；记住韩语按身体部位细分动词：穿衣 입다、穿鞋 신다、戴帽戴镜 쓰다，且“正穿着/戴着”一律用 -고 있어요！',
    compareJa: {
      text: '日语「〜ている」和韩语 -고 있다 惊人地相似：既表正在进行（「ご飯を食べている」），配穿戴动词也表穿着/戴着的状态（「眼鏡をかけている」= 안경을 쓰고 있어요.），且同样细分「着る/履く/かぶる/かける」！',
      examples: [
        ['今ご飯を食べています。', '지금 밥을 먹고 있어요.'],
        ['眼鏡をかけています。', '안경을 쓰고 있어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 3,
        trapId: 'go-itta-space-wear',
        prompt: '看图描述一位同学的外貌：“戴着眼镜，穿着衣服”。哪一组动词搭配完全正确？',
        audio: null,
        choices: [
          choice('안경을 쓰고 있어요. / 옷을 입고 있어요.', true, '穿戴动词满分！眼镜用 쓰다、衣服用 입다，并准确用 -고 있어요. 表达穿着状态。', 3),
          choice('안경을 입고 있어요. / 옷을 쓰고 있어요.', false, '你把穿衣动词 입다 和戴眼镜动词 쓰다 用反了。眼镜换 쓰다，衣服换 입다。回看第 3 步。', 3),
          choice('안경을 쓰고있어요. / 옷을 입고있어요.', false, '动词选对了，但漏掉了 -고 和 있어요 之间的规范空格。请在 -고 后面各留一格空格。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 1,
        trapId: 'adj-progressive-trap',
        prompt: '下面哪一句话违反了 -고 있어요 的词性禁区？',
        audio: null,
        choices: [
          choice('가방이 크고 있어요.（给形容词加 -고 있어요）', true, '一眼识破！크다 是形容词，绝对不能直接套用动作进行态 -고 있어요。', 1),
          choice('음악을 듣고 있어요.', false, '这句话完全正确！듣다 是动词，遇辅音 -고 原封不动保留词干。请另找病句。回看第 2 步。', 2),
          choice('친구를 기다리고 있어요.', false, '这句话完全正确！기다리다 是动作动词，接 -고 있어요. 表示正在等朋友。请另找病句。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 3,
        trapId: 'go-itta-space-wear',
        prompt: '在 TOPIK 1 级看图选人题里听到「안경을 쓰고 있어요.」，你应该锁定哪位人物？',
        audio: null,
        choices: [
          choice('脸上正戴着眼镜的人', true, '秒懂图意！穿戴动词配 -고 있어요. 在人物描写里表示“戴着眼镜”的状态。', 3),
          choice('正在本子上写“眼镜”两个字的人', false, '안경을 쓰다 配眼镜时意思是“戴眼镜”，不是“写眼镜”。结合宾语锁定戴着眼镜的人。回看第 3 步。', 3),
          choice('手里拿着眼镜但没戴在脸上的人', false, '쓰고 있어요 表示眼镜已经戴在脸上的持续状态。锁定戴着眼镜的人物。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'go-itta-space-wear',
      prompt: '独立造句：写出“正在喝咖啡。”（咖啡 + 宾语助词 + 喝 + 正在进行态日常礼貌体，加半角句号）',
      accepted: ['커피를 마시고 있어요.'],
      acceptableNotes: '“咖啡”贴开音节宾格，“喝”去 다 直连 -고，空一格接存在词礼貌体。',
      hint: '动词去 다 直连 -고（不缩约！），记得在 -고 后面空一格再接 있어요.。',
      modelWhy: '开音节宾语贴宾格，动词词干直连 -고 空格接 있어요.。',
      rubric: ['动词词干直连 -고 且空格规范。', '宾格与半角句号无误。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'go-itta-space-wear',
        prompt: '延时回忆：写出“正在学韩语。”（韩语 + 宾语助词 + 学习 + 正在进行态）',
        accepted: ['한국어를 공부하고 있어요.'],
        acceptableNotes: '“韩语”贴开音节宾格，“学习”去 다 直连 -고，空一格接 있어요.。',
        hint: '하다 动词变进行态直接把 다 换成 고，再空一格接 있어요.！',
        modelWhy: '开音节宾语配 하다 动词进行态，-고 后规范空格。',
        rubric: ['공부하고 있어요. 拼写与空格准确。', '宾格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'go-itta-space-wear',
        prompt: '间隔复测：描述人物外貌——“（正）戴着帽子。”（帽子 + 宾语助词 + 戴的进行态）',
        accepted: ['모자를 쓰고 있어요.'],
        acceptableNotes: '“帽子”无收音贴开音节宾格，戴帽专用动词去 다 直连 -고（不脱 ㅡ！），空一格接 있어요.。',
        hint: '戴帽子和戴眼镜共用同一个动词！遇辅音 -고 不发生 ㅡ 脱落。',
        modelWhy: '开音节宾语配穿戴动词 쓰다 与 -고 있어요. 表达戴着状态。',
        rubric: ['穿戴动词选用与不脱 ㅡ 正确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'go-itta-space-wear',
        prompt: '远期保持：写出“正在看书。”（书 + 宾语助词 + 读的进行态）',
        accepted: ['책을 읽고 있어요.'],
        acceptableNotes: '“书”有收音贴闭音节宾格，“读”保留双收音 ㄺ 直连 -고，空一格接 있어요.。',
        hint: '“读”保留双收音 ㄺ 直接接 -고，空一格接 있어요.。',
        modelWhy: '闭音节宾语贴宾格，双收音动词直连进行态。',
        rubric: ['双收音 ㄺ 与空格均准确。', '宾格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'go-itta-space-wear',
        prompt: '错后变式：用 N + 宾格 + 하고 있어요 写出“正在打电话。”（电话 + 宾语助词 + 做 + 进行态）',
        accepted: ['전화를 하고 있어요.'],
        acceptableNotes: '“电话”无收音贴开音节宾格，空一格接 하고 ␣ 있어요.。',
        hint: '本题拆写为「电话 + 宾格 + 空格 + 하고 + 空格 + 있어요.」！',
        modelWhy: '开音节名词加宾格配 하다 动词进行态。',
        rubric: ['宾格与进行态空格全部规范。', '半角句号无误。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'go-itta-space-wear',
        prompt: '错后变式：描述人物穿着——“（正）穿着皮鞋。”（皮鞋 + 宾语助词 + 穿鞋动词进行态）',
        accepted: ['구두를 신고 있어요.'],
        acceptableNotes: '“皮鞋”无收音贴开音节宾格，鞋袜专用动词去 다 直连 -고，空一格接 있어요.。',
        hint: '千万别用穿衣动词 입다！选鞋袜专用动词接 -고 ␣ 있어요.。',
        modelWhy: '鞋袜专用动词 신다 配 -고 있어요. 准确表达穿着状态。',
        rubric: ['准确选用鞋袜专用动词 신다。', '宾格、空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['听力：看图听穿着外貌选人（쓰고/신고/입고 있다）', '语法：-고 있다 动词限定与空格规范']
    }
  },

  // Lesson 166: l1-scene-daily-routine — 场景 5：日常作息、频率副词与工作日/周末对比
  {
    lessonNo: 166,
    lessonId: 'l1-scene-daily-routine',
    stage: 'topik1-1',
    unitId: 'u1-09',
    edition: 1,
    title: '场景 5：日常作息、频率副词与工作日/周末对比',
    focus: '高频作息动词（일어나다/세수하다/점심/자다）与五大频率副词梯度（항상/보통/자주/가끔/거의 안），结合时刻谈一天安排',
    goal: '用准确的时间词、频率副词与对比句流畅描述自己的工作日作息和周末习惯，牢记 거의 안 必须搭配否定。',
    prerequisites: ['l1-neg-frequency', 'l1-telling-time', 'l1-past-verb-adj', 'l1-progressive-go-itta'],
    register: ['해요체'],
    vocabNew: [
      { ko: '일어나다', pos: '动词', zh: '起床（连读 [이러나다]）→ 礼貌体 일어나요', role: 'productive', hanja: null, reading: '[이러나다]', ruleRef: '标准发音法第 13 条（连读）' },
      { ko: '세수하다', pos: '动词', zh: '洗脸', role: 'productive', hanja: '洗手하다', reading: null, ruleRef: null },
      { ko: '점심', pos: '名词', zh: '午饭、中午', role: 'productive', hanja: '點心', reading: '[점심]', ruleRef: '标准发音法第 13 条常规音' },
      { ko: '항상', pos: '副词', zh: '总是、一直（100% 频率）', role: 'productive', hanja: '恒常', reading: '[항상]', ruleRef: '标准发音法常规音' },
      { ko: '자주', pos: '副词', zh: '经常、常常（70–80% 频率）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '가끔', pos: '副词', zh: '偶尔、有时（30% 频率）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '거의', pos: '副词', zh: '几乎（配否定 거의 안 表“几乎不”）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '밤', pos: '名词', zh: '夜晚、夜里', role: 'productive', hanja: null, reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '开启一天作息：时刻点 + 일어나다（起床 → 일어나요.）',
        display: '아침 일곱 시에 일어나요.',
        gloss: '早上 7 点起床。',
        body: '描述日常规律作息时，韩语使用现在时 해요체，把具体时刻放在前面、末尾贴 에：아침 일곱 시에 일어나요.（早上 7 点起床）。注意 일어나다（起床）末格 나 无收音且元音是 ㅏ，遇 -아요 合体缩约变成 일어나요.（绝不写 일어나아요！）！紧接着洗脸是 세수해요.、吃早饭是 아침을 먹어요.、吃午饭是 점심을 먹어요.、睡觉是 자요.！',
        diagram: [
          'matrix',
          '五大频率副词梯度速查（从 100% 到 5%）',
          ['频率副词', '频率梯度', '地道作息示范'],
          ['항상（总是）', '约 100%（每天坚持）', '항상 일찍 일어나요.（总是早起）'],
          ['보통（通常）', '约 80%（一般规律）', '보통 지하철로 출근해요.（通常坐地铁上班）'],
          ['자주（经常）', '约 60–70%（高频）', '주말에 자주 산책해요.（周末经常散步）'],
          ['가끔（偶尔） / 거의 안（几乎不）', '约 25% / 约 5%（必配否定！）', '밤에는 거의 안 먹어요.（夜里几乎不吃东西）']
        ],
        audio: demoAudio('아침 일곱 시에 일어나요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '描述平日规律通勤：보통 지하철로 출근해요.（通常坐地铁上班）',
        display: '보통 지하철로 출근해요.',
        gloss: '通常坐地铁上班。',
        body: '聊工作日规律，开头放一个 보통（通常、一般）瞬间有生活气息：보통 지하철로 출근해요.（通常坐地铁上班）、보통 여섯 시에 퇴근해요.（通常六点下班）。频率副词放在时间/方式之前或动词之前都很自然，前后各自空一格！',
        diagram: null,
        audio: demoAudio('보통 지하철로 출근해요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '描述周末习惯：주말에 자주 산책해요.（周末经常散步）',
        display: '주말에 자주 산책해요.',
        gloss: '周末经常散步。',
        body: '用 자주（经常）和 가끔（偶尔）把你的周末画面立体起来：주말에 자주 산책해요.（周末经常散步）、주말에 가끔 요리를 해요.（周末偶尔做饭）。如果对比工作日和周末，还可以把第 132 课的话题助词 은/는 贴到时间后面：평일에는 바빠요. 주말에는 쉬어요.（工作日很忙，周末呢就休息）！',
        diagram: null,
        audio: demoAudio('주말에 자주 산책해요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '必考否定搭配：거의 안（几乎不）——绝不能漏掉 안！',
        display: '밤에는 거의 안 먹어요.',
        gloss: '夜里几乎不吃东西。',
        body: '就像第 147 课的 별로 안，想要表达“几乎不……（5% 以下的极低频率）”，必须把 거의（几乎）和否定副词 안（或 -지 않아요 / 없어요）成对用在一起：밤에는 거의 안 먹어요.（夜里几乎不吃东西）。千万不要漏掉 안 写成 밤에는 거의 먹어요——那样意思会瞬间反过来变成“夜里差不多都吃”！',
        diagram: null,
        audio: demoAudio('밤에는 거의 안 먹어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '汉字词“점심（點心）”在韩语里为什么是“午饭”而不是“点心/零食”？',
          body: '这是一个超有趣的汉字词伪友！中文“点心”是小零食，但在现代韩语里 점심 99% 指正餐“午饭、中午”（점심을 먹어요 吃午饭），而零食小吃叫 간식（间食）！以后看到韩国同学说 점심 먹었어요? 就是在亲切问候你“吃午饭了吗？”！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'geoui-missing-neg',
          title: '想说“几乎不喝咖啡”却漏掉 안，写成 커피를 거의 마셔요.',
          body: '거의 本身意思是“几乎、差不多”（偏肯定），只有配上否定（거의 안 / 거의 없어요）才表示“几乎不 / 几乎没有”！',
          counterExample: '밤에는 거의 먹어요.（意思变成“夜里几乎都吃”！）→ 밤에는 거의 안 먹어요.（夜里几乎不吃）。',
          backStep: 4
        },
        {
          id: 'ireonada-conj-trap',
          title: '把 일어나다（起床）错写成 일어나아요，或把频率副词梯度弄反',
          body: '일어나다 末格是无收音 ㅏ，遇 -아요 合体缩约成 일어나요.；频率从高到低顺序为 항상 > 보통 > 자주 > 가끔 > 거의 안。',
          counterExample: '일곱 시에 일어나아요.（错）→ 일곱 시에 일어나요.（对）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '为什么“밤에는（夜里呢）”在 에 后面又叠了个 는？',
        a: '第 136 课的叠加魔法又出场啦！밤에 是“在夜里”，叠上对比话题 는 变成 밤에는，立刻带出“白天倒是吃，但至于夜里呢几乎不吃”的自然对比感！'
      },
      {
        q: '“아침 / 점심 / 저녁”是不是既指时段，又指早中晚三顿饭？',
        a: '没错！超划算的一词两用：아침에 일어나요.（早上起床）/ 아침을 먹어요.（吃早饭）；점심에 만나요.（中午见）/ 점심을 먹어요.（吃午饭）；저녁에 쉬어요.（晚上休息）/ 저녁을 먹어요.（吃晚饭）！'
      }
    ],
    l1Trap: '两大高频中文负迁移：① 看见 점심（點心）误以为是甜点零食，其实指午饭；② 想说“几乎不”忘了补 안，写出 거의 마셔요 导致意思完全反掉！',
    compareJa: {
      text: '日语频率副词「いつも（항상）/ たいてい（보통）/ よく（자주）/ 時々（가끔）/ ほとんど〜ない（거의 안）」与韩语五档梯度 100% 精准对应，同样“ほとんど〜ない”绝不能漏掉句尾否定！',
      examples: [
        ['朝七時に起きます。', '아침 일곱 시에 일어나요.'],
        ['夜はほとんど食べません。', '밤에는 거의 안 먹어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 4,
        trapId: 'geoui-missing-neg',
        prompt: '你想告诉韩国朋友自己“夜里几乎不吃东西”，下面哪一句意思完全正确？',
        audio: null,
        choices: [
          choice('밤에는 거의 안 먹어요.', true, '精准到位！거의 搭配否定副词 안 才准确表达“几乎不”。', 4),
          choice('밤에는 거의 먹어요.', false, '漏掉了否定副词 안，意思反而变成了“夜里几乎都吃”。在 먹어요 前面补上 안。回看第 4 步。', 4),
          choice('밤에는 항상 안 먹어요.', false, '항상 是 100% 的“总是”，语气太绝对，不符合“几乎不（约 5%）”的梯度。改用 거의 안。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'read',
        backStep: 1,
        trapId: 'ireonada-conj-trap',
        prompt: '下面哪一组频率副词是严格按“频率从高到低”排列的？',
        audio: null,
        choices: [
          choice('항상（总是）→ 보통（通常）→ 자주（经常）→ 가끔（偶尔）→ 거의 안（几乎不）', true, '五档梯度烂熟于心！从 100% 到 5% 一级级清清楚楚。', 1),
          choice('항상 → 가끔 → 자주 → 보통 → 거의 안', false, '中间几档顺序乱了：가끔（偶尔）频率明显低于 보통（通常）和 자주（经常）。重新核对梯度表。回看第 1 步。', 1),
          choice('보통 → 항상 → 자주 → 거의 안 → 가끔', false, '항상（总是 100%）高于 보통（通常），而 거의 안（几乎不）低于 가끔（偶尔）。核对第 1 步图表。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 1,
        trapId: 'ireonada-conj-trap',
        prompt: '下面哪一句表达“早上 7 点起床”且变形规范？',
        audio: null,
        choices: [
          choice('아침 일곱 시에 일어나요.', true, '完美！7 点用固有词 일곱 시，시간助词贴末尾，일어나다 缩约成 일어나요.。', 1),
          choice('아침 일곱 시에 일어나아요.', false, '일어나다 末格 나 已经是无收音 ㅏ，不能重复再加 아。把句尾合体缩约成 일어나요.。回看第 1 步。', 1),
          choice('아침 칠 시에 일어나요.', false, '钟表点数必须用固有词，不能用汉字词 칠。把 칠 改回固有词 일곱。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'ireonada-conj-trap',
      prompt: '独立造句：用纯韩文写出“总是 6 点起床。”（总是 + 6 点固有词 + 时间助词 + 起床礼貌体，加半角句号）',
      accepted: ['항상 여섯 시에 일어나요.'],
      acceptableNotes: '100% 频率副词领起，6 点用固有词贴时间助词，“起床”发生 ㅏ 合体缩约。',
      hint: '“总是”放最前面，6 点用固有词，注意“起床”末格 ㅏ 直接合体缩约！',
      modelWhy: '频率副词领起，固有词时刻贴时间助词，일어나다 规范缩约。',
      rubric: ['频率副词与固有词 6 点拼写准确。', '动词缩约、全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'ireonada-conj-trap',
        prompt: '延时回忆：用纯韩文写出“通常 12 点吃午饭。”（通常 + 12 点缩约 + 时间助词 + 午饭 + 宾语助词 + 吃）',
        accepted: ['보통 열두 시에 점심을 먹어요.'],
        acceptableNotes: '12 点缩约成 열두 시 贴时间助词，“午饭”有收音贴闭音节宾格，接“吃”礼貌体。',
        hint: '注意 12 点要把 둘 缩成 두，“午饭”是汉字词 점심（有收音 ㅁ）！',
        modelWhy: '频率副词领起，缩约时刻贴时间助词，闭音节宾语配规则动词。',
        rubric: ['12 点缩约与 점심 拼写准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'ireonada-conj-trap',
        prompt: '间隔复测：写出“偶尔在公园运动。”（偶尔 + 公园 + 动作场所助词 + 运动）',
        accepted: ['가끔 공원에서 운동해요.'],
        acceptableNotes: '频率副词“偶尔”领起，公园后贴动作场所助词，接运动 하다 动词礼貌体。',
        hint: '选用表示“偶尔（30%）”的频率副词，在公园运动是动作场所用 에서。',
        modelWhy: '频率副词领起，动作场所助词配 하다 动词礼貌体。',
        rubric: ['가끔 与动作场所助词准确。', '空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'ireonada-conj-trap',
        prompt: '远期保持：写出“周末经常看电影。”（周末 + 时间助词 + 经常 + 电影 + 宾语助词 + 看）',
        accepted: ['주말에 자주 영화를 봐요.'],
        acceptableNotes: '周末贴时间助词，接频率副词“经常”，“电影”贴开音节宾格，“看”发生 ㅗ 缩约。',
        hint: '依次组装「周末 + 时间助词 + 经常 + 电影 + 宾格 + 看（缩约）」。',
        modelWhy: '时间词、频率副词、宾格与 ㅗ 缩约动词自然串联。',
        rubric: ['자주 拼写与 ㅗ 缩约准确。', '全部空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'geoui-missing-neg',
        prompt: '错后变式：写出“几乎不喝咖啡。”（咖啡 + 宾语助词 + 几乎 + 短否定 + 喝，注意别漏否定！）',
        accepted: ['커피를 거의 안 마셔요.'],
        acceptableNotes: '“咖啡”贴开音节宾格，거의 后必须补齐短否定副词 안，“喝”发生 ㅣ 缩约。',
        hint: '千万别漏掉短否定副词！거의 + 안 配“喝”的缩约礼貌体。',
        modelWhy: '开音节宾语配 거의 안 否定呼应与 ㅣ 缩约动词。',
        rubric: ['거의 与 안 呼应完整。', '动词缩约、全部空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'ireonada-conj-trap',
        prompt: '错后变式：用纯韩文写出“11 点睡觉。”（11 点缩约 + 时间助词 + 睡觉礼貌体）',
        accepted: ['열한 시에 자요.'],
        acceptableNotes: '11 点缩约成 열한 시 贴时间助词，“睡觉（자다）”ㅏ 缩约成 자요.。',
        hint: '11 点末位 1 要缩成 한，再贴时间助词接“睡觉”的礼貌体！',
        modelWhy: '固有缩约时刻贴时间助词，配 ㅏ 缩约动词礼貌体。',
        rubric: ['11 点缩约准确，不误写 열하나。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['阅读：日常作息表与频率习惯细节题', '语法：거의 안 否定呼应与时刻表达']
    }
  },

  // Lesson 167: l1-diary-past-practice — 写一篇自己的周末日记（时间顺序 + 过去时串联）
  {
    lessonNo: 167,
    lessonId: 'l1-diary-past-practice',
    stage: 'topik1-1',
    unitId: 'u1-09',
    edition: 1,
    title: '写一篇自己的周末日记：句间连接与过去时串联',
    focus: '用句首连接副词 그리고（然后/而且）、그래서（所以）、하지만/그런데（但是/不过）把单句过去时串成连贯日记段落',
    goal: '告别只会写孤立单句的初学者状态，能用过去时与三大句首连接副词连贯写出 5–6 句真实昨日或周末日记。',
    prerequisites: ['l1-dates-days', 'l1-past-ida-anida', 'l1-scene-daily-routine'],
    register: ['해요체'],
    vocabNew: [
      { ko: '그리고', pos: '副词', zh: '然后、而且（句首顺承/并列连接副词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '그래서', pos: '副词', zh: '所以、因此（句首因果连接副词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '하지만', pos: '副词', zh: '但是、可是（句首明确转折副词）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '그런데', pos: '副词', zh: '不过、顺便一提（句首柔和转折/转换话题）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '조금', pos: '副词', zh: '一点儿、稍微', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '지난주말', pos: '名词', zh: '上周末', role: 'receptive', hanja: '지난週末', reading: null, ruleRef: null }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '日记开头（定时间 + 地点 + 第一件事）：지난주말에 시장에 갔어요.',
        display: '지난주말에 시장에 갔어요.',
        gloss: '上周末去了市场。',
        body: '写韩语日记完全不难，只要学会用“时间顺序 + 三大句首连接副词”把学过的单句穿成项链！第一句先交代时间和第一件去做的事：지난주말에 시장에 갔어요.（上周末去了市场）。注意整篇回忆昨日或周末的日记，从头到尾的动词和形容词都要保持过去时一致！',
        diagram: [
          'flow',
          '韩语周末日记“四步成篇”通用模板',
          ['1. 开篇定位', '어제 / 지난주말에 ~ 갔어요.', '交代何时去了哪里'],
          ['2. 顺承推进（그리고）', '그리고 같이 밥을 먹었어요.', '用 그리고 接着说下一件事'],
          ['3. 情绪因果（그래서）', '그래서 기분이 좋았어요.', '用 그래서 总结感受或结果'],
          ['4. 小转折收尾（하지만）', '하지만 저녁에는 바빴어요.', '用 하지만/그런데 补充一点波折']
        ],
        audio: demoAudio('지난주말에 시장에 갔어요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '句首连接词 1（顺承/接着）：그리고（然后、而且）',
        display: '그리고 같이 밥을 먹었어요.',
        gloss: '然后一起吃了饭。',
        body: '第一件事说完，接着说第二件事，在下一句开头放 그리고（然后、而且）空一格即可：그리고 같이 밥을 먹었어요.（然后一起吃了饭）。注意 그리고 是独立副词，永远站在新句子的最开头，后面空一格再写句子内容！',
        diagram: null,
        audio: demoAudio('그리고 같이 밥을 먹었어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '句首连接词 2（因果/所以）：그래서（所以、因此）',
        display: '그래서 기분이 좋았어요.',
        gloss: '所以心情很好。',
        body: '玩得开心、食物好吃、天气晴朗，引出后面的结果或心情，就在句首放 그래서（所以、因此）：그래서 기분이 좋았어요.（所以心情很好）、그래서 정말 즐거웠어요.。把前一句和这一句连起来读，是不是瞬间有了连贯段落的感觉？',
        diagram: null,
        audio: demoAudio('그래서 기분이 좋았어요.')
      },
      {
        stepNo: 4,
        kind: 'contrast',
        title: '句首连接词 3（转折/但是）：하지만（明确转折）vs 그런데（柔和转折/换话题）',
        display: '하지만 저녁에는 바빴어요.',
        gloss: '但是晚上很忙。',
        body: '如果想补充一个小遗憾或相反的情况，在句首放 하지만（但是，语气干脆明确）：하지만 저녁에는 바빴어요.（但是晚上很忙）。在日常口语聊天里，韩国人还超级喜欢用 그런데（不过、话说回来），语气比 하지만 更柔和，既能轻度转折也能顺势换个话题！',
        diagram: null,
        audio: demoAudio('하지만 저녁에는 바빴어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '今天的句首连接副词（그리고/그래서/하지만）和单元 1.11 的连接词尾（-고/-아서/-지만）有什么关系？',
          body: '太敏锐的发现！其实 그리고 = 그리 + -고、그래서 = 그리 + -아서、하지만 = 하 + -지만！今天先用“句号断开 + 句首副词”轻松写出连贯段落，到单元 1.11（第 174–179 课）我们就会把它们合并成一个复合长句！两套武器相辅相成！',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'diary-tense-drift',
          title: '写过去日记时半途漂回现在时（如 어제 시장에 가요.）',
          body: '回忆昨天或上周末发生的事，从开头动作到结尾心情形容词都应统一使用过去时（-았/었/했어요）。',
          counterExample: '어제 산책했어요. 그래서 기분이 좋아요.（时态漂移）→ 그래서 기분이 좋았어요.（时态一致）。',
          backStep: 3
        },
        {
          id: 'connector-logic-swap',
          title: '混淆 그리고（然后）、그래서（所以）和 하지만（但是）的逻辑关系，或漏空格',
          body: '时间顺承用 그리고，前因后果用 그래서，前后反差用 하지만/그런데；三者均为句首独立副词，后面必须空一格。',
          counterExample: '그래서기분이 좋았어요.（漏空）→ 그래서 기분이 좋았어요.（规范）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '“조금（一点儿）”在口语里听起来经常像 좀，是一个词吗？',
        a: '完全正确！좀 就是 조금 的口语高频缩略形！写日记和书面句时用完整的 조금（날씨가 조금 나빴어요. 天气稍微有点差）最规范；点餐或求助时说 물 좀 주세요. 则超级自然！'
      },
      {
        q: '单元 1.9 学完了，下一个单元 1.10 解锁时间轴的哪一段？',
        a: '现在你已经掌握了“现在、进行、过去”！下一个单元 1.10（第 168–173 课）我们将把时间轴推向未来——学会谈论明天计划 -(으)ㄹ 거예요、客观能力 -(으)ㄹ 수 있다/없다、个人愿望 -고 싶다 / -고 싶어 하다、移动目的 -(으)러 가다 和周末邀约婉拒实战！'
      }
    ],
    l1Trap: '初学者写段落最常犯两个毛病：一是每句都是孤零零的短句不用连接副词，像列清单；二是写着写着把形容词漏回现在时！记住用 그리고/그래서/하지만 串珠，且全篇锁死过去时！',
    compareJa: {
      text: '日语的句首连接副词「そして（그리고）/ だから・それで（그래서）/ しかし・でも（하지만）/ ところで（그런데）」与韩语四词功能一一对应，写作段落结构感完全相通！',
      examples: [
        ['そして一緒にご飯を食べました。', '그리고 같이 밥을 먹었어요.'],
        ['だから気分がよかったです。', '그래서 기분이 좋았어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 3,
        trapId: 'connector-logic-swap',
        prompt: '前一句说「어제 날씨가 정말 좋았어요.（昨天天气真好）」，后一句想接“（　　）心情很好”，括号里填哪个连接副词？',
        audio: null,
        choices: [
          choice('그래서（所以）', true, '因果逻辑严丝合缝！好天气引出好心情，句首用 그래서 最贴切。', 3),
          choice('하지만（但是）', false, '前句“天气好”和后句“心情好”是顺向因果，并非相反转折。表达因果请改用 그래서。回看第 3 步。', 3),
          choice('그런데（不过）', false, '그런데 用于柔和转折或切换新话题，这里前后是直接因果关系。请选用表“所以”的 그래서。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'connector-logic-swap',
        prompt: '前一句说「낮에는 공원에서 놀았어요.（白天在公园玩了）」，后一句接“（　　）晚上很忙”，选哪一项最恰当？',
        audio: null,
        choices: [
          choice('하지만 저녁에는 바빴어요.', true, '转折清晰、时态统一！白天玩、晚上忙形成对比，句首用 하지만，且 바빴어요. 保持过去时。', 4),
          choice('그래서 저녁에는 바빴어요.', false, '白天在公园玩并不是晚上忙的直接原因，这里想表达前后反差转折。把句首换回 하지만。回看第 4 步。', 4),
          choice('하지만 저녁에는 바빠요.', false, '连接词选对了，但回忆昨天的日记半途漂回了现在时 바빠요。把句尾改回过去时 바빴어요.。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'spacing',
        backStep: 2,
        trapId: 'diary-tense-drift',
        prompt: '下面哪两句日记衔接既符合过去时统一原则，又遵守了连接副词空格规范？',
        audio: null,
        choices: [
          choice('지난주말에 시장에 갔어요. 그리고 같이 밥을 먹었어요.', true, '完美示范！全篇保持过去时，句首连接副词 그리고 后面规范空一格。', 2),
          choice('지난주말에 시장에 갔어요. 그리고같이 밥을 먹었어요.', false, '句首连接副词 그리고 是独立词，不能与后面的 같이 粘连在一起。在 그리고 后留一格空格。回看第 2 步。', 2),
          choice('지난주말에 시장에 가요. 그리고 같이 밥을 먹었어요.', false, '时间词是“上周末（지난주말）”，第一句却错用了现在时 가요。把第一句改回过去时 갔어요.。回看第 1 步。', 1)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'diary-tense-drift',
      prompt: '日记第 1 句（开篇定位）：写出“昨天在公园散步了。”（昨天 + 公园 + 动作场所助词 + 散步过去时，加半角句号）',
      accepted: ['어제 공원에서 산책했어요.'],
      acceptableNotes: '“昨天”不加时间助词，动作场所“公园”贴 에서，“散步”为 하다 动词变过去时。',
      hint: '“昨天”不加 에，动作场所用 에서，하다 动词过去时把 해요 换成 했어요.！',
      modelWhy: '时间词前置不加助词，动作场所助词配 하다 动词过去时。',
      rubric: ['어제 不误加 에，场所助词与过去时准确。', '全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'connector-logic-swap',
        prompt: '日记第 2 句（顺承推进）：写出“然后在咖啡馆喝了咖啡。”（然后 + 咖啡馆 + 场所助词 + 咖啡 + 宾格 + 喝过去时）',
        accepted: ['그리고 카페에서 커피를 마셨어요.'],
        acceptableNotes: '句首顺承副词后空一格，咖啡馆贴动作场所助词，咖啡贴开音节宾格，“喝”变缩约过去时。',
        hint: '用表“然后”的句首副词开头并空一格，“喝”注意 ㅣ 缩约过去时！',
        modelWhy: '顺承连接副词领起，动作场所助词配开音节宾格与缩约过去时。',
        rubric: ['顺承副词与空格规范。', '场所助词、宾格、缩约过去时与句号无误。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'diary-tense-drift',
        prompt: '日记第 3 句（情绪因果）：写出“所以真的很开心。”（所以 + 真的 + 开心过去时，注意 ㅡ 脱落！）',
        accepted: ['그래서 정말 기뻤어요.'],
        acceptableNotes: '因果连接副词领起，副词“真的”前后空一格，“开心（기쁘다）”先 ㅡ 脱落变阴性再加双收音过去时。',
        hint: '用表“所以”的副词开头，“开心（기쁘다）”先变 ㅡ 脱落礼貌体再切过去时！',
        modelWhy: '因果副词领起，程度副词修饰 ㅡ 脱落形容词过去时。',
        rubric: ['그래서 与 ㅡ 脱落过去时拼写准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'diary-tense-drift',
        prompt: '日记第 4 句（小转折）：写出“但是天气稍微有点差。”（但是 + 天气 + 主格 + 一点儿 + 差过去时，注意 ㅡ 脱落！）',
        accepted: ['하지만 날씨가 조금 나빴어요.'],
        acceptableNotes: '明确转折副词领起，“天气”贴开音节主格，副词“一点儿”前后空一格，“差（나쁘다）”ㅡ 脱落变阳性过去时。',
        hint: '用表“但是”的副词开头，“差（나쁘다）”前格元音是阳性 ㅏ，ㅡ 脱落变阳性过去时！',
        modelWhy: '转折副词领起，主语贴主格，程度副词修饰 ㅡ 脱落形容词过去时。',
        rubric: ['하지만 与 나빴어요. 拼写准确。', '全部空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'diary-tense-drift',
        prompt: '错后变式：写出“晚上在家休息了。”（晚上 + 时间助词 + 家 + 动作场所助词 + 休息过去时）',
        accepted: ['저녁에 집에서 쉬었어요.'],
        acceptableNotes: '时段“晚上”贴时间助词，“家”贴动作场所助词，“休息（쉬다）”保留 었 写 쉬었어요.。',
        hint: '“晚上”贴时间助词，“在家”贴动作场所助词，“休息”过去时绝不能省掉 었！',
        modelWhy: '时间助词与动作场所助词清晰分工，配规则阴性过去时。',
        rubric: ['时间助词、场所助词与 쉬었어요. 准确。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'diary-tense-drift',
        prompt: '错后变式：日记总结句——写出“周末真的很有趣。”（周末 + 主格助词 + 真的 + 有趣过去时）',
        accepted: ['주말이 정말 재미있었어요.'],
        acceptableNotes: '“周末”有收音贴闭音节主格，副词“真的”前后空一格，“有趣”变阴性过去时。',
        hint: '“周末”末格有收音 ㄹ，“有趣（재미있다）”切过去时牢记双收音 ㅆ어요.！',
        modelWhy: '闭音节主语贴主格，程度副词修饰形容词过去时。',
        rubric: ['主格助词与 재미있었어요. 拼写准确。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['阅读：句首连接副词（그리고/그래서/하지만）完形填空', '写作：连贯 5–6 句过去时日记叙述']
    }
  },

  // ===========================================================================
  // Unit 1.10 (Lessons 168–173): 将来计划、能力可能、愿望目的与实战场景 6
  // ===========================================================================

  // Lesson 168: l1-future-eul-geoyeyo — 将来计划 -(으)ㄹ 거예요
  {
    lessonNo: 168,
    lessonId: 'l1-future-eul-geoyeyo',
    stage: 'topik1-1',
    unitId: 'u1-10',
    edition: 1,
    title: '将来计划与推测：-(으)ㄹ 거예요',
    focus: '无收音与 ㄹ 收音直接接 -ㄹ 거예요（만들 거예요 绝不加 을！）、其他收音接 -을 거예요；거예요 正字铁律（禁 거에요/꺼예요）与计划 vs 推测',
    goal: '流畅说出明天和周末的计划打算，也能准确推测天气或他人动向，彻底根治 거에요、꺼예요 与 만들을 거예요 三大初学者头号拼写硬伤。',
    prerequisites: ['ref-p10-tensify-all5', 'l1-formal-question-l-drop', 'l1-past-verb-adj'],
    register: ['해요체', '하십시오체'],
    vocabNew: [
      { ko: '다음', pos: '名词', zh: '下一个、下次（如 다음 주 下周）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '계획', pos: '名词', zh: '计划、打算', role: 'productive', hanja: '計劃', reading: null, ruleRef: null },
      { ko: '아마', pos: '副词', zh: '大概、也许（常与推测 -(으)ㄹ 거예요 呼应）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '곧', pos: '副词', zh: '马上、很快', role: 'productive', hanja: null, reading: '[곧]', ruleRef: '标准发音法第 9 条（代表音 ㄷ）' },
      { ko: '나중에', pos: '副词', zh: '以后、待会儿', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '내일', pos: '名词', zh: '明天', role: 'receptive', hanja: '來日', reading: null, ruleRef: null, reviewOf: 'l1-topic-eun-neun' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '无收音词干：词干下塞进 ㄹ 收音，空一格接 거예요.（绝不写 거에요 / 꺼예요！）',
        display: '내일 학교에 갈 거예요.',
        gloss: '明天打算去学校。',
        body: '聊明天和下周末打算做什么，韩语最高频、最百搭的句尾就是 -(으)ㄹ 거예요（正式体 -(으)ㄹ 겁니다）！先看无收音动词（가다、보다、공부하다）：去掉 다，在末格下面塞进一个 ㄹ 收音，空一格接 거예요.：가다 → 갈 거예요.（要去）、공부하다 → 공부할 거예요.（要学习）！死守两条正字红线：① 거예요 源于 것 + 이에요，永远写 예（绝不能写成 거에요！）；② 受专题 R10 第 27 条紧音化规则影响，它虽读作 [갈 꺼예요]，落笔永远写松音 거，绝不能写成 꺼예요！',
        diagram: [
          'matrix',
          '-(으)ㄹ 거예요 接续三类与正字/语感全览',
          ['词干类别', '接续规则', '规范拼写与读音提示'],
          ['无收音词干', '词干下直接补 ㄹ ␣ 거예요.', '가다 → 갈 거예요. [갈 꺼예요]'],
          ['ㄹ 收音词干（特例！）', '原有 ㄹ 直接留用，绝不加 을！', '만들다 → 만들 거예요. / 살다 → 살 거예요.'],
          ['其他有收音词干', '词干 + 을 ␣ 거예요.', '먹다 → 먹을 거예요. / 읽다 → 읽을 거예요.'],
          ['正式体 / 推测用法', '-(으)ㄹ 겁니다 / 三称或形容词表推测', '내일 비가 올 거예요.（推测明天会下雨）']
        ],
        audio: demoAudio('내일 학교에 갈 거예요.')
      },
      {
        stepNo: 2,
        kind: 'morphology',
        title: 'ㄹ 收音词干超级福利：原有 ㄹ 直接顶岗，千万别多写 을！',
        display: '주말에 빵을 만들 거예요.',
        gloss: '周末打算做面包。',
        body: '还记得 (으)로 里 ㄹ 收音直接接 로 吗？这里一模一样！凡是词干本身已经自带 ㄹ 收音的动词（만들다 做、놀다 玩、살다 住、열다 开、팔다 卖），不用再画蛇添足加 을，直接保持词干原形空一格接 거예요. 就完事了：만들다 → 만들 거예요.（要做）、놀다 → 놀 거예요.（要玩）！千万别写成 만들을 거예요！',
        diagram: null,
        audio: demoAudio('주말에 빵을 만들 거예요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '其余有收音词干：加 을 空一格接 거예요.（먹을 거예요.）',
        display: '점심에 밥을 먹을 거예요.',
        gloss: '中午打算吃饭。',
        body: '除了 ㄹ 收音以外，凡是有收音的词干（먹다、읽다、받다、앉다、있다）统统先接 을，再空一格接 거예요.：먹다 → 먹을 거예요.（要吃）、읽다 → 읽을 거예요.（要读）。正式汇报场合把 거예요 换成 겁니다（갈 겁니다 / 먹을 겁니다），同样遵循紧音化读 [갈 껌니다]！',
        diagram: null,
        audio: demoAudio('점심에 밥을 먹을 거예요.')
      },
      {
        stepNo: 4,
        kind: 'contrast',
        title: '读懂两层含义：一/二人称多表“计划打算”，天气或第三人称表“推测”！',
        display: '내일 비가 올 거예요.',
        gloss: '明天大概会下雨（推测）。',
        body: '用 -(으)ㄹ 거예요 谈自己（我）或问对方（你）时，表示“计划、打算要做某事”（如 내일 학교에 갈 거예요. 我明天打算去学校）。但一旦主语变成天气、自然现象、第三人称，或者接在形容词后面，它就自然摇身一变表示“推测（大概会……）”：내일 비가 올 거예요.（明天大概会下雨）、아마 바쁠 거예요.（大概会很忙吧）！',
        diagram: null,
        audio: demoAudio('내일 비가 올 거예요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么 거 和 예요 连写，而前面 ㄹ 和 거 之间却必须空一格？',
          body: '因为 거 是依存名词 것（东西、事情）的口语缩略形，前面带冠形词形 -(으)ㄹ 修饰它，按《韩文正字法》依存名词必须与前词空一格（갈 ␣ 거예요）；而后面的 예요 是判断词，紧贴名词 거 不空格！下一课的 -(으)ㄹ ␣ 수 ␣ 있어요 也遵循完全相同的依存名词空格逻辑！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'geoyeyo-spell-trap',
          title: '受读音 [꺼예요] 或顺手影响，把 거예요 错写成 거에요 或 꺼예요，或漏空格',
          body: '规范正字永远是空一格后写 거예요.（正式体 겁니다.），既不能少写一横成 거에요，也不能按紧音化读音写成 꺼예요！',
          counterExample: '갈 거에요 / 갈 꺼예요 / 갈거예요（全错！）→ 갈 거예요.（唯一规范）。',
          backStep: 1
        },
        {
          id: 'l-stem-future-trap',
          title: '给 ㄹ 收音动词多加 을（如 만들을 거예요 / 놀을 거예요）',
          body: '词干末格本身收音就是 ㄹ 时，直接充当 -(으)ㄹ 的 ㄹ，绝不再补 을！',
          counterExample: '빵을 만들을 거예요.（错！）→ 빵을 만들 거예요.（对）。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '“갈 거예요”和书面上偶尔见到的“갈 것이에요”是一个意思吗？',
        a: '100% 是同一个词！거예요 就是 것이에요 的日常口语缩略版。日常聊天和 TOPIK 1 级写作里用 거예요 最自然地道，演讲或正式报告里用 겁니다（或 것입니다）最庄重！'
      },
      {
        q: '形容词也能接 -(으)ㄹ 거예요 吗？',
        a: '可以！形容词接 -(으)ㄹ 거예요 用来表达“推测大概会怎样”，比如 영화가 재미있을 거예요.（电影大概会很有趣）、사람이 많을 거예요.（人大概会很多）！'
      }
    ],
    l1Trap: '全网韩语学习者最常被扣分的拼写就是 거에요（少了一横！）和按发音写出来的 꺼예요；把“것이에요 缩成 거예요，松音 거 加 예”刻进肌肉记忆！',
    compareJa: {
      text: '日语计划常用「〜つもりです」、推测用「〜でしょう」；韩语一个 -(으)ㄹ 거예요 同时覆盖个人计划与客观推测，只需看主语是自己还是外界事物就能瞬间判断语感！',
      examples: [
        ['明日学校に行くつもりです。', '내일 학교에 갈 거예요.'],
        ['明日雨が降るでしょう。', '내일 비가 올 거예요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'spacing',
        backStep: 1,
        trapId: 'geoyeyo-spell-trap',
        prompt: '下面哪一句关于“明天去学校”的拼写、空格与正字 100% 规范？',
        audio: null,
        choices: [
          choice('내일 학교에 갈 거예요.', true, '满分正字！갈 与 거예요 之间空一格，松音 거 配 예요，虽读 [갈 꺼예요] 但拼写丝毫不跑偏。', 1),
          choice('내일 학교에 갈 거에요.', false, '거예요 源自 것이에요，这里把 예 漏写一横变成了 에。请改正为 거예요.。回看第 1 步。', 1),
          choice('내일 학교에 갈 꺼예요.', false, '你把紧音化读音 [꺼예요] 直接照搬进了拼写。正字必须保留原字形松音 거예요.。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'l-stem-future-trap',
        prompt: '把 ㄹ 收音动词「만들다（制作）」和普通收音动词「먹다（吃）」变成将来计划，哪一组全对？',
        audio: null,
        choices: [
          choice('만들 거예요. / 먹을 거예요.', true, '完美！만들다 自带 ㄹ 不再加 을，먹다 补上 을，两处均正确空格。', 2),
          choice('만들을 거예요. / 먹을 거예요.', false, '给自带 ㄹ 收音的 만들다 多加了 을。ㄹ 词干直接留用原有的 ㄹ 写作 만들 거예요.。回看第 2 步。', 2),
          choice('만들 거예요. / 먹ㄹ 거예요.', false, '普通有收音动词 먹다 不能强行在 ㄱ 下面再塞 ㄹ。必须先补上 을 再接 거예요.，写作 먹을 거예요.。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 4,
        trapId: 'geoyeyo-spell-trap',
        prompt: '对比「내일 학교에 갈 거예요.」和「내일 비가 올 거예요.」，哪项语感解读准确？',
        audio: null,
        choices: [
          choice('第一句表达说话人的将来计划，第二句表达对明天天气的推测', true, '语感抓得太准了！同一种句尾，主语不同就会自然呈现“计划”或“推测”两层含义。', 4),
          choice('两句都表示“明天天气计划要下雨”', false, '天气没有个人主观计划意志，因此接在天气或第三人称上表示“推测”。核对第 4 步说明。回看第 4 步。', 4),
          choice('第二句语法错误，-(으)ㄹ 거예요 只能用于第一人称计划', false, '-(으)ㄹ 거예요 完全可以用于天气、第三人称和形容词来表达推测。核对第 4 步。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'geoyeyo-spell-trap',
      prompt: '独立造句：写出“明天打算见朋友。”（明天 + 朋友 + 宾语助词 + 见面将来计划日常礼貌体，加半角句号）',
      accepted: ['내일 친구를 만날 거예요.'],
      acceptableNotes: '“明天”不加时间助词，“见面”无收音词干下补 ㄹ，空一格接 거예요.。',
      hint: '“见面（만나다）”词干无收音，直接补 ㄹ 收音后空一格接正字 거예요.！',
      modelWhy: '时间词前置不加助词，无收音动词补 ㄹ 空一格接 거예요.。',
      rubric: ['거예요. 拼写规范不写 거에요/꺼예요。', '宾格、空格与半角句号无误。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'geoyeyo-spell-trap',
        prompt: '延时回忆：写出“晚上打算看书。”（晚上 + 时间助词 + 书 + 宾语助词 + 读的将来计划）',
        accepted: ['저녁에 책을 읽을 거예요.'],
        acceptableNotes: '“晚上”贴时间助词，“读（읽다）”非 ㄹ 收音补 을，空一格接 거예요.。',
        hint: '“读”词干是双收音 ㄺ（不是单 ㄹ！），要补上 을 再空一格接将来句尾。',
        modelWhy: '时段贴时间助词，双收音动词补 을 空一格接 거예요.。',
        rubric: ['읽을 거예요. 拼写与空格准确。', '助词与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'l-stem-future-trap',
        prompt: '间隔复测：写出“明天打算做紫菜包饭。”（注意制作 만들다 是 ㄹ 收音动词！）',
        accepted: ['내일 김밥을 만들 거예요.'],
        acceptableNotes: 'ㄹ 收音动词“制作”直接保留词干不加 을，空一格接 거예요.。',
        hint: '记住 ㄹ 收音动词的超级福利：不要画蛇添足多加 을！',
        modelWhy: 'ㄹ 收音词干直接充当 -(으)ㄹ，空一格接 거예요.。',
        rubric: ['ㄹ 收音不误加 을。', '宾格、全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'geoyeyo-spell-trap',
        prompt: '远期保持：用正式体将来计划写出“（我）要去釜山。”（釜山 + 目的地助词 + 去 + 正式体将来计划）',
        accepted: ['부산에 갈 겁니다.'],
        acceptableNotes: '目的地“釜山”贴 에，“去”补 ㄹ 空一格接正式体 겁니다.。',
        hint: '把日常礼貌体 거예요 换成正式庄重的 겁니다.，同样空一格！',
        modelWhy: '目的地贴 에，无收音动词补 ㄹ 空一格接正式体 겁니다.。',
        rubric: ['正式体 겁니다. 拼写与空格规范。', '半角句号无误。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'geoyeyo-spell-trap',
        prompt: '错后变式：用推测句写出“明天大概会下雪。”（明天 + 雪 + 主格助词 + 来的推测礼貌体）',
        accepted: ['내일 눈이 올 거예요.'],
        acceptableNotes: '自然现象“雪”贴闭音节主格，“来（오다）”无收音补 ㄹ 空一格接 거예요.。',
        hint: '韩语“下雪”用“雪 + 主格 + 来（오다）”，无收音词干补 ㄹ 接推测句尾！',
        modelWhy: '自然现象配主格助词，오다 补 ㄹ 接 거예요. 表天气推测。',
        rubric: ['主格与 올 거예요. 拼写准确。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'geoyeyo-spell-trap',
        prompt: '错后变式：写出“打算在图书馆学习。”（图书馆 + 动作场所助词 + 学习将来计划）',
        accepted: ['도서관에서 공부할 거예요.'],
        acceptableNotes: '动作场所“图书馆”贴 에서，“学习”无收音补 ㄹ 空一格接 거예요.。',
        hint: '在图书馆里学习是动作场所用 에서，하다 动词补 ㄹ 变成 할 再空一格接 거예요.！',
        modelWhy: '动作场所助词配 하다 动词将来计划形。',
        rubric: ['场所助词与 할 거예요. 空格规范。', '半角句号无误。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['正字：-(으)ㄹ 거예요 空格与 예 拼写', '听力：周末计划与天气预报推测']
    }
  },

  // Lesson 169: l1-abil-eul-su-itta — 客观可能与能力 -(으)ㄹ 수 있다/없다（1 级实用前移！）
  {
    lessonNo: 169,
    lessonId: 'l1-abil-eul-su-itta',
    stage: 'topik1-1',
    unitId: 'u1-10',
    edition: 1,
    title: '客观可能与能力：-(으)ㄹ 수 있다 / 없다',
    focus: '100% 复用第 168 课 -(으)ㄹ 变形 + 依存名词 수 前后必空格（할 ␣ 수 ␣ 있어요），解锁“可以刷卡吗 / 会说一点韩语”刚需表达',
    goal: '把刚刚学会的 -(으)ㄹ 一鱼两吃，立刻掌握询问商店可行性与表达个人能/不能的万能句型，死守 수 前后两格空格。',
    prerequisites: ['ref-p10-tensify-all5', 's46-ime-coda-space', 'l1-neg-mot', 'l1-future-eul-geoyeyo'],
    register: ['해요체'],
    vocabNew: [
      { ko: '수', pos: '依存名词', zh: '方法、可能性（前后必空格：할 수 있어요）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '찍다', pos: '动词', zh: '拍（照）、盖（章）', role: 'productive', hanja: null, reading: '[찍따]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '결제하다', pos: '动词', zh: '支付、结账付款', role: 'productive', hanja: '決濟하다', reading: '[결쩨하다]', ruleRef: '标准发音法第 26 条（汉字词 ㄹ+ㅈ 紧音化）' },
      { ko: '조금', pos: '副词', zh: '一点儿', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-diary-past-practice' },
      { ko: '카드', pos: '名词', zh: '卡', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-numbers-clinic' },
      { ko: '사진', pos: '名词', zh: '照片', role: 'receptive', hanja: '寫眞', reading: null, ruleRef: null, reviewOf: 'l1-formal-vs-polite' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '一鱼两吃：把第 168 课的 거예요 换成「수 ␣ 있어요 / 없어요」就表“能 / 不能”！',
        display: '한국어를 조금 할 수 있어요.',
        gloss: '会说一点韩语（能够做一点韩语）。',
        body: '刚才学完 -(으)ㄹ 거예요，现在赚大发了——前面的词干变形规则（无收音与 ㄹ 收音接 ㄹ，其他收音接 을）100% 照搬不动，只要把后面的 거예요 换成「수 ␣ 있어요（能、可以）」或「수 ␣ 없어요（不能、不可以）」，就立刻解锁了全韩语最实用的能力/可能性句型！记住两点：① 수 是依存名词，前后必须各空一格（할 ␣ 수 ␣ 있어요.）；② 受专题 R10 第 27 条紧音化影响，할 수 听起来读作 [할 쑤]，但写字绝不写成 쑤！',
        diagram: [
          'matrix',
          '-(으)ㄹ 수 있다/없다 空格规范与三大刚需场景',
          ['场景', '正确结构（盯死 수 前后两处空格！）', '地道实用句'],
          ['1. 自我能力说明', '动词 -(으)ㄹ ␣ 수 ␣ 있어요', '한국어를 조금 할 수 있어요.（会一点韩语）'],
          ['2. 能力/客观不能', '动词 -(으)ㄹ ␣ 수 ␣ 없어요', '수영할 수 없어요.（≈ 수영 못 해요）'],
          ['3. 询问可行性（超实用！）', '动词 -(으)ㄹ ␣ 수 ␣ 있어요?', '카드로 계산할 수 있어요?（可以刷卡吗？）'],
          ['ㄹ 收音动词（不加 을！）', '만들 ␣ 수 ␣ 있어요', '빵을 만들 수 있어요.（会做面包）']
        ],
        audio: demoAudio('한국어를 조금 할 수 있어요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '对照第 145 课的 못：수영할 수 없어요. ≈ 수영 못 해요.（不能/不会）',
        display: '수영할 수 없어요.',
        gloss: '不会游泳 / 没法游泳。',
        body: '对比你已经会的能力否定 못：수영 못 해요. 和 수영할 수 없어요. 意思几乎完全相通！日常短句用 못 更轻快，而用 -(으)ㄹ 수 없어요 显得更完整客观、礼貌庄重；而且 못 只能表否定，-(으)ㄹ 수 있어요? 既能肯定也能礼貌发问“可以……吗？”！',
        diagram: null,
        audio: demoAudio('수영할 수 없어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '在韩旅行留学每日必问：카드로 계산할 수 있어요?（可以刷卡吗？）',
        display: '카드로 계산할 수 있어요?',
        gloss: '可以刷卡结账吗？',
        body: '把 -(으)ㄹ 수 있어요? 放进真实生活场景里简直太好用了！进商店问「카드로 계산할 수 있어요?（可以刷卡吗？）」、问朋友「내일 만날 수 있어요?（明天能见面吗？）」、在图书馆问「여기서 공부할 수 있어요?（可以在这儿学习吗？）」，礼貌又地道！',
        diagram: null,
        audio: demoAudio('카드로 계산할 수 있어요?')
      },
      {
        stepNo: 4,
        kind: 'morphology',
        title: '再次巩固 ㄹ 收音特例：빵을 만들 수 있어요.（绝不写 만들을 수！）',
        display: '빵을 만들 수 있어요.',
        gloss: '会做面包（能做面包）。',
        body: '只要是 ㄹ 收音动词（만들다、놀다、열다、살다），跟上一课一样直接用原有的 ㄹ，绝不画蛇添足加 을：만들다 → 만들 수 있어요.（会做）、열다 → 열 수 있어요.（能打开）！并且每次落笔前扫一眼 수 的左右两边，确保两格空格清清爽爽！',
        diagram: null,
        audio: demoAudio('빵을 만들 수 있어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '“할 수 있어요”前面除了动词，能接形容词吗？',
          body: '表达“能力或客观可行性”时主要接动作动词（할 수 있어요 / 갈 수 없어요）。只有极少数形容词在“也有可能……”的书面推测语境里才会出现 -(으)ㄹ 수 있다（如 비쌀 수 있어요 有可能贵），留到中级再拓展，初级阶段请专注于动作动词！',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'su-spacing-trap',
          title: '把依存名词 수 与前后词粘连（写出 할수있어요 / 할 수있어요）',
          body: '按《韩文正字法》和 S46 空格规范，依存名词 수 前后都必须各空一格：할 ␣ 수 ␣ 있어요 / 먹을 ␣ 수 ␣ 없어요！',
          counterExample: '수영할수없어요.（漏掉两处空格！）→ 수영할 수 없어요.（规范）。',
          backStep: 1
        },
        {
          id: 'su-l-stem-or-ssu',
          title: '把 ㄹ 词干错写成 만들을 수，或按紧音化读音把 수 错拼成 쑤',
          body: 'ㄹ 词干直接留用原 ㄹ（만들 수），且 수 虽读紧音 [쑤]，正字永远写松音 수！',
          counterExample: '빵을 만들을 쑤 있어요.（两处错！）→ 빵을 만들 수 있어요.（规范）。',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '“할 수 있어요”里面，수 后面偶尔能见到助词 가 或 도（할 수가 없어요 / 할 수도 있어요）吗？',
        a: '超敏锐的观察！因为 수 本身就是一个正儿八经的名词（依存名词），所以它后面完全可以加主格 가（할 수가 없어요 实在没办法）或补助词 도（갈 수도 있어요 也有可能去）！这再次证明了为什么 수 必须和前后词分开空格！'
      },
      {
        q: '“결제하다（支付）”读音为什么是 [결쩨하다]？',
        a: '还记得专题 R10 第 26 条汉字词紧音化吗？汉字词里收音 ㄹ 遇上 ㄷ/ㅅ/ㅈ 会紧音化，所以 결제（決濟）读作 [결쩨]！'
      }
    ],
    l1Trap: '韩文正字考试和输入法最常扣分的就是把 할 수 있어요 顺手打成一坨 할수있어요；把“动词-(으)ㄹ ␣ 수 ␣ 있어요”当成三段节奏敲空格键！',
    compareJa: {
      text: '日语表达可能要用动词可能形或「〜ことができます」（「カードで支払うことができますか」），其中的「こと」正像韩语依存名词 수，结构与语义几乎 100% 镜像对应！',
      examples: [
        ['韓国語を少し話すことができます。', '한국어를 조금 할 수 있어요.'],
        ['カードで計算できますか。', '카드로 계산할 수 있어요?']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'spacing',
        backStep: 1,
        trapId: 'su-spacing-trap',
        prompt: '下面哪一句关于依存名词 수 的空格与拼写完全符合《韩文正字法》？',
        audio: null,
        choices: [
          choice('한국어를 조금 할 수 있어요.', true, '完美！依存名词 수 前后各留一格空格，且保持松音 수 原字形。', 1),
          choice('한국어를 조금 할수있어요.', false, '你把依存名词 수 与前后词全粘在一起了。按正字法在 수 的左右两边各留一格空格。回看第 1 步。', 1),
          choice('한국어를 조금 할 쑤 있어요.', false, '你把紧音化读音 [할 쑤] 错搬进了拼写。正字必须写松音 수。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'su-l-stem-or-ssu',
        prompt: '把「만들다（制作）」和「찍다（拍照）」改造成“能……”，哪一组完全正确？',
        audio: null,
        choices: [
          choice('만들 수 있어요. / 찍을 수 있어요.', true, '双双满分！ㄹ 词干 만들다 直接留用 ㄹ，ㄱ 收音 찍다 补 을，수 前后均空一格。', 4),
          choice('만들을 수 있어요. / 찍을 수 있어요.', false, '给自带 ㄹ 收音的 만들다 多加了 을。ㄹ 词干直接写作 만들 수 있어요.。回看第 4 步。', 4),
          choice('만들 수 있어요. / 찍 수 있어요.', false, '찍다 的收音是 ㄱ（不是 ㄹ），不能直接接 수。必须补上 을 写作 찍을 수 있어요.。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 3,
        trapId: 'su-spacing-trap',
        prompt: '在商店结账时想礼貌询问“可以刷卡结账吗？”，哪一句最地道规范？',
        audio: null,
        choices: [
          choice('카드로 계산할 수 있어요?', true, '满分实用句！支付方式用 로，계산하다 接 -ㄹ ␣ 수 ␣ 있어요? 礼貌询问可行性。', 3),
          choice('카드로 계산할 수 없어요.', false, '这句话用的是陈述否定，变成了“不能刷卡结账”。礼貌询问可行性请用 있어요?。回看第 3 步。', 3),
          choice('카드으로 계산할수 있어요?', false, '两处错：카드 无收音不能用 으로，且 할 和 수 之间漏了空格。请改成 카드로 계산할 수 있어요?。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'su-spacing-trap',
      prompt: '独立造句：写出“会开车（能够开车）。”（开车 하다 动词 + 能力可能句型，注意 수 前后两格空格，加半角句号）',
      accepted: ['운전할 수 있어요.'],
      acceptableNotes: '“开车”无收音补 ㄹ，空一格接依存名词 수，再空一格接 있어요.。',
      hint: '把 운전하다 变成 -(으)ㄹ 形式，敲一格空格写 수，再敲一格空格写 있어요.！',
      modelWhy: '하다 动词补 ㄹ，依存名词 수 前后各空一格配 있어요.。',
      rubric: ['依存名词 수 前后两处空格规范。', '拼写与半角句号无误。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'su-spacing-trap',
        prompt: '延时回忆：用 -(으)ㄹ 수 없어요 写出“不能喝酒（喝不了酒）。”（酒 + 宾语助词 + 喝 + 不能）',
        accepted: ['술을 마실 수 없어요.'],
        acceptableNotes: '“酒”有收音贴闭音节宾格，“喝”无收音补 ㄹ，空一格接 수，再空一格接 없어요.。',
        hint: '“酒”有收音 ㄹ，“喝（마시다）”词干无收音补 ㄹ，别忘了 수 左右两格空格！',
        modelWhy: '闭音节宾语贴 을，无收音动词补 ㄹ 接空格 수 ␣ 없어요.。',
        rubric: ['마실 수 없어요. 空格与拼写规范。', '宾格与半角句号无误。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'su-l-stem-or-ssu',
        prompt: '间隔复测：礼貌询问“可以拍照吗？”（照片 + 宾语助词 + 拍 + 可以吗，加半角问号）',
        accepted: ['사진을 찍을 수 있어요?'],
        acceptableNotes: '“照片”有收音贴闭音节宾格，“拍（찍다）”收音为 ㄱ 补 을，空一格接 수 ␣ 있어요?。',
        hint: '“拍”词干收音是 ㄱ，要补上 을 再接依存名词 수 与疑问句尾！',
        modelWhy: '闭音节宾语配 ㄱ 收音动词补 을，规范留出 수 前后空格。',
        rubric: ['찍을 수 있어요? 拼写与两处空格规范。', '宾格与半角问号无误。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'su-l-stem-or-ssu',
        prompt: '远期保持：在咖啡馆礼貌询问“可以坐这里吗？”（这里 + 落脚助词 + 坐 + 可以吗，加半角问号）',
        accepted: ['여기에 앉을 수 있어요?'],
        acceptableNotes: '落脚点“这里”贴 에，“坐（앉다）”保留双收音 ㄵ 补 을，空一格接 수 ␣ 있어요?。',
        hint: '“坐（앉다）”词干是双收音 ㄵ，保留原双收音补 을，再注意 수 前后空格！',
        modelWhy: '落脚点贴 에，双收音动词补 을 配 수 ␣ 있어요?。',
        rubric: ['双收音 ㄵ 与两处空格准确。', '助词与半角问号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'su-spacing-trap',
        prompt: '错后变式：用 N + 宾格 + 할 수 있어요 写出“会做饭（能够做饭）。”（料理 + 宾语助词 + 做 + 能够）',
        accepted: ['요리를 할 수 있어요.'],
        acceptableNotes: '“料理”无收音贴开音节宾格，“做”补 ㄹ 后空一格接 수，再空一格接 있어요.。',
        hint: '依次写「料理 + 开音节宾格 + 할 + 空格 + 수 + 空格 + 있어요.」。',
        modelWhy: '开音节宾语配 할 ␣ 수 ␣ 있어요. 表达具备某技能。',
        rubric: ['할 수 있어요. 两处空格准确。', '宾格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'su-spacing-trap',
        prompt: '错后变式：礼貌委婉说明“今天去不了派对。”（今天 + 派对 + 目的地助词 + 去 + 不能）',
        accepted: ['오늘 파티에 갈 수 없어요.'],
        acceptableNotes: '“今天”不加助词，目的地“派对”贴 에，“去”补 ㄹ 后空一格接 수 ␣ 없어요.。',
        hint: '用客观不能句型礼貌婉拒，注意“今天”不加 에，수 前后两格空格！',
        modelWhy: '时间词前置，目的地贴 에，갈 ␣ 수 ␣ 없어요. 礼貌委婉推辞。',
        rubric: ['갈 수 없어요. 空格与拼写无误。', '助词与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['正字：-(으)ㄹ 수 있다/없다 双空格必考', '听力：商店/场所规则与可行性问答']
    }
  },

  // Lesson 170: l1-want-go-sipta — 表达愿望 -고 싶다 与第三人称铁律 -고 싶어 하다
  {
    lessonNo: 170,
    lessonId: 'l1-want-go-sipta',
    stage: 'topik1-1',
    unitId: 'u1-10',
    edition: 1,
    title: '表达愿望：-고 싶다 与第三人称铁律 -고 싶어 하다',
    focus: '动词词干 + -고 싶어요（我陈述 / 问你）、否定 -고 싶지 않아요，以及全网最经典失分点：第三人称必须换动词 -고 싶어 해요！',
    goal: '自然说出自己想做什么、礼貌询问对方想做什么，并彻底根治把“朋友想去韩国”错写成 친구가 가고 싶어요 的头号中式病句。',
    prerequisites: ['l1-dict-form-pos', 'l1-neg-an-short', 'l1-future-eul-geoyeyo'],
    register: ['해요체'],
    vocabNew: [
      { ko: '싶다', pos: '补助形容词', zh: '想要（仅用于一称陈述/二称疑问：-고 싶어요）', role: 'productive', hanja: null, reading: '[십따]', ruleRef: '标准发音法第 23 条（紧音化）' },
      { ko: '동생', pos: '名词', zh: '弟弟、妹妹（年幼同胞）', role: 'productive', hanja: '同生', reading: null, ruleRef: null },
      { ko: '보고', pos: '词组', zh: '想看 / 见（如 보고 싶어요 想念/想看）', role: 'receptive', hanja: null, reading: null, ruleRef: null },
      { ko: '놀다', pos: '动词', zh: '玩、游玩', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-haeyo-ayo' },
      { ko: '배우다', pos: '动词', zh: '学习', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-haeyo-eoyo' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '说“我想……”：动词词干直连 -고 ␣ 싶어요.（零变形超省心！）',
        display: '한국에 가고 싶어요.',
        gloss: '我想去韩国。',
        body: '表达内心愿望“想做某事”超级好拼：任何动词去掉 다，直接贴上辅音 -고（不缩约、不变形！），空一格接 싶어요.（过去想做接 싶었어요.）！比如 가다 → 가고 싶어요.（想去）、먹다 → 먹고 싶어요.（想吃）、보다 → 보고 싶어요.（想看——贴在人后面就是全韩剧最浪漫的“我想你”！）。而且前面宾语既可以贴 을/를，口语也常贴 이/가（주스를/주스가 마시고 싶어요. 两者皆通）！',
        diagram: [
          'matrix',
          '-고 싶어요 vs -고 싶어 해요 人称铁律总表',
          ['主语人称与句型', '必须使用的形式', '地道示范 vs 常见错句'],
          ['第一人称“我”陈述', '-고 싶어요.', '저는 한국에 가고 싶어요.（我想去韩国）'],
          ['第二人称“你”提问', '-고 싶어요?', '무엇을 먹고 싶어요?（你想吃什么？）'],
          ['第三人称“他/朋友/弟弟”！', '必换 -고 싶어 해요.！', '친구가 영화를 보고 싶어 해요.（绝不写 보고 싶어요！）'],
          ['否定“不想……”', '-고 싶지 않아요. / 안 먹고 싶어요.', '집에 가고 싶지 않아요.（不想回家）']
        ],
        audio: demoAudio('한국에 가고 싶어요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '问对方“你想……吗？”：疑问句直接用 -고 싶어요?！',
        display: '무엇을 먹고 싶어요?',
        gloss: '您想吃什么？',
        body: '直接面对面问朋友或同学想吃什么、想去哪儿，同样用 -고 싶어요?：무엇을 먹고 싶어요?（想吃什么？）、어디에 가고 싶어요?（想去哪儿？）。因为对方就是本人，直接向本人确认内心想法完全自然！',
        diagram: null,
        audio: demoAudio('무엇을 먹고 싶어요?')
      },
      {
        stepNo: 3,
        kind: 'boundary',
        title: '全网超经典失分铁律：说第三人称（朋友/弟弟/他）想做某事，必换 -고 싶어 해요.！',
        display: '친구가 영화를 보고 싶어 해요.',
        gloss: '朋友想看电影。',
        body: '这是 TOPIK 1–2 级以及韩国语学堂老师每天都在红笔圈出的头号失分点！为什么不能说 친구가 영화를 보고 싶어요.？因为在韩语的语感里，싶다 是“说话人自己内心的私密心理形容词”——你不是朋友本人，不能直接钻进朋友脑子里替他宣布内心感受，只能客观转述“从朋友的表现看，他流露出想……的样子”，把形容词 싶어요 变成动词 싶어 해요.（过去 싶어 했어요.）！记住铁律：“我说我想用 싶어요，说他想用 싶어 해요”！',
        diagram: null,
        audio: demoAudio('친구가 영화를 보고 싶어 해요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '说“不想做某事”：长否定 -고 싶지 않아요. 最通用自然！',
        display: '집에 가고 싶지 않아요.',
        gloss: '不想回家。',
        body: '想把愿望改成否定“不想……”，直接给 싶다 套上第 144 课的长否定 -지 않아요 就极其流畅：집에 가고 싶지 않아요.（不想回家）、먹고 싶지 않아요.（不想吃）。（口语里也能听见短否定 안 먹고 싶어요.，而长否定 -고 싶지 않아요. 对所有动词包括 공부하고 싶지 않아요. 都能直接接，不用操心拆词，最省心！）',
        diagram: null,
        audio: demoAudio('집에 가고 싶지 않아요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '除了 -고 싶다，还有哪些心理形容词在第三人称也要加 -아/어 하다？',
          body: '所有“只有本人才能直接感觉到的心理/感官形容词”在韩语里都有这条优雅的边界！比如 기쁘다（开心）、슬프다（伤心）、무섭다（害怕）在描述第三人称时也常变动词 기뻐해요 / 슬퍼해요 / 무서워해요！今天先把最高频的 -고 싶어 해요 钉死，中级一路通畅！',
          backStep: 3
        }
      ],
      traps: [
        {
          id: 'third-person-sipta-trap',
          title: '描述第三人称愿望时误用 -고 싶어요（如 친구가 가고 싶어요）',
          body: '第三人称陈述句中，绝不能直接用 -고 싶어요，必须把心理形容词转换成动词形态 -고 싶어 해요.（过去 -고 싶어 했어요.）！',
          counterExample: '친구가 서울에 가고 싶어요.（不自然失分！）→ 친구가 서울에 가고 싶어 해요.（完全地道）。',
          backStep: 3
        },
        {
          id: 'sipta-space-adj-trap',
          title: '漏掉 -고 与 싶어요 之间的空格，或给形容词强加 -고 싶어요（如 예쁘고 싶어요）',
          body: '-고 后原则空一格再写 싶어요 / 싶어 해요；且 -고 싶다 只接动作动词（想变漂亮要说 예뻐지고 싶어요，留 2 级学习）。',
          counterExample: '가고싶어요.（漏空）→ 가고 싶어요.（规范）；보고싶어해요.（全粘一起）→ 보고 싶어 해요.（规范）。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '“친구가 영화를 보고 싶어 해요.”里，싶어 和 해요 之间要空格吗？',
        a: '按《韩文正字法》辅助用言原则空一格写作「보고 ␣ 싶어 ␣ 해요.」（不过标准也容许辅助用言 싶어해요 连写；统一敲空格「고 ␣ 싶어 ␣ 해요.」是最工整稳妥的标准写法！）。'
      },
      {
        q: '“想要某个东西（名词）”能不能说 가방을 싶어요？',
        a: '绝不能！싶다 前面只能接“动词词干 + -고”，不能直接接名词！说“想要书包”要补上动词“拥有（가지다）”或“买（사다）”：가방을 사고 싶어요.（想买书包）！'
      }
    ],
    l1Trap: '中文“我想去”和“朋友想去”用词完全一样（都是“想”），导致 90% 的中文母语者都会写出 친구가 가고 싶어요；养成“主语不是我和你，싶어요 秒变 싶어 해요”的条件反射！',
    compareJa: {
      text: '日语同样严格区分第一/二人称愿望「〜たい（-고 싶어요）」与第三人称愿望「〜たがっている（-고 싶어 해요）」！学过日语的小伙伴在这里直接获得 100% 正迁移！',
      examples: [
        ['韓国に行きたいです。', '한국에 가고 싶어요.'],
        ['友達は映画を見たがっています。', '친구가 영화를 보고 싶어 해요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 3,
        trapId: 'third-person-sipta-trap',
        prompt: '想告诉别人“朋友想看电影”（第三人称陈述），哪一句符合韩语人称铁律？',
        audio: null,
        choices: [
          choice('친구가 영화를 보고 싶어 해요.', true, '满分避坑！第三人称内心愿望必须把心理形容词升级成动词 -고 싶어 해요.。', 3),
          choice('친구가 영화를 보고 싶어요.', false, '主语是第三人称“朋友”，不能直接用第一人称心理形容词 -고 싶어요。把句尾改成 보고 싶어 해요.。回看第 3 步。', 3),
          choice('친구가 영화를 보 싶어요.', false, '不仅漏掉了连接词尾 -고，也没把第三人称改成 싶어 해요。完整规范写法为 보고 싶어 해요.。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'sipta-space-adj-trap',
        prompt: '下面哪一句话用来表达“我不想回家”既自然又符合拼写与空格规范？',
        audio: null,
        choices: [
          choice('집에 가고 싶지 않아요.', true, '非常地道！给 싶다 接长否定 -지 않아요，清晰流畅又不用拆词。', 4),
          choice('집에 가고 싶지 안아요.', false, '长否定词尾把双收音 ㄶ 错写成了“抱（안아요）”。请保留双收音写作 않아요.。回看第 4 步。', 4),
          choice('집에 가고싶지 않아요.', false, '漏掉了 -고 和 싶지 之间的规范空格。请在 가고 与 싶지 之间留出一格空格。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 2,
        trapId: 'third-person-sipta-trap',
        prompt: '面对面问朋友“你想吃什么？”（第二人称疑问），下面哪一句最自然？',
        audio: null,
        choices: [
          choice('무엇을 먹고 싶어요?', true, '自然地道！面对面直接问对方本人时，用 -고 싶어요? 就非常贴切。', 2),
          choice('무엇을 먹으고 싶어요?', false, '-고 是辅音词尾，直接贴词干吃（먹-），不需要多余插入 으。把 먹으고 改回 먹고。回看第 1 步。', 1),
          choice('무엇을 싶어요?', false, '싶다 前面不能直接接名词或疑问代词，必须接“动词词干 + -고”。请补上动词 먹고。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'sipta-space-adj-trap',
      prompt: '独立造句：表达自己的愿望——“想去釜山。”（釜山 + 目的地助词 + 去 + 想要，加半角句号）',
      accepted: ['부산에 가고 싶어요.'],
      acceptableNotes: '目的地“釜山”贴 에，“去”直连 -고，空一格接第一人称愿望 싶어요.。',
      hint: '第一人称说自己想去，用 -고 ␣ 싶어요.，注意 -고 后空一格！',
      modelWhy: '目的地贴 에，动词词干直连 -고 空格接 싶어요.。',
      rubric: ['가고 싶어요. 空格与拼写无误。', '助词与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'sipta-space-adj-trap',
        prompt: '延时回忆：写出“想喝咖啡。”（咖啡 + 宾语助词 + 喝 + 想要）',
        accepted: ['커피를 마시고 싶어요.'],
        acceptableNotes: '“咖啡”贴开音节宾格，“喝”去 다 直连 -고（不缩约！），空一格接 싶어요.。',
        hint: '遇辅音 -고 不缩约，“咖啡”无收音贴开音节宾格，-고 后空一格！',
        modelWhy: '开音节宾语配直连 -고 的愿望句型。',
        rubric: ['마시고 싶어요. 不误缩且空格规范。', '宾格与半角句号无误。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'third-person-sipta-trap',
        prompt: '间隔复测：遵守第三人称铁律，写出“朋友想吃拌饭。”（朋友 + 主格 + 拌饭 + 宾格 + 吃 + 第三人称愿望）',
        accepted: ['친구가 비빔밥을 먹고 싶어 해요.'],
        acceptableNotes: '主语是第三人称“朋友”，必须把愿望形式升级成动词 -고 ␣ 싶어 ␣ 해요.。',
        hint: '主语是第三人称“朋友”，绝不能写 싶어요！务必升级为 싶어 ␣ 해요.！',
        modelWhy: '第三人称主语强制触发动词形愿望 -고 싶어 해요.。',
        rubric: ['准确使用第三人称 싶어 해요.。', '主格、宾格、全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'sipta-space-adj-trap',
        prompt: '远期保持：写出“我想学韩语。”（谦称我 + 话题助词 + 韩语 + 宾语助词 + 学 + 想要）',
        accepted: ['저는 한국어를 배우고 싶어요.'],
        acceptableNotes: '谦称话题领起，“韩语”贴开音节宾格，“学（배우다）”直连 -고 空一格接 싶어요.。',
        hint: '主语是第一人称“我”，用 -고 ␣ 싶어요.，“学”遇 -고 保持原词干不缩约！',
        modelWhy: '第一人称话题配开音节宾格与愿望句型。',
        rubric: ['배우고 싶어요. 拼写与空格准确。', '话题、宾格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'third-person-sipta-trap',
        prompt: '错后变式：遵守第三人称铁律，写出“弟弟/妹妹想看小狗。”（동생 + 主格 + 小狗 + 宾格 + 看 + 第三人称愿望）',
        accepted: ['동생이 강아지를 보고 싶어 해요.'],
        acceptableNotes: '“弟弟/妹妹（동생）”有收音贴闭音节主格，第三人称必须用 보고 ␣ 싶어 ␣ 해요.。',
        hint: '동생 是第三人称，末格有收音 ㅇ，句尾务必用第三人称愿望形式！',
        modelWhy: '第三人称闭音节主语配开音节宾格与动词形愿望 -고 싶어 해요.。',
        rubric: ['第三人称 싶어 해요. 与全部空格准确。', '主格、宾格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'sipta-space-adj-trap',
        prompt: '错后变式：用长否定愿望写出“今天不想学习。”（今天 + 话题助词 + 学习 + 不想）',
        accepted: ['오늘은 공부하고 싶지 않아요.'],
        acceptableNotes: '“今天”贴闭音节话题助词，“学习”直连 -고，空一格接长否定 싶지 ␣ 않아요.。',
        hint: '给“今天”贴话题助词强调对比，“不想”用长否定 -고 ␣ 싶지 ␣ 않아요.！',
        modelWhy: '话题对比领起，하다 动词接长否定愿望形式。',
        rubric: ['공부하고 싶지 않아요. 拼写与双收音 ㄶ 无误。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：第一/二人称 -고 싶어요 vs 第三人称 -고 싶어 해요 必考辨析', '阅读：人物愿望与计划核对']
    }
  },

  // Lesson 171: l1-purpose-euro-gada — 移动目的 -(으)러 가다/오다
  {
    lessonNo: 171,
    lessonId: 'l1-purpose-euro-gada',
    stage: 'topik1-1',
    unitId: 'u1-10',
    edition: 1,
    title: '移动目的：-(으)러 가다 / 오다',
    focus: '无收音与 ㄹ 收音直接接 -러（보러 / 놀러）、其他收音接 -으러（먹으러 / 읽으러）；后句严格限定为移动动词（가다/오다/다니다）',
    goal: '说清去哪儿、去做什么，看出哪一个动词说明移动。',
    prerequisites: ['l1-formal-question-l-drop', 'l1-future-eul-geoyeyo'],
    register: ['해요체'],
    vocabNew: [
      { ko: '놀러', pos: '词组', zh: '去/来玩（놀다 + 러，ㄹ 词干直贴 -러 示范）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '올라가다', pos: '动词', zh: '上去、往上走', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '내려가다', pos: '动词', zh: '下去、往下走', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '다니다', pos: '动词', zh: '来往、上学/上班（移动动词）', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-loc-e-static' },
      { ko: '극장', pos: '名词', zh: '剧场、电影院', role: 'receptive', hanja: '劇場', reading: '[극짱]', ruleRef: '标准发音法第 23 条（紧音化）', reviewOf: 'l1-e-vs-eseo-faq' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '去哪里，做什么？',
        display: '식당에 밥을 먹으러 가요.',
        gloss: '去餐厅吃饭。',
        body: '先听整句，再找 밥을 먹으러（为了吃饭）。向前看，식당에 是目的地；为什么用 으러？动词去掉 다 后，看最后一格：没有收音或只有 ㄹ，接 -러；本课其他规则词接 -으러。읽다 的 ㄺ 不是单独的 ㄹ，所以写 읽으러。',
        diagram: [
          'matrix',
          '-(으)러 接续规律与严格使用边界',
          ['词干类别', '接续形式', '地道实用示范'],
          ['无收音词干', '词干 + -러', '극장에 영화를 보러 가요.（去看电影）'],
          ['ㄹ 收音词干（不加 으！）', '词干 + -러', '공원에 놀러 가요.（去公园玩，绝不写 놀으러！）'],
          ['其他有收音词干', '词干 + -으러', '식당에 밥을 먹으러 가요.（去餐厅吃饭）'],
          ['绝对边界！', '后句仅限移动动词', '가다 / 오다 / 다니다 / 올라가다 / 내려가다（不可接 사다/앉다！）']
        ],
        audio: demoAudio('식당에 밥을 먹으러 가요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '无收音词干直贴 -러：극장에 영화를 보러 가요.（去影院看电影）',
        display: '극장에 영화를 보러 가요.',
        gloss: '去电影院看电影。',
        body: '先找句尾 가요（去），再找目的地 극장에（到电影院）。中间 영화를 보러（为了看电影）说明目的。보다 去 다 后是 보，没有收音，直接接 -러。昨天去了就把 가요 换成 갔어요，前面的 보러 不变。',
        diagram: null,
        audio: demoAudio('극장에 영화를 보러 가요.')
      },
      {
        stepNo: 3,
        kind: 'morphology',
        title: '놀러 的两个 ㄹ 是哪儿来的？',
        display: '공원에 놀러 가요.',
        gloss: '去公园玩。',
        body: '놀다（玩）去掉 다，留下 놀。第一个 ㄹ 在 놀 的下面，是词干的收音。第二个 ㄹ 是词尾 -러 的开头。两处原本都是 ㄹ，不是 ㄴ 变成了 ㄹ。把两格连着读成 [놀러]，中间不加 으。만들다（做、制作）也保留 ㄹ，写 만들러。',
        diagram: null,
        audio: demoAudio('공원에 놀러 가요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '谁来，为什么来？',
        display: '카페에 친구를 만나러 왔어요.',
        gloss: '来咖啡馆见朋友了。',
        body: '만나다（见面）去 다 接 -러，왔어요 是“来了”。来的人，也是来见朋友的人。用 -(으)러 表目的时，后半要有移动动词，比如 가다、오다。词尾和移动动词之间可以放地点。买书的“买”不表示去或来，不能用这个句型说“为了学韩语买了书”。',
        diagram: null,
        audio: demoAudio('카페에 친구를 만나러 왔어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '“식당에 밥을 먹으러 가요.”里，为什么是 식당에 而不是 식당에서？',
          body: '先把目的部分遮住，就只说到餐厅去。这里的 에 指去的终点。换成 식당에서 점심을 먹어요（在餐厅吃午饭），먹어요 是在这个地方做的事，就用 에서。',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'non-motion-euro-trap',
          title: '在 -(으)러 后面误接非移动动词（如 배우러 책을 샀어요 / 읽으러 앉아요）',
          body: '-(으)러 是“移动目的专用词尾”，后句严格限定为 가다 / 오다 / 다니다 / 올라가다 / 내려가다 等移动动词，绝不能接 사다/앉다/기다리다！',
          counterExample: '한국어를 배우러 책을 샀어요.（错！）→ 한국어를 배우러 도서관에 가요.（对，가다 为移动动词）。',
          backStep: 4
        },
        {
          id: 'l-stem-euro-purpose',
          title: '给 ㄹ 收音动词多加 으（놀으러 / 만들으러），或给有收音动词漏掉 으（먹러 / 읽러）',
          body: '看去掉 다 后留下的最后一个字。没有收音或只有 ㄹ，接 -러；本课的 먹다、읽다 都接 -으러。',
          counterExample: '공원에 놀으러 가요.（错）→ 공원에 놀러 가요.（对）；밥을 먹러 가요.（错）→ 밥을 먹으러 가요.（对）。',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '“극장에 영화를 보러 가요.”和“영화를 보러 극장에 가요.”语序都可以吗？',
        a: '都可以。一种先说目的地，另一种先说目的。无论哪一种，극장에（到电影院）都说明去哪里，영화를 보러（为了看电影）都说明为什么去。'
      },
      {
        q: '想邀请别人来家里玩，怎么说？',
        a: '우리 집에 놀러 오세요. 是“欢迎来我家玩”。오세요 是礼貌地请对方来。先整句跟读；自己写时，这里只检查 놀 后接 -러 的规则。'
      }
    ],
    l1Trap: '中文都能说“为了”：为了学韩语去图书馆、为了学韩语买书。先问句尾的动词有没有说往哪儿去。第一个有，第二个没有。',
    compareJa: {
      text: '日语「食べに行きます」和韩语 먹으러 가요 都可以先说目的、再说去。韩语要看词干末格，不能把日语「に」固定换成 -러。',
      examples: [
        ['食堂にご飯を食べに行きます。', '식당에 밥을 먹으러 가요.'],
        ['公園に遊びに行きます。', '공원에 놀러 가요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 4,
        trapId: 'non-motion-euro-trap',
        prompt: '下面哪一句话严格遵守了“-(으)러 只能接移动动词”的语法红线？',
        audio: null,
        choices: [
          choice('카페에 친구를 만나러 왔어요.', true, '完全规范！句尾 오다（来）是移动动词，만나다 无收音直贴 -러，时态落在句尾。', 4),
          choice('한국어를 배우러 책을 샀어요.', false, '句尾动词 사다（买）不是移动动词，不能与 -(으)러 搭配。移动目的词尾后只能接 가다/오다/다니다 等移动动词。回看第 4 步。', 4),
          choice('책을 읽으러 도서관에 앉아요.', false, '앉다（坐）不是空间移动动词，不能接在 -(으)러 后面。把句尾换成移动动词 가요 才成立。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 3,
        trapId: 'l-stem-euro-purpose',
        prompt: '把「놀다（玩）」「먹다（吃）」「사다（买）」全部改成 -(으)러 形式，哪一组全对？',
        audio: null,
        choices: [
          choice('놀러 / 먹으러 / 사러', true, '三类收音完美拿捏！ㄹ 词干与无收音直贴 -러，ㄱ 收音补 으 写 먹으러。', 3),
          choice('놀으러 / 먹으러 / 사러', false, 'ㄹ 收音词干 놀다 后面多加了 으。ㄹ 收音与无收音一样直接贴 -러 写作 놀러。回看第 3 步。', 3),
          choice('놀러 / 먹러 / 사러', false, '먹다 的收音是 ㄱ（不是 ㄹ），漏掉了必须补上的 으。请改写成 먹으러。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 2,
        trapId: 'non-motion-euro-trap',
        prompt: '想说“昨天去电影院看电影了”，哪一句的目的地助词和过去时都对？',
        audio: null,
        choices: [
          choice('어제 극장에 영화를 보러 갔어요.（只标在句尾移动动词上）', true, '完全准确！前面的 -(으)러 绝不加过去时，时态统一由句尾 갔어요 承担。', 2),
          choice('어제 극장에 영화를 봤으러 갔어요.', false, '-(으)러 前面不能加过去时标记。把前面改回词干直连 보러，只留句尾过去时。回看第 2 步。', 2),
          choice('어제 극장에서 영화를 보러 갔어요.', false, '整句主干动词是移动动词 갔어요（去电影院），目的地应用 에 而非 에서。请改成 극장에。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'l-stem-euro-purpose',
      prompt: '独立造句：写出“去图书馆看书。”（图书馆 + 目的地助词 + 书 + 宾格 + 读的移动目的 + 去，加半角句号）',
      accepted: ['도서관에 책을 읽으러 가요.'],
      acceptableNotes: '目的地贴 에，“读（읽다）”非 ㄹ 收音补 으 接 -으러，句尾收在移动动词 가요.。',
      hint: '“读（읽다）”词干是双收音 ㄺ（非单 ㄹ），要补上 으 接移动目的词尾！',
      modelWhy: '目的地贴 에，双收音动词接 -으러 配移动动词礼貌体。',
      rubric: ['읽으러 拼写准确不漏 으。', '目的地助词 에、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'l-stem-euro-purpose',
        prompt: '延时回忆：写出“去市场买水果。”（市场 + 目的地助词 + 水果 + 宾格 + 买的移动目的 + 去）',
        accepted: ['시장에 과일을 사러 가요.'],
        acceptableNotes: '目的地“市场”贴 에，“水果”有收音贴闭音节宾格，“买”无收音直贴 -러 接 가요.。',
        hint: '“买（사다）”词干无收音直接贴 -러，目的地“市场”贴 에！',
        modelWhy: '目的地贴 에，闭音节宾语配无收音动词直贴 -러 与移动动词。',
        rubric: ['사러 与市场目的地助词 에 准确。', '宾格、空格与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'non-motion-euro-trap',
        prompt: '间隔复测：写出“去操场运动。”（操场 + 目的地助词 + 运动的移动目的 + 去）',
        accepted: ['운동장에 운동하러 가요.'],
        acceptableNotes: '目的地“操场”贴 에，하다 动词无收音直贴 -러，句尾接 가요.。',
        hint: '目的地贴 에，“运动（운동하다）”无收音直接把 다 换成 러！',
        modelWhy: '目的地贴 에，하다 动词直贴 -러 配移动动词。',
        rubric: ['운동하러 拼写与 에 助词准确。', '空格与半角句号规范。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'non-motion-euro-trap',
        prompt: '远期保持：用过去时移动动词写出“来面包店买面包了。”（面包店 + 目的地助词 + 面包 + 宾格 + 买的移动目的 + 来了）',
        accepted: ['빵집에 빵을 사러 왔어요.'],
        acceptableNotes: '目的地贴 에，过去时只标在句尾移动动词“来了”上，前面的目的词尾保持原形。',
        hint: '记住过去时只标在句尾的“来了（왔어요.）”上，前面的“买”保持无收音直贴 -러！',
        modelWhy: '目的词尾不标时态，由句尾过去时移动动词统一承担时态。',
        rubric: ['时态仅落句尾 왔어요.，사러 无误。', '助词、空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'non-motion-euro-trap',
        prompt: '错后变式：结合将来计划写出“打算去釜山旅行。”（釜山 + 目的地助词 + 旅行的移动目的 + 去的将来计划）',
        accepted: ['부산에 여행하러 갈 거예요.'],
        acceptableNotes: '目的地贴 에，“旅行”作 하다 动词接 -러，句尾移动动词变将来计划 갈 거예요.。',
        hint: '把“旅行”变成 하다 动词接 -러，句尾接“去”的将来计划形式（注意 거예요. 拼写）！',
        modelWhy: '移动目的词尾与将来计划移动动词无缝叠加。',
        rubric: ['여행하러 与 갈 거예요. 均拼写规范。', '全部空格与半角句号无误。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'non-motion-euro-trap',
        prompt: '错后变式：采用“目的在前、目的地在后”语序写出“朋友来图书馆学习。”（朋友 + 主格 + 学习的移动目的 + 图书馆 + 目的地助词 + 来）',
        accepted: ['친구가 공부하러 도서관에 와요.'],
        acceptableNotes: '“朋友”贴开音节主格，“学习”直贴 -러，紧接目的地“图书馆 + 에”与移动动词“来”。',
        hint: '按「朋友 + 主格 + 学习目的 + 图书馆 + 终点助词 + 来（缩约）」顺序写出！',
        modelWhy: '目的前置语序自然流畅，移动动词配目的地助词 에。',
        rubric: ['공부하러 与 도서관에 语序及助词准确。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：-(으)러 移动动词限定与 ㄹ 词干接续', '听力：外出目的与目的地问答']
    }
  },

  // Lesson 172: l1-scene-weekend-hobby — 场景 6：周末计划、兴趣爱好与礼貌邀约/婉拒
  {
    lessonNo: 172,
    lessonId: 'l1-scene-weekend-hobby',
    stage: 'topik1-1',
    unitId: 'u1-10',
    edition: 1,
    title: '场景 6：周末计划、兴趣爱好与礼貌邀约婉拒',
    focus: '综合实战 -(으)ㄹ 거예요 / -(으)ㄹ 수 있어요? / -고 싶다 / -(으)러 가다，学会用“那天有日程”礼貌婉拒并改期',
    goal: '把整个单元 1.10 的未来、能力、愿望与移动目的融进真实周末聊天，得体邀约、委婉推辞并敲定改期时间。',
    prerequisites: ['l1-dates-days', 'l1-abil-eul-su-itta', 'l1-want-go-sipta', 'l1-purpose-euro-gada'],
    register: ['해요체'],
    vocabNew: [
      { ko: '일정', pos: '名词', zh: '日程、安排（紧音化读 [일쩡]）', role: 'productive', hanja: '日程', reading: '[일쩡]', ruleRef: '标准发音法第 26 条（汉字词 ㄹ+ㅈ 紧音化）' },
      { ko: '그날', pos: '名词', zh: '那天（그 + 날，连写！）', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '미안해요', pos: '感叹/动词', zh: '对不起、不好意思（对平辈朋友温和道歉）', role: 'productive', hanja: '未安해요', reading: null, ruleRef: null },
      { ko: '등산', pos: '名词', zh: '爬山、登山', role: 'productive', hanja: '登山', reading: null, ruleRef: null },
      { ko: '드라마', pos: '名词', zh: '电视剧', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '여행', pos: '名词', zh: '旅行', role: 'receptive', hanja: '旅行', reading: null, ruleRef: null, reviewOf: 'l1-formal-vs-polite' },
      { ko: '독서', pos: '名词', zh: '读书、阅读', role: 'receptive', hanja: '讀書', reading: null, ruleRef: null, reviewOf: 'l1-formal-vs-polite' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '发起周末邀约：주말에 같이 영화 보러 가요.（周末一起去看电影吧）',
        display: '주말에 같이 영화 보러 가요.',
        gloss: '周末一起去看电影吧。',
        body: '聊完兴趣爱好，最自然的就是约朋友周末出门玩！把前面学的周末时间（주말에）、一起（같이）、移动目的（영화 보러）和 해요체 温和提议连成一句：주말에 같이 영화 보러 가요.（周末一起去看电影吧）！（注：해요체 句尾加柔和上扬或友好语气本身就可以充当“一起……吧”的轻松邀请；到第 182 课我们还会解锁更客气的 -(으)ㄹ까요?！）',
        diagram: [
          'flow',
          '韩国朋友周末邀约与改期“四步礼貌对话”',
          ['1. 聊爱好/发邀请', '주말에 같이 영화 보러 가요.', '用 -(으)러 가요 发出轻松邀请'],
          ['2. 委婉推辞（禁 안 가요!）', '미안해요, 그날은 일정이 있어요.', '先致歉 + 说“那天有安排”'],
          ['3. 主动提改期', '일요일에 만날 수 있어요?', '用 -(으)ㄹ 수 있어요? 询问新时间'],
          ['4. 愉快敲定计划', '좋아요! 일요일에 갈 거예요.', '爽快回应并确认计划']
        ],
        audio: demoAudio('주말에 같이 영화 보러 가요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '礼貌婉拒黄金句：先说 미안해요，再说明“那天有日程安排”！',
        display: '미안해요, 그날은 일정이 있어요.',
        gloss: '不好意思，那天我有安排。',
        body: '还记得第 146 课的社交避雷吗？朋友约你周六出门，就算撞期了也绝不能干巴巴回一句 안 가요.（我不去）。韩国人最常用、最顾全情面的三连招是：① 温和致歉 미안해요（对平辈朋友；对老师/长辈换 죄송합니다）；② 用话题助词对比那一天 그날은（至于那天嘛，注意 그날 连写！）；③ 说明有日程 일정이 있어요.（所以去不了 못 가요.）！',
        diagram: null,
        audio: demoAudio('미안해요, 그날은 일정이 있어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '高情商补救：立刻用 -(으)ㄹ 수 있어요? 顺势约改期！',
        display: '일요일에 만날 수 있어요?',
        gloss: '星期日能见面吗？',
        body: '推辞完当天之后，如果你其实很想见这位朋友，紧接着用刚学完的 -(으)ㄹ 수 있어요? 主动抛出一个备选时间：일요일에 만날 수 있어요?（星期日能见面吗？）。对方一听立刻感受到你的诚意！',
        diagram: null,
        audio: demoAudio('일요일에 만날 수 있어요?')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '拓展周末兴趣词库：聊旅行、拍照、爬山与看韩剧！',
        display: '저는 여행과 사진을 좋아해요.',
        gloss: '我喜欢旅行和拍照。',
        body: '韩国人闲聊周末最常提的几大国民爱好：등산（爬山，韩国人周末超爱登山！）、드라마（看韩剧）、여행（旅行）、사진（拍照）、독서（阅读）。把它们和第 156 课的并列助词串起来：저는 여행과 사진을 좋아해요.（我喜欢旅行和拍照），话题瞬间打开！',
        diagram: null,
        audio: demoAudio('저는 여행과 사진을 좋아해요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '“미안해요”和“죄송합니다 / 죄송해요”有什么礼貌级别差异？',
          body: '미안해요 温和亲切，适合对同龄朋友、同学、平辈同事或熟人使用；面对老师、教授、上司、陌生客人或犯了较严重失误时，一定要升级用更恭敬的 죄송합니다 / 죄송해요！',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'weekend-refusal-tone',
          title: '拒绝朋友周末邀约时直接说 토요일에 안 가요.（生硬伤感情）',
          body: '推辞朋友邀约时，先致歉（미안해요）+ 交代客观安排（일정이 있어요）+ 客观不能（못 가요 / 갈 수 없어요）或提出改期（일요일에 만날 수 있어요?）才礼貌得体。',
          counterExample: '토요일에 안 가요.（冷漠生硬）→ 미안해요, 그날은 일정이 있어요.（温和礼貌）。',
          backStep: 2
        },
        {
          id: 'scene6-grammar-slip',
          title: '在真实对话综合运用时漏掉 수 空格、写错 거에요 或第三人称误用 싶어요',
          body: '真实对话里同时用到四种句型，落笔务必自检：거예요（写 예）、수 前后空格、第三人称 싶어 해요、移动目的 -(으)러！',
          counterExample: '일요일에 만날수 있어요?（漏空格）→ 일요일에 만날 수 있어요?（规范）。',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '“그날（那天）”为什么不空格，“그 사람（那个人）”却要空格？',
        a: '因为 그날 经过长期高频使用，已经被《标准国语大词典》收录为一个独立合成词（同理 이날 这天），所以规范连写；而 그 사람 / 그 카페 等自由组合的“指示词 + 名词”则照常空一格！'
      },
      {
        q: '“등산하다（爬山）”也是可拆的 N하다 动词吗？',
        a: '是的！등산（登山）是独立名词，所以“周末打算去爬山”可以说 주말에 등산할 거예요. 或 주말에 등산하러 갈 거예요.，否定短形则是 등산 안 해요.！'
      }
    ],
    l1Trap: '中文回复朋友改约常直接说“周六我不行，周日行”，翻成韩语别忘先加一句缓冲致歉 미안해요，再说明那天有安排，最后用 -(으)ㄹ 수 있어요? 礼貌征询！',
    compareJa: {
      text: '日语朋友间委婉推辞同样是「ごめん、その日は予定があって… 日曜日なら会える？（미안해요, 그날은 일정이 있어요. 일요일에 만날 수 있어요?）」，两国在改约沟通上的柔和礼貌策略高度一致！',
      examples: [
        ['ごめんなさい、その日は予定があります。', '미안해요, 그날은 일정이 있어요.'],
        ['日曜日に会えますか。', '일요일에 만날 수 있어요?']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'register',
        backStep: 2,
        trapId: 'weekend-refusal-tone',
        prompt: '韩国同学热情约你这周六一起去爬山，但你周六正好已有安排，哪一句回复情商最高、最得体？',
        audio: null,
        choices: [
          choice('미안해요, 그날은 일정이 있어요. 일요일에 만날 수 있어요?', true, '高情商满分！温和致歉 + 说明日程 + 主动提改期，既礼貌又让对方开心。', 2),
          choice('토요일에 등산 안 가요.', false, '直接回复 안 가요 听起来像“我不想跟你去”，显得冷漠失礼。请用致歉、说明日程或改期来委婉回应。回看第 2 步。', 2),
          choice('미안해요, 그날은 일정이 없어요.', false, '없어요 意思是“没有日程安排”，跟你要推辞的意思正好相反。把 없어요 改成 있어요.。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'spacing',
        backStep: 3,
        trapId: 'scene6-grammar-slip',
        prompt: '下面哪两句周末聊天的拼写和空格 100% 符合规范？',
        audio: null,
        choices: [
          choice('일요일에 만날 수 있어요? / 주말에 영화를 보러 갈 거예요.', true, '全部规范！依存名词 수 前后空一格，移动目的 보러 配 갈 거예요. 无懈可击。', 3),
          choice('일요일에 만날수 있어요? / 주말에 영화를 보러 갈 거에요.', false, '两句各有正字硬伤：만날 和 수 之间漏了空格，거예요 也错写成了 거에요。核对第 1–3 步规范。回看第 3 步。', 3),
          choice('일요일에 만나을 수 있어요? / 주말에 영화를 보으러 갈 거예요.', false, '만나다 和 보다 都是无收音动词，不能多加 으。分别应写作 만날 수 和 보러。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 2,
        trapId: 'weekend-refusal-tone',
        prompt: '给导师发短信道歉改约时，把「미안해요」换成下面哪一个词才符合对长辈/师长的礼貌？',
        audio: null,
        choices: [
          choice('죄송합니다 / 죄송해요', true, '分寸拿捏太准了！미안해요 留给朋友平辈，对导师和长辈请稳用 죄송합니다 / 죄송해요。', 2),
          choice('반갑습니다', false, '반갑습니다 意思是“很高兴见到您”，不是道歉。向导师道歉请改用 죄송합니다。回看第 2 步。', 2),
          choice('괜찮아요', false, '괜찮아요 意思是“没关系”，通常用来回应别人的道歉。向导师致歉请用 죄송합니다。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'scene6-grammar-slip',
      prompt: '发出周末邀约：写出“星期六一起去散步吧。”（星期六 + 时间助词 + 一起 + 散步的移动目的 + 去，加半角句号）',
      accepted: ['토요일에 같이 산책하러 가요.'],
      acceptableNotes: '具体星期贴 에，接腭化副词“一起”，하다 动词接移动目的 -러 配 가요.。',
      hint: '依次组装「星期六 + 时间助词 + 一起 + 散步(移动目的) + 去」！',
      modelWhy: '时间词、副词与移动目的句型自然串联发出轻松邀约。',
      rubric: ['산책하러 与 같이 拼写准确。', '全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'weekend-refusal-tone',
        prompt: '延时回忆：委婉说明周六撞期——“不好意思，星期六我有日程。”（平辈道歉 + 逗号 + 星期六话题对比 + 日程 + 主格 + 有）',
        accepted: ['미안해요, 토요일은 일정이 있어요.'],
        acceptableNotes: '平辈温和致歉后加半角逗号空一格，星期六贴话题助词强调对比，“日程”有收音贴闭音节主格配 있어요.。',
        hint: '逗号后记得空一格！给“星期六”贴闭音节话题助词，“日程（일정）”末格有收音 ㅇ。',
        modelWhy: '平辈道歉缓冲，话题对比锁定周六，客观说明日程安排。',
        rubric: ['逗号空格与 일정이 있어요. 准确。', '话题助词与半角句号规范。']
      },
      {
        id: 'd4',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'scene6-grammar-slip',
        prompt: '间隔复测：礼貌询问改期——“星期日下午能见面吗？”（星期日 + 下午 + 时间助词 + 见面 + 能够吗，加半角问号）',
        accepted: ['일요일 오후에 만날 수 있어요?'],
        acceptableNotes: '一串时间词只在末尾“下午”后贴一个 에，见面补 ㄹ 后空一格接 수 ␣ 있어요?。',
        hint: '记住时间助词只贴在最后的“下午”后面，依存名词 수 前后各空一格！',
        modelWhy: '末尾时间词贴 에，配能力可能疑问句礼貌协商改期。',
        rubric: ['时间助词位置与 수 双空格准确。', '拼写与半角问号无误。']
      },
      {
        id: 'd11',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'scene6-grammar-slip',
        prompt: '远期保持：写出周末计划——“周末打算去看大海。”（周末 + 时间助词 + 大海 + 宾格 + 看的移动目的 + 去的将来计划）',
        accepted: ['주말에 바다를 보러 갈 거예요.'],
        acceptableNotes: '周末贴时间助词，“大海”贴开音节宾格，“看”直贴 -러 接“去”的将来计划。',
        hint: '把移动目的“去看”和将来计划“打算去（注意 거예요. 拼写）”连在一起！',
        modelWhy: '移动目的词尾与将来计划移动动词自然融合表达周末出行计划。',
        rubric: ['보러 갈 거예요. 拼写与空格无误。', '助词与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'scene6-grammar-slip',
        prompt: '错后变式：转述朋友愿望——“朋友想一起游泳。”（朋友 + 主格 + 一起 + 游泳 + 第三人称愿望）',
        accepted: ['친구가 같이 수영하고 싶어 해요.'],
        acceptableNotes: '第三人称主语“朋友”必须用动词形愿望 -고 ␣ 싶어 ␣ 해요.。',
        hint: '主语是第三人称“朋友”，游泳直连 -고 后务必用第三人称愿望形式！',
        modelWhy: '第三人称主语配腭化副词与动词形愿望表达。',
        rubric: ['第三人称 싶어 해요. 拼写与全部空格准确。', '主格与半角句号规范。']
      },
      {
        id: 'v2',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 4,
        trapId: 'scene6-grammar-slip',
        prompt: '错后变式：写出周末安排——“我周末打算读书（阅读）。”（谦称我话题 + 周末时间助词 + 阅读 + 宾格 + 做的将来计划）',
        accepted: ['저는 주말에 독서를 할 거예요.'],
        acceptableNotes: '“阅读（독서）”无收音贴开音节宾格，“做”补 ㄹ 后空一格接正字 거예요.。',
        hint: '本题拆写“阅读 + 开音节宾格 + 할 + 空格 + 거예요.”，注意 예 拼写！',
        modelWhy: '话题、时间、宾格与将来计划句尾工整组合。',
        rubric: ['할 거예요. 拼写与空格准确。', '全部助词与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['阅读：聊天记录改期时间与地点确认', '语用：周末邀约、婉拒与重新约期']
    }
  },

  // Lesson 173: l1-future-wish-clinic — 辨析小诊所：가고 싶어요 vs 갈 거예요 vs 갈 수 있어요 vs 가러 가요
  {
    lessonNo: 173,
    lessonId: 'l1-future-wish-clinic',
    stage: 'topik1-1',
    unitId: 'u1-10',
    edition: 1,
    title: '诊所：愿望 vs 计划 vs 能力 vs 移动目的四连辨',
    focus: '用同一个 ㄹ 收音动词 만들다 串起四种句型一次看穿接续规律，彻底清扫 거에요 / 할수 / 三称 싶어요 / 놀으러 四大雷区',
    goal: "用同一个动词分清计划、能力、愿望和移动目的。课内写一条计划，并在不同场景复习；其余三种表达各有一道独立挑战，不计入计划的复习成绩。",
    prerequisites: ['l1-future-eul-geoyeyo', 'l1-abil-eul-su-itta', 'l1-want-go-sipta', 'l1-purpose-euro-gada'],
    register: ['해요체'],
    vocabNew: [
      { ko: '만들다', pos: '动词', zh: '制作（本课 ㄹ 词干四连变核心示范词）', role: 'productive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-formal-question-l-drop' },
      { ko: '살다', pos: '动词', zh: '居住、生活（ㄹ 词干示范）', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-haeyo-ayo' },
      { ko: '열다', pos: '动词', zh: '打开（ㄹ 词干示范）', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-formal-question-l-drop' },
      { ko: '팔다', pos: '动词', zh: '卖（ㄹ 词干示范）', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-formal-question-l-drop' }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '体检第 1 项（已定计划）：내일 빵을 만들 거예요.（打算做——ㄹ 不加 을！）',
        display: '내일 빵을 만들 거예요.',
        gloss: '明天打算做面包（计划）。',
        body: '今天用同一个 ㄹ 收音动词 만들다（做）给整个单元 1.10 做一次全面体检！当你心里已经定好明天要动手做了，用计划句型 -(으)ㄹ 거예요：내일 빵을 만들 거예요.。顺手查三处病灶：① ㄹ 词干直接留用原 ㄹ，绝不加 을；② 거예요 前空一格；③ 末尾写 예（绝不写 거에요/꺼예요）！',
        diagram: [
          'matrix',
          '单元 1.10 四大句型语义与 ㄹ 词干接续体检总表',
          ['核心含义', '句型骨架', 'ㄹ 词干（만들다）零失误示范'],
          ['1. 已定计划 / 推测', '-(으)ㄹ ␣ 거예요.', '내일 빵을 만들 거예요.（明天要做）'],
          ['2. 客观能力 / 可行', '-(으)ㄹ ␣ 수 ␣ 있어요.', '저는 빵을 만들 수 있어요.（我会做）'],
          ['3. 内心愿望', '-고 ␣ 싶어요 / 싶어 해요.', '빵을 만들고 싶어요.（我想做）'],
          ['4. 移动目的', '-(으)러 ␣ 가요/와요.', '빵을 만들러 가요.（去做面包）']
        ],
        audio: demoAudio('내일 빵을 만들 거예요.')
      },
      {
        stepNo: 2,
        kind: 'contrast',
        title: '体检第 2 项（具备能力）：저는 빵을 만들 수 있어요.（会做/能做——수 双空格！）',
        display: '저는 빵을 만들 수 있어요.',
        gloss: '我会做面包（具备能力）。',
        body: '把 거예요 换成 수 있어요，意思瞬间从“明天打算做”变成“我掌握了这项能力、客观上做得到”：저는 빵을 만들 수 있어요.！体检重点只有一个：依存名词 수 的左右两边各空一格，绝不粘成 만들수있어요！',
        diagram: null,
        audio: demoAudio('저는 빵을 만들 수 있어요.')
      },
      {
        stepNo: 3,
        kind: 'contrast',
        title: '体检第 3 项（内心愿望）：빵을 만들고 싶어요.（想做，未必已安排！）',
        display: '빵을 만들고 싶어요.',
        gloss: '我想做面包（内心愿望）。',
        body: '想做一件事（-고 싶어요）和已经敲定计划（-(으)ㄹ 거예요）语气差很远：前者只是心痒痒想要去做，后者则是实打实排进了日程！体检重点：自己说我想用 싶어요，一旦主语换成朋友、弟弟等第三人称，立刻秒切 싶어 해요.！',
        diagram: null,
        audio: demoAudio('빵을 만들고 싶어요.')
      },
      {
        stepNo: 4,
        kind: 'contrast',
        title: '体检第 4 项（移动目的）：빵을 만들러 가요.（正迈腿奔赴去做！）',
        display: '빵을 만들러 가요.',
        gloss: '（正）去做面包（移动目的）。',
        body: '最后看移动目的 -(으)러 가요：说话时重点在于“迈开步子前往某地，去干那件事”！体检重点：① ㄹ 词干 만들다 直接接 -러（绝不写 만들으러！）；② 句尾必须是移动动词（가요/와요/다녀요），绝不接非移动动词！把这四句连读一遍，整个单元 1.10 彻底融会贯通！',
        diagram: null,
        audio: demoAudio('빵을 만들러 가요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '规律大总结：为什么 ㄹ 词干在 -(으)ㄹ、-(으)러、(으)로 里统统不加 으？',
          body: '今天你可以骄傲地发现一条贯穿整个韩语体系的超级底层规律：凡是以「(으)ㄹ」或「(으)로/러」开头的语法，遇上自带 ㄹ 收音的词干或名词（만들다 / 놀다 / 살다 / 지하철 / 연필）时，一律直接用现有的 ㄹ 衔接，永远不加 으！（而下一单元的 -(으)면 同样遵守这条 ㄹ 不加 으 铁律！）',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'four-way-meaning-mix',
          title: '把“想去（愿望）”“打算去（计划）”“能去（可行）”在语境里混用',
          body: '内心渴望但未必成行用 -고 싶어요；日程已定用 -(으)ㄹ 거예요；有条件或技能做得到用 -(으)ㄹ 수 있어요；正动身去某地办某事用 -(으)러 가요。',
          counterExample: '只是内心想去却说 갈 거예요.（变成已经定好要去了）→ 가고 싶어요.（表达愿望）。',
          backStep: 3
        },
        {
          id: 'clinic-four-typos',
          title: '四类高频形态硬伤回潮：거에요 / 할수 / 三称 싶어요 / 만들으러',
          body: '落笔 2 秒四连自查：① 거예요 写 예；② 수 前后空一格；③ 第三人称用 싶어 해요；④ ㄹ 词干直连不加 으！',
          counterExample: '만들을 거예요 / 만들수있어요 / 친구가 만들고 싶어요 / 만들으러 가요（全错！）→ 核对第 1–4 步正版。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '这四个句型可以两两叠加在同一个句子里吗？',
        a: '太可以了，而且超级地道！比如上一课刚写过的「바다를 보러 갈 거예요.（打算去看海）」就是「-(으)러（移动目的）+ -(으)ㄹ 거예요（将来计划）」叠加；还有「영화를 보러 가고 싶어요.（想去看电影）」是「-(으)러 + -고 싶어요」叠加！'
      },
      {
        q: '单元 1.10 学完后，下一步解锁什么？',
        a: '恭喜打通未来计划、能力、愿望与移动目的全套模块！下一个单元 1.11（第 174–179 课）我们将迎来阶段 1 最重要的语法跃升——六大核心连接词尾（并列 -고、转折 -지만、因果与先后 -아/어서、条件 -(으)면、选择 -거나/(이)나），让你从写单句正式跨入流利复合长句！'
      }
    ],
    l1Trap: '把四个刚学过的句型混在一张考卷里时，学习者最容易顾此失彼把 ㄹ 词干拼成 만들을 或把第三人称漏回 싶어요；用本课四连体检表逐项核对，一次清零！',
    compareJa: {
      text: '对比日语同一动词「作る」四连变：「作るつもりです（만들 거예요）」「作ることができます（만들 수 있어요）」「作りたいです（만들고 싶어요）」「作りに行きます（만들러 가요）」，语义与分工清晰一一对应！',
      examples: [
        ['明日パンを作るつもりです。', '내일 빵을 만들 거예요.'],
        ['パンを作りに行きます。', '빵을 만들러 가요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'clinic-four-typos',
        prompt: '下面哪一组用 ㄹ 词干「놀다（玩）」造出的四个句型全部零失误？',
        audio: null,
        choices: [
          choice('놀 거예요. / 놀 수 있어요. / 놀고 싶어요. / 놀러 가요.', true, '四连全对！ㄹ 词干在 -(으)ㄹ 和 -(으)러 前都不加 으，且全部空格与正字规范。', 1),
          choice('놀을 거예요. / 놀을 수 있어요. / 놀고 싶어요. / 놀으러 가요.', false, '三处踩中同一个 ㄹ 词干大坑：놀다 自带 ㄹ 收音，绝不能多加 을 或 으。核对第 1–4 步。回看第 1 步。', 1),
          choice('놀 거에요. / 놀수 있어요. / 놀고 싶어요. / 놀러 가요.', false, '前两项分别踩中 거에요 错拼和 수 漏空两个高频扣分点。改正为 놀 거예요. 与 놀 수 있어요.。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 3,
        trapId: 'four-way-meaning-mix',
        prompt: '朋友说自己“还没买票，只是心里很想去首尔”，最准确传达他这句话的是？',
        audio: null,
        choices: [
          choice('친구가 서울에 가고 싶어 해요.', true, '语义与人称双满分！只是内心渴望用愿望句型，且第三人称准确用 싶어 해요.。', 3),
          choice('친구가 서울에 가고 싶어요.', false, '语义选对了愿望，但主语是第三人称“朋友”，忘了升级成 싶어 해요.。请改用 가고 싶어 해요.。回看第 3 步。', 3),
          choice('친구가 서울에 갈 거예요.', false, '-(으)ㄹ 거예요 偏已定计划或推测，没能准确传达“心里很想去”的愿望义。改用愿望句型。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'clinic-four-typos',
        prompt: '下面哪一句体检发现有语法或正字错误，必须立即修正？',
        audio: null,
        choices: [
          choice('주말에 책을 읽으러 카페에 앉을 거예요.（-(으)러 误接非移动动词）', true, '一眼抓出病句！앉다（坐）不是移动动词，不能接在 읽으러 后面，应改为 카페에 갈 거예요.。', 4),
          choice('내일 빵을 만들 거예요.', false, '这句话完全正确！만들다 自带 ㄹ 不加 을，거예요 空格与拼写均规范。请另找病句。回看第 1 步。', 1),
          choice('저는 빵을 만들 수 있어요.', false, '这句话完全正确！만들 수 있어요 空格与 ㄹ 词干接续无懈可击。请另找病句。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: "p1",
      skill: "write",
      inputMode: "ime",
      format: "sentence",
      backStep: 1,
      trapId: "clinic-four-typos",
      prompt: "体检实战 1（已定计划）：写出“明天打算去首尔。”（明天 + 首尔 + 目的地助词 + 去的将来计划，加半角句号）",
      accepted: [
        "내일 서울에 갈 거예요."
      ],
      acceptableNotes: "“明天”不加助词，目的地贴 에，“去”补 ㄹ 空一格接正字 거예요.。",
      hint: "表达已定计划用 -(으)ㄹ ␣ 거예요.，注意 예 拼写与空格！",
      modelWhy: "时间词前置，目的地贴 에，无收音动词规范变将来计划。",
      rubric: [
        "갈 거예요. 正字与空格无误。",
        "助词与半角句号规范。"
      ],
      targetId: "future-plan",
      modality: "travel-plan"
    },
    revisit: [
      {
        id: "d1",
        skill: "write",
        inputMode: "ime",
        format: "sentence",
        backStep: 1,
        trapId: "clinic-four-typos",
        prompt: "你已为周末安排阅读。按「周末＋书（保留宾格助词）＋读」的顺序写：“周末打算读书。” 使用礼貌体，句末加半角句号。",
        accepted: [
          "주말에 책을 읽을 거예요."
        ],
        acceptableNotes: "本题只写计划；在计划句尾前留一个空格。",
        hint: "从“读”的词干读出末尾是什么收音，再决定加 ㄹ 还是 -을。",
        modelWhy: "읽- 末尾不是 ㄹ 单收音，而是 ㄺ 双收音，接 -을。周末后贴时间助词 에。",
        rubric: [
          "分辨要说的是已经作出的打算，而不是愿望、能力或移动目的。",
          "按词干末尾选接法，核对空格、거예요 的拼写与句号。"
        ],
        targetId: "future-plan",
        modality: "reading-plan"
      },
      {
        id: "d4",
        skill: "write",
        inputMode: "ime",
        format: "sentence",
        backStep: 1,
        trapId: "clinic-four-typos",
        prompt: "已经选好明天的交通方式。按「明天＋公交车（保留宾格助词）＋乘坐」的顺序写：“明天打算坐公交车。” 使用礼貌体，句末加半角句号。",
        accepted: [
          "내일 버스를 탈 거예요."
        ],
        acceptableNotes: "本题只写计划；在计划句尾前留一个空格。",
        hint: "比较「坐车」与「去某处」：交通工具在这里是乘坐的对象。",
        modelWhy: "타- 没有收音，把 ㄹ 写到 타 底下成为 탈；버스 后贴 를。",
        rubric: [
          "分辨要说的是已经作出的打算，而不是愿望、能力或移动目的。",
          "按词干末尾选接法，核对空格、거예요 的拼写与句号。"
        ],
        targetId: "future-plan",
        modality: "transport-plan"
      },
      {
        id: "d11",
        skill: "write",
        inputMode: "ime",
        format: "sentence",
        backStep: 1,
        trapId: "clinic-four-typos",
        prompt: "你已经选好明天的主食。按「明天＋面包（保留宾格助词）＋吃」的顺序写：“明天打算吃面包。” 使用礼貌体，句末加半角句号。",
        accepted: [
          "내일 빵을 먹을 거예요."
        ],
        acceptableNotes: "本题只写计划；在计划句尾前留一个空格。",
        hint: "先认出“吃”的词干末尾，再选将来计划的接法。",
        modelWhy: "먹- 有 ㄱ 收音，接 -을；빵 有收音，贴宾格 을。",
        rubric: [
          "分辨要说的是已经作出的打算，而不是愿望、能力或移动目的。",
          "按词干末尾选接法，核对空格、거예요 的拼写与句号。"
        ],
        targetId: "future-plan",
        modality: "meal-plan"
      }
    ],
    repairVariants: [
      {
        id: "v1",
        skill: "write",
        inputMode: "ime",
        format: "sentence",
        backStep: 1,
        trapId: "clinic-four-typos",
        prompt: "休息日已经决定去哪儿玩。按「周末＋公园（用表示动作地点的助词）＋玩」的顺序写：“周末打算在公园玩。” 使用礼貌体，句末加半角句号。",
        accepted: [
          "주말에 공원에서 놀 거예요."
        ],
        acceptableNotes: "本题只写计划；在计划句尾前留一个空格。",
        hint: "先分清公园是动作发生处还是移动终点，再看“玩”的词干末尾。",
        modelWhy: "“在公园玩”时公园是动作发生处，用 에서；놀- 自带 ㄹ，不再加 -을。",
        rubric: [
          "分辨要说的是已经作出的打算，而不是愿望、能力或移动目的。",
          "按词干末尾选接法，核对空格、거예요 的拼写与句号。"
        ],
        targetId: "future-plan",
        modality: "weekend-plan",
        use: "same-target-repair",
        changeType: "lexical"
      },
      {
        id: "v2",
        skill: "write",
        inputMode: "ime",
        format: "sentence",
        backStep: 1,
        trapId: "clinic-four-typos",
        prompt: "你已经把学习安排在明天。按「明天＋韩语（保留宾格助词）＋学习」的顺序写：“明天打算学韩语。”（用 공부하다） 使用礼貌体，句末加半角句号。",
        accepted: [
          "내일 한국어를 공부할 거예요."
        ],
        acceptableNotes: "本题只写计划；在计划句尾前留一个空格。",
        hint: "从 공부하다 去 다，检查词干最后一格有无收音。",
        modelWhy: "공부하- 没有收音，把 ㄹ 写到 하 底下；한국어 后贴宾格 를。",
        rubric: [
          "分辨要说的是已经作出的打算，而不是愿望、能力或移动目的。",
          "按词干末尾选接法，核对空格、거예요 的拼写与句号。"
        ],
        targetId: "future-plan",
        modality: "study-plan",
        use: "same-target-repair",
        changeType: "lexical"
      },
      {
        id: "v3",
        skill: "write",
        inputMode: "ime",
        format: "sentence",
        backStep: 2,
        trapId: "clinic-four-typos",
        prompt: "你要告诉别人自己不会开车。以「我」作话题，用 운전 和 하다，保留宾格助词。 使用礼貌体，句末加半角句号。",
        accepted: [
          "저는 운전을 할 수 없어요."
        ],
        acceptableNotes: "“开车（운전）”有收音贴闭音节宾格，“做”补 ㄹ 后空一格接 수，再空一格接 없어요.。",
        hint: "本题拆写“운전 + 闭音节宾格 + 할 + 空格 + 수 + 空格 + 없어요.”！",
        modelWhy: "谦称话题领起，闭音节宾语配 할 ␣ 수 ␣ 없어요.。",
        rubric: [
          "수 左右两格空格准确无误。",
          "助词与半角句号规范。"
        ],
        targetId: "clinic-ability",
        modality: "ability-report",
        use: "independent-challenge",
        changeType: "none"
      },
      {
        id: "v4",
        skill: "write",
        inputMode: "ime",
        format: "sentence",
        backStep: 3,
        trapId: "four-way-meaning-mix",
        prompt: "你要转述朋友的愿望：“朋友想去韩国。”保留主格和目的地助词。 使用礼貌体，句末加半角句号。",
        accepted: [
          "친구가 한국에 가고 싶어 해요."
        ],
        acceptableNotes: "第三人称主语“朋友”必须用动词形愿望 -고 ␣ 싶어 ␣ 해요.。",
        hint: "主语是第三人称“朋友”，切忌写成 싶어요！务必用第三人称愿望形式！",
        modelWhy: "第三人称主语强制触发动词形愿望 -고 싶어 해요.。",
        rubric: [
          "第三人称愿望形式与全部空格准确。",
          "主格、目的地助词与半角句号规范。"
        ],
        targetId: "clinic-wish",
        modality: "wish-report",
        use: "independent-challenge",
        changeType: "none"
      },
      {
        id: "v5",
        skill: "write",
        inputMode: "ime",
        format: "sentence",
        backStep: 4,
        trapId: "clinic-four-typos",
        prompt: "你要告诉别人去哪儿做什么：“去咖啡馆喝咖啡。”先写目的地，再写动作，保留助词。 使用礼貌体，句末加半角句号。",
        accepted: [
          "카페에 커피를 마시러 가요."
        ],
        acceptableNotes: "目的地“咖啡馆”贴 에，“喝（마시다）”无收音直贴 -러，收在移动动词 가요.。",
        hint: "句尾动词是移动动词“去”，目的地贴 에，“喝”词干无收音直贴 -러！",
        modelWhy: "目的地贴 에，无收音动词直贴 -러 配移动动词礼貌体。",
        rubric: [
          "카페에 与 마시러 拼写准确。",
          "全部空格与半角句号规范。"
        ],
        targetId: "clinic-purpose",
        modality: "purpose-outing",
        use: "independent-challenge",
        changeType: "none"
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['综合：将来/能力/愿望/移动目的四选一语法诊所', '正字：ㄹ 词干与空格清零测试']
    }
  },
  // ===========================================================================
  // Unit 1.11 (Lessons 174–179): 核心连接词尾（并列/转折/因果/先后/条件/选择）
  // ===========================================================================

  // Lesson 174: l1-conn-go — 并列与先后 -고
  {
    lessonNo: 174,
    lessonId: 'l1-conn-go',
    stage: 'topik1-1',
    unitId: 'u1-11',
    edition: 1,
    title: '并列与一般先后：连接词尾 -고',
    focus: '并列两种特点、按顺序说两件事，用 -고。并列身份时用 -(이)고。',
    goal: '能把两个短句接起来，并分清“作业和书”里的“和”与“做完作业睡了”里的“做”。',
    prerequisites: ['l1-dict-form-pos', 'l1-past-verb-adj'],
    register: ['해요체'],
    vocabNew: [
      { ko: '숙제하다', pos: '动词', zh: '做作业', role: 'productive', hanja: '宿題하다', reading: '[숙쩨하다]', ruleRef: '韩国语基础词典 숙제하다' },
      { ko: '일찍', pos: '副词', zh: '早、提早', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-neg-ji-anta' },
      { ko: '친절하다', pos: '形容词', zh: '亲切', role: 'receptive', hanja: '親切하다', reading: null, ruleRef: null, reviewOf: 'l1-haeyo-haeyo' },
      { ko: '깨끗하다', pos: '形容词', zh: '干净', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-haeyo-haeyo' }
    ],
    vocabLedger: [
      {
        'id':  'l1-conn-go-숙제하다',
        'ko':  '숙제하다',
        'hanja':  '宿題하다',
        'reading':  '[숙쩨하다]',
        'zh':  '做作业',
        'pos':  '动词',
        'role':  'productive',
        'tier':  'productive',
        'source':  '韩国语基础词典 숙제하다',
        'reviewOf':  null,
        'firstDemo':  4,
        'firstRequired':  'd1',
        'collocation':  '숙제하다',
        'register':  '해요체',
        'plannedRevisit':  [
          192,
          198,
          204
        ],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-go-일찍',
        'ko':  '일찍',
        'hanja':  null,
        'reading':  null,
        'zh':  '早、提早',
        'pos':  '副词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-neg-ji-anta',
        'firstDemo':  null,
        'firstRequired':  null,
        'collocation':  '일찍',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-go-친절하다',
        'ko':  '친절하다',
        'hanja':  '親切하다',
        'reading':  null,
        'zh':  '亲切',
        'pos':  '形容词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-haeyo-haeyo',
        'firstDemo':  null,
        'firstRequired':  'd4',
        'collocation':  '친절하고',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-go-깨끗하다',
        'ko':  '깨끗하다',
        'hanja':  null,
        'reading':  null,
        'zh':  '干净',
        'pos':  '形容词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-haeyo-haeyo',
        'firstDemo':  null,
        'firstRequired':  'p1',
        'collocation':  '깨끗해요',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '苹果有哪两个优点？',
        display: '사과가 싸고 맛있어요.',
        gloss: '苹果便宜又好吃。',
        body: '先说 사과가 싸요.（苹果便宜。）再说 맛있어요.（好吃。）两句说的是同一个苹果，第二次不用再说苹果。把 싸다 去掉 다，接 -고；后一句保留礼貌的结尾。听一遍，找到两个评价之间的 고。',
        diagram: [
          'matrix',
          '先看前半句在说什么',
          ['想表达', '拆开看', '连起来'],
          ['两个特点', '싸다 → 싸 + 고', '싸고 맛있어요.（便宜又好吃）'],
          ['两个动作', '먹다 → 먹 + 고', '밥을 먹고 학교에 갔어요.（吃饭后去了学校）'],
          ['两种身份', '학생 + 이다 → 학생이고', '저는 학생이고 친구는 회사원이에요.（我是学生，朋友是公司职员）'],
          ['仅列出两样东西', '숙제 + 하고 + 책', '숙제하고 책（作业和书）']
        ],
        audio: demoAudio('사과가 싸고 맛있어요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '先吃饭，再去学校',
        display: '밥을 먹고 학교에 갔어요.',
        gloss: '吃了饭（然后）去了学校。',
        body: '먹다 去掉 다，剩下 먹，这就是词干。有收音也直接加 고，不多写 으。先吃饭再上学，说的是已经发生的事，这里在最后把 가요 换成 갔어요 就够了。',
        diagram: null,
        audio: demoAudio('밥을 먹고 학교에 갔어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '说自己和朋友的身份',
        display: '저는 학생이고 친구는 회사원이에요.',
        gloss: '我是学生，朋友是公司职员。',
        body: '这里要连的是两个“谁是什么”。학생 有收音，学生“是”的 이 要保留，写 학생이고；의사（医生）无收音，可说 의사고 或 의사이고。换人说时用 저는、친구는 分别点出话题。',
        diagram: null,
        audio: demoAudio('저는 학생이고 친구는 회사원이에요.')
      },
      {
        stepNo: 4,
        kind: 'contrast',
        title: '同样写作 하고，怎么认？',
        display: '숙제를 하고 잤어요.',
        gloss: '做了作业然后睡了。',
        body: '看前面有没有 를。숙제하고 책 是“作业和书”。숙제를 하고 里，를 标出做什么，하 是“做”，고 连接动作。“做作业”也能用一个动词 숙제하다，不加 를，像 공부하다 那样变形。',
        diagram: null,
        audio: demoAudio('숙제를 하고 잤어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '前后都发生过，为什么有时也能听到两个过去时？',
          body: '若要分别交代两个人昨天做了什么，可以说 어제 저는 책을 읽었고 동생은 영화를 봤어요.（昨天我看了书，弟弟或妹妹看了电影。）읽었고 把第一件事也明说成过去。这里没要求先读完书才看电影。讲一个人接连做两件事时，先练第 2 步的写法。',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'noun-particle-on-pred',
          title: '看到中文的“又”就用名词助词',
          body: '问问自己：要连的是两样东西，还是两句评价？“便宜”和“好吃”都是评价。把 싸다 的 다 换成 고，不要在 싸 后加 와 或 하고。',
          counterExample: '사과가 싸와 맛있어요. → 사과가 싸고 맛있어요.（苹果既便宜又好吃。）',
          backStep: 1
        },
        {
          id: 'go-tense-and-noun',
          title: '学生后漏写“是”',
          body: '先还原“是学生”학생이다，去掉最后的 다，留下学生后面的 이，再接 고。别把名词 학생 当成能自行连接的动词。',
          counterExample: '학생고 → 학생이고；换成无收音的 의사 后可以说 의사고。',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '친구를 만나고 밥을 먹었어요. 能确定跟谁吃饭吗？',
        a: '不能。这句话说的是先见了朋友，后来吃了饭。两个人一起吃、分别之后自己吃都说得通。读日程题时，先标出两件事的顺序，不要凭一个 고 猜同伴。'
      },
      {
        q: '크다（大）、길다（长）接 -고，还要改变词干吗？',
        a: '不用。比如 크다 去 다 后是 크，后面直接接 고 得到 크고；길다 去 다 后是 길，接上去是 길고。不要先变成礼貌体再拼接。'
      }
    ],
    l1Trap: '中文的“和”不区分这些结构。先试着把前半句说完：如果是“便宜”或“做了”，就从词典形找词干；如果只是列两样东西，才用名词助词。',
    compareJa: {
      text: '下面的「て」都能译成 -고，第一句并列评价，第二句按时间排序。拼写时从韩语的词典形出发，不要照搬日语动词的变化。',
      examples: [
        ['リンゴが安くておいしいです。', '사과가 싸고 맛있어요.'],
        ['ご飯を食べて学校に行きました。', '밥을 먹고 학교에 갔어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'noun-particle-on-pred',
        prompt: '把“便宜（싸다）”和“好吃（맛있다）”连成一句“苹果便宜又好吃”，哪一句正确？',
        audio: null,
        choices: [
          choice('사과가 싸고 맛있어요.', true, '싸다 的词干是 싸，接 고 后，下一项可以直接说味道。', 1),
          choice('사과가 싸하고 맛있어요.', false, '这里的 싸 是形容词词干，不是名词。删去多出的 하，直接接 고。回看第 1 步。', 1),
          choice('사과가 싸와 맛있어요.', false, '와 同样是名词专用连接助词，不能修饰形容词。把 싸와 改回 싸고。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 3,
        trapId: 'go-tense-and-noun',
        prompt: '用判断句并列写出“我是学生，朋友是公司职员”，哪一句接续规范？',
        audio: null,
        choices: [
          choice('저는 학생이고 친구는 회사원이에요.', true, '学生后保留 이，再接 고，分别说出两个人的身份。', 3),
          choice('저는 학생고 친구는 회사원이에요.', false, '有收音名词 학생 做判断句并列时漏掉了判断词词干 이。请改写成 학생이고。回看第 3 步。', 3),
          choice('저는 학생하고 친구는 회사원이에요.', false, '하고 只能并列“我和朋友”两个名词，不能连接两个完整句子。判断句分句并列请用 이고。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 2,
        trapId: 'go-tense-and-noun',
        prompt: '昨天先吃了饭，再去了学校。用 -고 连接，按第 2 步的方式只在末尾标过去，选哪句？',
        audio: null,
        choices: [
          choice('밥을 먹고 학교에 갔어요.', true, '먹고 表明接着还有一件事，갔어요 表明此行已经发生。', 2),
          choice('밥을 먹으고 학교에 갔어요.', false, '-고 是辅音开头，不需要在有收音动词后多余插入 으。把 먹으고 改回 먹고。回看第 2 步。', 2),
          choice('밥을 먹었고 학교에 가요.', false, '把过去时错标在了前半句，句末反而写成了现在时 가요。把过去时移到句末写成 먹고…갔어요.。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      targetId: 'join-go',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'noun-particle-on-pred',
      prompt: '独立并列：用 -고 把两句合成“教室又大又干净。”（教室 + 主格 + 大 + -고 + 干净礼貌体，加半角句号）',
      accepted: ['교실이 크고 깨끗해요.'],
      acceptableNotes: '“大（크다）”遇辅音 -고 不脱 ㅡ，直接贴 -고 空一格接“干净”礼貌体。',
      hint: '大是 크다。去掉 다 后看看，遇到 고 还需要改写元音吗？',
      modelWhy: '闭音节主语贴主格，크다 直连 -고 不脱 ㅡ，配 하다 形容词礼貌体。',
      rubric: ['크고 保留 ㅡ 不误脱。', '主格、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        targetId: 'join-go',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'go-tense-and-noun',
        prompt: '按先后顺序写“喝了咖啡，然后做了作业。”（咖啡 + 宾格，喝用 -고；做作业用单个动词，过去礼貌体）',
        accepted: ['커피를 마시고 숙제했어요.'],
        acceptableNotes: '“喝”直接接 -고。做作业用一个动词，不拆成名词和宾格。',
        hint: '注意“喝”之后还要接一个动作。回看第 4 步里不带宾格的“做作业”，用它的过去礼貌体收尾。',
        modelWhy: '마시다 去掉 다，接 고。숙제하다 末尾和 공부하다 一样，过去礼貌体用 했어요。',
        rubric: ['前项保留 마시，接 -고。','后项用单个动词的过去礼貌体，检查空格与半角句号。']
      },
      {
        id: 'd4',
        targetId: 'join-go',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'noun-particle-on-pred',
        prompt: '间隔复测：写出“朋友又亲切又漂亮。”（朋友 + 主格 + 亲切 + -고 + 漂亮礼貌体）',
        accepted: ['친구가 친절하고 예뻐요.'],
        acceptableNotes: '“亲切”去 다 直连 -고，“漂亮（예쁘다）”遇 -어요 发生 ㅡ 脱落变 예뻐요.。',
        hint: '“亲切（친절하다）”直接把 다 换成 고，句尾“漂亮”记得 ㅡ 脱落！',
        modelWhy: '하다 形容词直连 -고，句末 ㅡ 脱落形容词变礼貌体。',
        rubric: ['친절하고 与 예뻐요. 均拼写无误。', '空格与半角句号规范。']
      },
      {
        id: 'd11',
        targetId: 'join-go',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'go-tense-and-noun',
        prompt: '按顺序写“运动后休息了。”把“运动”拆成“运动 + 宾格 + 做”，用本课的连接词尾，再用过去礼貌体说“休息”。',
        accepted: ['운동을 하고 쉬었어요.'],
        acceptableNotes: '前句拆写“运动 + 闭音节宾格 + 하고”，句末“休息”变过去时 쉬었어요.。',
        hint: '第一件事有一个“做”的动作。第二件事从 쉬다 出发，想想过去时怎么写。',
        modelWhy: '前半句的 하 是“做”，고 连接两件事；쉬다 去掉 다 加 었어요，表示已经休息过。',
        rubric: ['하고 与 쉬었어요. 拼写准确。', '全部空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        targetId: 'join-go',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'go-tense-and-noun',
        prompt: '错后变式：用判断句并列写出“我是中国人，朋友是韩国人。”（谦称我话题 + 中国人 + 이고 + 朋友话题 + 韩国人判断句）',
        accepted: ['저는 중국 사람이고 친구는 한국 사람이에요.'],
        acceptableNotes: '“人（사람）”末格有收音 ㅁ，前句贴 이고，后句贴 이에요.。',
        hint: '记住“中国 ␣ 人”“韩国 ␣ 人”中间有空格，사람 有收音前句贴 이고！',
        modelWhy: '双话题对比配闭音节判断句并列 이고 与 이에요.。',
        rubric: ['사람이고 与 사람이에요. 拼写准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'v2',
        targetId: 'join-go',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'go-tense-and-noun',
        prompt: '错后变式：写出“吃了早饭然后出发了。”（早饭 + 宾格 + 吃 + -고 + 出发过去时）',
        accepted: ['아침을 먹고 출발했어요.'],
        acceptableNotes: '“早饭（아침）”有收音贴闭音节宾格，“吃”直连 -고，过去时落句末 출발했어요.。',
        hint: '“早饭”末格有收音 ㅁ，顺序前句直连 -고，句末“出发”变过去时！',
        modelWhy: '闭音节宾语配先后 -고，过去时统一由句末 하다 动词承担。',
        rubric: ['먹고 与 출발했어요. 时态准确。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：-고 与名词判断句 -(이)고','阅读：事件先后顺序梳理']
    }
  },

  // Lesson 175: l1-conn-jiman — 明确转折 -지만
  {
    lessonNo: 175,
    lessonId: 'l1-conn-jiman',
    stage: 'topik1-1',
    unitId: 'u1-11',
    edition: 1,
    title: '明确转折：连接词尾 -지만',
    focus: '用 -지만 说出和预期不同的另一面。分两句说时，可以在后一句开头用 하지만。',
    goal: '能向朋友介绍商品的优缺点，也能说清昨天和今天有什么不同。',
    prerequisites: ['l1-past-verb-adj', 'l1-conn-go'],
    register: ['해요체'],
    vocabNew: [
      { ko: '하지만', pos: '副词', zh: '但是（句首独立副词，本课一句中不用它重复表示转折）', role: 'receptive', hanja: null, reading: null, ruleRef: null, reviewOf: 'l1-diary-past-practice' },
      { ko: '그렇지만', pos: '副词', zh: '虽说如此，但是（句首独立转折副词）', role: 'receptive', hanja: null, reading: null, ruleRef: null },
      { ko: '일', pos: '名词', zh: '工作、事情', role: 'productive', hanja: null, reading: null, ruleRef: null },
      { ko: '어렵다', pos: '形容词', zh: '难（遇辅音 -지만 不变：어렵지만！）', role: 'receptive', hanja: null, reading: '[어렵따]', ruleRef: '标准发音法第 23 条（紧音化）', reviewOf: 'l1-neg-frequency' }
    ],
    vocabLedger: [
      {
        'id':  'l1-conn-jiman-하지만',
        'ko':  '하지만',
        'hanja':  null,
        'reading':  null,
        'zh':  '但是（句首独立副词，本课一句中不用它重复表示转折）',
        'pos':  '副词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-diary-past-practice',
        'firstDemo':  1,
        'firstRequired':  'c1',
        'collocation':  '하지만',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-jiman-그렇지만',
        'ko':  '그렇지만',
        'hanja':  null,
        'reading':  null,
        'zh':  '虽说如此，但是（句首独立转折副词）',
        'pos':  '副词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '国立国语院《韩国语基础词典》',
        'reviewOf':  null,
        'firstDemo':  1,
        'firstRequired':  null,
        'collocation':  '그렇지만',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-jiman-일',
        'ko':  '일',
        'hanja':  null,
        'reading':  null,
        'zh':  '工作、事情',
        'pos':  '名词',
        'role':  'productive',
        'tier':  'productive',
        'source':  '国立国语院《韩国语基础词典》',
        'reviewOf':  null,
        'firstDemo':  4,
        'firstRequired':  'd4',
        'collocation':  '일이 있어요',
        'register':  '해요체',
        'plannedRevisit':  [
          194,
          198,
          204
        ],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-jiman-어렵다',
        'ko':  '어렵다',
        'hanja':  null,
        'reading':  '[어렵따]',
        'zh':  '难（遇辅音 -지만 不变：어렵지만！）',
        'pos':  '形容词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-neg-frequency',
        'firstDemo':  3,
        'firstRequired':  'c3',
        'collocation':  '어렵지만',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '贵，可还是想点',
        display: '비싸지만 맛있어요.',
        gloss: '虽然贵，但是好吃。',
        body: '朋友问：“这么贵，味道怎么样？”先说价格 비싸다（贵），去掉 다 接 지만，提示对方接下来要听另一面的评价。空一格，接上 맛있어요（好吃）。若另起一句，再用 하지만 或 그렇지만（不过）。',
        diagram: [
          'matrix',
          '接在什么后面？',
          ['前项', '拆开看', '连起来'],
          ['现在的评价', '비싸다 → 비싸 + 지만', '비싸지만 맛있어요.（贵，但好吃）'],
          ['过去的事情', '바빴어요 → 바빴 + 지만', '어제는 바빴지만 오늘은 쉬어요.（昨天忙，今天休息）'],
          ['判断身份', '학생이다 → 학생이 + 지만', '학생이지만 일을 해요.（虽然是学生，但也工作）'],
          ['分成两句说', '前一句说完，再另起一句', '비싸요. 하지만 맛있어요.（贵。不过好吃。）']
        ],
        audio: demoAudio('비싸지만 맛있어요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '昨天忙，今天休息',
        display: '어제는 바빴지만 오늘은 쉬어요.',
        gloss: '昨天很忙，但是今天休息。',
        body: '昨天和今天各接 는，提示听者把这两天放在一起比。昨天忙已经是过去：바빴어요 去掉礼貌结尾 어요，保留 바빴，再接 지만。今天的 쉬어요 不用改成过去。',
        diagram: null,
        audio: demoAudio('어제는 바빴지만 오늘은 쉬어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '难和远都要保留收音',
        display: '한국어는 어렵지만 재미있어요.',
        gloss: '韩语虽然难，但是很有趣。',
        body: '遇到 지만，어렵다（难）去 다 后的 ㅂ 留着，写 어렵지만。再试试 멀다（远）：去 다 后还剩 멀，写 멀지만。两种情况下都不用另加元音。',
        diagram: null,
        audio: demoAudio('한국어는 어렵지만 재미있어요.')
      },
      {
        stepNo: 4,
        kind: 'contrast',
        title: '虽然是学生，也上班',
        display: '학생이지만 일을 해요.',
        gloss: '虽然是学生，但是在工作。',
        body: '学生是名词，학생이다 去 다 接 지만，得到 학생이지만。无收音可省 이，如 가수지만（虽然是歌手）。일 是工作或事情；일을 해요 是工作，일이 있어요 是有事。',
        diagram: null,
        audio: demoAudio('학생이지만 일을 해요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '“비싸요. 하지만 맛있어요.”和“비싸지만 맛있어요.”有什么语气区别？',
          body: '听听在哪里停下来。비싸요 到 요 就说完了，听者可以接话；하지만（不过）另起一句。비싸지만 还没说完，听者会等你接着说另一个评价。和朋友聊饭菜，两种都合适。',
          backStep: 1
        }
      ],
      traps: [
        {
          id: 'double-but-trap',
          title: '一句里把转折说了两遍',
          body: '想想前半句是否已经结束。如果用了 비싸지만，直接接味道；如果用了 비싸요. 才在下一句开头接 하지만。',
          counterExample: '비싸지만 하지만 맛있어요. → 비싸지만 맛있어요.（贵，但好吃。）',
          backStep: 4
        },
        {
          id: 'jiman-stem-or-noun',
          title: '为什么 학생 后要加 이，멀 后却不用？',
          body: '学生是名词，先把它还原成“是学生”학생이다。远本来就是形容词 멀다。两种情况最后一步相同，去掉 다，再接 지만。',
          counterExample: '학생지만 → 학생이지만；머지만 → 멀지만。',
          backStep: 3
        }
      ]
    },
    faq: [
      {
        q: '“비싸지만”后面要不要加逗号？',
        a: '这两个短分句之间空一格就好：비싸지만 맛있어요.。지만 要紧跟前面的词干，后面的评价从下一个词开始写。'
      },
      {
        q: '“그렇지만”和“하지만”有什么区别？',
        a: '在本课两句话的例子中，都可以放在第二句话开头。그렇지만 可理解为“虽说如此，不过……”，承接前一句；하지만 就是“但是”。这两个词都自己成词，与后面的内容之间留空。'
      }
    ],
    l1Trap: '中文常用“虽然……但是……”两处呼应。韩语合成一句时，前半的 -지만 已经表示转折，别习惯性地再补一个“但是”。',
    compareJa: {
      text: '日语「高いけれど」和韩语 비싸지만 都在前一项末尾提示下文有转折。说昨天和今天的差别时，两种语言都可以只把昨天的事说成过去。',
      examples: [
        ['高いけれどおいしいです。', '비싸지만 맛있어요.'],
        ['昨日は忙しかったけれど今日は休みます。', '어제는 바빴지만 오늘은 쉬어요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 4,
        trapId: 'double-but-trap',
        prompt: '把“虽然贵，但是好吃”合成一句韩语复合句，哪一句最地道且无冗余？',
        audio: null,
        choices: [
          choice('비싸지만 맛있어요.', true, '第一个评价以 -지만 连接，后一个评价直接跟上。', 1),
          choice('비싸지만 하지만 맛있어요.', false, '本句里 -지만 已经提示转折，多了一个 하지만。删掉 하지만 即可。回看第 4 步。', 4),
          choice('비싸지마 맛있어요.', false, '最后一个音节漏掉了收音 ㄴ，意思不再是转折。把 마 补成 만。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 2,
        trapId: 'jiman-stem-or-noun',
        prompt: '想表达“昨天很忙，但今天休息”（前过去、后现在），下面哪一句时态准确？',
        audio: null,
        choices: [
          choice('어제는 바빴지만 오늘은 쉬어요.', true, '바빴지만 表示忙是昨天的事，쉬어요 则说今天。', 2),
          choice('어제는 바쁘지만 오늘은 쉬어요.', false, '时间词是“昨天（어제）”，前句却漏掉了过去时标记。请把 바쁘지만 改成 바빴지만。回看第 2 步。', 2),
          choice('어제는 바빠지만 오늘은 쉬어요.', false, '바빠 是从现在礼貌体去掉 요 得来的，不表示过去。请改写成 바빴지만。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 3,
        trapId: 'jiman-stem-or-noun',
        prompt: '把「멀다（远）」「어렵다（难）」「학생（学生）」分别接上转折 -지만，哪一组全对？',
        audio: null,
        choices: [
          choice('멀지만 / 어렵지만 / 학생이지만', true, '全对！遇辅音 -지만 时 ㄹ 和 ㅂ 都不变形，有收音名词准确补上 이지만。', 3),
          choice('머지만 / 어렵지만 / 학생이지만', false, '멀다 去 다 后是 멀，接 -지만 时保留 ㄹ。把 머지만 改回 멀지만。回看第 3 步。', 3),
          choice('멀지만 / 어렵지만 / 학생지만', false, '闭音节名词 학생 接转折时漏掉了判断词词干 이。请改写成 학생이지만。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      targetId: 'contrast-jiman',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'double-but-trap',
      prompt: '看到一个很小、价格却很高的包。写“包虽然小，但是贵。”（包 + 主格，小用 -지만，贵用礼貌体，加半角句号）',
      accepted: ['가방이 작지만 비싸요.'],
      acceptableNotes: '“小（작다）”直连 -지만，空一格接“贵”的缩约礼貌体，不叠用 하지만。',
      hint: '直接把“小”的 다 换成 -지만，空一格接“贵”的日常礼貌体，别多加 하지만！',
      modelWhy: '闭音节主语贴主格，形容词直连 -지만 引出相反评价。',
      rubric: ['작지만 拼写准确且不叠用 하지만。', '空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        targetId: 'contrast-jiman',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'jiman-stem-or-noun',
        prompt: '刚看完一部长片。写“电影虽然长，但看得很有趣。”（电影 + 主格；用现在的特征“长”接 -지만，只有“有趣”用过去礼貌体）',
        accepted: ['영화가 길지만 재미있었어요.'],
        acceptableNotes: '“长（길다）”遇辅音 -지만 保留 ㄹ，句末“有趣”变过去时 재미있었어요.。',
        hint: '“长”去 다 后还有 ㄹ。再想想 재미있다 加过去结尾时，있 后面接什么。',
        modelWhy: 'ㄹ 形容词保留 ㄹ 直连 -지만，句末用过去时评价看过的电影。',
        rubric: ['길지만 保留 ㄹ，재미있었어요. 拼写准确。', '主格、空格与半角句号规范。']
      },
      {
        id: 'd4',
        targetId: 'contrast-jiman',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'jiman-stem-or-noun',
        prompt: '说说昨天和今天的不同：“昨天有事，但今天休息。”（昨天和今天分别加话题助词；事情 + 主格，有用过去时接 -지만；休息用现在礼貌体）',
        accepted: ['어제는 일이 있었지만 오늘은 쉬어요.'],
        acceptableNotes: '表示有事时，把“事情”用主格标出。昨天的事用 있다 的过去式连接，今天的安排用现在礼貌体。',
        hint: '第 4 步里有“有事”的说法。把“有”改成过去，去掉礼貌结尾再加转折词尾。',
        modelWhy: '일 末尾是 ㄹ，主格用 이。있었어요 去掉 어요 留下 있었，再接 지만。两个时间词分别用 는 对照。',
        rubric: ['有事用主格标出事情，转折前保留过去标记。','两处时间话题、空格及半角句号准确。']
      },
      {
        id: 'd11',
        targetId: 'contrast-jiman',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'jiman-stem-or-noun',
        prompt: '远期保持：写出“图书馆虽然远，但是经常去。”（图书馆 + 主格 + 远 + -지만 + 经常 + 去）',
        accepted: ['도서관이 멀지만 자주 가요.'],
        acceptableNotes: '“远（멀다）”遇辅音 -지만 保留 ㄹ，空一格接频率副词“经常”与“去”。',
        hint: '把“远”去掉 다，保留最后的收音。“经常”是第 147 课的频率副词，放在“去”的前面。',
        modelWhy: 'ㄹ 形容词保留 ㄹ 接 -지만，配频率副词与动词礼貌体。',
        rubric: ['멀지만 保留 ㄹ 与 자주 拼写准确。', '全部空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        targetId: 'contrast-jiman',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'double-but-trap',
        prompt: '换一种口味：“肉我不吃，但水果我喜欢。”（肉和水果分别用话题助词，短否定“吃”接 -지만，喜欢用礼貌体，不写“我”）',
        accepted: ['고기는 안 먹지만 과일은 좋아해요.'],
        acceptableNotes: '前句“不吃”用短否定 안 먹지만，前后宾语分别贴对比话题助词 는 / 은。',
        hint: '用两个话题助词对比“肉”和“水果”，前句“不吃”把 안 放 먹지만 前面空一格！',
        modelWhy: '把肉和水果分别提出来比较，否定只管“吃”，不影响后面的“喜欢”。',
        rubric: ['안 먹지만 拼写与双话题助词无误。', '全部空格与半角句号规范。']
      },
      {
        id: 'v2',
        targetId: 'contrast-jiman',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'double-but-trap',
        prompt: '错后变式：写出“虽然累，但是做作业。”（累 + -지만 + 作业 + 宾格 + 做）',
        accepted: ['피곤하지만 숙제를 해요.'],
        acceptableNotes: '“累（피곤하다）”直连 -지만，空一格接“作业 + 开音节宾格 + 해요.”。',
        hint: '“累”直连 -지만，后半句写“作业 + 宾格 + 做（礼貌体）”。',
        modelWhy: '하다 形容词直连 -지만，引出克服困难的后续动作。',
        rubric: ['词干直连转折词尾且不叠用句首转折副词。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：-지만 过去/现在接续与禁叠 하지만', '阅读：商品/场所优缺点对比句']
    }
  },

  // Lesson 176: l1-conn-aseo-cause — 解释原因和表达歉意 -아/어서（因果）
  {
    lessonNo: 176,
    lessonId: 'l1-conn-aseo-cause',
    stage: 'topik1-1',
    unitId: 'u1-11',
    edition: 1,
    title: '解释原因与表达歉意：因果 -아/어서',
    focus: '用 -아/어서 把原因放在结果、道歉或感谢之前；说“因为是……”用 -(이)라서。',
    goal: '能向同学解释为什么没来、给迟到道歉，并说出为什么在这里不把原因写成过去式。',
    prerequisites: ['l1-haeyo-eu-drop', 'l1-greetings-chunks', 'l1-past-verb-adj'],
    register: ['해요체', '하십시오체'],
    vocabNew: [
      { ko: '고마워요', pos: '形容词', zh: '谢谢、感谢（对平辈朋友温和道谢；고맙다 礼貌体预览）', role: 'receptive', hanja: null, reading: null, ruleRef: null },
      { ko: '교통', pos: '名词', zh: '交通', role: 'productive', hanja: '交通', reading: '[교통]', ruleRef: '国立国语院《韩国语基础词典》교통' },
      { ko: '늦다', pos: '动词', zh: '迟到、晚', role: 'receptive', hanja: null, reading: '[늗따]', ruleRef: '标准发音法第 9、23 条', reviewOf: 'l1-neg-ji-anta' },
      { ko: '죄송합니다', pos: '形容词', zh: '非常抱歉（正式致歉）', role: 'receptive', hanja: '罪悚합니다', reading: null, ruleRef: null, reviewOf: 's12-greet-thanks' }
    ],
    vocabLedger: [
      {
        'id':  'l1-conn-aseo-cause-고마워요',
        'ko':  '고마워요',
        'hanja':  null,
        'reading':  null,
        'zh':  '谢谢、感谢（对平辈朋友温和道谢；고맙다 礼貌体预览）',
        'pos':  '形容词',
        'role':  'receptive',
        'tier':  'chunk_only',
        'source':  '国立国语院《韩国语基础词典》',
        'reviewOf':  null,
        'firstDemo':  3,
        'firstRequired':  null,
        'collocation':  '고마워요',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-aseo-cause-교통',
        'ko':  '교통',
        'hanja':  '交通',
        'reading':  '[교통]',
        'zh':  '交通',
        'pos':  '名词',
        'role':  'productive',
        'tier':  'productive',
        'source':  '国立国语院《韩国语基础词典》교통',
        'reviewOf':  null,
        'firstDemo':  2,
        'firstRequired':  'v2',
        'collocation':  '교통이 복잡해요',
        'register':  '해요체',
        'plannedRevisit':  [
          194,
          198,
          200
        ],
        'observedRevisit':  [],
        'needsExposure':  true
      },
      {
        'id':  'l1-conn-aseo-cause-늦다',
        'ko':  '늦다',
        'hanja':  null,
        'reading':  '[늗따]',
        'zh':  '迟到、晚',
        'pos':  '动词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-neg-ji-anta',
        'firstDemo':  2,
        'firstRequired':  'v2',
        'collocation':  '늦어서',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-aseo-cause-죄송합니다',
        'ko':  '죄송합니다',
        'hanja':  '罪悚합니다',
        'reading':  null,
        'zh':  '非常抱歉（正式致歉）',
        'pos':  '形容词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  's12-greet-thanks',
        'firstDemo':  2,
        'firstRequired':  null,
        'collocation':  '늦어서 죄송합니다',
        'register':  '하십시오체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '为什么没能去？',
        display: '바빠서 못 갔어요.',
        gloss: '因为忙，所以没能去。',
        body: '先回答“为什么”：바빠요（忙）。把现在礼貌体末尾的 요 换成 서，就能接结果 못 갔어요（没能去）。再试：없어요 → 없어서（因为没有），피곤해요 → 피곤해서（因为累）。',
        diagram: [
          'matrix',
          '动词、形容词和名词分开看',
          ['前半句', '怎么接', '含义'],
          ['아프다 → 아파요', '아파 + 서', '아파서（因为生病）'],
          ['名词有收音', '일요일 + 이라서', '일요일이라서（因为是星期日）'],
          ['名词无收音', '친구 + 라서', '친구라서（因为是朋友）']
        ],
        audio: demoAudio('바빠서 못 갔어요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '向老师解释迟到',
        display: '늦어서 죄송합니다.',
        gloss: '我迟到了，非常抱歉。',
        body: '늦다（迟到）变 늦어요，再换成 늦어서，接正式致歉语 죄송합니다。不必先变过去式。还能解释交通情况：교통 是交通，교통이 복잡해요 是交通状况复杂。',
        diagram: null,
        audio: demoAudio('늦어서 죄송합니다.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '谢谢你特意来',
        display: '와 줘서 고마워요.',
        gloss: '谢谢你能来。',
        body: '对熟人说，先把 와 줘서 当一整块读：“你特意为我来”。中间留空格。고마워요 就是“谢谢”。这句先学会听懂和说，不要求从词典形自己推导。',
        diagram: null,
        audio: demoAudio('와 줘서 고마워요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '在哪儿标出过去？',
        display: '비가 와서 집에 있었어요.',
        gloss: '因为下雨，所以待在家里了。',
        body: '비가 와요 是下雨。回想昨天的事，用 와서 接结果，在句末用 있었어요 表过去。这里回答“为什么待在家”，通常不接命令或“咱们一起……”的提议；表示先做什么时则不同。',
        diagram: null,
        audio: demoAudio('비가 와서 집에 있었어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '后面能不能接请求？先弄清前面回答什么',
          body: '问“为什么没去”，回答“因为忙”，后面可以说结果，也可以道歉。若想根据理由让别人采取行动，先把原因和请求分成两句说。还有一种句子先讲去哪里，再请对方在那里做什么，那不是在讲原因，不受这条限制。',
          backStep: 4
        }
      ],
      traps: [
        {
          id: 'past-before-aseo',
          title: '把前半句也写成了过去',
          body: '本课用现在礼貌体来找连接形式，不从过去礼貌体出发。비가 와요 末尾去掉 요，换成 서；昨天的事由后面的 있었어요 交代。',
          counterExample: '本题练 와서 而不是 왔어서：비가 와서 집에 있었어요.（因为下雨，待在了家里。）',
          backStep: 4
        },
        {
          id: 'cause-aseo-cmd-or-noun',
          title: '因为是星期日：星期日不是动词',
          body: '일요일 是名词，表达“因为是……”时，先看名词末尾。일요일 的最后有收音 ㄹ，所以选 이라서。친구 最后没有收音，选 라서。',
          counterExample: '일요일아서 → 일요일이라서。注意不要在名词和 이라서 之间留空。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '“그래서（所以）”还能叠在“-아/어서”后面吗？（比如 바빠서 그래서 못 갔어요）',
        a: '在本课的一句话里不用再加。若想说成两句，先用 바빠요.（我很忙。）说完原因，再以 그래서（所以）另起一句说结果。'
      },
      {
        q: '“고마워요”和“감사합니다”怎么选？',
        a: '跟熟悉的同学说 고마워요，听起来亲切；在正式场合向老师或顾客道谢，可以用 감사합니다。两者都在表示感谢。'
      }
    ],
    l1Trap: '中文的“生病了”有“了”，本课不因此把 아파서 写成 아팠어서。别把规则记成不能看见 ㅆ：있어서（因为有）里的 ㅆ 就来自 있다 这个词本身。',
    compareJa: {
      text: '下面两句里，日语「て」和韩语 -아/어서 都引出理由。不要看到「て」就决定用哪一个韩语词尾，要先分清是原因、并列还是顺序。',
      examples: [
        ['忙しくて行けませんでした。', '바빠서 못 갔어요.'],
        ['遅れてすみません。', '늦어서 죄송합니다.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 4,
        trapId: 'past-before-aseo',
        prompt: '按本课“用现在礼貌体找连接形式、在句末交代过去”的写法，哪一句表示“因为下雨，待在了家里”？',
        audio: null,
        choices: [
          choice('비가 와서 집에 있었어요.', true, '와서 说明原因，있었어요 交代结果发生在过去。', 4),
          choice('비가 왔어서 집에 있었어요.', false, '你从过去式连接了原因，和本题要求不同。把 왔어서 改回 와서。回看第 4 步。', 4),
          choice('비가 와서 그래서 집에 있었어요.', false, '-아/어서 已经包含了因果关系，后面不能再重复叠加句首副词 그래서。删掉 그래서 即可。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 1,
        trapId: 'cause-aseo-cmd-or-noun',
        prompt: '把「바쁘다（忙）」「피곤하다（累）」「일요일（星期日）」全部改成因果形式，哪一组全对？',
        audio: null,
        choices: [
          choice('바빠서 / 피곤해서 / 일요일이라서', true, '全部精准！해요체 去 요 换 서，闭音节名词准确贴 이라서。', 1),
          choice('바쁘서 / 피곤하서 / 일요일이라서', false, '前两个忘了先走 해요체 变形（ㅡ 脱落与 하다→해）。应先想 바빠요/피곤해요 再去 요 换 서。回看第 1 步。', 1),
          choice('바빠서 / 피곤해서 / 일요일아서', false, '名词做因果句必须用判断词形 -(이)라서，不能直接接 아서。请改成 일요일이라서。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 4,
        trapId: 'cause-aseo-cmd-or-noun',
        prompt: '只看见 -아/어서，就能断定后面不能接请求吗？',
        audio: null,
        choices: [
          choice('还要分清是说原因，还是说先做什么或怎么做。', true, '讲原因时通常不用来引出命令或提议；先做一件事再请人做另一件则可以。', 4),
          choice('可以，只要前面有这个词尾，后面都不能请求。', false, '你把表示原因的限制扩大到了所有用法。先问前半句是否只在交代动作的先后或方式。回看第 4 步。', 4),
          choice('不需要看意思，给别人下命令时通常就用它说理由。', false, '你把讲理由和讲步骤混在了一起。想让别人照做时，可以把理由和请求分开说。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      targetId: 'cause-aseo',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'past-before-aseo',
      prompt: '独立造句：解释没去上学的原因——“因为生病，所以没能去学校。”（生病因果 + 学校终点 + 客观否定 + 去过去时，加半角句号）',
      accepted: ['아파서 학교에 못 갔어요.'],
      acceptableNotes: '生病是 아프다。先变 아파요，再把 요 换成 서；用 못 说明客观上没能去。',
      hint: '先回想“生病”的现在礼貌体。把“没能”放在“去”的过去礼貌体前面。',
      modelWhy: 'ㅡ 脱落形容词变因果 -아/어서，客观受限否定与过去时统一落句尾。',
      rubric: ['아파서 不误写过去时 ㅆ，못 갔어요. 准确。', '助词、空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        targetId: 'cause-aseo',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'past-before-aseo',
        prompt: '延时回忆：写出“因为没有时间，所以没能见面。”（时间主格 + 没有因果 + 客观否定 + 见面过去时）',
        accepted: ['시간이 없어서 못 만났어요.'],
        acceptableNotes: '“没有（없다）”去 요 换 서 写 없어서（不加过去时！），句尾用客观否定过去时。',
        hint: '“时间”贴闭音节主格，“没有”变因果不标过去时，过去时放在句尾“没能见面”上！',
        modelWhy: '闭音节主语配不存在因果 없어서，句尾客观否定过去时收尾。',
        rubric: ['없어서 不误写过去时，못 만났어요. 准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd4',
        targetId: 'cause-aseo',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'past-before-aseo',
        prompt: '间隔复测：写出“因为天气好，所以心情好。”（天气主格 + 好因果 + 心情主格 + 好礼貌体）',
        accepted: ['날씨가 좋아서 기분이 좋아요.'],
        acceptableNotes: '“好（좋다）”保留 ㅎ 变 좋아서，后句“心情”有收音贴闭音节主格配 좋아요.。',
        hint: '前句用“天气 + 主格 + 好(因果)”，后句用“心情(기분) + 闭音节主格 + 好”！',
        modelWhy: '前后两项自然因果，좋다 保留 ㅎ 收音分别构成因果形与礼貌体。',
        rubric: ['좋아서 与 기분이 좋아요. 拼写准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        targetId: 'cause-aseo',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'past-before-aseo',
        prompt: '远期保持：写出“因为累，所以早早睡了。”（累因果 + 早早 + 睡觉过去时）',
        accepted: ['피곤해서 일찍 잤어요.'],
        acceptableNotes: '“累（피곤하다）”变因果 피곤해서（不加过去时！），副词“早早”空一格接“睡”的过去时。',
        hint: '하다 形容词把 해요 换成 해서，副词“早早（일찍）”后接“睡觉”的过去时！',
        modelWhy: '하다 形容词因果形配时间副词与句末过去时动词。',
        rubric: ['前项因果不标过去时，副词与句末过去时拼写准确。', '空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        targetId: 'cause-aseo',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'cause-aseo-cmd-or-noun',
        prompt: '错后变式：用名词因果 -(이)라서 写出“今天因为是星期日，所以休息。”（今天 + 星期日因果 + 休息礼貌体）',
        accepted: ['오늘 일요일이라서 쉬어요.'],
        acceptableNotes: '“今天”不加助词，闭音节名词“星期日”贴 이라서，“休息”保留 어 写 쉬어요.。',
        hint: '闭音节名词后贴 이라서 表“因为是……”，句尾“休息”别省 어！',
        modelWhy: '时间词前置，闭音节名词贴 이라서 配规则动词礼貌体。',
        rubric: ['일요일이라서 与 쉬어요. 拼写准确。', '空格与半角句号规范。']
      },
      {
        id: 'v2',
        targetId: 'cause-aseo',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'past-before-aseo',
        prompt: '解释自己迟到：“因为交通状况复杂，所以迟到了。”（交通 + 主格，复杂用因果形，迟到用过去礼貌体）',
        accepted: ['교통이 복잡해서 늦었어요.'],
        acceptableNotes: '교통 有收音，加 이。복잡해요 去掉 요 加 서，最后说迟到的过去式。',
        hint: '先回想第 2 步“交通状况复杂”的说法。迟到的词干 늦 末尾有 ㅈ，不像 바쁘다 那样脱落 ㅡ。',
        modelWhy: '복잡하다 用 해서 表示原因。늦 后有收音，接过去结尾时另起一个音节，写 늦었어요。',
        rubric: ['복잡해서 不标过去时，늦었어요. 准确。', '空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：因果 -아/어서 前不标过去时与 -(이)라서', '听力：迟到/缺席原因定位']
    }
  },

  // Lesson 177: l1-conn-aseo-seq — 动作先后与方式 -아/어서
  {
    lessonNo: 177,
    lessonId: 'l1-conn-aseo-seq',
    stage: 'topik1-1',
    unitId: 'u1-11',
    edition: 1,
    title: '说清先做什么、再做什么：动作先后与方式 -아/어서',
    focus: '前一个动作给后一个动作提供地点、同伴或姿势时，用 -아/어서 把它们连起来。',
    goal: '能用一句话说清到了哪里、在那里做了什么；也能分辨“为什么”和“先做什么”。',
    prerequisites: ['l1-conn-go', 'l1-conn-aseo-cause'],
    register: ['해요체'],
    vocabNew: [
      { ko: '앉다', pos: '动词', zh: '坐、坐下', role: 'receptive', reviewOf: 'l1-e-vs-eseo-faq', hanja: null, reading: '[안따]', ruleRef: '标准发音法第 10、23 条（双收音 ㄵ 发 ㄴ，ㄷ 紧音化）' },
      { ko: '의자', pos: '名词', zh: '椅子', role: 'productive', reviewOf: 's27-compound-vowels', hanja: '椅子', reading: null, ruleRef: null },
      { ko: '과일', pos: '名词', zh: '水果', role: 'receptive', reviewOf: 'l1-conj-wa-hago-rang', hanja: null, reading: null, ruleRef: null },
      { ko: '편의점', pos: '名词', zh: '便利店', role: 'receptive', reviewOf: 'l1-numbers-clinic', hanja: '便宜店', reading: null, ruleRef: null },
      { ko: '시장', pos: '名词', zh: '市场、菜市场', role: 'receptive', hanja: '市場', reading: null, ruleRef: null, reviewOf: 'l1-loc-eseo-action' }
    ],
    vocabLedger: [
      {
        'id':  'l1-conn-aseo-seq-앉다',
        'ko':  '앉다',
        'hanja':  null,
        'reading':  '[안따]',
        'zh':  '坐、坐下',
        'pos':  '动词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-e-vs-eseo-faq',
        'firstDemo':  3,
        'firstRequired':  null,
        'collocation':  '앉아서',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-aseo-seq-의자',
        'ko':  '의자',
        'hanja':  '椅子',
        'reading':  null,
        'zh':  '椅子',
        'pos':  '名词',
        'role':  'productive',
        'tier':  'productive',
        'source':  '国立国语院《韩国语基础词典》',
        'reviewOf':  's27-compound-vowels',
        'firstDemo':  3,
        'firstRequired':  'd1',
        'collocation':  '의자에',
        'register':  '해요체',
        'plannedRevisit':  [
          190,
          195,
          200
        ],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-aseo-seq-과일',
        'ko':  '과일',
        'hanja':  null,
        'reading':  null,
        'zh':  '水果',
        'pos':  '名词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-conj-wa-hago-rang',
        'firstDemo':  null,
        'firstRequired':  'v1',
        'collocation':  '과일을',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-aseo-seq-편의점',
        'ko':  '편의점',
        'hanja':  '便宜店',
        'reading':  null,
        'zh':  '便利店',
        'pos':  '名词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-numbers-clinic',
        'firstDemo':  null,
        'firstRequired':  'v2',
        'collocation':  '편의점에',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-aseo-seq-시장',
        'ko':  '시장',
        'hanja':  '市場',
        'reading':  null,
        'zh':  '市场、菜市场',
        'pos':  '名词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-loc-eseo-action',
        'firstDemo':  1,
        'firstRequired':  'c1',
        'collocation':  '시장에',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '苹果是在哪儿买的？',
        display: '시장에 가서 사과를 샀어요.',
        gloss: '去市场买了苹果。',
        body: '市场是要去的地方，用 시장에。가요 去掉 요 接 서，写 가서。听到这里，先想象人到了市场，再说在那里买了苹果。过去写在最后的 샀어요，不写成 갔어서。',
        diagram: [
          'matrix',
          '听见第二件事，回头看第一件事',
          ['前一项', '后一项', '是什么关系？'],
          ['밥을 먹고（吃饭）', '학교에 갔어요.（去了学校）', '先吃饭，再上学'],
          ['시장에 가서（去了市场）', '사과를 샀어요.（买了苹果）', '在到达的地方买'],
          ['의자에 앉아서（坐在椅子上）', '쉬어요.（休息）', '保持坐姿休息']
        ],
        audio: demoAudio('시장에 가서 사과를 샀어요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '见了朋友，再跟谁吃饭？',
        display: '친구를 만나서 밥을 먹었어요.',
        gloss: '见到朋友后，接着一起吃了饭。',
        body: '만나요 换成 만나서，见面和吃饭就连成一个场景，通常理解为一起吃。若只说 친구를 만나고 밥을 먹었어요.（见了朋友，后来吃了饭），谁一起吃并不确定。',
        diagram: null,
        audio: demoAudio('친구를 만나서 밥을 먹었어요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '坐下来，坐着休息',
        display: '의자에 앉아서 쉬어요.',
        gloss: '坐在椅子上休息。',
        body: '의자 是椅子，앉다 是坐下。앉아요 去掉 요 接 서。앉아서 回答“怎么休息”，不是“为什么休息”。读 [안자서]，ㄴ 留在前面，ㅈ 连到后面的 아。写字仍保留 ㄵ。',
        diagram: null,
        audio: demoAudio('의자에 앉아서 쉬어요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '请先过来，再看',
        display: '여기에 와서 보세요.',
        gloss: '请过来这里看看。',
        body: '여기에 是“到这里”。오다（来）变 와요，再换成 와서。보세요 先整块认作礼貌的“请看”。这是请人按顺序做两件事，所以能接请求；暂时不用自己造请求句。',
        diagram: null,
        audio: demoAudio('여기에 와서 보세요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '为什么这里不用中文的“因为”来翻译？',
          body: '试着问两次。为什么没去？因为忙。在哪里购物？到了市场，就在那里买。前者用前半句解释原因，后者用前半句交代后面动作的地点。韩语都能用 -아/어서，中文要按上下文翻译。',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'seq-past-in-first',
          title: '去了和买了，不必写两个过去',
          body: '先把 가다 变成 가요，再把 요 换成 서。买的动作已经在句末用 샀어요 说成过去了，本课前半句用 가서。',
          counterExample: '시장에 갔어서 → 시장에 가서。遇到 만나다 也先找 만나요，再换掉 요。',
          backStep: 1
        },
        {
          id: 'seq-vs-go-and-cmd',
          title: '看到请求就把 와서 删掉',
          body: '听“请过来看看”，问的是先过来再做什么；不是拿“因为过来”当理由命令对方。因此这里可以接请求。只说一般顺序时，오다 接 -고 的形式是 오고，不是 와고。',
          counterExample: '여기에 와고 보세요. → 여기에 와서 보세요.（请过来这里看看。）',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '“去市场买苹果”能不能用 가고？',
        a: '先看想强调什么。列日程时，-고 能说明先去哪儿、再做什么；若要突出到市场后就在那儿买，选 가서 更清楚。本课有“到那里再做”的提示时，练后一种说法。'
      },
      {
        q: '为什么去市场是 시장에，不是 시장에서？',
        a: '에 标出要去的终点。에서 可以标出在哪里做事，也可以标出从哪里出发。市场是目的地，就写 시장에；若只说在市场买，不提过去的过程，可以用 시장에서。'
      }
    ],
    l1Trap: '中文“去了市场买了苹果”用了两个“了”。写韩语时别数“了”，先确认第一步提供的是地点还是理由，再把过去落在最后。',
    compareJa: {
      text: '「行って」「来て」在这两例中交代接下来的动作发生在哪里。日语用「て」的地方，韩语要先判断是单纯按顺序说，还是保持地点或姿势继续做。',
      examples: [
        ['市場に行ってりんごを買いました。', '시장에 가서 사과를 샀어요.'],
        ['ここに来て見てください。', '여기에 와서 보세요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 1,
        trapId: 'seq-past-in-first',
        prompt: '按本课先后形表达“去市场，在那里买了苹果”，哪句标出了正确的目的地和过去时？',
        audio: null,
        choices: [
          choice('시장에 가서 사과를 샀어요.', true, '市场是终点，가서 把到达和购物接起来，샀어요 说明买过了。', 1),
          choice('시장에 갔어서 사과를 샀어요.', false, '本题要用现在礼貌体找先后形，你从过去式出发了。把 갔어서 改回 가서。回看第 1 步。', 1),
          choice('시장에서 가서 사과를 샀어요.', false, '시장에서 可指从市场出发，没说出去市场这个终点。把 에서 改成 에。回看第 1 步。', 1)
        ]
      },
      {
        id: 'c2',
        skill: 'read',
        backStep: 2,
        trapId: 'seq-vs-go-and-cmd',
        prompt: '对比「친구를 만나고 밥을 먹었어요.」和「친구를 만나서 밥을 먹었어요.」，哪一句最准确地解释了差异？',
        audio: null,
        choices: [
          choice('만나서 让人更容易理解为一起吃，만나고 只说明顺序，是否一起要看上下文。', true, '前者把见面和吃饭放进同一场景；后者不能排除见面后各自吃饭。', 2),
          choice('만나서 只能表示“因为见了朋友所以才吃饭”，不能表示先后顺序', false, '-아/어서 既可以表因果，也可以在 만나다/가다/오다 等动词后表紧密先后动作。这里表达的是见面后顺势一起吃饭。回看第 2 步。', 2),
          choice('만나고 绝对不能用于同一个人先后做的两个动作', false, '-고 完全可以连接同一主语的先后动作（如 밥을 먹고 학교에 갔어요），并不受同一主语限制。它与 -아서 的区别在于是否强调前动作搭出前提或同行状态。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'grammar',
        backStep: 4,
        trapId: 'seq-vs-go-and-cmd',
        prompt: '请朋友“过来这里看看”。已知 보세요 是“请看”，前面哪种接法能表示先过来？',
        audio: null,
        choices: [
          choice('여기에 와서 보세요.', true, '完全正确！动作先后与方式义的 -아/어서 可以自然接命令或请求句。', 4),
          choice('여기에 왔어서 보세요.', false, '这里请人先过来，不是说已经来了。用 와요 去掉 요 再接 서。回看第 4 步。', 4),
          choice('여기에 와고 보세요.', false, '와고 把两种接法混在一起了。从 와요 去掉 요 后，接 서 表示来到这里再看。回看第 4 步。', 4)
        ]
      }
    ],
    production: {
      id: 'p1',
      targetId: 'sequence-aseo',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'seq-past-in-first',
      prompt: '图书馆是学习的地点。写“去图书馆学习了。”（图书馆 + 终点助词，去用先后形，学习用过去礼貌体，句末加半角句号）',
      accepted: ['도서관에 가서 공부했어요.'],
      acceptableNotes: '用 에 标出目的地，再把“去”和到达后做的事连起来。句末用 공부하다 的过去礼貌体。',
      hint: '想想“去”怎样从 가요 换成先后形。过去时只在“学习”上标出。',
      modelWhy: '地点终点助词配动作先后 -아서，过去时统一落于句尾动词。',
      rubric: ['前项先后形不误写过去时，句尾动词过去时拼写准确。', '全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        targetId: 'sequence-aseo',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'seq-past-in-first',
        prompt: '搬家时买了家具。写“去店里买了椅子。”（店用 가게，加终点助词；去用先后形；椅子 + 宾格，买用过去礼貌体）',
        accepted: ['가게에 가서 의자를 샀어요.'],
        acceptableNotes: '前项说明到达的地点，后项说明到了那里买了什么。句末交代过去。',
        hint: '第 3 步里坐的是什么？这次它是买的对象，末尾没有收音，想想宾格该选哪个。',
        modelWhy: '가게 是目的地，接 에；가서 表明到了店里再买。의자 没有收音，用 를。사다 的过去礼貌体是 샀어요。',
        rubric: ['去的终点和先后形准确。','椅子作宾语，买用过去礼貌体，检查空格与半角句号。']
      },
      {
        id: 'd4',
        targetId: 'sequence-aseo',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'seq-vs-go-and-cmd',
        prompt: '间隔复测：写出“见了朋友，（一起）看了电影。”（朋友宾格 + 见面先后形 + 电影宾格 + 看过去时）',
        accepted: ['친구를 만나서 영화를 봤어요.'],
        acceptableNotes: '“见面（만나다）”变先后形表达和朋友一起接着看电影，过去时由句尾“看”承担。',
        hint: '用紧密先后 -아서 连接“见面”与“看电影”，前项绝不标过去时，句尾“看”缩约过去时！',
        modelWhy: '만나서 把两件事连成同一场景，通常理解为一起看。보다 的 ㅗ 与 았 合成 봤。',
        rubric: ['前项紧密先后形不标过去时，句尾过去时拼写准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        targetId: 'sequence-aseo',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'seq-past-in-first',
        prompt: '远期保持：写出“回家吃了晚饭。”（家终点 + 去先后形 + 晚饭宾格 + 吃过去时）',
        accepted: ['집에 가서 저녁을 먹었어요.'],
        acceptableNotes: '“回家”用家加终点助词再接“去”的先后形，晚饭有收音贴闭音节宾格，过去时落句尾。',
        hint: '“家 + 终点助词 + 去(先后形)”，后接“晚饭(저녁) + 闭音节宾格 + 吃(过去时)”！',
        modelWhy: '日常“回家吃饭”高频紧密先后句，前不标过去时、后句过去收尾。',
        rubric: ['前项终点与先后形无误，晚饭宾格与过去时准确。', '全部空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        targetId: 'sequence-aseo',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'seq-past-in-first',
        prompt: '错后变式：写出“去市场买了水果。”（市场终点 + 去先后形 + 水果宾格 + 买过去时）',
        accepted: ['시장에 가서 과일을 샀어요.'],
        acceptableNotes: '“市场”贴终点助词，“水果”有收音 ㄹ 贴闭音节宾格，过去时由句尾“买”承担。',
        hint: '“市场”用终点助词，前动作只写先后形不加过去时，“水果”贴闭音节宾格！',
        modelWhy: '复习 과일 和宾格，前半句说明去了哪里，后半句说买了什么。',
        rubric: ['水果宾格与买过去时拼写准确，前项不标过去时。', '全部空格与半角句号规范。']
      },
      {
        id: 'v2',
        targetId: 'sequence-aseo',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'seq-vs-go-and-cmd',
        prompt: '错后变式：写出“去便利店买了水。”（便利店终点 + 去先后形 + 水宾格 + 买过去时）',
        accepted: ['편의점에 가서 물을 샀어요.'],
        acceptableNotes: '“便利店”贴终点助词，“水”有收音贴宾格。买东西是到店以后的事。',
        hint: '便利店是 편의점。先标出去的地方，再说在那里买了什么。',
        modelWhy: '结合高频生活场所词 편의점 巩固动作先后 -아서 句型。',
        rubric: ['便利店拼写与终点助词准确，前项不标过去时。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：动作先后 -아/어서 与 -고 的场景区分', '阅读：日程先后动作定位']
    }
  },

  // Lesson 178: l1-cond-eumyeon — 条件与假设 -(으)면（1 级实用前移）
  {
    lessonNo: 178,
    lessonId: 'l1-cond-eumyeon',
    stage: 'topik1-1',
    unitId: 'u1-11',
    edition: 1,
    title: '条件与假设 -(으)면：如果……就……',
    focus: '规则词干有一般收音接 -으면，无收音或收音是 ㄹ 接 -면；名词判断用 -(이)면。',
    goal: '能跟朋友商量有条件的计划，读懂优惠条件，并区分“如果住”和“如果买”。',
    prerequisites: ['l1-formal-question-l-drop', 'l1-future-eul-geoyeyo', 'l1-conn-jiman'],
    register: ['해요체'],
    vocabNew: [
      { ko: '만약', pos: '副词', zh: '如果、万一（句首呼应 -(으)면，常可省略）', role: 'productive', hanja: '萬若', reading: '[마ː냑]', ruleRef: '韩国语基础词典 만약² 93687' },
      { ko: '표', pos: '名词', zh: '票、门票、车票', role: 'receptive', reviewOf: 'l1-numbers-clinic', hanja: '票', reading: null, ruleRef: null },
      { ko: '오른쪽', pos: '名词', zh: '右边、右侧', role: 'receptive', reviewOf: 'l1-particle-euro', hanja: null, reading: null, ruleRef: null },
      { ko: '산책하다', pos: '动词', zh: '散步', role: 'receptive', reviewOf: 'l1-loc-eseo-action', hanja: '散策하다', reading: '[산ː채카다]', ruleRef: '韩国语基础词典 산책하다 61811（ㄱ+ㅎ 送气化）' },
      { ko: '은행', pos: '名词', zh: '银行', role: 'receptive', hanja: '銀行', reading: null, ruleRef: null, reviewOf: 'l1-loc-e-static' }
    ],
    vocabLedger: [
      {
        'id':  'l1-cond-eumyeon-만약',
        'ko':  '만약',
        'hanja':  '萬若',
        'reading':  '[마ː냑]',
        'zh':  '如果、万一（句首呼应 -(으)면，常可省略）',
        'pos':  '副词',
        'role':  'productive',
        'tier':  'productive',
        'source':  '韩国语基础词典 만약² 93687',
        'reviewOf':  null,
        'firstDemo':  2,
        'firstRequired':  'd1',
        'collocation':  '만약',
        'register':  '해요체',
        'plannedRevisit':  [
          194,
          198,
          204
        ],
        'observedRevisit':  []
      },
      {
        'id':  'l1-cond-eumyeon-표',
        'ko':  '표',
        'hanja':  '票',
        'reading':  null,
        'zh':  '票、门票、车票',
        'pos':  '名词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-numbers-clinic',
        'firstDemo':  4,
        'firstRequired':  null,
        'collocation':  '표가 싸요',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-cond-eumyeon-오른쪽',
        'ko':  '오른쪽',
        'hanja':  null,
        'reading':  null,
        'zh':  '右边、右侧',
        'pos':  '名词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-particle-euro',
        'firstDemo':  null,
        'firstRequired':  'v2',
        'collocation':  '오른쪽으로',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-cond-eumyeon-산책하다',
        'ko':  '산책하다',
        'hanja':  '散策하다',
        'reading':  '[산ː채카다]',
        'zh':  '散步',
        'pos':  '动词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '韩国语基础词典 산책하다 61811',
        'reviewOf':  'l1-loc-eseo-action',
        'firstDemo':  null,
        'firstRequired':  'd1',
        'collocation':  '산책할 거예요',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-cond-eumyeon-은행',
        'ko':  '은행',
        'hanja':  '銀行',
        'reading':  null,
        'zh':  '银行',
        'pos':  '名词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-loc-e-static',
        'firstDemo':  null,
        'firstRequired':  'v2',
        'collocation':  '은행이',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '先问：什么时候见？',
        display: '시간이 있으면 만나요.',
        gloss: '如果有时间，就见面吧。',
        body: '还没约死时间，要是有空才见。있다 去 다，剩下 있，有收音 ㅆ，接 으면 得到 있으면。前半说条件，后半 만나요 是跟朋友商量“见面吧”。먹다（吃）、좋다（好）也接 으면。',
        diagram: [
          'matrix',
          '先分词类，再看末尾',
          ['前半句', '接法', '例子'],
          ['普通收音（非 ㄹ）', '词干 + 으면', '있으면 / 먹으면 / 좋으면'],
          ['无收音', '词干 + 면', '오면 / 가면 / 사면（如果买）'],
          ['收音是 ㄹ', '留 ㄹ，直接接 면', '살면（如果住）/ 만들면（如果做、制作）'],
          ['名词判断', '有收音用 이면，无收音可用 면', '학생이면（如果是学生）/ 친구면（如果是朋友）']
        ],
        audio: demoAudio('시간이 있으면 만나요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '还没下雨，先商量计划',
        display: '비가 오면 집에 있을 거예요.',
        gloss: '如果下雨，我会在家待着。',
        body: '비가 오다 表示下雨。오 没有收音，接 면 就是“如果下雨”。后面用第 168 课的将来表达说打算。句首还可加 만약（如果，读 [마ː냑]）突出假设，不加也有条件的意思。',
        diagram: null,
        audio: demoAudio('비가 오면 집에 있을 거예요.')
      },
      {
        stepNo: 3,
        kind: 'boundary',
        title: '住和买只差一个收音',
        display: '한국에 살면 재미있을 거예요.',
        gloss: '如果住在韩国，应该会很有趣。',
        body: '살다 是住，去掉 다 还剩 살。ㄹ 收音后直接接 면，写 살면；不要加 으，也别删 ㄹ。反过来，사다 是买，去掉 다 只有 사，所以写 사면。',
        diagram: null,
        audio: demoAudio('한국에 살면 재미있을 거예요.')
      },
      {
        stepNo: 4,
        kind: 'scene_demo',
        title: '什么人买票便宜？',
        display: '학생이면 표가 싸요.',
        gloss: '如果是学生，票价很便宜。',
        body: '学生是名词。要说“如果是学生”，从 학생이다 去 다，再接 면，得到 학생이면。无收音的 친구 也可省掉 이，写 친구면。今天只练规则词和 ㄹ 词干，别向不规则词类推。',
        diagram: null,
        audio: demoAudio('학생이면 표가 싸요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '正式体里不是见过 삽니다 吗？',
          body: '同一个 살다，去掉 다 之后，接第 128 课学过的正式体 -ㅂ니다 时，ㄹ 会脱落，写 삽니다。这里接的是 ㅁ 开头的 면，ㄹ 留下，写 살면。变不变取决于后面接什么。',
          backStep: 3
        }
      ],
      traps: [
        {
          id: 'l-drop-before-myeon',
          title: '把居住写成购物',
          body: '先用中文找出原来的动作。问住在哪里，从 살다 出发；讨论买什么，从 사다 出发。看条件形时，最先核对的就是有没有 ㄹ。',
          counterExample: '살으면 → 살면（如果住）；사면 本身成立，但若原词是 살다，就不对了。',
          backStep: 3
        },
        {
          id: 'eumyeon-padding-error',
          title: '忽略词干末尾的收音',
          body: '있 有收音 ㅆ，写 있으면；가 和 오 没有收音，直接接 면。不要因为后面跟着名词或助词就改了前一个词干的接法。',
          counterExample: '있면 → 있으면；가으면 → 가면；오으면 → 오면。',
          backStep: 1
        }
      ]
    },
    faq: [
      {
        q: '句首有了 만약，句子中间还用 면 吗？',
        a: '要。条件和结果靠 -(으)면 接起来，만약 只是先提醒听者：下面是假设。说“如果下雨”时，单说 비가 오면 就能把条件交代清楚。'
      },
      {
        q: '为什么说的是明天，条件里不用将来形式？',
        a: '“如果明天下雨”是在设一个前提，时间已有“明天”说明。在这类计划中，前项从词干直接接条件词尾，后项再说自己的打算。'
      }
    ],
    l1Trap: '中文靠“如果”领起前半句，很容易写完 만약 就忘记连接。圈出条件最后的动作，再看有没有写出 면 或 으면。',
    compareJa: {
      text: '日语「たら」可以表达尚未实现的情况。韩语这两句也在说未来，前半直接用 -(으)면，不照着日语的「た」加过去标记。',
      examples: [
        ['時間があったら会いましょう。', '시간이 있으면 만나요.'],
        ['雨が降ったら家にいるつもりです。', '비가 오면 집에 있을 거예요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 3,
        trapId: 'l-drop-before-myeon',
        prompt: '想说“如果住在韩国，应该会很有趣”，살다（居住）的条件形应该怎么写？',
        audio: null,
        choices: [
          choice('살면', true, '살다 去 다，留下带 ㄹ 的 살，直接接 면。', 3),
          choice('사면', false, '这个形式可以来自 사다（买），但题目要说住。把 살다 的收音 ㄹ 保留下来。回看第 3 步。', 3),
          choice('살으면', false, '你把 ㄹ 当成了一般收音。留着 ㄹ，直接接 면，不加 으。回看第 3 步。', 3)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 1,
        trapId: 'eumyeon-padding-error',
        prompt: '把「있다（有）」「가다（去）」「학생（学生）」都改成条件形，哪一组全对？',
        audio: null,
        choices: [
          choice('있으면 / 가면 / 학생이면', true, '三路接续全对！普通收音加 으면，无收音直贴 면，闭音节名词贴 이면。', 1),
          choice('있면 / 가면 / 학생이면', false, '있 的收音是 ㅆ，漏了 으。改成 있으면。回看第 1 步。', 1),
          choice('있으면 / 가으면 / 학생이면', false, '가 没有收音，前面不需要给 면 加 으。把 가으면 改成 가면。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 2,
        trapId: 'eumyeon-padding-error',
        prompt: '下面哪一句对条件句副词「만약」和读音的说明是正确的？',
        audio: null,
        choices: [
          choice('만약 读作 [마ː냑]，常放句首加强“万一/如果”语气，日常口语里经常省略', true, '条件靠 -(으)면 表达，만약 只是加强假设语气。', 2),
          choice('只要句子里用了 -(으)면，句首就必须强制写出 만약，否则算病句', false, '本课的两个示范没有 만약，照样能表达条件。先找句中的 -(으)면，再决定是否在句首加强语气。回看第 2 步。', 2),
          choice('만약 可以直接替代 -(으)면，写 만약 비가 와요 就能表达完整条件句', false, '만약 只是起呼应作用的句首副词，条件连接核心必须靠句中的 -(으)면 来完成。请核对条件句结构。回看第 2 步。', 2)
        ]
      }
    ],
    production: {
      id: 'p1',
      targetId: 'condition-myeon',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'eumyeon-padding-error',
      prompt: '和朋友说说打算：“明天如果有时间，打算看电影。”（明天 + 时间主格 + 有的条件形 + 电影宾格 + 看的将来打算形，句末加半角句号）',
      accepted: ['내일 시간이 있으면 영화를 볼 거예요.'],
      acceptableNotes: '“明天”不加时间助词，“有”为普通收音接 으면，后半句用 168 课将来打算形收尾。',
      hint: '“明天”裸用，“时间”贴闭音节主格，“有”加 으면，句尾“看”用将来打算 -(으)ㄹ 거예요！',
      modelWhy: '时间词前置，闭音节词干条件形配将来打算句尾。',
      rubric: ['条件形缓冲元音与将来打算句尾拼写准确。', '全部空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        targetId: 'condition-myeon',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'eumyeon-padding-error',
        prompt: '特意突出假设：“如果天气好，打算散步。”（这一次请写出句首两音节的“如果”，天气 + 主格，好用条件形，散步用将来打算形）',
        accepted: ['만약 날씨가 좋으면 산책할 거예요.'],
        acceptableNotes: '句首副词加强假设语气，本题要求写出，平常也可省略。좋다 是规则词，保留 ㅎ 接 으면。',
        hint: '第 2 步说过一个可以放在句首的副词。它不替代条件词尾，仍要把“好”变成条件形。',
        modelWhy: '만약 放在句首时后面留空。表示好的词干 좋 接 으면，再说计划去散步。',
        rubric: ['本题写明假设副词，条件词尾不能省。','散步的将来打算形、空格与半角句号准确。']
      },
      {
        id: 'd4',
        targetId: 'condition-myeon',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'eumyeon-padding-error',
        prompt: '间隔复测：写出“周末如果下雨，打算在家休息。”（周末时间 + 雨主格 + 下条件形 + 家场所动作 + 休息将来打算）',
        accepted: ['주말에 비가 오면 집에서 쉴 거예요.'],
        acceptableNotes: '“下（오다）”无收音直贴 면，“在家休息”为动态行为贴 에서，句尾“休息”贴将来打算形。',
        hint: '“周末”贴时间助词，“下”无收音直接贴 면，“在家休息”用动作场所助词配将来打算！',
        modelWhy: '开音节动词条件形配动作场所助词与将来打算句尾。',
        rubric: ['开音节条件形、场所助词与将来打算拼写准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd11',
        targetId: 'condition-myeon',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'l-drop-before-myeon',
        prompt: '写“如果住在首尔，就常坐地铁。”（首尔 + 居住地点助词，住用条件形，地铁 + 宾格，经常，坐用礼貌体）',
        accepted: ['서울에 살면 지하철을 자주 타요.'],
        acceptableNotes: '“住（살다）”接 -면 绝对保留 ㄹ 且不垫 으，频率副词“经常”放在动词前。',
        hint: '核心考点：살다 变条件形绝不能删 ㄹ 也不能加 으！后句按“地铁宾格 + 经常 + 坐”排列。',
        modelWhy: '精准检验 ㄹ 词干在 -(으)면 前的保留规则与日常频率句型。',
        rubric: ['住条件形严格保留 ㄹ 且不加 으，频率副词与动词拼写准确。', '全部空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        targetId: 'condition-myeon',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 3,
        trapId: 'l-drop-before-myeon',
        prompt: '错后变式：与 살면 对照，用“买（사다）”写出“如果买苹果，就送（给）果汁。”（苹果宾格 + 买条件形 + 果汁宾格 + 给礼貌体）',
        accepted: ['사과를 사면 주스를 줘요.'],
        acceptableNotes: '这里原词是“买（사다）”，无收音直贴 면；“给（주다）”变 해요체 注意 ㅜ+어 缩约。',
        hint: '“买”是开音节动词直接贴 면，句尾“给（주다）”注意 ㅜ+어 缩约成礼貌体！',
        modelWhy: '通过 사면 与 살면 的显性对照巩固开音节与 ㄹ 词干条件形差异。',
        rubric: ['开音节买条件形与缩约礼貌体拼写准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'v2',
        targetId: 'condition-myeon',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'eumyeon-padding-error',
        prompt: '错后变式：指路条件句——“往右边走的话，有银行。”（右边方向 + 去条件形 + 银行主格 + 有礼貌体）',
        accepted: ['오른쪽으로 가면 은행이 있어요.'],
        acceptableNotes: '“右边”有收音贴方向助词 으로，“去”无收音直贴 면，“银行”贴闭音节主格。',
        hint: '“右边”有收音贴方向助词，“去”无收音直接贴 면，后接“银行 + 闭音节主格 + 有”！',
        modelWhy: '오른쪽 后用 으로 指出方向，条件表达走哪条路，再用 있어요 说明能看到什么。',
        rubric: ['方向助词、条件形与闭音节主格拼写准确。', '全部空格与半角句号规范。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：-(으)면 三路接续与 ㄹ 词干保留', '阅读：优惠条件与路线指引判断']
    }
  },

  // Lesson 179: l1-conn-geona-clinic — 选择连接 -거나 / (이)나 与连接词尾综合诊所
  {
    lessonNo: 179,
    lessonId: 'l1-conn-geona-clinic',
    stage: 'topik1-1',
    unitId: 'u1-11',
    edition: 1,
    title: '说“或者”：-거나 与 (이)나，兼复习本单元',
    focus: '选动作或性质用 -거나；在两个名词中挑选用 (이)나。再比较并列、顺序、转折、原因与条件。',
    goal: '能说出两种可选的活动或食品，也能解释为什么一段话是在说原因，而另一段话只是说先后。',
    prerequisites: ['l1-conj-wa-hago-rang', 'l1-conn-jiman', 'l1-conn-aseo-cause', 'l1-conn-aseo-seq', 'l1-cond-eumyeon'],
    register: ['해요체'],
    vocabNew: [
      { ko: '김밥', pos: '名词', zh: '紫菜包饭', role: 'productive', reviewOf: 's35-cafe-menu', hanja: null, reading: '[김ː밥]', ruleRef: '国立国语院《标准国语大辞典》김밥、常见问答 8830' },
      { ko: '전화하다', pos: '动词', zh: '打电话', role: 'receptive', reviewOf: 'l1-pronoun-ga-contraction', hanja: '電話하다', reading: null, ruleRef: null },
      { ko: '요리', pos: '名词', zh: '料理、做菜', role: 'receptive', reviewOf: 'l1-formal-vs-polite', hanja: '料理', reading: null, ruleRef: null },
      { ko: '출근하다', pos: '动词', zh: '上班', role: 'receptive', reviewOf: 'l1-duration-from-to', hanja: '出勤하다', reading: null, ruleRef: null },
      { ko: '차', pos: '名词', zh: '茶（饮品）', role: 'receptive', hanja: '茶', reading: null, ruleRef: null, reviewOf: 'l1-topic-eun-neun' }
    ],
    vocabLedger: [
      {
        'id':  'l1-conn-geona-clinic-김밥',
        'ko':  '김밥',
        'hanja':  null,
        'reading':  '[김ː밥]',
        'zh':  '紫菜包饭',
        'pos':  '名词',
        'role':  'productive',
        'tier':  'productive',
        'source':  '国立国语院《标准国语大辞典》김밥、常见问答 8830',
        'reviewOf':  's35-cafe-menu',
        'firstDemo':  2,
        'firstRequired':  'd1',
        'collocation':  '김밥이나',
        'register':  '해요체',
        'plannedRevisit':  [
          193,
          196,
          204
        ],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-geona-clinic-전화하다',
        'ko':  '전화하다',
        'hanja':  '電話하다',
        'reading':  null,
        'zh':  '打电话',
        'pos':  '动词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-pronoun-ga-contraction',
        'firstDemo':  null,
        'firstRequired':  'v2',
        'collocation':  '전화해요',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-geona-clinic-요리',
        'ko':  '요리',
        'hanja':  '料理',
        'reading':  null,
        'zh':  '料理、做菜',
        'pos':  '名词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-formal-vs-polite',
        'firstDemo':  null,
        'firstRequired':  'd11',
        'collocation':  '요리를',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-geona-clinic-출근하다',
        'ko':  '출근하다',
        'hanja':  '出勤하다',
        'reading':  null,
        'zh':  '上班',
        'pos':  '动词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-duration-from-to',
        'firstDemo':  3,
        'firstRequired':  'c3',
        'collocation':  '출근했어요',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      },
      {
        'id':  'l1-conn-geona-clinic-차',
        'ko':  '차',
        'hanja':  '茶',
        'reading':  null,
        'zh':  '茶（饮品）',
        'pos':  '名词',
        'role':  'receptive',
        'tier':  'receptive',
        'source':  '站内已教词条',
        'reviewOf':  'l1-topic-eun-neun',
        'firstDemo':  2,
        'firstRequired':  'c1',
        'collocation':  '차를',
        'register':  '해요체',
        'plannedRevisit':  [],
        'observedRevisit':  []
      }
    ],
    steps: [
      {
        stepNo: 1,
        kind: 'scene_demo',
        title: '周末做哪件事？',
        display: '주말에 책을 읽거나 영화를 봐요.',
        gloss: '周末看看书或者看看电影。',
        body: '不是两件都做，而是说出两种可能。先找到第一个动作 읽다（读），去 다 接 거나，后面接“看电影”。无收音也一样，如 쉬다（休息）→ 쉬거나。说两种可能的性质时也可用，如 크거나（大或者……）。',
        diagram: [
          'matrix',
          '同样有两项，关系有什么不同？',
          ['关系', '接法', '例句'],
          ['并列或一般先后', '-고', '아침을 먹고 출근했어요.（吃早饭后去上班了）'],
          ['转折', '-지만', '비싸지만 맛있어요.（贵，但好吃）'],
          ['原因或紧密先后', '-아/어서', '눈이 와서（因为下雪）/ 여기에 와서（先到这儿来）'],
          ['条件', '-(으)면', '시간이 있으면 만나요.（有空就见面吧）'],
          ['选择', '动作 -거나，名词 (이)나', '책을 읽거나（读书或者……）/ 커피나（咖啡或者……）']
        ],
        audio: demoAudio('주말에 책을 읽거나 영화를 봐요.')
      },
      {
        stepNo: 2,
        kind: 'scene_demo',
        title: '喝的东西选哪种？',
        display: '커피나 차를 마셔요.',
        gloss: '喝咖啡或者茶。',
        body: '动作只有一个“喝”，选的是饮料。커피 无收音，接 나；第二项 차 后加 를，标出喝的对象。换成食物也一样：김밥（紫菜包饭）有收音，接 이나，写 김밥이나。',
        diagram: null,
        audio: demoAudio('커피나 차를 마셔요.')
      },
      {
        stepNo: 3,
        kind: 'scene_demo',
        title: '两件都做了，还用“或者”吗？',
        display: '아침을 먹고 출근했어요.',
        gloss: '吃了早饭去上班了。',
        body: '这里早饭吃了，班也上了，所以接 -고，不用 -거나。回想市场买苹果的例子：买东西的地点正是前面到达的地方，想突出这一点，用 가서 更清楚。',
        diagram: null,
        audio: demoAudio('아침을 먹고 출근했어요.')
      },
      {
        stepNo: 4,
        kind: 'boundary',
        title: '是已经发生，还是在作假设？',
        display: '눈이 와서 집에 있었어요.',
        gloss: '因为下雪，所以待在家里了。',
        body: '눈 是雪。这里的“下雪”能回答为什么待在家，选 와서；若还没下雪，只是在商量“要是下雪”，就用 오면。换成“虽然下雪，但……”则用 오지만，提示下文跟预期不同。',
        diagram: null,
        audio: demoAudio('눈이 와서 집에 있었어요.')
      }
    ],
    layers: {
      deepDive: [
        {
          title: '既然名词之间用 (이)나，为什么会看到 학생이거나？',
          body: '先区分“选一个东西”和“判断是谁”。빵이나 밥 是“面包或米饭”，两个名词共用后面的动作。학생이거나 회사원이에요. 是“是学生或是公司职员”，前半来自 학생이다，去 다 后才加 거나。后一个例子只需看懂。',
          backStep: 2
        }
      ],
      traps: [
        {
          id: 'geona-vs-ina-mix',
          title: '名词和动作的选择接反了',
          body: '遇到“读书或者休息”，第一项的最后是读，找 읽다 去 다 后接 거나。遇到“咖啡或者茶”，第一项只有饮品名，커피 后面接 나。',
          counterExample: '읽이나 → 읽거나（读或……）；빵거나 → 빵이나（面包或……）。',
          backStep: 2
        },
        {
          id: 'clinic-connector-confusion',
          title: '只看时间顺序，不看句子在回答什么',
          body: '听见前半句时先问：这是解释原因，还是交代接下来在哪儿做事？解释在家的理由和说明到市场后买什么，中文意思不同，韩语却都可以用 -아/어서。',
          counterExample: '눈이 와서 是因为下雪；여기에 와서 是先到这里来。后一句不是因为到了这里才被要求看。',
          backStep: 4
        }
      ]
    },
    faq: [
      {
        q: '周末活动用 -거나，是说永远只能选一个吗？',
        a: '不一定。谈平常怎么过周末，说的是可能做的事，可以这周看书、下周看电影。要明确两件事都做了，再按实际顺序用 -고。'
      },
      {
        q: '紫菜包饭为什么听到两种读法？',
        a: '김밥 的标准读音有 [김ː밥] 和 [김ː빱]。第二种里第二个音节开头读成紧音 ㅃ。ː 是词典标出的长音，两种读法都写作 김밥。设备示范只是一种合成读法，不据此判断你发音合不合格。'
      }
    ],
    l1Trap: '中文两种结构都能说“或者”。先把后半句遮住，问第一项是东西，还是“做什么”。在本课里，前者看名词的收音，后者找动词词干。',
    compareJa: {
      text: '日语里「か」可列出两种饮品，「たり」可以列举活动。韩语则要看前一项是名词还是动作。「たり」并不要求只能选一项。',
      examples: [
        ['コーヒーかお茶を飲みます。', '커피나 차를 마셔요.'],
        ['週末は本を読んだり映画を見たりします。', '주말에 책을 읽거나 영화를 봐요.']
      ]
    },
    checks: [
      {
        id: 'c1',
        skill: 'grammar',
        backStep: 2,
        trapId: 'geona-vs-ina-mix',
        prompt: '下面哪一组把名词选择 (이)나 和谓词选择 -거나 都用对了？',
        audio: null,
        choices: [
          choice('커피나 차 / 빵이나 김밥 / 읽거나 보다', true, '前两项选饮食，看第一个名词的收音；最后的 읽 是动词词干，接 거나。', 2),
          choice('커피거나 차 / 빵거나 김밥 / 읽이나 보다', false, '这里选食物时应该看名词，选动作时应该找词干。先把 빵 后面的 거나 换成 이나，再检查 읽 后面的词尾。回看第 2 步。', 2),
          choice('커피이나 차 / 빵나 김밥 / 읽거나 보다', false, '名词选择助词漏看了收音：커피 无收音应贴 나，빵 有收音 ㅇ 应贴 이나。对照收音规则修改。回看第 2 步。', 2)
        ]
      },
      {
        id: 'c2',
        skill: 'grammar',
        backStep: 4,
        trapId: 'clinic-connector-confusion',
        prompt: '昨天确实下雪了，这也是没出门的原因。哪句把下雪写成原因，而不是假设或转折？',
        audio: null,
        choices: [
          choice('눈이 와서 집에 있었어요.', true, '问为什么待在家里，前面的 눈이 와서 正好回答了这个问题。', 4),
          choice('눈이 오면 집에 있을 거예요.', false, '这里说的是如果下雪就会待在家，还没有说事情发生了。把条件改成原因，并把结果改为过去。回看第 4 步。', 4),
          choice('눈이 오지만 집에 있어요.', false, '오지만 引出转折，讲不出留在家里的理由。把下雪变成原因，再说过去的结果。回看第 4 步。', 4)
        ]
      },
      {
        id: 'c3',
        skill: 'read',
        backStep: 3,
        trapId: 'clinic-connector-confusion',
        prompt: '昨天吃了早饭，接着去上班。两件事都发生了，只按先后顺序讲，选哪句？',
        audio: null,
        choices: [
          choice('아침을 먹고 출근했어요.', true, '两件事都做了，먹고 按先后连接，出门上班用过去式。', 3),
          choice('아침을 먹거나 출근했어요.', false, '먹거나 把吃饭和上班说成备选项，没有说明都做了。要按顺序说两件事，换成 먹고。回看第 3 步。', 3),
          choice('아침을 먹으면 출근해요.', false, '먹으면 说的是满足什么条件就去上班。把条件换成顺序，再把上班改为过去式。回看第 3 步。', 3)
        ]
      }
    ],
    production: {
      id: 'p1',
      targetId: 'alternatives',
      skill: 'write',
      inputMode: 'ime',
      format: 'sentence',
      backStep: 1,
      trapId: 'geona-vs-ina-mix',
      prompt: '独立造句：写出周末安排——“周末运动或者散步。”（周末时间 + 运动选择形 + 散步礼貌体，加半角句号）',
      accepted: ['주말에 운동하거나 산책해요.'],
      acceptableNotes: '两个动作二选一，前一个动词词干直贴谓词选择词尾（不加空格），后一个动词用礼貌体收尾。',
      hint: '“周末”贴时间助词，“运动”词干直贴谓词选择词尾，“散步”用 해요체 收尾！',
      modelWhy: '动词词干直贴 -거나 连接两项周末活动。',
      rubric: ['动词选择形与散步礼貌体拼写准确。', '空格与半角句号规范。']
    },
    revisit: [
      {
        id: 'd1',
        targetId: 'alternatives',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'geona-vs-ina-mix',
        prompt: '延时回忆：用名词选择助词写出“打算吃面包或者紫菜包饭。”（面包选择 + 紫菜包饭宾格 + 吃将来打算）',
        accepted: ['빵이나 김밥을 먹을 거예요.'],
        acceptableNotes: '“面包”有收音贴闭音节选择助词，“紫菜包饭”有收音贴闭音节宾格，句尾用将来打算形。',
        hint: '两个名词表“或者”用 (이)나，先看“面包”有没有收音！宾格只贴在第二个名词后，句尾用将来打算！',
        modelWhy: '闭音节名词选择助词 이나 配闭音节宾格与将来打算句尾。',
        rubric: ['闭音节名词选择助词、宾格与将来打算拼写准确。', '全部空格与半角句号规范。']
      },
      {
        id: 'd4',
        targetId: 'alternatives',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'geona-vs-ina-mix',
        prompt: '间隔复测：点饮品时写出“请给我果汁或者水。”（果汁选择 + 水宾格 + 请给）',
        accepted: ['주스나 물을 주세요.'],
        acceptableNotes: '“果汁”无收音贴开音节选择助词，“水”贴闭音节宾格，句尾用礼貌请求收尾。',
        hint: '“果汁”没有收音直接贴开音节选择助词，“水”贴闭音节宾格，句尾用礼貌请求！',
        modelWhy: '开音节名词选择助词 나 融入日常点单请求句。',
        rubric: ['开音节名词选择助词、水宾格与礼貌请求拼写准确。', '空格与半角句号规范。']
      },
      {
        id: 'd11',
        targetId: 'alternatives',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'geona-vs-ina-mix',
        prompt: '远期保持：写出“在家休息或者做菜。”（家动作场所 + 休息选择形 + 料理宾格 + 做礼貌体）',
        accepted: ['집에서 쉬거나 요리를 해요.'],
        acceptableNotes: '“在家”做动态活动贴动作场所助词，“休息”词干直贴谓词选择词尾，后接“料理 + 宾格 + 做”。',
        hint: '“在家”用动作场所助词，“休息”词干直接贴谓词选择词尾，后接“料理 + 宾格 + 做”！',
        modelWhy: '动作场所助词配合谓词选择 -거나 与宾动短语。',
        rubric: ['动作场所助词、谓词选择形与宾动短语拼写准确。', '全部空格与半角句号规范。']
      }
    ],
    repairVariants: [
      {
        id: 'v1',
        targetId: 'alternatives',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 2,
        trapId: 'geona-vs-ina-mix',
        prompt: '给自己选饮料。写“打算喝咖啡或者果汁。”（咖啡 + 选择助词，果汁 + 宾格，喝用将来打算形）',
        accepted: ['커피나 주스를 마실 거예요.'],
        acceptableNotes: '这里列的是两种饮品，选择助词只跟第一项，第二项后接宾格。',
        hint: '先看“咖啡”最后有没有收音。两种饮品共用一个“喝”。',
        modelWhy: '커피 没有收音，接 나。주스 也没有收音，接 를，最后用 마시다 的将来打算形。',
        rubric: ['第一项接表示选择的助词，第二项接宾格。','动词用将来打算形，注意空格及半角句号。']
      },
      {
        id: 'v2',
        targetId: 'alternatives',
        use: 'same-target-repair', changeType: 'lexical',
        skill: 'write',
        inputMode: 'ime',
        format: 'sentence',
        backStep: 1,
        trapId: 'geona-vs-ina-mix',
        prompt: '说出两种联系方式：“周末见朋友或者打电话。”（周末 + 时间助词，朋友 + 宾格，见面用选择形，打电话用礼貌体）',
        accepted: ['주말에 친구를 만나거나 전화해요.'],
        acceptableNotes: '“见面”和“打电话”是两种动作，第一项要接动词的选择词尾。',
        hint: '先在脑中说出“见面”的词典形。换掉 다，让听者知道还有另一种选择。',
        modelWhy: '见面是 만나다，保留词干 만나 再接 -거나。最后把 전화하다 变成礼貌体。',
        rubric: ['用动词选择形连接两项活动。','时间助词、宾格、空格与半角句号准确。']
      }
    ],
    examMapping: {
      topikLevel: 1,
      itemTypes: ['语法：选择动作和选择名词','阅读：区分原因、条件和事件顺序']
    }
  },

  // Unit 1.12: polite requests, directions and addressee/subject honorifics
  // Lesson 180 · l1-imperative-euseyo
  {
    "stage": "topik1-1",
    "unitId": "u1-12",
    "edition": 1,
    "lessonNo": 180,
    "lessonId": "l1-imperative-euseyo",
    "title": "门口迎客：请进，请坐",
    "focus": "用 -(으)세요 请人做事，按动词词干的末音选接法",
    "goal": "拿到一个熟悉的动词，能用日常礼貌体招呼客人、指路或点单。",
    "prerequisites": [
      "s33-order-juseyo",
      "l1-formal-question-l-drop",
      "l1-particle-euro"
    ],
    "register": [
      "해요체",
      "하십시오체"
    ],
    "layers": {
      "deepDive": [
        {
          "title": "为什么 읽 后面不去掉 ㄹ？",
          "body": "읽 的底下是两个字母组成的 ㄺ，不是单独的 ㄹ。遇到以元音开头的 으세요，原来写在底下的 ㄹ 留在前面，ㄱ 移到后面读。写字时仍保留整个词干。参见《标准发音法》第 14 条。",
          "backStep": 2
        }
      ],
      "traps": [
        {
          "id": "request-stem",
          "title": "别在所有收音后面都加 으",
          "body": "先看整个收音。只有单独的 ㄹ 在这里要去掉；双收音仍按有收音处理。",
          "counterExample": "만드세요（请做），但 읽으세요（请读）。",
          "backStep": 3
        },
        {
          "id": "request-role",
          "title": "同样以 세요 收尾，未必都在发指令",
          "body": "先问对方能不能照做。请客人进来是一项动作；夸人漂亮只是在描述。礼貌句尾也不等于可以随意指挥长辈。",
          "counterExample": "客人站在门外时，들어오세요 是邀请。예쁘세요 一般是赞美。",
          "backStep": 4
        }
      ]
    },
    "l1Trap": "中文先说“请”。韩语把请求放在动作末尾，给东西时用 주다 本身来变，不再额外补一个“请”。",
    "faq": [
      {
        "q": "正式广播怎么接？",
        "a": "常规动词无收音接 -십시오，有非 ㄹ 收音接 -으십시오；单 ㄹ 先脱落。比如 앉으십시오 也是“请坐”。本课书写只练日常说法。"
      },
      {
        "q": "请读、请打开，也是用 주세요 吗？",
        "a": "请对方做动作，可直接把动作变成礼貌请求。请对方把某样东西给你，才把「给」当动作。另有请人帮忙做事的说法，餐厅课会先学整句。"
      }
    ],
    "compareJa": {
      "text": "两种语言都可以省去“您”。不要照搬日语的动词变化，先查韩语词干末音。",
      "examples": [
        [
          "お入りください。",
          "들어오세요."
        ],
        [
          "お掛けください。",
          "앉으세요."
        ]
      ]
    },
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "听读生活指示：根据动作找到对应场景",
        "区分广播和当面对话的请求语气"
      ]
    },
    "vocabNew": [
      {
        "hanja": null,
        "ko": "들어오다",
        "pos": "动词",
        "zh": "进来，朝说话人这里来",
        "reviewOf": null,
        "role": "receptive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "앉다",
        "pos": "动词",
        "zh": "坐下",
        "reviewOf": "l1-e-vs-eseo-faq",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "읽다",
        "pos": "动词",
        "zh": "读",
        "reviewOf": "l1-dict-form-pos",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "돌다",
        "pos": "动词",
        "zh": "转弯",
        "reviewOf": null,
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "열다",
        "pos": "动词",
        "zh": "打开",
        "reviewOf": "l1-formal-question-l-drop",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "주다",
        "pos": "动词",
        "zh": "给",
        "reviewOf": "l1-particle-ege-hante",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "내리다",
        "pos": "动词",
        "zh": "下车",
        "reviewOf": "l1-scene-transport",
        "role": "receptive",
        "reading": null,
        "ruleRef": null
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-imperative-euseyo-들어오다",
        "ko": "들어오다",
        "zh": "进来，朝说话人这里来",
        "pos": "动词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": null,
        "collocation": "들어오세요",
        "register": "해요체",
        "plannedRevisit": [
          181,
          183,
          184
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-imperative-euseyo-앉다",
        "ko": "앉다",
        "zh": "坐下",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-e-vs-eseo-faq",
        "firstDemo": 2,
        "firstRequired": "p1",
        "collocation": "앉으세요",
        "register": "해요체",
        "plannedRevisit": [
          181,
          183,
          184
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-imperative-euseyo-읽다",
        "ko": "읽다",
        "zh": "读",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-dict-form-pos",
        "firstDemo": 2,
        "firstRequired": "c1",
        "collocation": "읽으세요",
        "register": "해요체",
        "plannedRevisit": [
          181,
          183,
          184
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-imperative-euseyo-돌다",
        "ko": "돌다",
        "zh": "转弯",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "d1",
        "collocation": "오른쪽으로 도세요",
        "register": "해요체",
        "plannedRevisit": [
          181,
          183,
          184
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-imperative-euseyo-열다",
        "needsExposure": true,
        "ko": "열다",
        "zh": "打开",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-formal-question-l-drop",
        "firstDemo": 3,
        "firstRequired": "v1",
        "collocation": "여세요",
        "register": "해요체",
        "plannedRevisit": [
          181,
          183,
          184
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-imperative-euseyo-주다",
        "ko": "주다",
        "zh": "给",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-particle-ege-hante",
        "firstDemo": 4,
        "firstRequired": "d4",
        "collocation": "물 주세요",
        "register": "해요체",
        "plannedRevisit": [
          181,
          183,
          184
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-imperative-euseyo-내리다",
        "ko": "내리다",
        "zh": "下车",
        "pos": "动词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-scene-transport",
        "firstDemo": 4,
        "firstRequired": "c3",
        "collocation": "내리십시오",
        "register": "해요체",
        "plannedRevisit": [
          181,
          183,
          184
        ],
        "observedRevisit": []
      }
    ],
    "steps": [
      {
        "kind": "scene_demo",
        "title": "说话人在屋里",
        "display": "들어오세요.",
        "gloss": "请进。",
        "body": "客人还站在门外。请他进来，用 들어오다（进来）去掉 다，余下的 들어오 就是词干。末格 오 底下没收音，直接接 세요。表示“去”的 가다 同理：가세요。",
        "diagram": null,
        "audio": {
          "text": "들어오세요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 1
      },
      {
        "kind": "decompose",
        "title": "有收音，先看是不是 ㄹ",
        "display": "여기에 앉으세요.",
        "gloss": "请坐这里。",
        "body": "여기（这里）贴 에 指落座点。앉다（坐）的词干 앉 收在 ㄵ，不是单独的 ㄹ，接 으세요。读 앉으세요 时后半个收音 ㅈ 移到 으 上，听成 [안즈세요]。읽다（读）也接 으세요。",
        "diagram": [
          "parts",
          "双收音：先看写法，再听连读",
          [
            "坐",
            "앉 + 으세요",
            "앉으세요 [안즈세요]"
          ],
          [
            "读",
            "읽 + 으세요",
            "읽으세요 [일그세요]"
          ]
        ],
        "audio": {
          "text": "여기에 앉으세요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 2
      },
      {
        "kind": "morphology",
        "title": "做面包时，哪一笔不见了？",
        "display": "빵을 만드세요.",
        "gloss": "请做面包。",
        "body": "烘焙课老师给任务。换成指路：오른쪽으로 도세요（请向右转）。左 왼쪽 也贴 으로。转弯 돌다 去 다，单收音 ㄹ 在 ㅅ 前脱落，돌 变 도，再接 세요。开 열다、制作 만들다 同理。这里只练示范过的接法。",
        "diagram": [
          "matrix",
          "看词干，不看词典形最后的 다",
          [
            "돌다 转弯",
            "돌 → 도",
            "도세요"
          ],
          [
            "열다 开",
            "열 → 여",
            "여세요"
          ],
          [
            "만들다 做",
            "만들 → 만드",
            "만드세요"
          ]
        ],
        "audio": {
          "text": "빵을 만드세요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 3
      },
      {
        "kind": "register_switch",
        "title": "点单和广播里的“请”",
        "display": "물 주세요.",
        "gloss": "请给我水。",
        "body": "给 주다 去 다，주 接 세요 就是 주세요。点单把东西放前面，空一格再写请求。广播里 내리십시오（请下车）用正式的 -(으)십시오，只需认读。예쁘세요 夸人漂亮，不是命令，敬语见第 185 课。",
        "diagram": null,
        "audio": {
          "text": "물 주세요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 4
      }
    ],
    "checks": [
      {
        "skill": "grammar",
        "backStep": 2,
        "trapId": "request-stem",
        "prompt": "请同学读出来。읽다 怎么变成日常礼貌请求？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "읽세요.",
            "correct": false,
            "why": "漏看了 ㄺ。确认它是双收音，选带 으 的尾巴。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "읽으세요.",
            "correct": true,
            "why": "写的时候保留 ㄺ；连读时后一个字母才移到下一格发音。",
            "backStep": 2
          },
          {
            "text": "일그세요.",
            "correct": false,
            "why": "把听到的音写成了词干。先写原来的 읽，再加词尾。回看第 2 步。",
            "backStep": 2
          }
        ],
        "id": "c1",
        "targetId": "request-seyo-c1"
      },
      {
        "skill": "grammar",
        "backStep": 3,
        "trapId": "request-stem",
        "prompt": "手工课请同伴制作模型。만들다 在这个请求里怎么变？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "만들으세요.",
            "correct": false,
            "why": "把单 ㄹ 当作一般收音了。先从 들 去掉 ㄹ。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "만들세요.",
            "correct": false,
            "why": "知道不用 으，但还留着 ㄹ。看后面的 ㅅ，先把 들 变成 드。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "만드세요.",
            "correct": true,
            "why": "剩下 만드 后直接接 세요。",
            "backStep": 3
          }
        ],
        "id": "c2",
        "targetId": "request-seyo-c2"
      },
      {
        "skill": "register",
        "backStep": 4,
        "trapId": "request-role",
        "prompt": "车快到站了。哪句是正式广播中请乘客下车的说法？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "내리십시오.",
            "correct": true,
            "why": "내리다 是下车，这里用广播常见的正式请求。",
            "backStep": 4
          },
          {
            "text": "내리세요.",
            "correct": false,
            "why": "动作对了，但这是日常礼貌体。辨认广播指定的正式词尾。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "내립니다.",
            "correct": false,
            "why": "这句只陈述下车的动作。要请别人做，找正式请求的结尾。回看第 4 步。",
            "backStep": 4
          }
        ],
        "id": "c3",
        "targetId": "request-seyo-c3"
      }
    ],
    "production": {
      "skill": "write",
      "inputMode": "ime",
      "format": "sentence",
      "backStep": 2,
      "trapId": "request-stem",
      "modality": "guest",
      "prompt": "指着沙发招呼客人：“请坐在沙发上。”写沙发 소파 加落座位置助词，再写坐下的日常礼貌请求。用半角句号。",
      "accepted": [
        "소파에 앉으세요."
      ],
      "hint": "选坐下的落点，不是活动的范围。",
      "modelWhy": "沙发是落座点，用 에。坐的词干是双收音，后面要带 으。",
      "acceptableNotes": "坐下用 앉다 的请求式。",
      "rubric": [
        "坐下用 앉다 的请求式。",
        "地点与动作间空一格。"
      ],
      "id": "p1",
      "targetId": "request-seyo",
      "tier": "transfer",
      "allowHintBeforeFirst": false
    },
    "revisit": [
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 3,
        "trapId": "request-stem",
        "modality": "direction",
        "prompt": "访客问路：“请在这里向左转。”先写 여기 加动作地点助词 에서，再用左边加方向助词和 돌다 的日常礼貌请求，句号收尾。",
        "accepted": [
          "여기에서 왼쪽으로 도세요."
        ],
        "hint": "方向词和动词的收音分开看。",
        "modelWhy": "쪽 有 ㄱ，所以助词带 으；转弯的 ㄹ 却要在请求词尾前去掉。",
        "acceptableNotes": "方向朝左，使用方向助词。",
        "rubric": [
          "方向朝左，使用方向助词。",
          "转弯的词干应有变化。"
        ],
        "id": "d1",
        "targetId": "request-seyo",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 4,
        "trapId": "request-role",
        "modality": "order",
        "prompt": "点单只要一杯绿茶。按绿茶 녹차、杯数、给的日常请求写一句，保留量词，不加助词，用句号。",
        "accepted": [
          "녹차 한 잔 주세요."
        ],
        "hint": "数杯，用第 151 课的一杯。",
        "modelWhy": "杯数放在饮品之后。一用缩短形，给的词干末尾没有收音。",
        "acceptableNotes": "按杯点一份。",
        "rubric": [
          "按杯点一份。",
          "茶名、数词、量词与请求分写。"
        ],
        "id": "d4",
        "targetId": "request-seyo",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 2,
        "trapId": "request-stem",
        "modality": "reading",
        "prompt": "请同桌读信：“请读这封信。”用这 이（单独一词）、信 편지 加宾格、读的日常礼貌请求和句号。",
        "accepted": [
          "이 편지를 읽으세요."
        ],
        "hint": "指示词单独写，动词按双收音处理。",
        "modelWhy": "指示词和信分开。지 无收音，宾格用 를；읽 不能简写成读音。",
        "acceptableNotes": "保留指示词和宾格。",
        "rubric": [
          "保留指示词和宾格。",
          "读的词干保留双收音。"
        ],
        "id": "d11",
        "targetId": "request-seyo",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      }
    ],
    "repairVariants": [
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 3,
        "trapId": "request-stem",
        "modality": "ventilation",
        "prompt": "教室里有点闷。请同学开窗，写窗户 창문 加宾格、打开的日常请求和句号。",
        "accepted": [
          "창문을 여세요."
        ],
        "hint": "把“打开”的词干同“转弯”比较。",
        "modelWhy": "문 末尾是 ㄴ，宾格为 을。打开的词干 열 接请求词尾时只留下 여。",
        "acceptableNotes": "窗户作宾语。",
        "rubric": [
          "窗户作宾语。",
          "打开按单 ㄹ 处理。"
        ],
        "id": "v1",
        "targetId": "request-seyo",
        "tier": "transfer",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 1,
        "trapId": "request-stem",
        "modality": "reception",
        "prompt": "接待处请访客等一下。用 잠깐만（稍等片刻）加 기다리다（等待）的日常请求，不加主语，用句号。",
        "accepted": [
          "잠깐만 기다리세요."
        ],
        "hint": "只检查等待的词干末格。",
        "modelWhy": "末格 리 没有收音，直接加请求词尾；表示片刻的词和动作分开。",
        "acceptableNotes": "保留表示片刻的词。",
        "rubric": [
          "保留表示片刻的词。",
          "动词直接接日常请求词尾。"
        ],
        "id": "v2",
        "targetId": "request-seyo",
        "tier": "transfer",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ]
  },
  // Lesson 181 · l1-prohibit-ji-maseyo
  {
    "stage": "topik1-1",
    "unitId": "u1-12",
    "edition": 1,
    "lessonNo": 181,
    "lessonId": "l1-prohibit-ji-maseyo",
    "title": "看到相机上的斜线，请别拍照",
    "focus": "-지 마세요 劝人不要做；안 加动作说的是做不做",
    "goal": "替图书馆、博物馆和医院写告示，能分清“您不去吗”和“请别去”。",
    "prerequisites": [
      "l1-formal-question-l-drop",
      "l1-imperative-euseyo"
    ],
    "register": [
      "해요체",
      "하십시오체"
    ],
    "layers": {
      "deepDive": [
        {
          "title": "为什么听起来像 방，却写 박？",
          "body": "박물관 中，박 的 ㄱ 紧挨着后面的鼻音 ㅁ，发音时也从鼻腔出气，听成 [방물관]。这是鼻音化，不改字。照《标准发音法》第 18 条，先找后面有没有 ㄴ 或 ㅁ。",
          "backStep": 1
        },
        {
          "title": "“不做”和“别做”只差哪个词？",
          "body": "第 144 课的 가지 않아요 是说自己或别人不去。现在保留 가지，把后面的否定改为劝阻，请听者改变行为。",
          "backStep": 3
        }
      ],
      "traps": [
        {
          "id": "ban-force",
          "title": "看到否定先问：谁决定做不做？",
          "body": "问行程时是在了解对方的决定。告示要求读者停止一种行为，应选禁止表达。",
          "counterExample": "안 가세요? 是问句；要劝别人别去，用 가지 마세요。",
          "backStep": 2
        },
        {
          "id": "ban-gap",
          "title": "两个词干各看各的下一格",
          "body": "动作后面是 지，所以动作里的单 ㄹ 还在；말 后面是 세요，丢掉的是第二个 ㄹ。",
          "counterExample": "열지 마세요：열지 不能写成 여지，也别把 지 和 마 连成一词。",
          "backStep": 3
        }
      ]
    },
    "l1Trap": "中文“别”放在动词前，韩语先点出要禁止的动作，再说不要做。不要把“别”逐字换成前置的 안。",
    "faq": [
      {
        "q": "为什么不把 찍지 和 마세요 连写？",
        "a": "지 是接在前一个动词上的词尾，后面另有辅助动词 말다。《韩文正字法》第 47 条允许连写的部分情形不包括这里。"
      },
      {
        "q": "看到 마십시오 就要换一种做法吗？",
        "a": "不用。禁止的动作相同，只是正式程度不同。正式告示可以用 찍지 마십시오；平常提醒同伴不必刻意模仿广播。"
      }
    ],
    "compareJa": {
      "text": "日语「ないでください」和韩语的禁止都把要求放在动作后。韩语要特别留意 지 后的空格。",
      "examples": [
        [
          "写真を撮らないでください。",
          "사진을 찍지 마세요."
        ],
        [
          "行かないんですか。",
          "안 가세요?"
        ]
      ]
    },
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "读图书馆告示判断可以做什么",
        "听到否定句时辨别询问和禁止"
      ]
    },
    "vocabNew": [
      {
        "hanja": null,
        "ko": "말다",
        "pos": "辅助动词",
        "zh": "接在动词的 -지 后，表示不要做",
        "reviewOf": null,
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "찍다",
        "pos": "动词",
        "zh": "拍摄",
        "reviewOf": "l1-abil-eul-su-itta",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "박물관",
        "pos": "名词",
        "zh": "博物馆",
        "reviewOf": null,
        "role": "productive",
        "reading": "[방물관]",
        "ruleRef": "国立国语院《韩国语基础词典》박물관；《标准发音法》第18条"
      },
      {
        "hanja": null,
        "ko": "전화하다",
        "pos": "动词",
        "zh": "打电话",
        "reviewOf": "l1-pronoun-ga-contraction",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "들어가다",
        "pos": "动词",
        "zh": "进去",
        "reviewOf": "l1-loc-e-static",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "열다",
        "pos": "动词",
        "zh": "打开",
        "reviewOf": "l1-formal-question-l-drop",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-prohibit-ji-maseyo-말다",
        "ko": "말다",
        "zh": "接在动词的 -지 后，表示不要做",
        "pos": "辅助动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "p1",
        "collocation": "찍지 마세요",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-prohibit-ji-maseyo-찍다",
        "ko": "찍다",
        "zh": "拍摄",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-abil-eul-su-itta",
        "firstDemo": 1,
        "firstRequired": "d11",
        "collocation": "사진을 찍지 마세요",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-prohibit-ji-maseyo-박물관",
        "ko": "박물관",
        "zh": "博物馆",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "d11",
        "collocation": "박물관",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-prohibit-ji-maseyo-전화하다",
        "ko": "전화하다",
        "zh": "打电话",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-pronoun-ga-contraction",
        "firstDemo": 3,
        "firstRequired": "p1",
        "collocation": "전화하지 마세요",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-prohibit-ji-maseyo-들어가다",
        "ko": "들어가다",
        "zh": "进去",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-loc-e-static",
        "firstDemo": 4,
        "firstRequired": "d4",
        "collocation": "들어가지 마십시오",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-prohibit-ji-maseyo-열다",
        "ko": "열다",
        "zh": "打开",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-formal-question-l-drop",
        "firstDemo": 3,
        "firstRequired": "c2",
        "collocation": "열지 마세요",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      }
    ],
    "steps": [
      {
        "kind": "scene_demo",
        "title": "相机旁有一道斜线",
        "display": "사진을 찍지 마세요.",
        "gloss": "请勿拍照。",
        "body": "在 박물관（博物馆）看到这块牌子。拍照是 사진을 찍다；把拍的 다 换成 지，空一格写 마세요。它来自 말다（不要做），和上一课的 돌다 一样，ㄹ 遇 ㅅ 脱落。",
        "diagram": [
          "parts",
          "一个动作，两处变化",
          [
            "拍",
            "찍다 → 찍지",
            "保留词干，接上 지"
          ],
          [
            "不要",
            "말다 → 마세요",
            "去掉 ㄹ，再接 세요"
          ],
          [
            "合起来",
            "찍지 마세요",
            "请别拍"
          ]
        ],
        "audio": {
          "text": "사진을 찍지 마세요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 1
      },
      {
        "kind": "contrast",
        "title": "先听清对方在问什么",
        "display": "안 가세요?",
        "gloss": "您不去吗？",
        "body": "大家都起身了，老师还坐着。你想确认他去不去，안 放在 가세요 前面，问的是他的打算。换成句号也能陈述“他不去”，并没有请人停下。",
        "diagram": null,
        "audio": {
          "text": "안 가세요?",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 2
      },
      {
        "kind": "morphology",
        "title": "要劝阻，换整个结尾",
        "display": "가지 마세요.",
        "gloss": "请不要去。",
        "body": "路封了，劝人别走。가다 去掉 다，剩 가；无论词干怎么收尾，直接接 지。开 열다 遇 ㅈ 保留 ㄹ，写 열지；打电话 전화하다 变 전화하지。在某地做事贴 에서；往哪儿进去贴目的地 에；物品作宾语贴 을/를。",
        "diagram": [
          "matrix",
          "请求变成禁止，只对照动词",
          [
            "打开",
            "여세요",
            "열지 마세요"
          ],
          [
            "打电话",
            "전화하세요",
            "전화하지 마세요"
          ]
        ],
        "audio": {
          "text": "가지 마세요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 3
      },
      {
        "kind": "register_switch",
        "title": "入口告示也能更正式",
        "display": "들어가지 마십시오.",
        "gloss": "请勿进入。",
        "body": "进去 들어가다 加 지，再接正式禁止 마십시오。只认读这种格式。自己写牌子用日常的 마세요，词间留空格。医院 병원、图书馆 도서관 都能放在地点的位置。",
        "diagram": null,
        "audio": {
          "text": "들어가지 마십시오.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 4
      }
    ],
    "checks": [
      {
        "skill": "read",
        "backStep": 2,
        "trapId": "ban-force",
        "prompt": "老师还没起身，你只想确认他是不是不去。该问哪句？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "가세요?",
            "correct": false,
            "why": "这是问“您去吗”，没有说出否定。把“不”放在动作前。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "안 가세요?",
            "correct": true,
            "why": "你想确认的是老师的打算，没要求他做什么。",
            "backStep": 2
          },
          {
            "text": "가지 마세요.",
            "correct": false,
            "why": "这句会让老师别去。先确认自己是问情况还是劝阻。回看第 2 步。",
            "backStep": 2
          }
        ],
        "id": "c1",
        "targetId": "sign-ji-maseyo-c1"
      },
      {
        "skill": "spacing",
        "backStep": 3,
        "trapId": "ban-gap",
        "prompt": "柜门坏了。要贴“请不要打开”，哪一种分写正确？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "열지 마세요.",
            "correct": true,
            "why": "动作的 ㄹ 留在原处，禁止部分另起一词。",
            "backStep": 3
          },
          {
            "text": "열지마세요.",
            "correct": false,
            "why": "你把两个动词挤在一起了。请在 지 后空一格。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "열 지 마세요.",
            "correct": false,
            "why": "把 지 错分成了单独的词。先把它贴回动作词干。回看第 3 步。",
            "backStep": 3
          }
        ],
        "id": "c2",
        "targetId": "sign-ji-maseyo-c2"
      },
      {
        "skill": "register",
        "backStep": 4,
        "trapId": "ban-force",
        "prompt": "展厅门上的 들어가지 마십시오. 是什么要求？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "请从这里进去",
            "correct": false,
            "why": "只认出了“进去”，漏了禁止。再找最后一词。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "您不进去吗",
            "correct": false,
            "why": "这是把正式告示当成了行程确认。看看句末是不是表示禁止。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "请勿进入",
            "correct": true,
            "why": "마십시오 用正式语气禁止前面的动作。",
            "backStep": 4
          }
        ],
        "id": "c3",
        "targetId": "sign-ji-maseyo-c3"
      }
    ],
    "production": {
      "skill": "write",
      "inputMode": "ime",
      "format": "sentence",
      "backStep": 3,
      "trapId": "ban-gap",
      "modality": "library",
      "prompt": "图书馆告示：“请不要在图书馆打电话。”按图书馆、动作地点助词、打电话的日常礼貌禁止式写，不加话题助词，用句号。",
      "accepted": [
        "도서관에서 전화하지 마세요."
      ],
      "hint": "打电话是一个完整的 하다 动词。",
      "modelWhy": "活动场所贴 에서。전화하 后面接 지，礼貌禁止另起一词。",
      "acceptableNotes": "用完整动词 전화하다。",
      "rubric": [
        "用完整动词 전화하다。",
        "地点和禁止部分分写。"
      ],
      "id": "p1",
      "targetId": "sign-ji-maseyo",
      "tier": "transfer",
      "allowHintBeforeFirst": false
    },
    "revisit": [
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 3,
        "trapId": "ban-gap",
        "modality": "ward",
        "prompt": "病房窗边的告示：“请不要开窗。”写窗户 창문 加宾格和打开的日常禁止式，用句号。",
        "accepted": [
          "창문을 열지 마세요."
        ],
        "hint": "看清打开的词干后面直接接的是哪个辅音。",
        "modelWhy": "窗户有收音，用 을；开在 지 前保留 ㄹ。",
        "acceptableNotes": "窗户作宾语。",
        "rubric": [
          "窗户作宾语。",
          "打开与禁止两处的 ㄹ 分别处理。"
        ],
        "id": "d1",
        "targetId": "sign-ji-maseyo",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 4,
        "trapId": "ban-force",
        "modality": "restricted",
        "prompt": "维修区入口：“请不要进入这里。”把这里 여기 当目的地贴 에，用进入的日常禁止式和句号。",
        "accepted": [
          "여기에 들어가지 마세요."
        ],
        "hint": "辨清进去和进来两个方向。",
        "modelWhy": "向里去用 들어가다。不要照抄正式广播的句尾。",
        "acceptableNotes": "用进入的方向和指定的目的地。",
        "rubric": [
          "用进入的方向和指定的目的地。",
          "日常而非正式语体。"
        ],
        "id": "d4",
        "targetId": "sign-ji-maseyo",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 1,
        "trapId": "ban-force",
        "modality": "museum",
        "prompt": "博物馆相机图标下要写“请不要在博物馆拍照”。博物馆加动作地点助词，照片加宾格，拍用日常禁止式，句号收尾。",
        "accepted": [
          "박물관에서 사진을 찍지 마세요."
        ],
        "hint": "注意馆名开头首格的本字。",
        "modelWhy": "馆名保留 박；动作地点用 에서，照片保留宾格，拍的词干保留末尾的 ㄱ。",
        "acceptableNotes": "写明完整馆名和拍照对象。",
        "rubric": [
          "写明完整馆名和拍照对象。",
          "禁止式分成两个词。"
        ],
        "id": "d11",
        "targetId": "sign-ji-maseyo",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      }
    ],
    "repairVariants": [
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 3,
        "trapId": "ban-gap",
        "modality": "hospital",
        "prompt": "医院休息区的牌子：“请不要在医院吃东西。”写医院加动作地点助词、食物 음식 加宾格、吃 먹다 的日常禁止式和句号。",
        "accepted": [
          "병원에서 음식을 먹지 마세요."
        ],
        "hint": "先把吃的原形去掉 다，别在词干后补 으。",
        "modelWhy": "这里不是请人吃，而是禁止进食。有收音的 먹 也直接接 지。",
        "acceptableNotes": "场所和食物分别标记。",
        "rubric": [
          "场所和食物分别标记。",
          "禁止前不加 으。"
        ],
        "id": "v1",
        "targetId": "sign-ji-maseyo",
        "tier": "transfer",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 3,
        "trapId": "ban-gap",
        "modality": "quiet",
        "prompt": "阅览室门口：“请不要在这里喝咖啡。”依次写这里 여기、完整动作地点助词、咖啡 커피 加宾格、喝 마시다 的日常禁止式和句号。",
        "accepted": [
          "여기에서 커피를 마시지 마세요."
        ],
        "hint": "先找喝的词干，不用把它变成日常陈述句。",
        "modelWhy": "这里加完整的 에서；咖啡后面用 를，마시 在 지 前不缩成 마셔。",
        "acceptableNotes": "用完整地点形式。",
        "rubric": [
          "用完整地点形式。",
          "保留宾格和日常禁止式。"
        ],
        "id": "v2",
        "targetId": "sign-ji-maseyo",
        "tier": "transfer",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ]
  },
  // Lesson 182 · l1-suggest-eulkkayo
  {
    "stage": "topik1-1",
    "unitId": "u1-12",
    "edition": 1,
    "lessonNo": 182,
    "lessonId": "l1-suggest-eulkkayo",
    "title": "一起去好吗？把决定留给对方",
    "focus": "-(으)ㄹ까요? 征求意见；认读号召大家行动的 -(으)ㅂ시다",
    "goal": "和朋友、同事或教授商量一起做什么。能按词干选写法，也能判断谁有权替大家作决定。",
    "prerequisites": [
      "l1-formal-question-l-drop",
      "l1-future-eul-geoyeyo"
    ],
    "register": [
      "해요체",
      "하십시오체"
    ],
    "layers": {
      "deepDive": [
        {
          "title": "从计划改成提议，哪一格能留下？",
          "body": "看 갈 거예요（打算去）里的 갈。把后面表示计划的部分拿掉，给 갈 直接接 까요，不留空格。먹을 也能照做。写到 만들 时停一下：表示提议所需的 ㄹ 已经在里面。",
          "backStep": 3
        },
        {
          "title": "看到号召怎么还原动作？",
          "body": "没有收音的 가 补 ㅂ，再接 시다；有普通收音的 먹 接 읍시다；单独的 ㄹ 在 ㅂ 前去掉，所以 만들다 变 만듭시다（做吧）。只要能读懂，不要求你照着对教授说。",
          "backStep": 4
        }
      ],
      "traps": [
        {
          "id": "suggest-stem",
          "title": "上一课会掉的 ㄹ，在这里可能要留",
          "body": "看下一步要加什么。请求用 세요，开头的 ㅅ 会让单 ㄹ 脱落。提议需要一个 ㄹ，词干已经有一个就够。",
          "counterExample": "열까요? 是商量打开，不是 여세요（请打开），也不写 열을까요。",
          "backStep": 3
        },
        {
          "id": "suggest-register",
          "title": "正式的形式不一定让对方更好拒绝",
          "body": "一句号召把行动当作已有共识；征求意见则允许对方说不。餐后第一次问教授要不要一起走，先商量更稳妥。",
          "counterExample": "같이 갑시다. 适合带队出发，不是请教授决定是否同行时的首选。",
          "backStep": 4
        }
      ]
    },
    "l1Trap": "中文“咱们走吧”和“一起走好吗”都很日常。换成韩语，先想对方有没有同意，再决定是在带头还是在询问。",
    "faq": [
      {
        "q": "只要有 까요，主语就是“我们”吗？",
        "a": "不是。手搭在窗把上问能不能开窗，常是自己提议代劳。还可以询问推测，今天只练双方正在商量的情境。"
      },
      {
        "q": "和教授说话，加问号就够礼貌吗？",
        "a": "还要看关系和场合。先确认对方有时间，给对方拒绝的余地，不能靠一句固定句型解决所有邀请。"
      }
    ],
    "compareJa": {
      "text": "「一緒に行きましょうか」和韩语的问法都可以商量。看见日语「ましょう」也别自动换成对教授的号召。",
      "examples": [
        [
          "一緒に行きましょうか。",
          "같이 갈까요?"
        ],
        [
          "窓を開けましょうか。",
          "창문을 열까요?"
        ]
      ]
    },
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "根据人物关系判断谁在征求意见",
        "听懂邀约后选择接受或改期的回应"
      ]
    },
    "vocabNew": [
      {
        "hanja": null,
        "ko": "같이",
        "pos": "副词",
        "zh": "一起",
        "reviewOf": "l1-conj-wa-hago-rang",
        "role": "productive",
        "reading": "[가치]",
        "ruleRef": "《标准发音法》第17条"
      },
      {
        "hanja": null,
        "ko": "먹다",
        "pos": "动词",
        "zh": "吃",
        "reviewOf": "l1-haeyo-eoyo",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "만들다",
        "pos": "动词",
        "zh": "制作",
        "reviewOf": "l1-formal-question-l-drop",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "열다",
        "pos": "动词",
        "zh": "打开",
        "reviewOf": "l1-formal-question-l-drop",
        "role": "receptive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "앉다",
        "pos": "动词",
        "zh": "坐下",
        "reviewOf": "l1-e-vs-eseo-faq",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-suggest-eulkkayo-같이",
        "ko": "같이",
        "zh": "一起",
        "pos": "副词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-conj-wa-hago-rang",
        "firstDemo": 1,
        "firstRequired": "p1",
        "collocation": "같이 갈까요?",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-suggest-eulkkayo-먹다",
        "ko": "먹다",
        "zh": "吃",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-haeyo-eoyo",
        "firstDemo": 2,
        "firstRequired": "c1",
        "collocation": "같이 밥을 먹을까요?",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-suggest-eulkkayo-만들다",
        "ko": "만들다",
        "zh": "制作",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-formal-question-l-drop",
        "firstDemo": 3,
        "firstRequired": "d4",
        "collocation": "빵을 만들까요?",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-suggest-eulkkayo-열다",
        "ko": "열다",
        "zh": "打开",
        "pos": "动词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-formal-question-l-drop",
        "firstDemo": 3,
        "firstRequired": "c2",
        "collocation": "창문을 열까요?",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-suggest-eulkkayo-앉다",
        "ko": "앉다",
        "zh": "坐下",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-e-vs-eseo-faq",
        "firstDemo": 2,
        "firstRequired": "d1",
        "collocation": "앉을까요?",
        "register": "해요체",
        "plannedRevisit": [
          184,
          194,
          197
        ],
        "observedRevisit": []
      }
    ],
    "steps": [
      {
        "kind": "scene_demo",
        "title": "两个人正要出门",
        "display": "같이 갈까요?",
        "gloss": "我们一起去好吗？",
        "body": "朋友也要出门，你想和他同行，先问一声。같이（一起）读 [가치]。去 가다 的词干 가 没有收音，在下方补 ㄹ 成 갈，再写 까요 和问号。和第 168 课的计划句共用前半段。",
        "diagram": null,
        "audio": {
          "text": "같이 갈까요?",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 1
      },
      {
        "kind": "morphology",
        "title": "换成吃饭，读到哪儿加 을？",
        "display": "같이 밥을 먹을까요?",
        "gloss": "我们一起吃饭好吗？",
        "body": "밥을 是饭加宾格。吃 먹다 留下 먹，末尾是 ㄱ，接 을까요。坐 앉다 也是非单 ㄹ 收音，接法一样。听到紧一点的 [까]，要写双 ㄲ。",
        "diagram": [
          "parts",
          "只换末尾的动词",
          [
            "去",
            "가 + ㄹ까요",
            "갈까요?"
          ],
          [
            "吃",
            "먹 + 을까요",
            "먹을까요?"
          ],
          [
            "坐",
            "앉 + 을까요",
            "앉을까요?"
          ]
        ],
        "audio": {
          "text": "같이 밥을 먹을까요?",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 2
      },
      {
        "kind": "contrast",
        "title": "已经有 ㄹ，就不要再添",
        "display": "빵을 만들까요?",
        "gloss": "我们做面包好吗？",
        "body": "你和同学一起选烘焙项目。做 만들다 的词干自带 ㄹ，保留它，直接写 까요。开窗时问 창문을 열까요?（我来开窗好吗？），也是同一接法。是谁做，要看场景。",
        "diagram": [
          "matrix",
          "同一个词干，听者的任务不同",
          [
            "请对方做",
            "만드세요",
            "ㄹ 遇 ㅅ 脱落"
          ],
          [
            "两人商量做",
            "만들까요?",
            "保留原来的 ㄹ"
          ],
          [
            "商量开窗",
            "열까요?",
            "不多写 을"
          ]
        ],
        "audio": {
          "text": "빵을 만들까요?",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 3
      },
      {
        "kind": "register_switch",
        "title": "小组长宣布出发",
        "display": "같이 갑시다.",
        "gloss": "咱们一起走吧。",
        "body": "-(으)ㅂ시다 是号召；同事已说好出发，带队者可用。只认读 갑시다（走吧）、먹읍시다（吃吧）。想听同伴意见、尤其对教授提议，别替对方拍板，先用问句商量。같이 가세요? 可问对方也一起去吗，不是明确提出新建议。",
        "diagram": null,
        "audio": {
          "text": "같이 갑시다.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 4
      }
    ],
    "checks": [
      {
        "skill": "grammar",
        "backStep": 2,
        "trapId": "suggest-stem",
        "prompt": "两人还没决定吃不吃，如何把 먹다 变成征求意见的问法？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "먹까요?",
            "correct": false,
            "why": "漏掉了连接的一个音节。看清 먹 末尾不是单 ㄹ，先加 을。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "먹을가요?",
            "correct": false,
            "why": "接法对了，但把紧音错写成单 ㄱ。找问句结尾的双 ㄲ。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "먹을까요?",
            "correct": true,
            "why": "먹 有收音，接 을까요 问意见。",
            "backStep": 2
          }
        ],
        "id": "c1",
        "targetId": "proposal-kkayo-c1"
      },
      {
        "skill": "grammar",
        "backStep": 3,
        "trapId": "suggest-stem",
        "prompt": "你站在窗前，想问“我来开好吗？”省去窗户，只选动词。",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "열을까요?",
            "correct": false,
            "why": "词干原本已有 ㄹ。数一数，只保留一个。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "열까요?",
            "correct": true,
            "why": "不用添 을，也不去掉 열 底下的 ㄹ。",
            "backStep": 3
          },
          {
            "text": "여세요.",
            "correct": false,
            "why": "这像是请别人开。先分清自己动手还是让对方动手。回看第 3 步。",
            "backStep": 3
          }
        ],
        "id": "c2",
        "targetId": "proposal-kkayo-c2"
      },
      {
        "skill": "register",
        "backStep": 4,
        "trapId": "suggest-register",
        "prompt": "讲座结束，你想问教授是否愿意和你同行，还不知道他的意见。哪句最合适？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "같이 갈까요?",
            "correct": true,
            "why": "用问句把同行与否交给对方决定。",
            "backStep": 4
          },
          {
            "text": "같이 갑시다.",
            "correct": false,
            "why": "这像在带队宣布出发。教授尚未答应，先问意见。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "같이 가세요?",
            "correct": false,
            "why": "这可问“您也一起去吗”，不像在提出新建议。要把自己也算进去，换成商量的问法。回看第 4 步。",
            "backStep": 4
          }
        ],
        "id": "c3",
        "targetId": "proposal-kkayo-c3"
      }
    ],
    "production": {
      "skill": "write",
      "inputMode": "ime",
      "format": "sentence",
      "backStep": 1,
      "trapId": "suggest-stem",
      "modality": "friends",
      "prompt": "和朋友商量：“一起去公园好吗？”按一起 같이、公园 공원 加目的地助词、去的礼貌提议式写，半角问号收尾。",
      "accepted": [
        "같이 공원에 갈까요?"
      ],
      "hint": "检查去的最后一格有没有收音。",
      "modelWhy": "公园是目的地。가 的下方空着，补上 ㄹ 就能问对方意见。",
      "acceptableNotes": "一起放在地点前。",
      "rubric": [
        "一起放在地点前。",
        "礼貌提议以问号收尾。"
      ],
      "id": "p1",
      "targetId": "proposal-kkayo",
      "tier": "transfer",
      "allowHintBeforeFirst": false
    },
    "revisit": [
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 2,
        "trapId": "suggest-stem",
        "modality": "waiting",
        "prompt": "同事和你在等车。指着空座问同事：“我们坐这里好吗？”只写这里 여기 加落座点助词、坐的礼貌提议式和问号。",
        "accepted": [
          "여기에 앉을까요?"
        ],
        "hint": "坐下是落到哪个位置？再看动词的双收音。",
        "modelWhy": "落座位置用 에。앉 末尾是 ㄵ，按普通有收音的接法。",
        "acceptableNotes": "不另加主语和一起。",
        "rubric": [
          "不另加主语和一起。",
          "保留双收音。"
        ],
        "id": "d1",
        "targetId": "proposal-kkayo",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 3,
        "trapId": "suggest-stem",
        "modality": "class",
        "prompt": "你和同桌商量：“一起做拌饭好吗？”按一起 같이、拌饭 비빔밥 加宾格、制作的礼貌提议式写，用问号。",
        "accepted": [
          "같이 비빔밥을 만들까요?"
        ],
        "hint": "找出制作的词干自带的收音。",
        "modelWhy": "拌饭有收音，宾格用 을；制作已有 ㄹ，后面不再补音节。",
        "acceptableNotes": "保留宾格。",
        "rubric": [
          "保留宾格。",
          "制作的词干不增减收音。"
        ],
        "id": "d4",
        "targetId": "proposal-kkayo",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 2,
        "trapId": "suggest-stem",
        "modality": "lunch",
        "prompt": "教授让你选午餐地点。指着旁边餐厅商量：“在这里吃午饭好吗？”写这里 여기 加完整动作地点助词、午饭 점심 加宾格、吃的礼貌提议式和问号。",
        "accepted": [
          "여기에서 점심을 먹을까요?"
        ],
        "hint": "先找吃饭的地点，最后用问句征求意见。",
        "modelWhy": "地点完整写 에서，午饭有收音。먹 后面接带 을 的问句词尾，没替教授做决定。",
        "acceptableNotes": "只写地点、午饭和动作。",
        "rubric": [
          "只写地点、午饭和动作。",
          "结尾征求意见，不号召。"
        ],
        "id": "d11",
        "targetId": "proposal-kkayo",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      }
    ],
    "repairVariants": [
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 1,
        "trapId": "suggest-stem",
        "modality": "study",
        "prompt": "自习前和同学商量：“一起学韩语好吗？”按一起 같이、韩语 한국어 加宾格、学习 공부하다 的礼貌提议式写，末尾用问号。",
        "accepted": [
          "같이 한국어를 공부할까요?"
        ],
        "hint": "检查 하 这格有没有收音。",
        "modelWhy": "어 后用 를。动词落在 하，补上 ㄹ 后紧接问句词尾。",
        "acceptableNotes": "保留副词和宾格。",
        "rubric": [
          "保留副词和宾格。",
          "动词末格正确加收音。"
        ],
        "id": "v1",
        "targetId": "proposal-kkayo",
        "tier": "transfer",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 3,
        "trapId": "suggest-stem",
        "modality": "day-off",
        "prompt": "朋友周末有空。提议“周末在公园玩好吗？”写周末 주말 加时间助词、公园加活动地点助词、玩 놀다 的礼貌提议式和问号。",
        "accepted": [
          "주말에 공원에서 놀까요?"
        ],
        "hint": "地点是开展活动的地方；看玩的末音。",
        "modelWhy": "时间用 에，活动地点用 에서；놀 和 열 一样，保留末尾的 ㄹ。",
        "acceptableNotes": "时间在活动地点前。",
        "rubric": [
          "时间在活动地点前。",
          "玩的词干不重复加 ㄹ。"
        ],
        "id": "v2",
        "targetId": "proposal-kkayo",
        "tier": "transfer",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ]
  },
  // Lesson 183 · l1-scene-restaurant
  {
    "stage": "topik1-1",
    "unitId": "u1-12",
    "edition": 1,
    "lessonNo": 183,
    "lessonId": "l1-scene-restaurant",
    "title": "场景 7：两个人，怎么点才够吃又不超支？",
    "focus": "看菜单和忌口，用 인분 点菜，再提出少辣要求、确认刷卡并结账",
    "goal": "两人不吃肉，合计只能花 16,000 韩元。读懂这家店的菜单，写出点单那一轮，再自己说完付款对话。",
    "prerequisites": [
      "l1-counters-contraction",
      "l1-particle-euro",
      "l1-abil-eul-su-itta",
      "l1-imperative-euseyo"
    ],
    "register": [
      "해요체"
    ],
    "layers": {
      "deepDive": [
        {
          "title": "怎么独立核对这一桌？",
          "body": "用手遮住价钱，先排除配料不合的菜。再揭开价钱，用总预算除以人数得到每份上限。单价刚好等于上限也算合格。这里假定每人一份同样的菜，不另收费。",
          "backStep": 2
        },
        {
          "title": "请给我，和请帮我做，有什么不同？",
          "body": "点菜时给的是东西，菜名和份数后接 주세요。请店员帮忙做事，先把动作变成相应的连接形式，再接 주세요。这里先认 계산하다 → 계산해。少辣要求整块练，不从 맵게 推其他活用。",
          "backStep": 4
        }
      ],
      "traps": [
        {
          "id": "serving-counter",
          "title": "不是每次出现“两”都用 두",
          "body": "明明两个人，为什么点单却听到 이？人数用固有数词，标餐食的“人份”改用汉字数词。菜名后面先留一格再写数量。",
          "counterExample": "두 명 数两个人；이 인분 点两人份。前一个 이 是数字，后面的 인 是量词的开头。",
          "backStep": 1
        },
        {
          "id": "restaurant-turn",
          "title": "店员需要你说明什么？",
          "body": "少辣是在说口味，不是在排除肉类。能否刷卡是问题，指定用卡才是付款请求。",
          "counterExample": "카드 결제할 수 있어요? 问可不可以；카드로 계산해 주세요. 请对方实际结账。",
          "backStep": 3
        }
      ]
    },
    "l1Trap": "中文说“两位”有时就默认两份套餐。韩语报人数只是告诉店员几人入座；点了什么、几份，要另说清楚。",
    "faq": [
      {
        "q": "写完五轮，怎样和店员对一遍？",
        "a": "你①여기요.（也可用 저기요）店员：네. 你②读出刚写对的点单句。店员：네. 你③덜 맵게 해 주세요. 店员：네. 你④카드 결제할 수 있어요? 店员：네. 你⑤카드로 계산해 주세요. 店员：네. 逐轮查：先叫人，没漏份数，口味是少辣，先问能不能再请付款。只有点单一轮由系统核对；整段说写是自查。"
      },
      {
        "q": "可以凭菜名判断有没有肉吗？",
        "a": "这只是这张练习菜单的配方。真有过敏或宗教忌口，先让店员确认配料和共用厨具，不要靠菜名或“少辣”判断。"
      },
      {
        "q": "能用数字写吗？",
        "a": "点单条常写 2인분。《韩文正字法》第 43 条允许阿拉伯数字与单位连写。这里专练把数词用韩文写出来，按词分开。"
      },
      {
        "q": "说了 카드로，还能只说 카드 吗？",
        "a": "카드 결제 把“刷卡支付”当一项服务。카드로 则明确“用卡”。两种都可能听见；此处先用前者问可不可以，用后者指定方式。"
      }
    ],
    "compareJa": {
      "text": "两种语言都能把菜名放在份数之前。韩语的“人份”用汉字数词，不要换成数人的那一套。",
      "examples": [
        [
          "プルコギを二人前ください。",
          "불고기 이 인분 주세요."
        ],
        [
          "カードでお願いします。",
          "카드로 계산해 주세요."
        ]
      ]
    },
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "读菜单按价格和配料筛选",
        "听懂餐厅对话中的数量、口味与付款意图"
      ]
    },
    "vocabNew": [
      {
        "hanja": null,
        "ko": "인분",
        "pos": "量词",
        "zh": "按一人食量计的一份",
        "reviewOf": null,
        "role": "productive",
        "reading": "[인분]",
        "ruleRef": "国立国语院《韩国语基础词典》70759 인분²"
      },
      {
        "hanja": null,
        "ko": "불고기",
        "pos": "名词",
        "zh": "韩式烤肉",
        "reviewOf": null,
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "비빔밥",
        "pos": "名词",
        "zh": "拌饭",
        "reviewOf": "l1-particle-euro",
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "김치볶음밥",
        "pos": "名词",
        "zh": "泡菜炒饭",
        "reviewOf": null,
        "role": "productive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "여기요",
        "pos": "招呼语",
        "zh": "这里，麻烦过来一下",
        "reviewOf": null,
        "role": "receptive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "저기요",
        "pos": "招呼语",
        "zh": "打扰一下",
        "reviewOf": null,
        "role": "receptive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "덜",
        "pos": "副词",
        "zh": "少一些",
        "reviewOf": null,
        "role": "receptive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "두부",
        "pos": "名词",
        "zh": "豆腐",
        "reviewOf": null,
        "role": "receptive",
        "reading": null,
        "ruleRef": null
      },
      {
        "hanja": null,
        "ko": "계산하다",
        "pos": "动词",
        "zh": "结账",
        "reviewOf": "l1-sino-large-money",
        "role": "receptive",
        "reading": null,
        "ruleRef": null
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-scene-restaurant-인분",
        "ko": "인분",
        "zh": "按一人食量计的一份",
        "pos": "量词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "p1",
        "collocation": "이 인분",
        "register": "해요체",
        "plannedRevisit": [
          194,
          199,
          205
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-restaurant-불고기",
        "ko": "불고기",
        "zh": "韩式烤肉",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "d1",
        "collocation": "불고기 이 인분 주세요",
        "register": "해요체",
        "plannedRevisit": [
          194,
          199,
          205
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-restaurant-비빔밥",
        "ko": "비빔밥",
        "zh": "拌饭",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-particle-euro",
        "firstDemo": 2,
        "firstRequired": "p1",
        "collocation": "비빔밥",
        "register": "해요체",
        "plannedRevisit": [
          194,
          199,
          205
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-restaurant-김치볶음밥",
        "ko": "김치볶음밥",
        "zh": "泡菜炒饭",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 2,
        "firstRequired": "d4",
        "collocation": "김치볶음밥",
        "register": "해요체",
        "plannedRevisit": [
          194,
          199,
          205
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-restaurant-여기요",
        "ko": "여기요",
        "zh": "这里，麻烦过来一下",
        "pos": "招呼语",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "c1",
        "collocation": "여기요",
        "register": "해요체",
        "plannedRevisit": [
          194,
          199,
          205
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-restaurant-저기요",
        "ko": "저기요",
        "zh": "打扰一下",
        "pos": "招呼语",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "c1",
        "collocation": "저기요",
        "register": "해요체",
        "plannedRevisit": [
          194,
          199,
          205
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-restaurant-덜",
        "ko": "덜",
        "zh": "少一些",
        "pos": "副词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 2,
        "firstRequired": "c2",
        "collocation": "덜 맵게 해 주세요",
        "register": "해요체",
        "plannedRevisit": [
          194,
          199,
          205
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-restaurant-두부",
        "ko": "두부",
        "zh": "豆腐",
        "pos": "名词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 2,
        "firstRequired": "p1",
        "collocation": "두부",
        "register": "해요체",
        "plannedRevisit": [
          194,
          199,
          205
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-restaurant-계산하다",
        "ko": "계산하다",
        "zh": "结账",
        "pos": "动词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-sino-large-money",
        "firstDemo": 4,
        "firstRequired": "c3",
        "collocation": "카드로 계산해 주세요",
        "register": "해요체",
        "plannedRevisit": [
          194,
          199,
          205
        ],
        "observedRevisit": []
      }
    ],
    "steps": [
      {
        "kind": "scene_demo",
        "title": "先听隔壁桌怎么点",
        "display": "불고기 이 인분 주세요.",
        "gloss": "请给两人份烤肉。",
        "body": "招呼店员用 여기요 或 저기요，不直译“服务员”为 서비스원。菜名、汉字数词、인분（人份）、주세요 逐块分写。第 151 课数人用 두 명，数人份用 이 인분；一、二、三份的数词是 일、이、삼。",
        "diagram": null,
        "audio": {
          "text": "불고기 이 인분 주세요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 1
      },
      {
        "kind": "text_analysis",
        "title": "读本店菜单，先排除忌口",
        "display": "덜 맵게 해 주세요.",
        "gloss": "请做得少辣一点。",
        "body": "轮到你们了：2 人都不吃肉，各一份同款，预算共 16,000 韩元。按下表先看肉，再把单价乘二。两款无肉菜都能调辣。덜 是少些，맵게 在这里指做出来的辣度，해 주세요 是请帮忙做。整句先会说，少辣不是免辣。",
        "diagram": [
          "matrix",
          "本店菜单 · 每人份价格与配料（练习用）",
          [
            "비빔밥 拌饭",
            "8,000원",
            "无肉，可调辣"
          ],
          [
            "불고기 烤肉",
            "9,000원",
            "含肉"
          ],
          [
            "김치볶음밥 泡菜炒饭",
            "7,000원",
            "含肉"
          ],
          [
            "두부 豆腐",
            "10,000원",
            "无肉，可调辣"
          ]
        ],
        "audio": {
          "text": "덜 맵게 해 주세요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 2
      },
      {
        "kind": "decompose",
        "title": "先问能不能刷卡",
        "display": "카드 결제할 수 있어요?",
        "gloss": "可以刷卡支付吗？",
        "body": "想要水先说 물 좀 주세요（请给点水，좀 缓和请求）。付款时 카드 是卡，결제하다 是支付。去掉 다，하 下添 ㄹ 得 결제할。接第 169 课的 수 있어요?，수 两边都留空。",
        "diagram": [
          "flow",
          "轮到你说：每次只补一句",
          [
            "店员回应 네",
            "好的",
            "说菜名和人数对应的份数"
          ],
          [
            "店员接单",
            "希望少辣",
            "说出要调整的口味"
          ],
          [
            "准备付款",
            "先问能否刷卡",
            "等店员答应再请他结账"
          ]
        ],
        "audio": {
          "text": "카드 결제할 수 있어요?",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 3
      },
      {
        "kind": "register_switch",
        "title": "听到可以，再请结账",
        "display": "카드로 계산해 주세요.",
        "gloss": "请用卡结账。",
        "body": "只说“请结账”是 계산해 주세요。要指定付款方式，卡后贴 로。做完点单题，再遮住例句写五轮：①招呼，②点菜，③要求少辣，④问能否刷卡，⑤请用卡结账。店员每轮都答 네（好）。在常见问题里核对，整段自练不计分。",
        "diagram": [
          "parts",
          "店员说 네（好的）后继续",
          [
            "点菜",
            "菜名 → 数量 → 请求",
            "用人份，不是人数"
          ],
          [
            "付款",
            "카드 → 카드로",
            "用卡"
          ],
          [
            "结账",
            "계산하다 → 계산해",
            "再空一格接请求"
          ]
        ],
        "audio": {
          "text": "카드로 계산해 주세요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        },
        "stepNo": 4
      }
    ],
    "checks": [
      {
        "skill": "register",
        "backStep": 1,
        "trapId": "restaurant-turn",
        "prompt": "桌边没有呼叫铃。想先引起店员注意，而不是马上报菜名，选哪一组？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "두 명 / 이 인분",
            "correct": false,
            "why": "你在报人数或份数。先找能让店员留意到你的话。回看第 1 步。",
            "backStep": 1
          },
          {
            "text": "서비스원 / 선생님",
            "correct": false,
            "why": "前者硬套中文，后者本来是老师等称呼。找不必猜对方身份的招呼语。回看第 1 步。",
            "backStep": 1
          },
          {
            "text": "여기요 / 저기요",
            "correct": true,
            "why": "两种说法都能先招呼店员，再等对方回应。",
            "backStep": 1
          }
        ],
        "id": "c1",
        "targetId": "order-servings-c1"
      },
      {
        "skill": "read",
        "backStep": 2,
        "trapId": "restaurant-turn",
        "prompt": "店员问口味，你回答 덜 맵게 해 주세요. 他能据此确定什么？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "比平常少辣",
            "correct": true,
            "why": "덜 表示减少程度，不承诺完全去掉。",
            "backStep": 2
          },
          {
            "text": "一丁点辣也不要",
            "correct": false,
            "why": "把“少”听成了“没有”。再对比程度和有无。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "不要任何肉类",
            "correct": false,
            "why": "口味要求没有提到肉。先看配料栏，再单独说明忌口。回看第 2 步。",
            "backStep": 2
          }
        ],
        "id": "c2",
        "targetId": "order-servings-c2"
      },
      {
        "skill": "read",
        "backStep": 4,
        "trapId": "restaurant-turn",
        "prompt": "你已经问过能否刷卡，店员说可以。现在想明确请他用卡结账，怎么说？",
        "audio": null,
        "tier": "recall",
        "choices": [
          {
            "text": "카드 결제할 수 있어요?",
            "correct": false,
            "why": "这还在问能否刷卡。改用指定手段并请人做事的说法。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "카드로 계산해 주세요.",
            "correct": true,
            "why": "로 标出支付方式，后半句提出结账请求。",
            "backStep": 4
          },
          {
            "text": "계산해 주세요.",
            "correct": false,
            "why": "结账请求没有错，但还没指定用什么付。把支付方式也写出来。回看第 4 步。",
            "backStep": 4
          }
        ],
        "id": "c3",
        "targetId": "order-servings-c3"
      }
    ],
    "production": {
      "skill": "write",
      "inputMode": "ime",
      "format": "sentence",
      "backStep": 2,
      "trapId": "serving-counter",
      "modality": "menu",
      "prompt": "本店每份：拌饭 8,000 韩元无肉，烤肉 9,000 含肉，泡菜炒饭 7,000 含肉，豆腐 10,000 无肉。两个人都不吃肉，每人一份同款，共不超过 16,000 韩元。只写这一轮点单：菜名、韩文数词、人份、请给我，不加助词，用句号。",
      "accepted": [
        "비빔밥 이 인분 주세요."
      ],
      "hint": "先排除含肉的，再算两份合计。",
      "modelWhy": "烤肉、泡菜炒饭含肉，豆腐两份要 20,000，拌饭两份正好 16,000。人份配汉字数词。答对点单后，拿这一句做第 4 步对话的第二轮。",
      "acceptableNotes": "同时满足预算和忌口。",
      "rubric": [
        "同时满足预算和忌口。",
        "人份前写韩文数词，四块分写。"
      ],
      "id": "p1",
      "targetId": "order-servings",
      "tier": "transfer",
      "allowHintBeforeFirst": false
    },
    "revisit": [
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 1,
        "trapId": "serving-counter",
        "modality": "solo",
        "prompt": "一个人吃饭，本店烤肉可单点。请给一人份烤肉：写菜名、韩文数词、人份、请给我，不加助词，用句号。",
        "accepted": [
          "불고기 일 인분 주세요."
        ],
        "hint": "一人份的数词跟一名客人的不同。",
        "modelWhy": "单份也用汉字数词，第一份不是固有数词 한。",
        "acceptableNotes": "只点一人份烤肉。",
        "rubric": [
          "只点一人份烤肉。",
          "菜名和数量分写。"
        ],
        "id": "d1",
        "targetId": "order-servings",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 2,
        "trapId": "serving-counter",
        "modality": "budget",
        "prompt": "三人都能吃肉，每人一份同款，共有 21,000 韩元。每份泡菜炒饭 7,000、拌饭 8,000、烤肉 9,000。写菜名、韩文数词、人份、请给我，不加助词，用句号。",
        "accepted": [
          "김치볶음밥 삼 인분 주세요."
        ],
        "hint": "先把总预算除以人数，看看单份上限。",
        "modelWhy": "单份最多 7,000，只有泡菜炒饭符合。三份用 삼，写在量词前面。",
        "acceptableNotes": "按预算选对菜。",
        "rubric": [
          "按预算选对菜。",
          "人数换算成三人份。"
        ],
        "id": "d4",
        "targetId": "order-servings",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 2,
        "trapId": "serving-counter",
        "modality": "correction",
        "prompt": "店员以为三个人都点烤肉，其实只有一位点拌饭。只重报这一份拌饭：写菜名、韩文数词、人份、请给我，不加助词，用句号。",
        "accepted": [
          "비빔밥 일 인분 주세요."
        ],
        "hint": "看点这道菜的有几人，不看全桌有几人。",
        "modelWhy": "重报的只有拌饭，数量取一，韩文写汉字数词。",
        "acceptableNotes": "复述指定的菜和实际份数。",
        "rubric": [
          "复述指定的菜和实际份数。",
          "数量后用人份。"
        ],
        "id": "d11",
        "targetId": "order-servings",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      }
    ],
    "repairVariants": [
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 1,
        "trapId": "serving-counter",
        "modality": "takeaway",
        "prompt": "同事三人请你代点，三人各要一份烤肉，你自己不点。只写菜名、韩文数词、人份、请给我，不加助词，用句号。",
        "accepted": [
          "불고기 삼 인분 주세요."
        ],
        "hint": "先决定代点人是否占一份。",
        "modelWhy": "只给三位同事点，用汉字数词三；说的是餐量，不是桌边人数。",
        "acceptableNotes": "不把本人计入份数。",
        "rubric": [
          "不把本人计入份数。",
          "四块分写，保留请求。"
        ],
        "id": "v1",
        "targetId": "order-servings",
        "tier": "transfer",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "skill": "write",
        "inputMode": "ime",
        "format": "sentence",
        "backStep": 2,
        "trapId": "serving-counter",
        "modality": "split",
        "prompt": "三人分开下单。一位已点拌饭，另外两位各要一份泡菜炒饭。只补报后两位的菜，写菜名、韩文数词、人份、请给我，不加助词，用句号。",
        "accepted": [
          "김치볶음밥 이 인분 주세요."
        ],
        "hint": "扣掉已点餐的人，只看这一次要几份。",
        "modelWhy": "新点的是泡菜炒饭，另外两位共两份。数词与人份量词各占一个词。",
        "acceptableNotes": "只写本次补报的菜。",
        "rubric": [
          "只写本次补报的菜。",
          "写出韩文数词。"
        ],
        "id": "v2",
        "targetId": "order-servings",
        "tier": "transfer",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ]
  },
  // Lesson 184 · l1-scene-directions
  {
    "stage": "topik1-1",
    "unitId": "u1-12",
    "edition": 1,
    "lessonNo": 184,
    "lessonId": "l1-scene-directions",
    "title": "换个方向走回车站",
    "focus": "问路、看地标、把图上的方向换成行人的左右",
    "goal": "看懂十字路口的四个去处，从另一端出发时也能给人指路。",
    "prerequisites": [
      "l1-position-nouns",
      "l1-duration-from-to",
      "l1-particle-euro",
      "l1-imperative-euseyo"
    ],
    "register": [
      "해요체",
      "하십시오체"
    ],
    "vocabNew": [
      {
        "ko": "실례합니다",
        "pos": "礼貌开场",
        "zh": "打扰一下",
        "role": "receptive",
        "hanja": null,
        "reading": "[실례함니다]",
        "ruleRef": "韩国语基础词典第 66284 条 실례하다；标准发音法第18条：ㅂ 遇 ㄴ 鼻音化。"
      },
      {
        "ko": "사거리",
        "pos": "名词",
        "zh": "十字路口",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "똑바로",
        "pos": "副词",
        "zh": "笔直地；这里指直走",
        "role": "productive",
        "hanja": null,
        "reading": "[똑빠로]",
        "ruleRef": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=70810"
      },
      {
        "ko": "횡단보도",
        "pos": "名词",
        "zh": "人行横道",
        "role": "receptive",
        "hanja": null,
        "reading": "[횡단보도]",
        "ruleRef": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=73246"
      },
      {
        "ko": "건너편",
        "pos": "名词",
        "zh": "对面",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-position-nouns"
      },
      {
        "ko": "얼마나",
        "pos": "副词",
        "zh": "多么、多少；这里问时长",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "돌다",
        "pos": "动词",
        "zh": "转弯",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-imperative-euseyo"
      },
      {
        "ko": "오른쪽",
        "pos": "名词",
        "zh": "右边",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-particle-euro"
      },
      {
        "ko": "왼쪽",
        "pos": "名词",
        "zh": "左边",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-particle-euro"
      }
    ],
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "先让路人知道你在问哪儿",
        "display": "실례합니다. 은행이 어디에 있어요?",
        "gloss": "打扰一下，请问银行在哪儿？",
        "body": "对陌生人先说 실례합니다，末尾读作 [함니다]。换目的地就替换 은행（银行）和主格助词，如 공원（公园）接 이，학교（学校）接 가。",
        "diagram": null,
        "audio": {
          "text": "실례합니다. 은행이 어디에 있어요?",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "decompose",
        "title": "用手指在图上走",
        "display": "똑바로 가세요.",
        "gloss": "请直走。",
        "body": "从下方 역（车站）出发，朝上。若前面加 사거리까지，就先走到十字路口；接着听第二句话，走到第一个地标就停。写完整路线时把起点＋에서 放最前；这段路线的尽头贴 까지。똑바로 是笔直地，ㄱ 后的 ㅂ 读紧。에서 后加 도 是“在那儿也”。",
        "diagram": [
          "matrix",
          "街区图｜上北下南，左右两格隔街相对。横线处没有路。",
          [
            "—",
            "학교 学校",
            "—"
          ],
          [
            "은행 银行",
            "사거리 十字路口",
            "공원 公园"
          ],
          [
            "—",
            "역 车站 ↑",
            "—"
          ]
        ],
        "audio": {
          "text": "똑바로 가세요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "morphology",
        "title": "转的是行人，不是地图",
        "display": "오른쪽으로 도세요.",
        "gloss": "请向右拐。",
        "body": "오른쪽 右、왼쪽 左，末尾有 ㄱ，方向用 으로。돌다（拐弯）去 다，遇 세요 丢 ㄹ，写 도세요。面朝上右转到公园；返程先把手指朝向路口，再认左右。可把纸转到起点朝自己。先试完整的第一句：역에서 사거리까지 똑바로 가세요.（从车站直走到路口。）第二句看目标在哪一侧。",
        "diagram": [
          "flow",
          "同一个路口，换了出发地，左右也会变",
          [
            "站在车站",
            "面朝上 ↑",
            "左边是银行"
          ],
          [
            "站在学校",
            "面朝下 ↓",
            "左边在纸面右侧"
          ],
          [
            "站在图左边",
            "面朝右 →",
            "左手指向纸面上方"
          ]
        ],
        "audio": {
          "text": "오른쪽으로 도세요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "contrast",
        "title": "对面不代表有地方能过街",
        "display": "학교까지 얼마나 걸려요?",
        "gloss": "到学校要多久？",
        "body": "얼마나 问多少，配 걸려요 就问用时。건너편 指对面，횡단보도 是人行横道。两处隔街相望，不代表这里就能过街。图中只练方位，不标实际过街点。",
        "diagram": null,
        "audio": {
          "text": "학교까지 얼마나 걸려요?",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "先走，再说",
          "body": "把两根手指当成脚。从车站出发，走到路口，向右转到公园。让朋友从终点回车站前，先把两只脚一同转向十字路口。左右要跟着身体转。写第二句时，不用把拐弯的动作再写成“往那儿去”。",
          "backStep": 3
        },
        {
          "title": "表示起点的两种说法",
          "body": "地点后接 에서 标明从何处出发。第 154 课的 부터 也能突出从哪个点算起；本课指定 에서，便于把地点和走法分开读。",
          "backStep": 2
        }
      ],
      "traps": [
        {
          "id": "map-view",
          "title": "别照纸面套左右",
          "body": "先确定从哪里来，再找人面朝哪里。左转是往行人左手边。",
          "counterExample": "面朝下时，纸面左边在行人的右手边。",
          "backStep": 3
        },
        {
          "id": "turn-ending",
          "title": "两个词各看一次末尾",
          "body": "方向词看 쪽 的 ㄱ，动词看 돌 的 ㄹ。它们不共用一条接续规则。",
          "counterExample": "方向不能写 왼쪽로，拐弯不写 돌으세요。",
          "backStep": 3
        },
        {
          "id": "street-time",
          "title": "问路程还是问用时",
          "body": "先圈出 걸려요，再判断问的是哪一种量。",
          "counterExample": "问所需时间用 얼마나；问地点才用 어디。",
          "backStep": 4
        }
      ]
    },
    "faq": [
      {
        "q": "听到“对面”，就一定要过马路吗？",
        "a": "这是在描述位置，不是在允许你过街。看人行横道和信号；횡단보도 在韩国语基础词典第 73246 条还可读 [휑단보도]，两种读音的写法相同。"
      },
      {
        "q": "可以只说方向吗？",
        "a": "路口就在眼前时可以；远处有好几个路口，先说走到哪里，再说向哪边拐。图上每条支路只有一个终点，现实中还要确认地标。"
      }
    ],
    "l1Trap": "中文“向右转”连着说，韩语把方向助词贴在右边这个词上，再空一格写动作。回程先转身，不要沿用去程的左右。",
    "compareJa": {
      "text": "「右に曲がってください」里表示方向的 に，在这句里对应 으로。中文看“向右”也能判断。",
      "examples": [
        [
          "左に曲がってください。",
          "왼쪽으로 도세요."
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "map-view",
        "skill": "read",
        "backStep": 2,
        "trapId": "map-view",
        "prompt": "从车站朝上走，路牌写着 사거리까지 똑바로 가세요. 执行到哪一格停？",
        "audio": null,
        "choices": [
          {
            "text": "车站",
            "correct": false,
            "why": "车站是出发点。沿图中箭头找第一处交叉口。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "十字路口",
            "correct": true,
            "why": "这里的 까지 指直行这段路到此为止，还没收到下一条指令。",
            "backStep": 2
          },
          {
            "text": "学校",
            "correct": false,
            "why": "学校还要再往前走一段。把指尖停在四条路相交处。回看第 2 步。",
            "backStep": 2
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "turn-ending",
        "skill": "grammar",
        "backStep": 3,
        "trapId": "turn-ending",
        "prompt": "对陌生人说“请向左拐”，哪句的方向助词和请求词尾都对？",
        "audio": null,
        "choices": [
          {
            "text": "왼쪽으로 돌으세요.",
            "correct": false,
            "why": "你把 ㄹ 当成了普通收音。先从 돌 去掉 ㄹ，再试着接请求词尾。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "왼쪽로 도세요.",
            "correct": false,
            "why": "你改对了动词，但方向词末尾还有 ㄱ。找出 쪽 的收音，选择完整的方向助词。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "왼쪽으로 도세요.",
            "correct": true,
            "why": "方向词接 으로，动词去掉 ㄹ 后接 세요。",
            "backStep": 3
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "street-time",
        "skill": "read",
        "backStep": 4,
        "trapId": "street-time",
        "prompt": "路人回答“十分钟”。下面哪一句是在问这件事？",
        "audio": null,
        "choices": [
          {
            "text": "얼마나 걸려요?",
            "correct": true,
            "why": "疑问词问多少，动作指花费时间，回答可以是分钟数。",
            "backStep": 4
          },
          {
            "text": "횡단보도가 어디에 있어요?",
            "correct": false,
            "why": "这是在找人行横道。检查疑问词问的是地点还是用时。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "은행이 학교 건너편에 있어요?",
            "correct": false,
            "why": "这是在核实两处的位置关系。试着用“是”或“不是”回答，看看还缺不缺分钟数。回看第 4 步。",
            "backStep": 4
          }
        ]
      }
    ],
    "production": {
      "targetId": "directions-turn",
      "skill": "write",
      "inputMode": "ime",
      "format": "pair",
      "backStep": 3,
      "trapId": "map-view",
      "prompt": "原路返回：从公园回车站。 图上方是学校，下方是车站，左边是银行，右边是公园。按示范写两句日常礼貌指路：从起点直走到十字路口；向哪边拐。用起点＋에서、路口＋까지，第二句不再报路口和终点。每句用半角句号，句间空一格。",
      "accepted": [
        "공원에서 사거리까지 똑바로 가세요. 왼쪽으로 도세요."
      ],
      "hint": "你从右端走进路口，脸朝纸面左侧。想想哪只手指向下。",
      "modelWhy": "从东往西走，朝南的车站在左手边。第一句只走到路口，第二句才转向。",
      "acceptableNotes": "这里练简短路令，两句都用请求语气；补写终点也能指路，但不是本题要求的格式。",
      "rubric": [
        "先报出发处、直走的尽头和动作。",
        "站到行人的朝向上判断左或右，再检查方向助词和转弯词尾。"
      ],
      "modality": "return",
      "id": "p1",
      "allowHintBeforeFirst": false,
      "tier": "transfer"
    },
    "revisit": [
      {
        "targetId": "directions-turn",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 3,
        "trapId": "map-view",
        "prompt": "取完钱：从银行到学校。 图上方是学校，下方是车站，左边是银行，右边是公园。按示范写两句日常礼貌指路：从起点直走到十字路口；向哪边拐。用起点＋에서、路口＋까지，第二句不再报路口和终点。每句用半角句号，句间空一格。",
        "accepted": [
          "은행에서 사거리까지 똑바로 가세요. 왼쪽으로 도세요."
        ],
        "hint": "面朝东走到路口，目标在北边。",
        "modelWhy": "从银行面朝右出发，上方的学校在你的左手边，不能从站在车站的角度判断。",
        "acceptableNotes": "这里练简短路令，两句都用请求语气；补写终点也能指路，但不是本题要求的格式。",
        "rubric": [
          "先报出发处、直走的尽头和动作。",
          "站到行人的朝向上判断左或右，再检查方向助词和转弯词尾。"
        ],
        "modality": "orientation",
        "id": "d1",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      },
      {
        "targetId": "directions-turn",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 3,
        "trapId": "map-view",
        "prompt": "课后约人：从学校到银行。 图上方是学校，下方是车站，左边是银行，右边是公园。按示范写两句日常礼貌指路：从起点直走到十字路口；向哪边拐。用起点＋에서、路口＋까지，第二句不再报路口和终点。每句用半角句号，句间空一格。",
        "accepted": [
          "학교에서 사거리까지 똑바로 가세요. 오른쪽으로 도세요."
        ],
        "hint": "把学校这一边转向自己，找银行落在哪一侧。",
        "modelWhy": "从北往南，西在你的右手边；终点在图左边，但动作是向右拐。",
        "acceptableNotes": "这里练简短路令，两句都用请求语气；补写终点也能指路，但不是本题要求的格式。",
        "rubric": [
          "先报出发处、直走的尽头和动作。",
          "站到行人的朝向上判断左或右，再检查方向助词和转弯词尾。"
        ],
        "modality": "map",
        "id": "d4",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      },
      {
        "targetId": "directions-turn",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 3,
        "trapId": "map-view",
        "prompt": "上课前：从公园去学校。 图上方是学校，下方是车站，左边是银行，右边是公园。按示范写两句日常礼貌指路：从起点直走到十字路口；向哪边拐。用起点＋에서、路口＋까지，第二句不再报路口和终点。每句用半角句号，句间空一格。",
        "accepted": [
          "공원에서 사거리까지 똑바로 가세요. 오른쪽으로 도세요."
        ],
        "hint": "手指从公园朝路口移动，学校在图的上方。",
        "modelWhy": "你朝西进路口，学校在北，正好在你的右手边。",
        "acceptableNotes": "这里练简短路令，两句都用请求语气；补写终点也能指路，但不是本题要求的格式。",
        "rubric": [
          "先报出发处、直走的尽头和动作。",
          "站到行人的朝向上判断左或右，再检查方向助词和转弯词尾。"
        ],
        "modality": "appointment",
        "id": "d11",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      }
    ],
    "repairVariants": [
      {
        "targetId": "directions-turn",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 3,
        "trapId": "map-view",
        "prompt": "朋友放学：从学校去公园。 图上方是学校，下方是车站，左边是银行，右边是公园。按示范写两句日常礼貌指路：从起点直走到十字路口；向哪边拐。用起点＋에서、路口＋까지，第二句不再报路口和终点。每句用半角句号，句间空一格。",
        "accepted": [
          "학교에서 사거리까지 똑바로 가세요. 왼쪽으로 도세요."
        ],
        "hint": "进入路口时面朝南，找出朝东的手。",
        "modelWhy": "朝南时左手向东。把这一侧写成方向词，再补转弯的请求。",
        "acceptableNotes": "这里练简短路令，两句都用请求语气；补写终点也能指路，但不是本题要求的格式。",
        "rubric": [
          "先报出发处、直走的尽头和动作。",
          "站到行人的朝向上判断左或右，再检查方向助词和转弯词尾。"
        ],
        "modality": "route",
        "id": "v1",
        "allowHintBeforeFirst": false,
        "tier": "transfer",
        "use": "same-target-repair",
        "changeType": "condition"
      },
      {
        "targetId": "directions-turn",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 3,
        "trapId": "map-view",
        "prompt": "换起点：从银行回车站。 图上方是学校，下方是车站，左边是银行，右边是公园。按示范写两句日常礼貌指路：从起点直走到十字路口；向哪边拐。用起点＋에서、路口＋까지，第二句不再报路口和终点。每句用半角句号，句间空一格。",
        "accepted": [
          "은행에서 사거리까지 똑바로 가세요. 오른쪽으로 도세요."
        ],
        "hint": "银行在图左边，身体先面朝图的右边。",
        "modelWhy": "从西往东走，车站在南边，要右转。不能因为上次也去车站就重复同一条路令。",
        "acceptableNotes": "这里练简短路令，两句都用请求语气；补写终点也能指路，但不是本题要求的格式。",
        "rubric": [
          "先报出发处、直走的尽头和动作。",
          "站到行人的朝向上判断左或右，再检查方向助词和转弯词尾。"
        ],
        "modality": "landmark",
        "id": "v2",
        "allowHintBeforeFirst": false,
        "tier": "transfer",
        "use": "same-target-repair",
        "changeType": "condition"
      }
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "看简图辨认地点和方向",
        "听懂指路顺序后定位；合成音跟练不作正式听力成绩"
      ]
    },
    "vocabLedger": [
      {
        "id": "l1-scene-directions-실례합니다",
        "ko": "실례합니다",
        "zh": "打扰一下",
        "pos": "礼貌开场",
        "role": "receptive",
        "source": "韩国语基础词典第 66284 条 실례하다；标准发音法第18条：ㅂ 遇 ㄴ 鼻音化。",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": null,
        "collocation": "실례합니다.",
        "register": "하십시오체",
        "plannedRevisit": [
          190,
          194,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-directions-사거리",
        "ko": "사거리",
        "zh": "十字路口",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 2,
        "firstRequired": "c1",
        "collocation": "사거리까지",
        "register": "해요체",
        "plannedRevisit": [
          190,
          194,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-directions-똑바로",
        "ko": "똑바로",
        "zh": "笔直地；这里指直走",
        "pos": "副词",
        "role": "productive",
        "source": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=70810",
        "reviewOf": null,
        "firstDemo": 2,
        "firstRequired": "c1",
        "collocation": "똑바로 가세요",
        "register": "해요체",
        "plannedRevisit": [
          190,
          194,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-directions-횡단보도",
        "ko": "횡단보도",
        "zh": "人行横道",
        "pos": "名词",
        "role": "receptive",
        "source": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=73246",
        "reviewOf": null,
        "firstDemo": 4,
        "firstRequired": "c3",
        "collocation": "횡단보도가",
        "register": "해요체",
        "plannedRevisit": [
          190,
          194,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-directions-건너편",
        "ko": "건너편",
        "zh": "对面",
        "pos": "名词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-position-nouns",
        "firstDemo": 4,
        "firstRequired": "c3",
        "collocation": "학교 건너편",
        "register": "해요체",
        "plannedRevisit": [
          190,
          194,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-directions-얼마나",
        "ko": "얼마나",
        "zh": "多么、多少；这里问时长",
        "pos": "副词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 4,
        "firstRequired": "c3",
        "collocation": "얼마나 걸려요",
        "register": "해요체",
        "plannedRevisit": [
          190,
          194,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-directions-돌다",
        "ko": "돌다",
        "zh": "转弯",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-imperative-euseyo",
        "firstDemo": 3,
        "firstRequired": "c2",
        "collocation": "도세요",
        "register": "해요체",
        "plannedRevisit": [
          190,
          194,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-directions-오른쪽",
        "ko": "오른쪽",
        "zh": "右边",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-particle-euro",
        "firstDemo": 3,
        "firstRequired": "d4",
        "collocation": "오른쪽으로",
        "register": "해요체",
        "plannedRevisit": [
          190,
          194,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-directions-왼쪽",
        "ko": "왼쪽",
        "zh": "左边",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-particle-euro",
        "firstDemo": 3,
        "firstRequired": "c2",
        "collocation": "왼쪽으로",
        "register": "해요체",
        "plannedRevisit": [
          190,
          194,
          201
        ],
        "observedRevisit": []
      }
    ],
    "routePractice": {
      "grid": [
        [
          "—",
          "학교 学校",
          "—"
        ],
        [
          "은행 银行",
          "사거리 十字路口",
          "공원 公园"
        ],
        [
          "—",
          "역 车站 ↑",
          "—"
        ]
      ],
      "prompts": [
        {
          "script": "사거리까지 똑바로 가세요. 왼쪽으로 도세요.",
          "destination": "은행",
          "explanation": "从车站沿箭头到路口，脸仍朝上。听到 왼쪽（左），用左手指向地图左边，走到银行。"
        },
        {
          "script": "사거리까지 똑바로 가세요. 오른쪽으로 도세요.",
          "destination": "공원",
          "explanation": "先从车站到路口，别把路口当终点。听到 오른쪽（右），向右拐后遇到公园。"
        },
        {
          "script": "사거리까지 똑바로 가세요. 사거리에서도 똑바로 가세요.",
          "destination": "학교",
          "explanation": "第二句 에서 后多了 도（也），意思是在路口也直走。没有转弯，车站正前方越过路口就是学校。"
        }
      ],
      "source": "tts",
      "evidence": false
    }
  },
  // Lesson 185 · l1-honorific-si
  {
    "stage": "topik1-1",
    "unitId": "u1-12",
    "edition": 1,
    "lessonNo": 185,
    "lessonId": "l1-honorific-si",
    "title": "妈妈要来，还是请妈妈来？",
    "focus": "做事的是谁，对谁说话：主语敬语和听者礼貌分开判断",
    "goal": "向同学礼貌地介绍父母和老师的日常，再说他们昨天做了什么。",
    "prerequisites": [
      "l1-formal-question-l-drop",
      "l1-past-verb-adj",
      "l1-imperative-euseyo"
    ],
    "register": [
      "해요체",
      "하십시오체"
    ],
    "vocabNew": [
      {
        "ko": "아버지",
        "pos": "名词",
        "zh": "父亲、爸爸",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "어머니",
        "pos": "名词",
        "zh": "母亲、妈妈",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-past-ida-anida"
      },
      {
        "ko": "가시다",
        "pos": "动词敬语形",
        "zh": "去，尊敬去的人",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "오시다",
        "pos": "动词敬语形",
        "zh": "来，尊敬来的人",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "읽으시다",
        "pos": "动词敬语形",
        "zh": "读，尊敬读的人",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "만드시다",
        "pos": "动词敬语形",
        "zh": "制作，尊敬制作者",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "뉴스",
        "pos": "名词",
        "zh": "新闻",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "신문",
        "pos": "名词",
        "zh": "报纸",
        "role": "productive",
        "hanja": null,
        "reading": "[신문]",
        "ruleRef": "韩国语基础词典「신문」报纸义。"
      }
    ],
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "跟同学说妈妈要来",
        "display": "어머니가 오세요.",
        "gloss": "妈妈要来。",
        "body": "同学问谁要来，어머니 后的 가 把妈妈标成来的人。오다 去掉 다，加 시 表示尊敬妈妈；오시다 的日常礼貌说法是 오세요，末尾 요 则是对同学客气。换成我来，说 제가 와요，不敬自己。",
        "diagram": [
          "register",
          "两个问题分开问",
          [
            "谁来",
            "对同学说",
            "正式报告"
          ],
          [
            "我",
            "제가 와요.",
            "제가 옵니다."
          ],
          [
            "母亲",
            "어머니가 오세요.",
            "어머니가 오십니다."
          ]
        ],
        "audio": {
          "text": "어머니가 오세요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "contrast",
        "title": "转头招呼门口的妈妈",
        "display": "어머니, 오세요.",
        "gloss": "妈妈，请过来。",
        "body": "这回是叫妈妈，称呼后停一下，请她过来。别只看 세요 就认成命令。예쁘세요 是在夸人漂亮，不是命令人变漂亮。咖啡本身出来了说 커피가 나왔어요，不给饮料加 시。",
        "diagram": null,
        "audio": {
          "text": "어머니, 오세요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "morphology",
        "title": "先给词干接上敬语",
        "display": "선생님이 책을 읽으세요.",
        "gloss": "老师读书。",
        "body": "去 다：无收音 가＋시；普通收音 읽＋으시，读书用 읽으세요；ㄹ 收音 만들 去 ㄹ 再加 시，做东西用 만드세요。아버지 是爸爸。看新闻用 뉴스＋를 和 보다，读报用 신문＋을 和 읽다。",
        "diagram": [
          "parts",
          "从词干到整词",
          [
            "去 가다",
            "가＋시",
            "가세요"
          ],
          [
            "读 읽다",
            "읽＋으시",
            "읽으세요"
          ],
          [
            "制作 만들다",
            "만들 → 만드＋시",
            "만드세요"
          ],
          [
            "看 보다",
            "보＋시",
            "보세요"
          ]
        ],
        "audio": {
          "text": "선생님이 책을 읽으세요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "decompose",
        "title": "换时间，仍然尊敬同一人",
        "display": "어제 학교에 가셨어요.",
        "gloss": "昨天去学校了。这里仍说老师。",
        "body": "人物没换，可以省去。가시다 日常说 가세요，过去时 시＋었 缩成 셨，写 가셨어요；有 으 的读书变 읽으셨어요。出勤 출근하다 变 출근하세요，来是 오세요。时间点加 에，어제 不加。试着连起来：선생님이 아침에 뉴스를 보세요. 어제 학교에 가셨어요.（老师早上看新闻，昨天去了学校。）",
        "diagram": [
          "timeline",
          "敬意不随时间消失",
          [
            "日常",
            "가세요",
            "去"
          ],
          [
            "过去",
            "가셨어요",
            "去了"
          ],
          [
            "将来",
            "가실 거예요",
            "会去"
          ],
          [
            "正式陈述",
            "가십니다",
            "正式说去，不是将来时"
          ]
        ],
        "audio": {
          "text": "어제 학교에 가셨어요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "两层礼貌不必一起变",
          "body": "面对同一位老师，报告自己去时可以说 제가 갑니다；告诉老师母亲去，换成 어머니가 가십니다。换听者可以换结尾，来或去的那个人并没有因此改变。",
          "backStep": 1
        },
        {
          "title": "看到时态就先保留敬语",
          "body": "把 가시다 还原到 가시-。过去接 었어요 合成 가셨어요；将来给 시 补 ㄹ，再空一格接 거예요；正式陈述在 시 下添 ㅂ 再接 니다，所以写 가십니다。读时 ㅂ 遇 ㄴ 读成鼻音。",
          "backStep": 4
        },
        {
          "title": "听清读报的动词",
          "body": "읽으세요 连读，ㄺ 的 ㄹ 留在第一格，ㄱ 移到下一格读作 [일그세요]。拼写还是原来的 읽 和 으。",
          "backStep": 3
        }
      ],
      "traps": [
        {
          "id": "subject-role",
          "title": "称呼还是句中人物",
          "body": "先找谁在做事。主格助词提示句中角色，称呼后的停顿提示你正招呼对方。",
          "counterExample": "어머니, 오세요. 是请她来；回答“谁来”时才把 가 贴在人名或称谓后。",
          "backStep": 2
        },
        {
          "id": "si-forms",
          "title": "时间变了，敬意别丢",
          "body": "留意 시 在过去式里变成了 셨；前面原有的 으 仍在。",
          "counterExample": "읽었어요 没说明对读者的敬意；特意尊敬读书的人，用 읽으셨어요。",
          "backStep": 4
        },
        {
          "id": "person-only",
          "title": "不是说得越客气越好",
          "body": "在本课的单一主语句里，别把自己或物品当作受敬的人。",
          "counterExample": "咖啡做好了，本课不练店员口中的 커피가 나오셨습니다，避免听起来像抬高咖啡。正式报告可说 커피가 나왔습니다。",
          "backStep": 1
        }
      ]
    },
    "faq": [
      {
        "q": "句首只要有“我”，后面就不能有 시 吗？",
        "a": "不能这样判。一个话题可以引出另一个人做的事。先找对应动词是谁做的；这里避免的是我介绍自己的动作时抬高自己。"
      },
      {
        "q": "只听到 오세요 能猜出是在招呼人吗？",
        "a": "不能。别人描述老师的日程，省去了主语，也可能这么说。先听上一句问的是谁、眼前是在邀请还是在报告。"
      },
      {
        "q": "听到 셔요 时，是不是说错了？",
        "a": "没有。시어요 可缩成 셔요 或 세요；本站这组题按示范练 세요。另一种也是合法的说法。参见韩国国立国语院在线释疑 316431。"
      }
    ],
    "l1Trap": "中文说“妈妈来”不一定要标出主语，韩语这里用 가 让人知道说的是谁。词尾对听者有礼貌，不代表要把自己的动作也变成敬语。",
    "compareJa": {
      "text": "「いらっしゃる」抬高来的人，「ます」表示对听者的礼貌。韩语也先看谁来，再看对谁说。",
      "examples": [
        [
          "先生がいらっしゃいます。",
          "선생님이 오세요."
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "subject-role",
        "skill": "read",
        "backStep": 2,
        "trapId": "subject-role",
        "prompt": "同学问“谁来接你？”你正向同学报告妈妈要来，并没有招呼门外的人。选哪句？",
        "audio": null,
        "choices": [
          {
            "text": "어머니, 오세요.",
            "correct": false,
            "why": "逗号把妈妈变成你正在招呼的对象。找有主格助词、能回答“谁”的那一句。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "어머니가 오세요.",
            "correct": true,
            "why": "가 标出母亲是来的人，요 让对同学的回答保持礼貌。",
            "backStep": 2
          },
          {
            "text": "제가 와요.",
            "correct": false,
            "why": "这句说自己来，换了人物。先确认来的人，再决定是否要用敬语。回看第 1 步。",
            "backStep": 1
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "person-only",
        "skill": "register",
        "backStep": 1,
        "trapId": "person-only",
        "prompt": "教授问谁去。哪句回答“我去”，对教授有礼但不抬高自己？",
        "audio": null,
        "choices": [
          {
            "text": "제가 가요.",
            "correct": true,
            "why": "做事的是自己，保留向教授说话的礼貌句尾就可以。",
            "backStep": 1
          },
          {
            "text": "제가 가세요.",
            "correct": false,
            "why": "你把自己去说成了受尊敬者的动作。保留对听者的礼貌，拿掉抬高自己的部分。回看第 1 步。",
            "backStep": 1
          },
          {
            "text": "교수님이 가세요.",
            "correct": false,
            "why": "这里反倒是教授去了。先把动作的执行者换成自己，再选句尾。回看第 1 步。",
            "backStep": 1
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "si-forms",
        "skill": "grammar",
        "backStep": 3,
        "trapId": "si-forms",
        "prompt": "父亲昨天做了东西。只选“做了”这个动词：既尊敬父亲，又表过去，哪一个合适？",
        "audio": null,
        "choices": [
          {
            "text": "만드세요.",
            "correct": false,
            "why": "敬意有了，时间仍是日常或现在。找过去标记与 시 合并留下的音节。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "만들었어요.",
            "correct": false,
            "why": "这句有过去时，但没有题目要的主语敬语。先选带 시 的词干再变过去。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "만드셨어요.",
            "correct": true,
            "why": "만들 的 ㄹ 在 시 前脱落，시 加过去标记后得到 셨。",
            "backStep": 4
          }
        ]
      }
    ],
    "production": {
      "targetId": "subject-routine",
      "skill": "write",
      "inputMode": "ime",
      "format": "pair",
      "backStep": 4,
      "trapId": "si-forms",
      "prompt": "父亲早上看新闻；昨天读了报纸。按这两件事的顺序播报，第一句写明人物＋普通主格助词 이/가，第二句不重复人物。每句时间放在动作或地点前，日常礼貌体，两句都尊敬做事的人；用半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。 敬语过去式用示范中的 셨어요。",
      "accepted": [
        "아버지가 아침에 뉴스를 보세요. 어제 신문을 읽으셨어요."
      ],
      "hint": "把“看”和“读”分开选。先看两个词干的末尾，再给后一句加过去。",
      "modelWhy": "아침 后标时间，뉴스 用 를；신문 有收音，用 을。读报动词的 으 在过去也保留。",
      "acceptableNotes": "本题固定用主格助词 이/가 标出人物，日常现在时收在 세요，不用称呼停顿、话题助词或正式报告体。",
      "rubric": [
        "看人物和动作，再检查敬语插入位置。",
        "区分日常与过去，按要求写时间词、助词及句间空格。"
      ],
      "modality": "routine",
      "id": "p1",
      "allowHintBeforeFirst": false,
      "tier": "transfer"
    },
    "revisit": [
      {
        "targetId": "subject-routine",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 4,
        "trapId": "si-forms",
        "prompt": "妈妈早上读报纸；昨天看了新闻。按这两件事的顺序播报，第一句写明人物＋普通主格助词 이/가，第二句不重复人物。每句时间放在动作或地点前，日常礼貌体，两句都尊敬做事的人；用半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。 敬语过去式用示范中的 셨어요。",
        "accepted": [
          "어머니가 아침에 신문을 읽으세요. 어제 뉴스를 보셨어요."
        ],
        "hint": "报纸是读的对象，新闻是看的对象；两句时间不同。",
        "modelWhy": "读报时先接 으시，看新闻的 보 直接接 시。昨天看了用 보셨어요。",
        "acceptableNotes": "本题固定用主格助词 이/가 标出人物，日常现在时收在 세요，不用称呼停顿、话题助词或正式报告体。",
        "rubric": [
          "看人物和动作，再检查敬语插入位置。",
          "区分日常与过去，按要求写时间词、助词及句间空格。"
        ],
        "modality": "contrast",
        "id": "d1",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      },
      {
        "targetId": "subject-routine",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 4,
        "trapId": "si-forms",
        "prompt": "老师早上去学校；昨天来了（用来，不写地点）。按这两件事的顺序播报，第一句写明人物＋普通主格助词 이/가，第二句不重复人物。每句时间放在动作或地点前，日常礼貌体，两句都尊敬做事的人；用半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。 敬语过去式用示范中的 셨어요。",
        "accepted": [
          "선생님이 아침에 학교에 가세요. 어제 오셨어요."
        ],
        "hint": "老师的称谓以收音结尾。去和来分别从 가다、오다 开始。",
        "modelWhy": "선생님 后贴 이；时间点和目的地都用 에。第二句省略老师，但要保留敬意。",
        "acceptableNotes": "本题固定用主格助词 이/가 标出人物，日常现在时收在 세요，不用称呼停顿、话题助词或正式报告体。",
        "rubric": [
          "看人物和动作，再检查敬语插入位置。",
          "区分日常与过去，按要求写时间词、助词及句间空格。"
        ],
        "modality": "report",
        "id": "d4",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      },
      {
        "targetId": "subject-routine",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 4,
        "trapId": "si-forms",
        "prompt": "父亲早上去上班（用出勤一词）；昨天早上读了报纸。按这两件事的顺序播报，第一句写明人物＋普通主格助词 이/가，第二句不重复人物。每句时间放在动作或地点前，日常礼貌体，两句都尊敬做事的人；用半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。 敬语过去式用示范中的 셨어요。",
        "accepted": [
          "아버지가 아침에 출근하세요. 어제 아침에 신문을 읽으셨어요."
        ],
        "hint": "第一个动作是一个 하다 动词；第二个时间是“昨天＋早上”。",
        "modelWhy": "출근하다 的 하 后插入 시；어제 自己不加 에，放在 아침에 前即可。",
        "acceptableNotes": "本题固定用主格助词 이/가 标出人物，日常现在时收在 세요，不用称呼停顿、话题助词或正式报告体。",
        "rubric": [
          "看人物和动作，再检查敬语插入位置。",
          "区分日常与过去，按要求写时间词、助词及句间空格。"
        ],
        "modality": "schedule",
        "id": "d11",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      }
    ],
    "repairVariants": [
      {
        "targetId": "subject-routine",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 4,
        "trapId": "si-forms",
        "prompt": "妈妈早上看新闻；昨天做了面包。按这两件事的顺序播报，第一句写明人物＋普通主格助词 이/가，第二句不重复人物。每句时间放在动作或地点前，日常礼貌体，两句都尊敬做事的人；用半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。 敬语过去式用示范中的 셨어요。",
        "accepted": [
          "어머니가 아침에 뉴스를 보세요. 어제 빵을 만드셨어요."
        ],
        "hint": "“做面包”用 빵 作宾语。词干末尾 ㄹ 和 시 相遇时别保留两者。",
        "modelWhy": "面包有收音，宾语用 을。만들 去 ㄹ，再标敬语和过去。",
        "acceptableNotes": "本题固定用主格助词 이/가 标出人物，日常现在时收在 세요，不用称呼停顿、话题助词或正式报告体。",
        "rubric": [
          "看人物和动作，再检查敬语插入位置。",
          "区分日常与过去，按要求写时间词、助词及句间空格。"
        ],
        "modality": "home",
        "id": "v1",
        "allowHintBeforeFirst": false,
        "tier": "recall",
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "targetId": "subject-routine",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 4,
        "trapId": "si-forms",
        "prompt": "老师早上读报纸；昨天去了图书馆。按这两件事的顺序播报，第一句写明人物＋普通主格助词 이/가，第二句不重复人物。每句时间放在动作或地点前，日常礼貌体，两句都尊敬做事的人；用半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。 敬语过去式用示范中的 셨어요。",
        "accepted": [
          "선생님이 아침에 신문을 읽으세요. 어제 도서관에 가셨어요."
        ],
        "hint": "读报是平日习惯；去图书馆发生在昨天。",
        "modelWhy": "前句阅读动词要有 으，后句以去的敬语过去式收尾。",
        "acceptableNotes": "本题固定用主格助词 이/가 标出人物，日常现在时收在 세요，不用称呼停顿、话题助词或正式报告体。",
        "rubric": [
          "看人物和动作，再检查敬语插入位置。",
          "区分日常与过去，按要求写时间词、助词及句间空格。"
        ],
        "modality": "school",
        "id": "v2",
        "allowHintBeforeFirst": false,
        "tier": "recall",
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "根据上文判别称呼与陈述",
        "阅读家人日程，区分习惯和过去事件"
      ]
    },
    "vocabLedger": [
      {
        "id": "l1-honorific-si-아버지",
        "ko": "아버지",
        "zh": "父亲、爸爸",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "p1",
        "collocation": "아버지가",
        "register": "해요체",
        "plannedRevisit": [
          186,
          197,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-si-어머니",
        "ko": "어머니",
        "zh": "母亲、妈妈",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-past-ida-anida",
        "firstDemo": 1,
        "firstRequired": "c1",
        "collocation": "어머니가",
        "register": "해요체",
        "plannedRevisit": [
          186,
          197,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-si-가시다",
        "ko": "가시다",
        "zh": "去，尊敬去的人",
        "pos": "动词敬语形",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "d4",
        "collocation": "가세요",
        "register": "해요체",
        "plannedRevisit": [
          186,
          197,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-si-오시다",
        "ko": "오시다",
        "zh": "来，尊敬来的人",
        "pos": "动词敬语形",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "c1",
        "collocation": "오세요",
        "register": "해요체",
        "plannedRevisit": [
          186,
          197,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-si-읽으시다",
        "ko": "읽으시다",
        "zh": "读，尊敬读的人",
        "pos": "动词敬语形",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "p1",
        "collocation": "책을 읽으세요",
        "register": "해요체",
        "plannedRevisit": [
          186,
          197,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-si-만드시다",
        "ko": "만드시다",
        "zh": "制作，尊敬制作者",
        "pos": "动词敬语形",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "c3",
        "collocation": "만드셨어요",
        "register": "해요체",
        "plannedRevisit": [
          186,
          197,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-si-뉴스",
        "ko": "뉴스",
        "zh": "新闻",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "p1",
        "collocation": "뉴스를",
        "register": "해요체",
        "plannedRevisit": [
          186,
          197,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-si-신문",
        "ko": "신문",
        "zh": "报纸",
        "pos": "名词",
        "role": "productive",
        "source": "韩国语基础词典「신문」报纸义。",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "p1",
        "collocation": "신문을",
        "register": "해요체",
        "plannedRevisit": [
          186,
          197,
          204
        ],
        "observedRevisit": []
      }
    ]
  },
  // Lesson 186 · l1-honorific-vocab
  {
    "stage": "topik1-1",
    "unitId": "u1-12",
    "edition": 1,
    "lessonNo": 186,
    "lessonId": "l1-honorific-vocab",
    "title": "爷爷在家，也有时间",
    "focus": "人在哪里和人有什么；长辈常用的专门敬语",
    "goal": "把家里的问答转述给客人，选对“在”和“有”的敬语，认出常见的敬称。",
    "prerequisites": [
      "l1-particle-ege-hante",
      "l1-honorific-si"
    ],
    "register": [
      "해요체"
    ],
    "vocabNew": [
      {
        "ko": "할아버지",
        "pos": "名词",
        "zh": "爷爷、外公等祖父辈称呼",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "할머니",
        "pos": "名词",
        "zh": "奶奶、外婆等祖母辈称呼",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "께서",
        "pos": "助词",
        "zh": "受尊敬者的主格标记",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "계시다",
        "pos": "动词",
        "zh": "尊敬的人在某处",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-greetings-chunks"
      },
      {
        "ko": "있으시다",
        "pos": "敬语形",
        "zh": "某人有，例如有时间",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "드시다",
        "pos": "动词",
        "zh": "吃或喝的敬语",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "주무시다",
        "pos": "动词",
        "zh": "睡觉的敬语",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "말씀하시다",
        "pos": "动词",
        "zh": "说话的敬语",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "진지",
        "pos": "名词",
        "zh": "长辈的饭",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "댁",
        "pos": "名词",
        "zh": "尊称对方或长辈的家",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "성함",
        "pos": "名词",
        "zh": "尊称对方或长辈的名字",
        "role": "receptive",
        "hanja": null,
        "reading": "[성ː함]",
        "ruleRef": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=49073"
      },
      {
        "ko": "연세",
        "pos": "名词",
        "zh": "长者的年纪",
        "role": "receptive",
        "hanja": null,
        "reading": "[연세]",
        "ruleRef": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=14018"
      }
    ],
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "问的是爷爷在不在",
        "display": "할아버지가 집에 계세요.",
        "gloss": "爷爷在家。",
        "body": "爷爷 할아버지 本人在某处，있다 换 계시다，日常说 계세요。地点后面还用 에。人后面可以用原来的 이/가，也可以换成更敬重的 께서；不是在原助词后再加一个。",
        "diagram": null,
        "audio": {
          "text": "할아버지가 집에 계세요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "contrast",
        "title": "问的是爷爷有没有空",
        "display": "할아버지께서 시간이 있으세요.",
        "gloss": "爷爷有时间。",
        "body": "现在说时间归谁。用 있다 加 으시 变 있으시다，日常说 있으세요。시간이 里的 이 不换。问“您有空吗”也可以说 시간 있으세요?。答话先说 네, （是的），再补充情况。同一人可省，仍保留敬意。例如问老师是否在学校：선생님께서 학교에 계세요? 네, 내일 시간이 있으세요.（是的，老师明天有空。）",
        "diagram": [
          "matrix",
          "先问：到底什么“在”？",
          [
            "长辈人在某处",
            "地点＋에",
            "계세요"
          ],
          [
            "长辈有空",
            "시간＋이",
            "있으세요"
          ],
          [
            "换成我有空",
            "시간＋이",
            "있어요"
          ]
        ],
        "audio": {
          "text": "할아버지께서 시간이 있으세요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "decompose",
        "title": "有些动作换整个词",
        "display": "할머니께서 진지를 드세요.",
        "gloss": "奶奶在用餐。",
        "body": "奶奶叫 할머니。밥 换成 진지。吃 먹다、喝 마시다 常换 드시다，日常说 드세요；吃饭还有 잡수시다。睡觉 자다 换 주무시다，日常说 주무세요。这些词已有 시，不要再叠。",
        "diagram": [
          "parts",
          "红笔改稿：每次只换一处",
          [
            "吃饭",
            "밥을 먹다",
            "진지를 드시다"
          ],
          [
            "喝水",
            "물을 마시다",
            "물을 드시다"
          ],
          [
            "睡觉",
            "자다",
            "주무시다"
          ]
        ],
        "audio": {
          "text": "할머니께서 진지를 드세요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "register_switch",
        "title": "听清教授说，还是对教授说",
        "display": "교수님께서 말씀하세요.",
        "gloss": "教授在说话。",
        "body": "말하다 换 말씀하시다。做事人 이/가 换 께서，话题 은/는 可换 께서는；接受者 에게 换 께。下面的敬称先认读，不要求默写。",
        "diagram": [
          "matrix",
          "只认读：日常说法和敬称",
          [
            "家、姓名",
            "집 / 이름",
            "댁 / 성함"
          ],
          [
            "年龄、人",
            "나이 / 사람",
            "연세 / 분"
          ],
          [
            "生病、不适",
            "아프다",
            "편찮으시다"
          ],
          [
            "去世（委婉说法）",
            "죽다",
            "돌아가시다"
          ]
        ],
        "audio": {
          "text": "교수님께서 말씀하세요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "别把“在”和“有”只按中文动词硬套",
          "body": "先试着画个圈：把人圈在某地，用 계시다；把时间归到那个人名下，描述的是对方的情况，可用 있으시다 间接表示尊敬。不是要尊敬时间本身。在真实交流中，不刻意加敬语的“有时间吗”也可以很礼貌。",
          "backStep": 2
        },
        {
          "title": "读词典小标记",
          "body": "성함 标为 [성ː함]，两点表示词典记载的长音，不是韩文拼写。편찮으시다 说人身体不适；돌아가시다 是否指去世得看语境，也可能是尊敬地说回去。",
          "backStep": 4
        },
        {
          "title": "查核边界",
          "body": "韩国国立国语院「온라인가나다」答复 317699 和 333395 可对照人在某地与领有的用法。这里专练两个意思清楚的场景，不把所有带 있다 的句子都归成同一类。",
          "backStep": 2
        }
      ],
      "traps": [
        {
          "id": "loc-or-have",
          "title": "别让时间坐在房间里",
          "body": "先找地点或时间：爷爷本人在哪儿，用位置敬语；有空用领有表达。",
          "counterExample": "想问有没有空，不把 시간이 계세요? 当作“时间在这儿吗”。",
          "backStep": 2
        },
        {
          "id": "already-si",
          "title": "别给同一个动作敬两次",
          "body": "这些词已经有尊敬的意思，直接换句尾。",
          "counterExample": "尊敬地说睡觉，用 주무세요，不用 주무시세요。",
          "backStep": 3
        },
        {
          "id": "subject-receiver",
          "title": "谁说、对谁说",
          "body": "做事者和话语的接受者不同；别把主格和对象标记堆在一起。",
          "counterExample": "教授说，写 교수님께서；向教授说，教授是对象，写 교수님께。",
          "backStep": 4
        }
      ]
    },
    "faq": [
      {
        "q": "为什么家还是 집，不是一定要换成 댁 吗？",
        "a": "谈共同住处时，说家里就可以。明确尊称长辈的住处时可用 댁。地点名词换不换跟人是否在那儿是两件事。"
      },
      {
        "q": "吃饭时还会听到 먹으세요，是错的吗？",
        "a": "不是。选择要看关系和场景。本课教你认出更有敬意的固定表达，和长辈谈用餐可优先练 드시다。잡수시다 在这里用于吃饭，不拿来泛指喝水。"
      },
      {
        "q": "介绍自己时也用 성함 吗？",
        "a": "称对方的名字可以用这个词；报自己的名字用 이름。分清称呼谁，比把所有名词都换成敬语重要。"
      }
    ],
    "l1Trap": "中文问“爷爷在吗”和“爷爷有时间吗”，主角都是爷爷。韩语还要看有没有具体位置，或有没有某样东西。",
    "compareJa": {
      "text": "「いらっしゃいます」可说某人在场，不能拿来把时间当贵宾。问有空时要看谁拥有时间。",
      "examples": [
        [
          "いらっしゃいますか。",
          "계세요?"
        ],
        [
          "お時間はありますか。",
          "시간 있으세요?"
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "loc-or-have",
        "skill": "read",
        "backStep": 2,
        "trapId": "loc-or-have",
        "prompt": "你知道教授在办公室，只想问他有没有空。哪一句直接问到这一点？",
        "audio": null,
        "choices": [
          {
            "text": "사무실에 계세요?",
            "correct": false,
            "why": "这里问教授在不在办公室。先找表示空闲时间的名词。回看第 1 步。",
            "backStep": 1
          },
          {
            "text": "시간이 계세요?",
            "correct": false,
            "why": "你把表示人所在位置的敬语给了时间。检查是在找人，还是问对方有无空闲。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "시간이 있으세요?",
            "correct": true,
            "why": "提到时间，用领有的说法表示尊敬，不是找人。",
            "backStep": 2
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "already-si",
        "skill": "grammar",
        "backStep": 3,
        "trapId": "already-si",
        "prompt": "对客人说“奶奶正在睡觉”。只选能表达睡觉、而且不叠加敬语的日常谓语。",
        "audio": null,
        "choices": [
          {
            "text": "주무세요.",
            "correct": true,
            "why": "睡觉的敬语词已经含 시，直接按日常礼貌体收尾。",
            "backStep": 3
          },
          {
            "text": "주무시세요.",
            "correct": false,
            "why": "你在敬语词后又加了一次敬语。退回词典形，看看里面有没有 시。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "드세요.",
            "correct": false,
            "why": "这是吃或喝的动作。找到和 자다 对应的词再换句尾。回看第 3 步。",
            "backStep": 3
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "subject-receiver",
        "skill": "register",
        "backStep": 4,
        "trapId": "subject-receiver",
        "prompt": "把“教授说话”里的“教授”标成受尊敬的做事人，指定用敬称主格。选哪一项？",
        "audio": null,
        "choices": [
          {
            "text": "교수님께",
            "correct": false,
            "why": "这把教授标成话语的接受者。先问教授是说话的人还是听到话的人。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "교수님께서",
            "correct": true,
            "why": "教授自己说话，所以称呼直接贴敬称主格。",
            "backStep": 4
          },
          {
            "text": "교수님이께서",
            "correct": false,
            "why": "两套主格叠起来了。擦掉普通主格再贴敬称主格。回看第 4 步。",
            "backStep": 4
          }
        ]
      }
    ],
    "production": {
      "targetId": "honorific-there-time",
      "skill": "write",
      "inputMode": "ime",
      "format": "dialogue",
      "backStep": 2,
      "trapId": "loc-or-have",
      "prompt": "你在电话里确认爷爷是否在家，家人接着说明今天他有空。把这句普通问答改成尊敬当事人的日常礼貌说法：할아버지가 집에 있어요? 네, 오늘 시간이 있어요. 保留原顺序、普通地点名词和其余助词。把人后的主格换成敬称主格；答句省去已知的人。问句末用半角问号，空一格再写答句，保留 네 后的半角逗号与空格，最后用半角句号。 本题的敬语现在式用示范中的 세요。",
      "accepted": [
        "할아버지께서 집에 계세요? 네, 오늘 시간이 있으세요."
      ],
      "hint": "先找问句中的地点。答句里“今天”不等于地点。",
      "modelWhy": "爷爷是屋里的人，问句用位置敬语；第二句说他有空，换用领有敬语。",
      "acceptableNotes": "指定用敬称主格而不是话题形式；肯定回答后再补充另一条信息。时间后面的主格保留。",
      "rubric": [
        "问句里人名或称谓紧贴敬称主格。",
        "分别核对谁在哪里、谁有时间；两种谓语不能互换。"
      ],
      "modality": "phone",
      "id": "p1",
      "allowHintBeforeFirst": false,
      "tier": "transfer"
    },
    "revisit": [
      {
        "targetId": "honorific-there-time",
        "skill": "write",
        "inputMode": "ime",
        "format": "dialogue",
        "backStep": 2,
        "trapId": "loc-or-have",
        "prompt": "先问奶奶今天是否有空，再补充她在市场。把这句普通问答改成尊敬当事人的日常礼貌说法：할머니가 오늘 시간이 있어요? 네, 시장에 있어요. 保留原顺序、普通地点名词和其余助词。把人后的主格换成敬称主格；答句省去已知的人。问句末用半角问号，空一格再写答句，保留 네 后的半角逗号与空格，最后用半角句号。 本题的敬语现在式用示范中的 세요。",
        "accepted": [
          "할머니께서 오늘 시간이 있으세요? 네, 시장에 계세요."
        ],
        "hint": "先读完问句和答句，找“时间”究竟在哪一句。",
        "modelWhy": "问的是今天有没有空；答话人补充的是位置。这次先领有后位置。",
        "acceptableNotes": "指定用敬称主格而不是话题形式；肯定回答后再补充另一条信息。时间后面的主格保留。",
        "rubric": [
          "问句里人名或称谓紧贴敬称主格。",
          "分别核对谁在哪里、谁有时间；两种谓语不能互换。"
        ],
        "modality": "meeting",
        "id": "d1",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      },
      {
        "targetId": "honorific-there-time",
        "skill": "write",
        "inputMode": "ime",
        "format": "dialogue",
        "backStep": 2,
        "trapId": "loc-or-have",
        "prompt": "确认老师在教室，同事补充老师现在有空。把这句普通问答改成尊敬当事人的日常礼貌说法：선생님이 교실에 있어요? 네, 지금 시간이 있어요. 保留原顺序、普通地点名词和其余助词。把人后的主格换成敬称主格；答句省去已知的人。问句末用半角问号，空一格再写答句，保留 네 后的半角逗号与空格，最后用半角句号。 本题的敬语现在式用示范中的 세요。",
        "accepted": [
          "선생님께서 교실에 계세요? 네, 지금 시간이 있으세요."
        ],
        "hint": "老师原来的主格和时间原来的主格一样，动笔时只替换人后面的那个。",
        "modelWhy": "老师本人在教室，时间属于老师。敬称主格替代原来的 이。",
        "acceptableNotes": "指定用敬称主格而不是话题形式；肯定回答后再补充另一条信息。时间后面的主格保留。",
        "rubric": [
          "问句里人名或称谓紧贴敬称主格。",
          "分别核对谁在哪里、谁有时间；两种谓语不能互换。"
        ],
        "modality": "school",
        "id": "d4",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      },
      {
        "targetId": "honorific-there-time",
        "skill": "write",
        "inputMode": "ime",
        "format": "dialogue",
        "backStep": 2,
        "trapId": "loc-or-have",
        "prompt": "同学问教授现在有没有空，你补充教授在办公室。把这句普通问答改成尊敬当事人的日常礼貌说法：교수님이 지금 시간이 있어요? 네, 사무실에 있어요. 保留原顺序、普通地点名词和其余助词。把人后的主格换成敬称主格；答句省去已知的人。问句末用半角问号，空一格再写答句，保留 네 后的半角逗号与空格，最后用半角句号。 本题的敬语现在式用示范中的 세요。",
        "accepted": [
          "교수님께서 지금 시간이 있으세요? 네, 사무실에 계세요."
        ],
        "hint": "两句都要尊敬教授。先判断哪一句能在地图上指出来。",
        "modelWhy": "现在有没有空说的是领有；办公室是教授的所在。答句没再写人，仍要尊敬教授。",
        "acceptableNotes": "指定用敬称主格而不是话题形式；肯定回答后再补充另一条信息。时间后面的主格保留。",
        "rubric": [
          "问句里人名或称谓紧贴敬称主格。",
          "分别核对谁在哪里、谁有时间；两种谓语不能互换。"
        ],
        "modality": "office",
        "id": "d11",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      }
    ],
    "repairVariants": [
      {
        "targetId": "honorific-there-time",
        "skill": "write",
        "inputMode": "ime",
        "format": "dialogue",
        "backStep": 2,
        "trapId": "loc-or-have",
        "prompt": "问父亲是否在公司，再交代他下午有空。把这句普通问答改成尊敬当事人的日常礼貌说法：아버지가 회사에 있어요? 네, 오후에 시간이 있어요. 保留原顺序、普通地点名词和其余助词。把人后的主格换成敬称主格；答句省去已知的人。问句末用半角问号，空一格再写答句，保留 네 后的半角逗号与空格，最后用半角句号。 本题的敬语现在式用示范中的 세요。",
        "accepted": [
          "아버지께서 회사에 계세요? 네, 오후에 시간이 있으세요."
        ],
        "hint": "两句都有 에。公司是地方，下午是时间，不要只盯助词。",
        "modelWhy": "第一处是公司这个地点，第二处是空闲时间的归属。下午后面的 에 不表示地点。",
        "acceptableNotes": "指定用敬称主格而不是话题形式；肯定回答后再补充另一条信息。时间后面的主格保留。",
        "rubric": [
          "问句里人名或称谓紧贴敬称主格。",
          "分别核对谁在哪里、谁有时间；两种谓语不能互换。"
        ],
        "modality": "visit",
        "id": "v1",
        "allowHintBeforeFirst": false,
        "tier": "recall",
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "targetId": "honorific-there-time",
        "skill": "write",
        "inputMode": "ime",
        "format": "dialogue",
        "backStep": 2,
        "trapId": "loc-or-have",
        "prompt": "确认母亲上午是否有空，再补一句她现在在家。把这句普通问答改成尊敬当事人的日常礼貌说法：어머니가 오전에 시간이 있어요? 네, 지금 집에 있어요. 保留原顺序、普通地点名词和其余助词。把人后的主格换成敬称主格；答句省去已知的人。问句末用半角问号，空一格再写答句，保留 네 后的半角逗号与空格，最后用半角句号。 本题的敬语现在式用示范中的 세요。",
        "accepted": [
          "어머니께서 오전에 시간이 있으세요? 네, 지금 집에 계세요."
        ],
        "hint": "先看“上午”与“家”各是什么，再看时间后面的助词。",
        "modelWhy": "上午修饰什么时候有空，家才是人的所在。现在只修饰第二句。",
        "acceptableNotes": "指定用敬称主格而不是话题形式；肯定回答后再补充另一条信息。时间后面的主格保留。",
        "rubric": [
          "问句里人名或称谓紧贴敬称主格。",
          "分别核对谁在哪里、谁有时间；两种谓语不能互换。"
        ],
        "modality": "family",
        "id": "v2",
        "allowHintBeforeFirst": false,
        "tier": "recall",
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "辨认对话里受尊敬的人",
        "判断说的是位置还是有没有时间"
      ]
    },
    "vocabLedger": [
      {
        "id": "l1-honorific-vocab-할아버지",
        "ko": "할아버지",
        "zh": "爷爷、外公等祖父辈称呼",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "p1",
        "collocation": "할아버지가",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-할머니",
        "ko": "할머니",
        "zh": "奶奶、外婆等祖母辈称呼",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "d1",
        "collocation": "할머니께서",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-께서",
        "ko": "께서",
        "zh": "受尊敬者的主格标记",
        "pos": "助词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "c3",
        "collocation": "교수님께서",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-계시다",
        "ko": "계시다",
        "zh": "尊敬的人在某处",
        "pos": "动词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-greetings-chunks",
        "firstDemo": 1,
        "firstRequired": "c1",
        "collocation": "집에 계세요",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-있으시다",
        "ko": "있으시다",
        "zh": "某人有，例如有时间",
        "pos": "敬语形",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 2,
        "firstRequired": "c1",
        "collocation": "시간이 있으세요",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-드시다",
        "ko": "드시다",
        "zh": "吃或喝的敬语",
        "pos": "动词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "c2",
        "collocation": "진지를 드세요",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-주무시다",
        "ko": "주무시다",
        "zh": "睡觉的敬语",
        "pos": "动词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "c2",
        "collocation": "주무세요",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-말씀하시다",
        "ko": "말씀하시다",
        "zh": "说话的敬语",
        "pos": "动词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "말씀하세요",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-진지",
        "ko": "진지",
        "zh": "长辈的饭",
        "pos": "名词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": null,
        "collocation": "진지를",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-댁",
        "ko": "댁",
        "zh": "尊称对方或长辈的家",
        "pos": "名词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "댁",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-성함",
        "ko": "성함",
        "zh": "尊称对方或长辈的名字",
        "pos": "名词",
        "role": "receptive",
        "source": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=49073",
        "reviewOf": null,
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "성함",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-honorific-vocab-연세",
        "ko": "연세",
        "zh": "长者的年纪",
        "pos": "名词",
        "role": "receptive",
        "source": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=14018",
        "reviewOf": null,
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "연세",
        "register": "해요체",
        "plannedRevisit": [
          187,
          194,
          197
        ],
        "observedRevisit": []
      }
    ]
  },
  // Lesson 187 · l1-scene-family-home
  {
    "stage": "topik1-1",
    "unitId": "u1-12",
    "edition": 1,
    "lessonNo": 187,
    "lessonId": "l1-scene-family-home",
    "title": "谁在客厅，谁在桌旁？",
    "focus": "从说话人选亲属称谓，再把人和家具放到图里",
    "goal": "介绍家里的两个人和他们的位置，能修正自敬、抬高物品和误用位置敬语这三类错误。",
    "prerequisites": [
      "l1-position-nouns",
      "l1-honorific-si",
      "l1-honorific-vocab"
    ],
    "register": [
      "해요체"
    ],
    "vocabNew": [
      {
        "ko": "오빠",
        "pos": "名词",
        "zh": "女性称自己的哥哥",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "형",
        "pos": "名词",
        "zh": "男性称自己的哥哥",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "언니",
        "pos": "名词",
        "zh": "女性称自己的姐姐",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "누나",
        "pos": "名词",
        "zh": "男性称自己的姐姐",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "남동생",
        "pos": "名词",
        "zh": "弟弟",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "여동생",
        "pos": "名词",
        "zh": "妹妹",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "거실",
        "pos": "名词",
        "zh": "客厅",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "침대",
        "pos": "名词",
        "zh": "床",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "방",
        "pos": "名词",
        "zh": "房间",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-e-vs-eseo-faq"
      },
      {
        "ko": "소파",
        "pos": "名词",
        "zh": "沙发",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-e-vs-eseo-faq"
      },
      {
        "ko": "탁자",
        "pos": "名词",
        "zh": "桌子",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-position-nouns"
      },
      {
        "ko": "부모님",
        "pos": "名词",
        "zh": "父母的尊称",
        "role": "receptive",
        "hanja": null,
        "reading": "[부모님]",
        "ruleRef": "韩国语基础词典 부모님。"
      }
    ],
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "同一个哥哥，妹妹怎么称呼他？",
        "display": "오빠가 방에 있어요.",
        "gloss": "哥哥在房间里。说话的是妹妹。",
        "body": "这里说的是亲兄妹。先找开口的人：女生称自己的哥哥 오빠，姐姐 언니；男生称自己的哥哥 형，姐姐 누나。主格跟着词尾走，형 有收音接 이，另外三个接 가。自己在房间里说 저는 방에 있어요。",
        "diagram": [
          "matrix",
          "指着同一张合照，换个人开口",
          [
            "谁开口",
            "自己的哥哥",
            "自己的姐姐"
          ],
          [
            "女生",
            "오빠",
            "언니"
          ],
          [
            "男生",
            "형",
            "누나"
          ]
        ],
        "audio": {
          "text": "오빠가 방에 있어요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "contrast",
        "title": "换成弟弟介绍姐姐",
        "display": "누나가 거실에 있어요.",
        "gloss": "姐姐在客厅。说话的是弟弟。",
        "body": "거실 是客厅。说年幼的家人就看被介绍的人：弟弟 남동생，妹妹 여동생，男女都这样叫；两个词都接 이。家里亲近的同辈这里用普通的 있어요。父母合称 부모님。",
        "diagram": null,
        "audio": {
          "text": "누나가 거실에 있어요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "decompose",
        "title": "从房间缩小到家具旁",
        "display": "할머니께서 침대 옆에 계세요.",
        "gloss": "奶奶在床边。",
        "body": "침대 床，탁자 桌子，소파 沙发。家具名和 옆（旁）、앞（前）、뒤（后）分写，方位词后贴 에。介绍长辈位置用 께서 配 계세요；要说长辈有时间，用 시간이 있으세요；没时间用 시간이 없으세요。",
        "diagram": [
          "flow",
          "指一指，再把两格连成介绍",
          [
            "先报房间",
            "妹妹 → 房间",
            "普通主格＋地点"
          ],
          [
            "再找具体位置",
            "爷爷 → 桌子后面",
            "敬称主格＋家具＋方位"
          ],
          [
            "最后对一下",
            "人在哪里，还是人有空？",
            "位置和领有分开说"
          ]
        ],
        "audio": {
          "text": "할머니께서 침대 옆에 계세요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "boundary",
        "title": "家具不会变成长辈",
        "display": "소파는 탁자 앞에 있어요.",
        "gloss": "沙发在桌子前面。",
        "body": "说家具本身在哪里用 있어요。别因为家里有长辈，就把家具也说成 계세요。先试着介绍两人：형이 거실에 있어요. 어머니께서 탁자 뒤에 계세요.（哥哥在客厅，母亲在桌后。）换成自己或只剩家具，再检查谓语。",
        "diagram": null,
        "audio": {
          "text": "소파는 탁자 앞에 있어요.",
          "sourceType": "pregenerated_tts",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "从谁的角度叫人",
          "body": "同一个姐姐，妹妹介绍她用 언니，弟弟介绍她用 누나。要是姐姐反过来介绍他们，亲属的年龄顺序已经变了，这时按弟弟或妹妹分，不再按她是女生来选。",
          "backStep": 2
        },
        {
          "title": "把方位词当成可指的一小块地方",
          "body": "先说家具，再把手指落到它的旁边、前面或后面。落指的位置才接地点助词。看 옆에 时注意 ㅍ 连到后面的元音，读 [여페]；앞에 读 [아페]。",
          "backStep": 3
        }
      ],
      "traps": [
        {
          "id": "family-roles",
          "title": "哥哥并不总叫 오빠",
          "body": "称比自己大的哥哥姐姐，除了看对方，还得看是谁在介绍。",
          "counterExample": "弟弟称姐姐用 누나，不套用妹妹说的 언니。",
          "backStep": 1
        },
        {
          "id": "family-self",
          "title": "礼貌说自己不是尊敬自己",
          "body": "只说自己的位置，用普通的存在词加礼貌句尾。",
          "counterExample": "我自己在某处，不说 제가 계세요。",
          "backStep": 1
        },
        {
          "id": "family-object",
          "title": "家具在哪里",
          "body": "图里的沙发和桌子不是需要尊敬的长辈。",
          "counterExample": "说床在房间里，不能把床当成长辈用 계시다。",
          "backStep": 4
        },
        {
          "id": "family-time",
          "title": "换个问题就换个词",
          "body": "人物一样，问位置与问有没有空也要分开。",
          "counterExample": "说奶奶有没有时间，不要把时间当成站在屋里的人。",
          "backStep": 3
        }
      ]
    },
    "faq": [
      {
        "q": "对不认识的人也可以直接叫哥哥姐姐吗？",
        "a": "这节只讲家庭。非亲属之间有时也用类似称呼，取决于关系、年龄和双方意愿。初次见面不应只看年龄照搬。"
      },
      {
        "q": "爷爷和奶奶一定是爸爸的父母吗？",
        "a": "本课的 할아버지、할머니 没有进一步限定父系母系。介绍时如需区分，可加说明。这里不考区别外祖父母的专称。"
      },
      {
        "q": "怎么自己检查？",
        "a": "遮住示范。先跟家中同辈口头说一遍两个人在哪儿，再把第一人换成自己。说话的人和位置改变后，逐项核对称呼、方位和敬语，不靠背整句。"
      }
    ],
    "l1Trap": "中文说“我哥”，听不出开口的人是男是女。先圈说话人，再选称呼。礼貌的句尾和尊敬句中长辈也要分开看。",
    "compareJa": {
      "text": "日语对外常说「兄」「姉」；韩语在这个家庭场景里还要看是谁开口。",
      "examples": [
        [
          "兄（妹から見て）",
          "오빠"
        ],
        [
          "兄（弟から見て）",
          "형"
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "family-self",
        "skill": "register",
        "backStep": 1,
        "trapId": "family-self",
        "prompt": "第一处改错：저는 거실에 계세요. 你只说“我在客厅”，保留话题和地点，怎样改？",
        "audio": null,
        "choices": [
          {
            "text": "저는 거실에 있으세요.",
            "correct": false,
            "why": "你换了动词，却仍在抬高自己。单说自己所在的地点，只保留对听者的礼貌。回看第 1 步。",
            "backStep": 1
          },
          {
            "text": "저는 거실에 있어요.",
            "correct": true,
            "why": "说的是自己，普通存在词加礼貌句尾就够了。",
            "backStep": 1
          },
          {
            "text": "할머니께서 거실에 계세요.",
            "correct": false,
            "why": "这句能说奶奶在哪里，却换掉了题目中的我。先保留原来的人物。回看第 3 步。",
            "backStep": 3
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "family-object",
        "skill": "register",
        "backStep": 4,
        "trapId": "family-object",
        "prompt": "第二处改错：침대는 방에 계세요. 你想说“床在房间里”，不换物件和地点。",
        "audio": null,
        "choices": [
          {
            "text": "침대는 거실에 있어요.",
            "correct": false,
            "why": "你修正了动词，但床跑到客厅去了。先把原来的房间圈出来再改。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "침대께서 방에 계세요.",
            "correct": false,
            "why": "这句又给床加了敬称主格。家具本身的位置不需要抬高。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "침대는 방에 있어요.",
            "correct": true,
            "why": "家具保留话题助词，位置用普通的存在词。",
            "backStep": 4
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "family-time",
        "skill": "register",
        "backStep": 3,
        "trapId": "family-time",
        "prompt": "第三处改错：할아버지께서 내일 시간이 계세요. 只改谓语，仍要尊敬爷爷，表示他明天有时间。",
        "audio": null,
        "choices": [
          {
            "text": "할아버지께서 내일 시간이 있으세요.",
            "correct": true,
            "why": "有空说的是爷爷的情况，不是时间在屋里。",
            "backStep": 3
          },
          {
            "text": "할아버지께서 내일 집에 계세요.",
            "correct": false,
            "why": "这句报告爷爷明天在家，不能保证有空。保留原句里的时间名词。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "할아버지께서 내일 시간이 없으세요.",
            "correct": false,
            "why": "虽然选了表示有无的结构，你却把有空说成了没空。先认准肯定意义，再决定敬语。回看第 3 步。",
            "backStep": 3
          }
        ]
      }
    ],
    "production": {
      "targetId": "family-home",
      "skill": "write",
      "inputMode": "ime",
      "format": "pair",
      "backStep": 3,
      "trapId": "family-roles",
      "prompt": "女生介绍：哥哥在客厅；爷爷在沙发旁。 照这两条介绍两人，按标注顺序各写一句：第一人＋普通主格＋房间位置，用普通“在”；第二人＋敬称主格＋家具方位，用敬语“在”。日常礼貌体，每句半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。",
      "accepted": [
        "오빠가 거실에 있어요. 할아버지께서 소파 옆에 계세요."
      ],
      "hint": "说话人是妹妹，第一句别用弟弟的称呼。第二句的旁边是独立方位词。",
      "modelWhy": "妹妹称哥哥为 오빠，后接 가。爷爷是受尊敬的人，用位置敬语。",
      "acceptableNotes": "这里按家里平常的说法称呼兄弟姐妹；不用话题助词，也不用昵称。第二句不重复房间名。",
      "rubric": [
        "按说话者和长幼选称呼，核对普通主格。",
        "家具与方位词之间留空格，长辈用位置敬语。"
      ],
      "modality": "family-map",
      "id": "p1",
      "allowHintBeforeFirst": false,
      "tier": "transfer"
    },
    "revisit": [
      {
        "targetId": "family-home",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 3,
        "trapId": "family-roles",
        "prompt": "男生介绍：姐姐在房间里；奶奶在桌子前。 照这两条介绍两人，按标注顺序各写一句：第一人＋普通主格＋房间位置，用普通“在”；第二人＋敬称主格＋家具方位，用敬语“在”。日常礼貌体，每句半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。",
        "accepted": [
          "누나가 방에 있어요. 할머니께서 탁자 앞에 계세요."
        ],
        "hint": "想想说话人是姐姐的弟弟。再把桌子和前方分成两格。",
        "modelWhy": "弟弟称姐姐 누나。奶奶在桌前，前方单独写再贴地点助词。",
        "acceptableNotes": "这里按家里平常的说法称呼兄弟姐妹；不用话题助词，也不用昵称。第二句不重复房间名。",
        "rubric": [
          "按说话者和长幼选称呼，核对普通主格。",
          "家具与方位词之间留空格，长辈用位置敬语。"
        ],
        "modality": "portrait",
        "id": "d1",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      },
      {
        "targetId": "family-home",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 3,
        "trapId": "family-roles",
        "prompt": "男生介绍：哥哥在房间里；妈妈在床旁。 照这两条介绍两人，按标注顺序各写一句：第一人＋普通主格＋房间位置，用普通“在”；第二人＋敬称主格＋家具方位，用敬语“在”。日常礼貌体，每句半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。",
        "accepted": [
          "형이 방에 있어요. 어머니께서 침대 옆에 계세요."
        ],
        "hint": "哥哥的称呼要看说话者。检查称呼有没有收音。",
        "modelWhy": "弟弟叫哥哥 형，后贴 이；妈妈在床边，用敬称主格。",
        "acceptableNotes": "这里按家里平常的说法称呼兄弟姐妹；不用话题助词，也不用昵称。第二句不重复房间名。",
        "rubric": [
          "按说话者和长幼选称呼，核对普通主格。",
          "家具与方位词之间留空格，长辈用位置敬语。"
        ],
        "modality": "home",
        "id": "d4",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      },
      {
        "targetId": "family-home",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 3,
        "trapId": "family-roles",
        "prompt": "女生介绍：姐姐在客厅；父亲在桌子后。 照这两条介绍两人，按标注顺序各写一句：第一人＋普通主格＋房间位置，用普通“在”；第二人＋敬称主格＋家具方位，用敬语“在”。日常礼貌体，每句半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。",
        "accepted": [
          "언니가 거실에 있어요. 아버지께서 탁자 뒤에 계세요."
        ],
        "hint": "说话人是妹妹；“后面”不用表示“旁边”的词。",
        "modelWhy": "妹妹称姐姐 언니。桌后写成两个词，第二个词带地点助词。",
        "acceptableNotes": "这里按家里平常的说法称呼兄弟姐妹；不用话题助词，也不用昵称。第二句不重复房间名。",
        "rubric": [
          "按说话者和长幼选称呼，核对普通主格。",
          "家具与方位词之间留空格，长辈用位置敬语。"
        ],
        "modality": "layout",
        "id": "d11",
        "allowHintBeforeFirst": false,
        "tier": "spaced"
      }
    ],
    "repairVariants": [
      {
        "targetId": "family-home",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 3,
        "trapId": "family-roles",
        "prompt": "女生介绍：弟弟在客厅；奶奶在沙发前。 照这两条介绍两人，按标注顺序各写一句：第一人＋普通主格＋房间位置，用普通“在”；第二人＋敬称主格＋家具方位，用敬语“在”。日常礼貌体，每句半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。",
        "accepted": [
          "남동생이 거실에 있어요. 할머니께서 소파 앞에 계세요."
        ],
        "hint": "第一人比自己小，先按对方选词。第二人是需要尊敬的长辈。",
        "modelWhy": "弟弟叫 남동생，末尾有收音。沙发前是奶奶的位置。",
        "acceptableNotes": "这里按家里平常的说法称呼兄弟姐妹；不用话题助词，也不用昵称。第二句不重复房间名。",
        "rubric": [
          "按说话者和长幼选称呼，核对普通主格。",
          "家具与方位词之间留空格，长辈用位置敬语。"
        ],
        "modality": "younger",
        "id": "v1",
        "allowHintBeforeFirst": false,
        "tier": "recall",
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "targetId": "family-home",
        "skill": "write",
        "inputMode": "ime",
        "format": "pair",
        "backStep": 3,
        "trapId": "family-roles",
        "prompt": "男生介绍：妹妹在房间里；爷爷在床前。 照这两条介绍两人，按标注顺序各写一句：第一人＋普通主格＋房间位置，用普通“在”；第二人＋敬称主格＋家具方位，用敬语“在”。日常礼貌体，每句半角句号，句间空一格。 本题的敬语现在式用示范中的 세요。",
        "accepted": [
          "여동생이 방에 있어요. 할아버지께서 침대 앞에 계세요."
        ],
        "hint": "第一人的称呼要说出是妹妹，不只是泛称弟妹。末句写床的前方。",
        "modelWhy": "男生称妹妹仍说 여동생。第二句是人在床前，不是床在某处。",
        "acceptableNotes": "这里按家里平常的说法称呼兄弟姐妹；不用话题助词，也不用昵称。第二句不重复房间名。",
        "rubric": [
          "按说话者和长幼选称呼，核对普通主格。",
          "家具与方位词之间留空格，长辈用位置敬语。"
        ],
        "modality": "visit",
        "id": "v2",
        "allowHintBeforeFirst": false,
        "tier": "recall",
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "从人物关系和房间示意辨认位置",
        "短对话中区分自称、物品与尊敬对象"
      ]
    },
    "vocabLedger": [
      {
        "id": "l1-scene-family-home-오빠",
        "ko": "오빠",
        "zh": "女性称自己的哥哥",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "p1",
        "collocation": "오빠가",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-형",
        "ko": "형",
        "zh": "男性称自己的哥哥",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "d4",
        "collocation": "형이",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-언니",
        "ko": "언니",
        "zh": "女性称自己的姐姐",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "d11",
        "collocation": "언니가",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-누나",
        "ko": "누나",
        "zh": "男性称自己的姐姐",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 1,
        "firstRequired": "d1",
        "collocation": "누나가",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-남동생",
        "needsExposure": true,
        "ko": "남동생",
        "zh": "弟弟",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 2,
        "firstRequired": "v1",
        "collocation": "남동생이",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-여동생",
        "needsExposure": true,
        "ko": "여동생",
        "zh": "妹妹",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 2,
        "firstRequired": "v2",
        "collocation": "여동생이",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-거실",
        "ko": "거실",
        "zh": "客厅",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 2,
        "firstRequired": "c1",
        "collocation": "거실에",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-침대",
        "ko": "침대",
        "zh": "床",
        "pos": "名词",
        "role": "productive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": null,
        "firstDemo": 3,
        "firstRequired": "c2",
        "collocation": "침대 옆",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-방",
        "ko": "방",
        "zh": "房间",
        "pos": "名词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-e-vs-eseo-faq",
        "firstDemo": 1,
        "firstRequired": "c2",
        "collocation": "방에",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-소파",
        "ko": "소파",
        "zh": "沙发",
        "pos": "名词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-e-vs-eseo-faq",
        "firstDemo": 3,
        "firstRequired": "p1",
        "collocation": "소파는",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-탁자",
        "ko": "탁자",
        "zh": "桌子",
        "pos": "名词",
        "role": "receptive",
        "source": "国立国语院《韩国语基础词典》",
        "reviewOf": "l1-position-nouns",
        "firstDemo": 3,
        "firstRequired": "d1",
        "collocation": "탁자 앞",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-family-home-부모님",
        "ko": "부모님",
        "zh": "父母的尊称",
        "pos": "名词",
        "role": "receptive",
        "source": "韩国语基础词典 부모님。",
        "reviewOf": null,
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "부모님",
        "register": "해요체",
        "plannedRevisit": [
          197,
          199,
          204
        ],
        "observedRevisit": []
      }
    ]
  },

  // Unit 1.13: common irregulars, integrated shopping and phone practice
  // Lesson 188 · l1-irreg-b-basics
  {
    "lessonNo": 188,
    "lessonId": "l1-irreg-b-basics",
    "stage": "topik1-1",
    "unitId": "u1-13",
    "edition": 1,
    "title": "天气与感受：ㅂ 不规则",
    "focus": "已知目标词遇元音词尾变 우；-아/어 的两例变 와；辅音词尾前保留 ㅂ",
    "goal": "能从词典形推导六个词的现在、过去、条件与将来；用这个办法说天气、口味和感受。",
    "prerequisites": [
      "l1-haeyo-eoyo",
      "l1-past-verb-adj",
      "l1-cond-eumyeon"
    ],
    "register": [
      "해요체"
    ],
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "听到“热”，先别急着加礼貌词尾",
        "display": "오늘은 덥습니다.",
        "gloss": "今天很热。（正式场合）",
        "body": "词典里写 덥다。去掉词典形的 다，留下 덥，叫词干，格底下的 ㅂ 叫收音。这里的 -습니다 从辅音 ㅅ 开始，所以保留 ㅂ。如果改成从元音开头的日常礼貌词尾，就要先把 ㅂ 换成 우；下步用“躺下”慢慢推。",
        "diagram": [
          "parts",
          "词典形拆成词干与词尾",
          [
            "查词",
            "덥다",
            "去掉 다"
          ],
          [
            "词尾从辅音开始",
            "덥＋습니다 → 덥습니다",
            "此处留着 ㅂ"
          ],
          [
            "词尾从元音开始",
            "덥 → 더우",
            "先去 ㅂ 再加 우"
          ],
          [
            "接词尾",
            "우 + 어 → 워",
            "把这一步用到下图的礼貌形"
          ]
        ],
        "audio": {
          "text": "오늘은 덥습니다.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "morphology",
        "title": "用同一个中间形推四种结尾",
        "display": "잠깐 누워요.",
        "gloss": "躺一会儿。",
        "body": "看右边是什么：拿旧词“躺下”（눕다）练一遍：开头要接元音，就把 눕 换成 누우。条件直接接 면；将来把 ㄹ 放在 우 的底下，再空一格写 거예요。复述：先改词干，才接词尾。",
        "diagram": [
          "matrix",
          "以“躺下”走四条路",
          [
            "现在",
            "누우＋어요 → 누워요",
            "우＋어 合成 워"
          ],
          [
            "过去",
            "누우＋었어요 → 누웠어요",
            "在 워 底下放 ㅆ"
          ],
          [
            "条件",
            "누우＋면 → 누우면",
            "现在无收音，不再加 으"
          ],
          [
            "将来",
            "누우＋ㄹ → 누울",
            "再空一格接 거예요"
          ]
        ],
        "audio": {
          "text": "잠깐 누워요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "contrast",
        "title": "辅音开头时把 ㅂ 留下",
        "display": "어렵지만 재미있어요.",
        "gloss": "虽然难，但很有趣。",
        "body": "要接 -고、-지만、-습니다 时，先听出词尾从辅音开始，不改原来的 ㅂ。쉽다 是容易，맵다 是辣，무겁다 是重，춥다 是冷。说物体温度高用 뜨겁다，说环境热用 덥다；例子是水、天气。都先判词尾。",
        "diagram": [
          "matrix",
          "同词干，换词尾对比",
          [
            "难",
            "어렵지만 / 어려워요",
            "但/现在"
          ],
          [
            "容易",
            "쉽고 / 쉽습니다",
            "并且／正式"
          ],
          [
            "辣",
            "맵지만 / 맵습니다",
            "但／正式"
          ]
        ],
        "audio": {
          "text": "어렵지만 재미있어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "boundary",
        "title": "两条例外只在这一处拐弯",
        "display": "친구를 도와요.",
        "gloss": "帮朋友。",
        "body": "“帮助” 돕다、“美、秀丽” 곱다，接 -아 或含 -아 的过去结尾用 오，得到 와；接条件、将来等仍走 우。它们只要求认读；下课才比对遇元音也保留 ㅂ 的词。",
        "diagram": [
          "matrix",
          "돕다 和 곱다 要看是哪一种元音词尾",
          [
            "现在与过去",
            "도와요 / 도왔어요",
            "도오＋아／았"
          ],
          [
            "条件与预测",
            "도우면 / 도울 거예요",
            "先改成 도우"
          ],
          [
            "另一条例外",
            "고와요 / 고우면",
            "该义项指美、秀丽"
          ]
        ],
        "audio": {
          "text": "친구를 도와요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "为什么不是加完 으 再换 ㅂ？",
          "body": "第 178 课先按一般词干选条件词尾。这里先要识别为不规则：덥 → 더우。换完以后末格 우 无收音，所以直接接 면。再加一个 으 就有两个中介元音。第 168 课的将来式同理：把 ㄹ 放进无收音的 우，词尾块和 거예요 分开写。",
          "backStep": 2
        },
        {
          "title": "现在、过去不同，嘴形合并动作相同",
          "body": "第 123 课将 어 接在词干后。第 163 课的过去是 -었어요；两者都能把 우 与 어 合成 워。过去多一个 ㅆ，不是给已经说完的 -요 再加过去。图中以“躺下”演示过去和现在；合成后的整个音节还要核对收音。",
          "backStep": 2
        },
        {
          "title": "一声变化是不是因为连音？",
          "body": "不是。워 需要双元音 ㅝ，正字就写 워。磨耳朵时，把 우 与 어 慢慢连起来，然后一次读完 워；把最后收音也带进下一格，是另一条发音规则，不能拿来解释这里的活用。旧课的 ㅝ 拼读忘了，就看右边图的两个元音。",
          "backStep": 1
        },
        {
          "title": "场景和听者",
          "body": "跟店员确认是不是辣、跟同学谈昨天冷不冷，都可以用日常礼貌体；做正式报告时可以听见 -습니다。不要只从末尾有没有 ㅂ 猜对听者的态度。",
          "backStep": 3
        },
        {
          "title": "口头自查：先说，后回看",
          "body": "看到“现在很难”的中文，用本课的礼貌结尾先说；然后回看第 3 步检查。再重复一次，改说转折“虽然很难”，感受两次是否都保留 ㅂ。这个自查不存为口语或听辨分数。",
          "backStep": 3
        }
      ],
      "traps": [
        {
          "id": "b-vowel",
          "title": "先改词干再接词尾",
          "body": "活用不是在词典形去掉 다 后直接拼完所有词尾。先查本词属于哪类，再看环境。",
          "counterExample": "把条件写成 더우으면，或把将来写成 더우을，都是看到旧收音后多选了一个 으。",
          "backStep": 2
        },
        {
          "id": "b-consonant",
          "title": "辅音词尾不换干",
          "body": "确认词尾的第一个声音，-지만 的 ㅈ 是辅音。",
          "counterExample": "不能把 어려워요 里的 워 搬到 -지만 前。",
          "backStep": 3
        },
        {
          "id": "b-wa",
          "title": "와 不代表总换成 오",
          "body": "例外跟具体的词和词尾一起记。",
          "counterExample": "도와요 成立，条件却不能从 도와 加 면。",
          "backStep": 4
        }
      ]
    },
    "faq": [
      {
        "q": "是不是看到 ㅂ 都换 우？",
        "a": "不是。本课先圈出词典已标不规则的词；下一课比较“穿、窄”等反例。"
      },
      {
        "q": "中文里都说“很”，韩语也一定写一个“很”吗？",
        "a": "不必。在口味、温度和难易的回答里，直接说谓词就可表达当前感受。要加强程度时才另外加程度词。"
      },
      {
        "q": "돕다 的过去也读 와 吗？",
        "a": "接 -았어요，오 与 아 合成 와，过去标记 ㅆ 在下面。接条件词尾不是这个接法。"
      },
      {
        "q": "怎样区分“重”和“难”？",
        "a": "形容包的重量用 무겁다；说任务难做用 어렵다；不要用中文“很费劲”把两词合成一个。"
      }
    ],
    "l1Trap": "中文不靠形容词词尾区分过去、条件和预测，韩语每一栏都要先判词干，再接词尾；不是加“昨天”就够。",
    "compareJa": {
      "text": "日本語可以用时态词尾区分冷与以前冷；韩语还要区分这个词干是否先改写。不懂日语不影响步骤。",
      "examples": [
        [
          "ちょっと横になります。",
          "잠깐 누워요."
        ],
        [
          "今日は暑いです。",
          "오늘은 덥습니다."
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "b-four-forms",
        "skill": "grammar",
        "backStep": 2,
        "trapId": "b-vowel",
        "prompt": "想说“如果辣”。词干已经改成两格，末格是无收音的 우。只挑词尾，先不把它与词干拼起来。",
        "audio": null,
        "choices": [
          {
            "text": "-면",
            "correct": true,
            "why": "改写后末格无收音，直接接 면。",
            "backStep": 2
          },
          {
            "text": "-으면",
            "correct": false,
            "why": "你还按原来的有收音词干来选词尾。看末格已没有收音。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "-지만",
            "correct": false,
            "why": "你选的是“虽然”，不是“如果”。先区分条件与转折在做什么。回看第 2 步。",
            "backStep": 2
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "b-consonant",
        "skill": "grammar",
        "backStep": 3,
        "trapId": "b-consonant",
        "prompt": "说“虽然这道菜辣”，只选“虽然辣”的部分。",
        "audio": null,
        "choices": [
          {
            "text": "맵지만",
            "correct": true,
            "why": "-지만 从 ㅈ 开始，保留 맵。",
            "backStep": 3
          },
          {
            "text": "매우지만",
            "correct": false,
            "why": "你在辅音词尾前提前改变了 ㅂ。圈出 -지만 开头的 ㅈ。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "맵습니다",
            "correct": false,
            "why": "这句正式地说辣，没有“虽然”的接续。先选表示转折的词尾再接。回看第 3 步。",
            "backStep": 3
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "b-wa",
        "skill": "grammar",
        "backStep": 4,
        "trapId": "b-wa",
        "prompt": "“帮助”要改成“如果帮”，哪一项符合图里的词尾环境？",
        "audio": null,
        "choices": [
          {
            "text": "도우면",
            "correct": true,
            "why": "条件形改成 도우，再接 면。",
            "backStep": 4
          },
          {
            "text": "도와면",
            "correct": false,
            "why": "你把现在礼貌形的 와 带进了条件形。回到词干，不从 -아요 那一列推。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "돕으면",
            "correct": false,
            "why": "你没有给这个词改干。先判 돕다 属于哪类再接条件。回看第 4 步。",
            "backStep": 4
          }
        ]
      }
    ],
    "production": {
      "id": "p1",
      "targetId": "b-four-forms",
      "trapId": "b-vowel",
      "backStep": 2,
      "format": "label",
      "prompt": "词典形：무겁다（重）。四栏从左至右：现在、过去、条件（只写到“如果……”）、将来预测。依此顺序写，不加标点；栏间空一格，将来形内部照常留空。四栏不补主语。",
      "accepted": [
        "무거워요 무거웠어요 무거우면 무거울 거예요"
      ],
      "hint": "先判断跟在词干后面的是哪一类词尾。变到最后一栏时，把“会……”的独立词块留在后面。",
      "modelWhy": "这里形容包的重量；무거우 是四种形态共同的出发点。",
      "acceptableNotes": "四栏顺序固定，考词形不是组句；正式체或省略将来结尾不符合本题要求。",
      "rubric": [
        "把四种接续各推一次，而不是把礼貌现在式直接接到另外三种词尾上。",
        "将来预测的辅助词块前留一格。"
      ],
      "skill": "write",
      "inputMode": "ime",
      "tier": "transfer",
      "allowHintBeforeFirst": false,
      "missCue": "依次核对现在、过去、条件、将来四格是否写齐。预测项的两词之间要留一格。"
    },
    "revisit": [
      {
        "id": "d1",
        "targetId": "b-four-forms",
        "trapId": "b-vowel",
        "backStep": 2,
        "format": "label",
        "prompt": "词典形：춥다（冷）。四栏从左至右：现在、过去、条件（只写到“如果……”）、将来预测。依此顺序写，不加标点；栏间空一格，将来形内部照常留空。四栏不补主语。",
        "accepted": [
          "추워요 추웠어요 추우면 추울 거예요"
        ],
        "hint": "先判断跟在词干后面的是哪一类词尾。变到最后一栏时，把“会……”的独立词块留在后面。",
        "modelWhy": "四栏从同一 추우 出发。回看第 2 步另一词的推导，注意将来栏的独立词块。",
        "acceptableNotes": "四栏顺序固定，考词形不是组句；正式체或省略将来结尾不符合本题要求。",
        "rubric": [
          "把四种接续各推一次，而不是把礼貌现在式直接接到另外三种词尾上。",
          "将来预测的辅助词块前留一格。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "id": "d4",
        "targetId": "b-four-forms",
        "trapId": "b-vowel",
        "backStep": 3,
        "format": "label",
        "prompt": "词典形：뜨겁다（烫；说水等物体温度高）。四栏从左至右：现在、过去、条件（只写到“如果……”）、将来预测。依此顺序写，不加标点；栏间空一格，将来形内部照常留空。四栏不补主语。",
        "accepted": [
          "뜨거워요 뜨거웠어요 뜨거우면 뜨거울 거예요"
        ],
        "hint": "先判断跟在词干后面的是哪一类词尾。变到最后一栏时，把“会……”的独立词块留在后面。",
        "modelWhy": "뜨겁先换干为 뜨거우，再接四种词尾。对“水烫”不使用描述环境气温的词。",
        "acceptableNotes": "四栏顺序固定，考词形不是组句；正式체或省略将来结尾不符合本题要求。",
        "rubric": [
          "把四种接续各推一次，而不是把礼貌现在式直接接到另外三种词尾上。",
          "将来预测的辅助词块前留一格。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "id": "d11",
        "targetId": "b-four-forms",
        "trapId": "b-vowel",
        "backStep": 3,
        "format": "label",
        "prompt": "词典形：맵다（辣）。四栏从左至右：现在、过去、条件（只写到“如果……”）、将来预测。依此顺序写，不加标点；栏间空一格，将来形内部照常留空。四栏不补主语。",
        "accepted": [
          "매워요 매웠어요 매우면 매울 거예요"
        ],
        "hint": "先判断跟在词干后面的是哪一类词尾。变到最后一栏时，把“会……”的独立词块留在后面。",
        "modelWhy": "料理辣，说现在和过去用 워；不是把条件词尾接在 워 后。",
        "acceptableNotes": "四栏顺序固定，考词形不是组句；正式체或省略将来结尾不符合本题要求。",
        "rubric": [
          "把四种接续各推一次，而不是把礼貌现在式直接接到另外三种词尾上。",
          "将来预测的辅助词块前留一格。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      }
    ],
    "repairVariants": [
      {
        "id": "v1",
        "targetId": "b-four-forms",
        "trapId": "b-vowel",
        "backStep": 2,
        "format": "label",
        "prompt": "词典形：쉽다（容易）。四栏从左至右：现在、过去、条件（只写到“如果……”）、将来预测。依此顺序写，不加标点；栏间空一格，将来形内部照常留空。四栏不补主语。",
        "accepted": [
          "쉬워요 쉬웠어요 쉬우면 쉬울 거예요"
        ],
        "hint": "先判断跟在词干后面的是哪一类词尾。变到最后一栏时，把“会……”的独立词块留在后面。",
        "modelWhy": "쉽先换为 쉬우，再选择四种结尾。",
        "acceptableNotes": "四栏顺序固定，考词形不是组句；正式체或省略将来结尾不符合本题要求。",
        "rubric": [
          "把四种接续各推一次，而不是把礼貌现在式直接接到另外三种词尾上。",
          "将来预测的辅助词块前留一格。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "id": "v2",
        "targetId": "b-four-forms",
        "trapId": "b-vowel",
        "backStep": 2,
        "format": "label",
        "prompt": "词典形：덥다（热）。四栏从左至右：现在、过去、条件（只写到“如果……”）、将来预测。依此顺序写，不加标点；栏间空一格，将来形内部照常留空。四栏不补主语。",
        "accepted": [
          "더워요 더웠어요 더우면 더울 거예요"
        ],
        "hint": "先判断跟在词干后面的是哪一类词尾。变到最后一栏时，把“会……”的独立词块留在后面。",
        "modelWhy": "덥先换成 더우；过去在合出来的 워 上加 ㅆ，条件不再加 으，将来加 ㄹ。",
        "acceptableNotes": "四栏顺序固定，考词形不是组句；正式체或省略将来结尾不符合本题要求。",
        "rubric": [
          "把四种接续各推一次，而不是把礼貌现在式直接接到另外三种词尾上。",
          "将来预测的辅助词块前留一格。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "原创 TOPIK I 阅读语境：时间与条件的词尾线索",
        "站内书写巩固，不是 TOPIK I 写作题"
      ]
    },
    "vocabNew": [
      {
        "ko": "덥다",
        "zh": "热；指环境使人感觉热，不是物体烫",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "춥다",
        "zh": "冷；人因环境觉得冷",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "어렵다",
        "zh": "难；不容易；已学词，本课作为演示对照",
        "pos": "形容词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-neg-frequency"
      },
      {
        "ko": "뜨겁다",
        "zh": "烫；此处指物体温度高",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "맵다",
        "zh": "辣；说食物味道",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "쉽다",
        "zh": "容易；说事情容易做到",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "무겁다",
        "zh": "重；说重量",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "돕다",
        "zh": "帮助；见 도와요 和 도우면 两路即可",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "곱다",
        "zh": "美、秀丽；这里只教这一义项",
        "pos": "形容词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "눕다",
        "zh": "躺下；这里是四格示范，不作独立必答词",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-e-vs-eseo-faq"
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-irreg-b-basics-덥다",
        "ko": "덥다",
        "zh": "热；指环境使人感觉热，不是物体烫",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 1,
        "firstRequired": "v2",
        "collocation": "날씨가 덥다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-four-forms",
        "reviewOf": null,
        "plannedRevisit": [
          192,
          193
        ],
        "observedRevisit": [],
        "needsExposure": true
      },
      {
        "id": "l1-irreg-b-basics-춥다",
        "ko": "춥다",
        "zh": "冷；人因环境觉得冷",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "d1",
        "collocation": "날씨가 춥다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-four-forms",
        "reviewOf": null,
        "plannedRevisit": [
          192,
          193
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-basics-어렵다",
        "ko": "어렵다",
        "zh": "难；不容易；已学词，本课作为演示对照",
        "pos": "形容词",
        "role": "receptive",
        "firstDemo": 3,
        "firstRequired": null,
        "collocation": "어렵지만",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": null,
        "reviewOf": "l1-neg-frequency",
        "plannedRevisit": [
          192
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-basics-뜨겁다",
        "ko": "뜨겁다",
        "zh": "烫；此处指物体温度高",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "d4",
        "collocation": "물이 뜨겁다",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》 词条 66027",
        "targetId": "b-four-forms",
        "reviewOf": null,
        "plannedRevisit": [
          193
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-basics-맵다",
        "ko": "맵다",
        "zh": "辣；说食物味道",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "d11",
        "collocation": "음식이 맵다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-four-forms",
        "reviewOf": null,
        "plannedRevisit": [
          193
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-basics-쉽다",
        "ko": "쉽다",
        "zh": "容易；说事情容易做到",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "v1",
        "collocation": "쉬워요",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-four-forms",
        "reviewOf": null,
        "plannedRevisit": [
          192
        ],
        "observedRevisit": [],
        "needsExposure": true
      },
      {
        "id": "l1-irreg-b-basics-무겁다",
        "ko": "무겁다",
        "zh": "重；说重量",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "p1",
        "collocation": "가방이 무겁다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-four-forms",
        "reviewOf": null,
        "plannedRevisit": [
          192
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-basics-돕다",
        "ko": "돕다",
        "zh": "帮助；见 도와요 和 도우면 两路即可",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "친구를 돕다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": null,
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-basics-곱다",
        "ko": "곱다",
        "zh": "美、秀丽；这里只教这一义项",
        "pos": "形容词",
        "role": "receptive",
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "고와요",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": null,
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-basics-눕다",
        "ko": "눕다",
        "zh": "躺下；这里是四格示范，不作独立必答词",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "누워요",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": null,
        "reviewOf": "l1-e-vs-eseo-faq",
        "plannedRevisit": [],
        "observedRevisit": []
      }
    ]
  },
  // Lesson 189 · l1-irreg-b-counter
  {
    "lessonNo": 189,
    "lessonId": "l1-irreg-b-counter",
    "stage": "topik1-1",
    "unitId": "u1-13",
    "edition": 1,
    "title": "同是 ㅂ：有的词不变",
    "focus": "按词条比较规则与不规则 ㅂ，练穿、抓、窄、嚼、抽、折；不靠词性猜",
    "goal": "走进试衣前，能判断哪些词保留 ㅂ；在八个口语小场景读写正确形式。",
    "prerequisites": [
      "l1-irreg-b-basics"
    ],
    "register": [
      "해요체"
    ],
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "“穿衣服”和“天气热”不是一回事",
        "display": "이 옷을 입고 있어요.",
        "gloss": "我正穿着这件衣服。",
        "body": "입다 是穿衣服。你已见过它接 -고。现在去掉 다，留着含收音的第一格：词典说它是规则词，接元音也留着 ㅂ。口中会连成 [이버요]；动笔还是写 입어요。对比天气热的 덥다，在元音词尾之前，末格的 ㅂ 会先换成 우。",
        "diagram": [
          "matrix",
          "先判词条再拼词尾",
          [
            "穿",
            "입다 → 입어요",
            "保留收音"
          ],
          [
            "热",
            "덥 → 더우",
            "先改写词干，再决定结尾"
          ]
        ],
        "audio": {
          "text": "이 옷을 입고 있어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "contrast",
        "title": "抓或握、窄、嚼",
        "display": "이 방은 좁아요.",
        "gloss": "这个房间很窄。",
        "body": "좁다 说横向空间小，不等于泛指“小”的 작다。잡다 是抓或握；씹다 是用牙齿嚼。三个词的元音接续都留 ㅂ。图里读音和正字分开写。",
        "diagram": [
          "matrix",
          "三个不能换成 우 的词",
          [
            "握住手",
            "손을 잡아요",
            "손 手"
          ],
          [
            "很窄",
            "좁아요",
            "读 [조바요]"
          ],
          [
            "嚼口香糖",
            "껌을 씹어요",
            "껌 口香糖"
          ]
        ],
        "audio": {
          "text": "이 방은 좁아요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "morphology",
        "title": "抽号码、折纸都保留 ㅂ",
        "display": "종이를 접고 있어요.",
        "gloss": "正在折纸。",
        "body": "뽑다 可指抽取，例如从纸条里抽号码；也可指把东西拔出来。접다 在这里是折纸。它们接过去词尾也一样留 ㅂ。",
        "diagram": [
          "matrix",
          "两个动作 → 各自的过去式",
          [
            "抽到纸条上的号码",
            "번호 / 뽑았어요",
            "不去 ㅂ"
          ],
          [
            "折",
            "접＋었어요 → 접었어요",
            "不去 ㅂ"
          ]
        ],
        "audio": {
          "text": "종이를 접고 있어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "boundary",
        "title": "词性不是捷径",
        "display": "기숙사가 좁았어요.",
        "gloss": "宿舍以前很窄。",
        "body": "“窄”是形容词，仍保留 ㅂ；“帮”是动词，却会改。遇生词先看可靠词条示例；站内题只用已经讲过的词。单看变形后写出来的收音，不能倒推原词干。",
        "diagram": [
          "flow",
          "自查三个问题",
          [
            "先",
            "读词头和语义",
            "别只看末格"
          ],
          [
            "然后",
            "查本词是否换干",
            "规则留 ㅂ"
          ],
          [
            "最后",
            "接指定词尾",
            "读音与拼写分开"
          ]
        ],
        "audio": {
          "text": "기숙사가 좁았어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "听着像移走了，为什么字还在？",
          "body": "词干后接的元音字母以 ㅇ 起头，前面 ㅂ 的读音会接过去。连音描述怎么读，不把 입어요 改写成 이버요。将两格分别指给自己看：不要把 입다 的第一格改掉。",
          "backStep": 1
        },
        {
          "title": "已学动词怎么迁移？",
          "body": "说空间“窄”用 좁다；对店员说“偏小”，用 작다 指合身大小。本课先说空间横向窄，下课再用大、小讨论衣服尺码。",
          "backStep": 2
        },
        {
          "title": "用中文想像动作之后，立刻换成韩语",
          "body": "拿手示意握住，再示意折纸，先分别说出动词词头，查图核对。供应店员笔记时可用礼貌体，题目跟入门主线一样用 해요체。",
          "backStep": 3
        }
      ],
      "traps": [
        {
          "id": "b-regular",
          "title": "不是所有 ㅂ 都删除",
          "body": "入词典的每个词有自己的接续，先记高频规则反例。",
          "counterExample": "입으면 保留 ㅂ；이우면 不是它的条件。",
          "backStep": 1
        },
        {
          "id": "b-pronunciation",
          "title": "耳朵听见的辅音挪位，不等于字要挪",
          "body": "把形态变化和连音分两步检查。",
          "counterExample": "좁아요 的台阶是 좁＋아요，不是写 조바요。",
          "backStep": 2
        },
        {
          "id": "b-misclass",
          "title": "动作或性质都不是分类尺",
          "body": "能不能变换要看该动词或形容词的规范形态。",
          "counterExample": "좁다 是形容词仍是规则，돕다 是动词却不规则。",
          "backStep": 4
        }
      ]
    },
    "faq": [
      {
        "q": "为什么“窄”不能写 조워요？",
        "a": "좁다 不是 ㅂ 不规则。闭合的 ㅂ 留在 좁，接 -아요。读起来可能像放下一格，写时不动。"
      },
      {
        "q": "뽑다 是不是只能说抽奖？",
        "a": "不是。本课用抽纸条上的号码；它也可说拔东西。先根据动作找对词，不把抽烟等所有中文“抽”都译成这个词。"
      },
      {
        "q": "먹다 和 씹다 一样吗？",
        "a": "不一样。前者说吃，后者只说牙齿嚼这一动作，比如口香糖并不会吞下去。"
      },
      {
        "q": "去买衣服说“宽松”可直接用 좁다 吗？",
        "a": "比如试衣间窄（좁아요）不表示这件衣服小。说衣服整体尺寸偏小，初学先用 작다；不要把“空间窄”和“衣服小”的词相互替换。"
      }
    ],
    "l1Trap": "不能只凭中文的“穿／抓”等词性能否区分规则，也不能照 [이버요] 抄写为 이버요。",
    "compareJa": {
      "text": "日语也不是只看动作意义就能判断所有活用；韩语这里查该词的词干末尾是否写作 ㅂ。",
      "examples": [
        [
          "この部屋は狭いです。",
          "이 방은 좁아요."
        ],
        [
          "この服を着ています。",
          "이 옷을 입고 있어요."
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "b-keeps",
        "skill": "grammar",
        "backStep": 1,
        "trapId": "b-regular",
        "prompt": "“如果穿”，只要穿衣的词干加条件尾，不加其他内容。",
        "audio": null,
        "choices": [
          {
            "text": "입으면",
            "correct": true,
            "why": "词干保留 ㅂ，普通收音接 -으면。",
            "backStep": 1
          },
          {
            "text": "이우면",
            "correct": false,
            "why": "你把穿衣动词当成了遇元音要换干的词。先看词干的 ㅂ 是否是规则。回看第 1 步。",
            "backStep": 1
          },
          {
            "text": "입면",
            "correct": false,
            "why": "你保留了 ㅂ，却错选了条件词尾。看到普通收音后要选带 으 的一型。回看第 1 步。",
            "backStep": 1
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "b-pronunciation",
        "skill": "grammar",
        "backStep": 2,
        "trapId": "b-pronunciation",
        "prompt": "听见形容“窄”的读法 [조바요]，正字选哪项？",
        "audio": null,
        "choices": [
          {
            "text": "좁아요",
            "correct": true,
            "why": "좁다 保留 ㅂ，接 -아요，读时连音。",
            "backStep": 2
          },
          {
            "text": "조바요",
            "correct": false,
            "why": "你直接把读音抄进了正字。回到词头找到 좁 的末收音。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "조워요",
            "correct": false,
            "why": "你套用了另一类 ㅂ 不规则词。先查本词是窄，留收音。回看第 2 步。",
            "backStep": 2
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "b-misclass",
        "skill": "grammar",
        "backStep": 4,
        "trapId": "b-misclass",
        "prompt": "准备说“窄”和“帮”的日常现在形，哪组搭配对？",
        "audio": null,
        "choices": [
          {
            "text": "좁아요 / 도와요",
            "correct": true,
            "why": "“窄”保留 ㅂ，“帮”接 -아 时用 와。",
            "backStep": 4
          },
          {
            "text": "조워요 / 돕아요",
            "correct": false,
            "why": "你两边都用词性猜结果。分别从词条判断窄和帮。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "좁아요 / 도워요",
            "correct": false,
            "why": "你把帮和一般变 우 的词套在一起。查“帮助”在 -아 前的特别接续。回看第 4 步。",
            "backStep": 4
          }
        ]
      }
    ],
    "production": {
      "id": "p1",
      "targetId": "b-keeps",
      "trapId": "b-regular",
      "backStep": 1,
      "format": "pair",
      "prompt": "按此顺序写两句：（1）这件衣服，冬天穿。词块顺序为冬天＋地点/时间助词，这件衣服＋宾格，穿（现在）。（2）昨天房间很窄。顺序为昨天＋房间主格＋窄（过去）。",
      "accepted": [
        "겨울에 이 옷을 입어요. 어제 방이 좁았어요."
      ],
      "hint": "两个动词或形容词都从词头去掉 다。",
      "modelWhy": "衣服用 입다；房间的宽度用 좁。两句都应保留收音。",
      "acceptableNotes": "按题面指定动作和词项写完整日常礼貌句；词块间空一格，句末半角句号。",
      "rubric": [
        "保留题目指定称谓、物品、时间与场所。",
        "检查该词条是否保留 ㅂ，再检查词尾和助词。"
      ],
      "skill": "write",
      "inputMode": "ime",
      "tier": "transfer",
      "allowHintBeforeFirst": false
    },
    "revisit": [
      {
        "id": "d1",
        "targetId": "b-keeps",
        "trapId": "b-regular",
        "backStep": 2,
        "format": "sentence",
        "prompt": "陪小孩过街：请他现在握住手。只写“现在＋手（宾格）＋握”三块；标准日常礼貌现在式，不加请求词尾。",
        "accepted": [
          "지금 손을 잡아요."
        ],
        "hint": "握在手上的动作是规则词。",
        "modelWhy": "잡 的末格有 ㅂ，前面的 ㅏ 决定接 -아요。",
        "acceptableNotes": "按题面指定动作和词项写完整日常礼貌句；词块间空一格，句末半角句号。",
        "rubric": [
          "保留题目指定称谓、物品、时间与场所。",
          "检查该词条是否保留 ㅂ，再检查词尾和助词。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "id": "d4",
        "targetId": "b-keeps",
        "trapId": "b-regular",
        "backStep": 2,
        "format": "sentence",
        "prompt": "告诉同伴：昨天嚼了口香糖。顺序是昨天＋口香糖宾格＋嚼。口语礼貌过去式。",
        "accepted": [
          "어제 껌을 씹었어요."
        ],
        "hint": "词尾用过去形式。",
        "modelWhy": "씹的 ㅂ 保留，词干元音为 ㅣ，用 -었어요。",
        "acceptableNotes": "按题面指定动作和词项写完整日常礼貌句；词块间空一格，句末半角句号。",
        "rubric": [
          "保留题目指定称谓、物品、时间与场所。",
          "检查该词条是否保留 ㅂ，再检查词尾和助词。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "id": "d11",
        "targetId": "b-keeps",
        "trapId": "b-regular",
        "backStep": 3,
        "format": "sentence",
        "prompt": "抽签后报告：我抽了号码。只用主格缩约的“我”＋号码宾格＋抽，礼貌过去式。 号码这一词在这里给出：번호。",
        "accepted": [
          "제가 번호를 뽑았어요."
        ],
        "hint": "抽纸条号码是第 3 步的动作。",
        "modelWhy": "뽑不丢 ㅂ，ㅗ 对应 -았어요；번호 接 를。",
        "acceptableNotes": "按题面指定动作和词项写完整日常礼貌句；词块间空一格，句末半角句号。",
        "rubric": [
          "保留题目指定称谓、物品、时间与场所。",
          "检查该词条是否保留 ㅂ，再检查词尾和助词。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      }
    ],
    "repairVariants": [
      {
        "id": "v1",
        "targetId": "b-keeps",
        "trapId": "b-regular",
        "backStep": 3,
        "format": "sentence",
        "prompt": "要按要求做一个纸标记。告诉搭档“现在折纸”。按顺序写现在＋纸（宾格）＋折（礼貌现在）。 纸这一词在这里给出：종이。",
        "accepted": [
          "지금 종이를 접어요."
        ],
        "hint": "先找折纸的词头。接词尾时还要保留收音。",
        "modelWhy": "接 -어요 时保留 접 的 ㅂ；종이 无收音。",
        "acceptableNotes": "按题面指定动作和词项写完整日常礼貌句；词块间空一格，句末半角句号。",
        "rubric": [
          "保留题目指定称谓、物品、时间与场所。",
          "检查该词条是否保留 ㅂ，再检查词尾和助词。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "context"
      },
      {
        "id": "v2",
        "targetId": "b-keeps",
        "trapId": "b-regular",
        "backStep": 4,
        "format": "pair",
        "prompt": "给同伴两句宿舍体验：我们的（우리）房间（主格）窄；打扫（名词 청소，主格）很难。按照这两个情境次序写礼貌现在式。两条都判断该不该换 ㅂ。",
        "accepted": [
          "우리 방이 좁아요. 청소가 어려워요."
        ],
        "hint": "“窄”与“难”虽都为性质，接续类别不同。",
        "modelWhy": "第一句的“窄”保留 ㅂ；第二句的“难”要先把词干换成无收音形式。",
        "acceptableNotes": "按题面指定动作和词项写完整日常礼貌句；词块间空一格，句末半角句号。",
        "rubric": [
          "保留题目指定称谓、物品、时间与场所。",
          "检查该词条是否保留 ㅂ，再检查词尾和助词。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "context"
      },
      {
        "id": "v3",
        "targetId": "b-consonant-contrast",
        "trapId": "b-regular",
        "backStep": 4,
        "format": "sentence",
        "prompt": "向同伴描述：“包虽然重，但好看。”用包＋主格助词；重（무겁다）后接已学的转折尾，再说好看（예쁘다）的日常礼貌式。",
        "accepted": [
          "가방이 무겁지만 예뻐요."
        ],
        "hint": "第 175 课的转折尾从辅音开始；先判断重的词干要不要变。",
        "modelWhy": "接辅音开头的转折尾时，重的词干保留 ㅂ。后一句用好看的礼貌现在式。",
        "acceptableNotes": "按题面指定动作和词项写完整日常礼貌句；词块间空一格，句末半角句号。",
        "rubric": [
          "保留“包重”和“好看”两个相反评价。",
          "核对辅音前的 ㅂ、空格与半角句号。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "use": "independent-challenge",
        "changeType": "lexical"
      }
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "原创 TOPIK I 阅读：按语义与词尾选形",
        "站内写作：听写正字不照搬读音"
      ]
    },
    "vocabNew": [
      {
        "ko": "입다",
        "zh": "穿衣服；不指鞋帽",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-progressive-go-itta"
      },
      {
        "ko": "좁다",
        "zh": "窄；空间宽度小",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "잡다",
        "zh": "抓、握、牵",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "씹다",
        "zh": "嚼",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "뽑다",
        "zh": "抽取；本课用抽签抽号码",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "접다",
        "zh": "折；本课只说折纸",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "손",
        "zh": "手",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "껌",
        "zh": "口香糖",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "번호",
        "zh": "号码；抽签纸条上标的号码（已给定韩语）",
        "pos": "名词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "종이",
        "zh": "纸；折纸用的纸已在题面给出",
        "pos": "名词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-irreg-b-counter-입다",
        "ko": "입다",
        "zh": "穿衣服；不指鞋帽",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 1,
        "firstRequired": "p1",
        "collocation": "이 옷을 입다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-keeps",
        "reviewOf": "l1-progressive-go-itta",
        "plannedRevisit": [
          190,
          193
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-counter-좁다",
        "ko": "좁다",
        "zh": "窄；空间宽度小",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "p1",
        "collocation": "방이 좁다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-keeps",
        "reviewOf": null,
        "plannedRevisit": [
          190,
          192
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-counter-잡다",
        "ko": "잡다",
        "zh": "抓、握、牵",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "d1",
        "collocation": "손을 잡다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-keeps",
        "reviewOf": null,
        "plannedRevisit": [
          192
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-counter-씹다",
        "ko": "씹다",
        "zh": "嚼",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "d4",
        "collocation": "껌을 씹다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-keeps",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-counter-뽑다",
        "ko": "뽑다",
        "zh": "抽取；本课用抽签抽号码",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "d11",
        "collocation": "번호를 뽑다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-keeps",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-counter-접다",
        "ko": "접다",
        "zh": "折；本课只说折纸",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "v1",
        "collocation": "종이를 접다",
        "register": "해요체",
        "source": "国立国语院《韩文正字法》第18项第6款（korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0001）",
        "targetId": "b-keeps",
        "reviewOf": null,
        "plannedRevisit": [
          192
        ],
        "observedRevisit": [],
        "needsExposure": true
      },
      {
        "id": "l1-irreg-b-counter-손",
        "ko": "손",
        "zh": "手",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "d1",
        "collocation": "손을 잡다",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": "b-keeps",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-counter-껌",
        "ko": "껌",
        "zh": "口香糖",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "d4",
        "collocation": "껌을 씹다",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": "b-keeps",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-counter-번호",
        "ko": "번호",
        "zh": "号码；抽签纸条上标的号码（已给定韩语）",
        "pos": "名词",
        "role": "receptive",
        "firstDemo": 3,
        "firstRequired": null,
        "collocation": "번호를 뽑다",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": null,
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-b-counter-종이",
        "ko": "종이",
        "zh": "纸；折纸用的纸已在题面给出",
        "pos": "名词",
        "role": "receptive",
        "firstDemo": 3,
        "firstRequired": null,
        "collocation": "종이를 접다",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": null,
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      }
    ]
  },
  // Lesson 190 · l1-scene-shopping
  {
    "lessonNo": 190,
    "lessonId": "l1-scene-shopping",
    "stage": "topik1-1",
    "unitId": "u1-13",
    "edition": 1,
    "title": "在服装店：问尺码、试穿，再问价",
    "focus": "服装颜色和尺码、万位韩元、试穿整块、条件换码与场合适切的议价",
    "goal": "先确认店员讲的是哪件、哪个尺码和多少钱，再用一句话询价、换码或表示购买。",
    "prerequisites": [
      "l1-sino-large-money",
      "l1-particle-boda",
      "l1-cond-eumyeon",
      "l1-irreg-b-counter"
    ],
    "register": [
      "해요체"
    ],
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "先指商品，再问尺码或试穿",
        "display": "입어 봐도 돼요?",
        "gloss": "可以试穿一下吗？",
        "body": "指着衣服问这整句。입어 提醒你在说“穿”，最后是“可不可以”。整句先会用，不拆新语法。试穿问许可，不是请对方穿。文中空格采用基本写法。",
        "diagram": [
          "flow",
          "顾客在镜前，和店员说哪一块",
          [
            "先指",
            "你要试的衣服",
            "避免店员猜错件"
          ],
          [
            "开口",
            "礼貌询问试穿",
            "不要只下命令"
          ],
          [
            "等答复",
            "听到 네 才行动",
            "按门店安排试穿"
          ]
        ],
        "audio": {
          "text": "입어 봐도 돼요?",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "decompose",
        "title": "颜色和尺码是两张不同标签",
        "display": "이 바지가 크면 다른 사이즈도 있어요?",
        "gloss": "这条裤子如果偏大，还有别的尺码吗？",
        "body": "바지 是裤子，치마 是裙子。先说 빨간색（红色）或 파란색（蓝色），再说商品名。这里 크면 是“如果大”，크 无收音直接接 면；若偏小，用 작으면。다른 사이즈 是“别的尺码”。",
        "diagram": [
          "parts",
          "先看两张标签，再提条件",
          [
            "颜色",
            "빨간색 / 파란색",
            "红 / 蓝"
          ],
          [
            "尺码",
            "큰 사이즈 / 작은 사이즈",
            "大码 / 小码，只先认整块"
          ],
          [
            "转成提问",
            "크면 / 작으면",
            "选合适的条件和商品"
          ]
        ],
        "audio": {
          "text": "이 바지가 크면 다른 사이즈도 있어요?",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "decompose",
        "title": "万位价格：先攒到万，再加零头",
        "display": "이 빨간색 모자는 이만 사천 원이에요.",
        "gloss": "这顶红帽 24,000 韩元。",
        "body": "얼마예요? 是问多少钱。이만 사천 是 2×10,000＋4×1,000。数字读完再听 원。两个数字都没记住，先请店员重复，不凭其中一个音猜总数；비싸요 则是“贵”，不表示任何固定金额。",
        "diagram": [
          "parts",
          "听到 万 / 千 / 圆的先后",
          [
            "이만",
            "2 × 10,000",
            "万这一块"
          ],
          [
            "사천",
            "4 × 1,000",
            "剩下的千这一块"
          ],
          [
            "원",
            "单位：韩元",
            "写金额后留一格再写单位"
          ]
        ],
        "audio": {
          "text": "이 빨간색 모자는 이만 사천 원이에요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "register_switch",
        "title": "市场先问能不能便宜，标价店别先砍价",
        "display": "좀 깎아 주세요.",
        "gloss": "能便宜一点吗？",
        "body": "좀 把请求放软；这里 깎다 是减一点价，깎아 주세요 是礼貌请求。传统市场并不是所有摊位都可议价；听见不同意就接受或不买。百货商店和便利店一般按标价，优惠直接问店员。",
        "diagram": [
          "register",
          "同一句不放在每个地方说",
          [
            "摊主愿谈",
            "先问价，低声问能否少一点",
            "对方拒绝就不继续压价"
          ],
          [
            "标价商店",
            "问金额或有无优惠",
            "不把议价当作规矩"
          ]
        ],
        "audio": {
          "text": "좀 깎아 주세요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "试穿和买下是两件事",
          "body": "第 1 步是试穿许可，后续想买才说买。这里的 봐 属于“试着做”的整块，不是第 160 课比较基准 보다；问许可的后半块暂时只认用，不独立换新动词。第 123 课已有 돼요 写法，所以绝不把末尾写成 되요。",
          "backStep": 1
        },
        {
          "title": "纸牌上不一定印大或小",
          "body": "큰 사이즈 / 작은 사이즈 只是大码与小码的固定标签，门店也可能写 S/M/L 或数字。标签顺序不是跨品牌通用的身体尺寸。想说“另一码”用 다른 사이즈；此处 다른 也整个学，不推出所有形容词修饰结构。",
          "backStep": 2
        },
        {
          "title": "听价格时留出两格",
          "body": "先在心里放“万位 / 余数”，听见 원 才把它们合为同一个价格。如果店员说前一条再纠正，先区分哪个是原价、哪个是现在价；不把两个局部数字拼成一个。可以说 다시 말해 주세요.（请再说一次。），本课作为整块提示，不考它的拆解。",
          "backStep": 3
        },
        {
          "title": "分写与听辨不能互相替代",
          "body": "把口语的 입어 봐도 돼요?、깎아 주세요 分开写最易看出词。作助动词时规范也可允许接写，如 깎아주세요；先示范基本分写，不当作唯一合法形式。会按完书面题不代表分辨出店员说几万韩元。",
          "backStep": 4
        }
      ],
      "traps": [
        {
          "id": "shop-color-size",
          "title": "不是两个颜色就有两个尺码",
          "body": "先看商品和颜色，再另问大小。",
          "counterExample": "想换尺码不要把蓝色换成红色。",
          "backStep": 2
        },
        {
          "id": "shop-money",
          "title": "“万”和“千”不是挨着拼数字",
          "body": "听到 만 先乘一万，听见 천 则是额外的若干千。",
          "counterExample": "이만 사천 不是 2,400，也不是 42,000。",
          "backStep": 3
        },
        {
          "id": "shop-channel",
          "title": "同一礼貌语气不等于到处都适用",
          "body": "先确认场合是否能议价。",
          "counterExample": "便利店标价，不直接用市场的议价请求压价。",
          "backStep": 4
        }
      ]
    },
    "faq": [
      {
        "q": "试穿就是请店员帮我穿吗？",
        "a": "不是。你自己试穿，句子问的是许可。这里学固定请求，不需要分析新的语法。"
      },
      {
        "q": "可以说 사이즈 大和小之外的号码吗？",
        "a": "可以。不同门店用字母或数字标尺码；跟店员比较两个选项时先读店家的标签，不自行换算。"
      },
      {
        "q": "穿上去“小”和“窄”一样吗？",
        "a": "买衣服时先用 작다 问是否尺码偏小。좁다 更直白说某个空间横向窄，本课不是所有带“小”的地方都替成 좁다。"
      },
      {
        "q": "合成示范听懂了，就能算真人盲听过关吗？",
        "a": "不能。真实语速、口音、店内噪声与合成练习是不同条件。正式证据须来源清楚且单独完成。"
      }
    ],
    "l1Trap": "华语能只指一样东西说“换一个”，店员可能理解为换颜色。先保留商品与颜色，明确改的是尺码。",
    "compareJa": {
      "text": "試着、サイズ、値段是三个请求；韩语也要区分。日文可关闭，词序和金额已用中文解释。",
      "examples": [
        [
          "試着してもいいですか。",
          "입어 봐도 돼요?"
        ],
        [
          "サイズはほかにありますか。",
          "다른 사이즈도 있어요?"
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "shop-size-condition",
        "skill": "read",
        "backStep": 2,
        "trapId": "shop-color-size",
        "prompt": "买蓝色款，偏小；店员先问你想改变哪一项。哪句话问的是“另一码”？",
        "audio": null,
        "choices": [
          {
            "text": "다른 사이즈도 있어요?",
            "correct": true,
            "why": "先明确换的是尺码，而不是改颜色。",
            "backStep": 2
          },
          {
            "text": "빨간색도 있어요?",
            "correct": false,
            "why": "你说的是另一种颜色，不是另一个尺码。先保留蓝色再圈尺码标签。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "얼마예요?",
            "correct": false,
            "why": "你问了价格，而不是尺寸。确认问题是在找另一码。回看第 2 步。",
            "backStep": 2
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "shop-price",
        "skill": "read",
        "backStep": 3,
        "trapId": "shop-money",
        "prompt": "小票上的价格写 삼만 오천 원。数值是哪一个？",
        "audio": null,
        "choices": [
          {
            "text": "35,000 韩元",
            "correct": true,
            "why": "三万加五千，合三万五千。",
            "backStep": 3
          },
          {
            "text": "3,500 韩元",
            "correct": false,
            "why": "你小看了万位的单位。先算三乘一万，再加五千。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "30,500 韩元",
            "correct": false,
            "why": "你把五千听成了五百。先对照纸牌上的 천。回看第 3 步。",
            "backStep": 3
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "shop-market",
        "skill": "register",
        "backStep": 4,
        "trapId": "shop-channel",
        "prompt": "便利店只有标价，没有议价标识。你还不知道这件多少钱。先怎么说？",
        "audio": null,
        "choices": [
          {
            "text": "얼마예요?",
            "correct": true,
            "why": "先礼貌确认标价，不默认可以议价。",
            "backStep": 4
          },
          {
            "text": "좀 깎아 주세요.",
            "correct": false,
            "why": "你直接采用了市场议价的请求。先看店铺是否有标价与议价说明。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "입어 봐도 돼요?",
            "correct": false,
            "why": "你问试穿，没问价格。先确定自己缺的是金额。回看第 4 步。",
            "backStep": 4
          }
        ]
      }
    ],
    "production": {
      "id": "p1",
      "targetId": "shop-size-condition",
      "trapId": "shop-color-size",
      "backStep": 2,
      "format": "sentence",
      "prompt": "面向店员问：这条蓝裤子如果偏小，还有其他尺码吗？顺序：这条（이）＋蓝色＋裤子主格＋如果小＋别的尺码加 도＋有吗。只写这一个问句。",
      "accepted": [
        "이 파란색 바지가 작으면 다른 사이즈도 있어요?"
      ],
      "hint": "这款的条件不是偏大；按小的词干末格决定带不带 으。",
      "modelWhy": "作条件时作小的词头 작 有收音接 -으면；用 사이즈 问尺码。",
      "acceptableNotes": "写给店员的日常礼貌体短句，照题目规定的词块和次序；句末用半角问号或句号。",
      "rubric": [
        "先核对正在指的商品、颜色或金额。",
        "词内不要拆开，韩元单位前留空格；市场议价与标价付款不同。"
      ],
      "skill": "write",
      "inputMode": "ime",
      "tier": "transfer",
      "allowHintBeforeFirst": false
    },
    "revisit": [
      {
        "id": "d1",
        "targetId": "shop-size-condition",
        "trapId": "shop-color-size",
        "backStep": 2,
        "format": "sentence",
        "prompt": "你如果觉得这件红衣服偏大，问店员还有别的尺码吗？按 이＋红色＋衣服主格＋如果大＋别的尺码加 도＋有吗。",
        "accepted": [
          "이 빨간색 옷이 크면 다른 사이즈도 있어요?"
        ],
        "hint": "衣服作条件句的主语。换码问题要保留红色。",
        "modelWhy": "크无收音接 면；别的尺码作询问对象。",
        "acceptableNotes": "写给店员的日常礼貌体短句，照题目规定的词块和次序；句末用半角问号或句号。",
        "rubric": [
          "先核对正在指的商品、颜色或金额。",
          "词内不要拆开，韩元单位前留空格；市场议价与标价付款不同。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "id": "d4",
        "targetId": "shop-size-condition",
        "trapId": "shop-color-size",
        "backStep": 2,
        "format": "sentence",
        "prompt": "换到裙子柜台。如果蓝裙偏小，问还有别的尺码吗？顺序是蓝色＋裙子主格＋如果小＋别的尺码加 도＋有吗。不加“这”。",
        "accepted": [
          "파란색 치마가 작으면 다른 사이즈도 있어요?"
        ],
        "hint": "先写裙子的颜色，不要先给这件衣物加指示词。",
        "modelWhy": "치마接 가；작有收音用 -으면。",
        "acceptableNotes": "写给店员的日常礼貌体短句，照题目规定的词块和次序；句末用半角问号或句号。",
        "rubric": [
          "先核对正在指的商品、颜色或金额。",
          "词内不要拆开，韩元单位前留空格；市场议价与标价付款不同。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      },
      {
        "id": "d11",
        "targetId": "shop-size-condition",
        "trapId": "shop-color-size",
        "backStep": 2,
        "format": "sentence",
        "prompt": "给同伴说你的购物打算：如果裤子偏大，我就买另一码。顺序：裤子主格＋如果大＋别的尺码（按第 159 课把 로/으로 用为“另选一种”；看 사이즈 末格）＋买的将来形。不加“我”。",
        "accepted": [
          "바지가 크면 다른 사이즈로 살 거예요."
        ],
        "hint": "前半先说问题，后半不是再问有没有，是选哪一个来买。",
        "modelWhy": "사이즈末格无收音，选择助词为 로；사的将来形分写 거예요。",
        "acceptableNotes": "写给店员的日常礼貌体短句，照题目规定的词块和次序；句末用半角问号或句号。",
        "rubric": [
          "先核对正在指的商品、颜色或金额。",
          "词内不要拆开，韩元单位前留空格；市场议价与标价付款不同。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false
      }
    ],
    "repairVariants": [
      {
        "id": "v1",
        "targetId": "shop-size-condition",
        "trapId": "shop-color-size",
        "backStep": 2,
        "format": "sentence",
        "prompt": "红裙如果偏大，还有别的尺码吗？顺序：红色＋裙子主格＋如果大＋别的尺码加 도＋有吗。不加“这”。",
        "accepted": [
          "빨간색 치마가 크면 다른 사이즈도 있어요?"
        ],
        "hint": "保留红裙；不要用“小”的词干。",
        "modelWhy": "크 无收音直接接 면，问的是尺码，不是换颜色。",
        "acceptableNotes": "写给店员的日常礼貌体短句，照题目规定的词块和次序；句末用半角问号或句号。",
        "rubric": [
          "先核对正在指的商品、颜色或金额。",
          "词内不要拆开，韩元单位前留空格；市场议价与标价付款不同。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "id": "v2",
        "targetId": "shop-size-condition",
        "trapId": "shop-color-size",
        "backStep": 2,
        "format": "sentence",
        "prompt": "店员可能没有另一码，把下一步告诉同伴：“如果没有别的尺码，我就不买这条裙子。”顺序：别的尺码主格＋如果没有＋이＋裙子话题＋短否定＋买的现在礼貌形。",
        "accepted": [
          "다른 사이즈가 없으면 이 치마는 안 사요."
        ],
        "hint": "另一码是有无的主语；条件不成立的是库存，不是大小。",
        "modelWhy": "用 없으면 说缺货；后半把决定改为不买。",
        "acceptableNotes": "写给店员的日常礼貌体短句，照题目规定的词块和次序；句末用半角问号或句号。",
        "rubric": [
          "先核对正在指的商品、颜色或金额。",
          "词内不要拆开，韩元单位前留空格；市场议价与标价付款不同。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "use": "same-target-repair",
        "changeType": "condition"
      },
      {
        "id": "v3",
        "targetId": "shop-price",
        "trapId": "shop-money",
        "backStep": 3,
        "format": "sentence",
        "prompt": "给同伴确认“这条裤子 32,000 韩元”。顺序：이＋裤子话题助词＋韩文数词＋韩元＋是。数词用韩文，不写阿拉伯数字。",
        "accepted": [
          "이 바지는 삼만 이천 원이에요."
        ],
        "hint": "32,000 切成万位和多出来的千。",
        "modelWhy": "삼만 是三万，이천 是两千，单位 원 前分写。",
        "acceptableNotes": "写给店员的日常礼貌体短句，照题目规定的词块和次序；句末用半角问号或句号。",
        "rubric": [
          "先核对正在指的商品、颜色或金额。",
          "词内不要拆开，韩元单位前留空格；市场议价与标价付款不同。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "use": "independent-challenge",
        "changeType": "context"
      },
      {
        "id": "v4",
        "targetId": "shop-market",
        "trapId": "shop-channel",
        "backStep": 4,
        "format": "sentence",
        "prompt": "传统市场的摊主表示愿意谈价。看中这条裙子，就说“这条裙子请便宜一点”。顺序：이＋裙子话题＋柔化请求用词＋降价请求。",
        "accepted": [
          "이 치마는 좀 깎아 주세요.",
          "이 치마는 좀 깎아주세요."
        ],
        "hint": "先指出哪件，再给柔和的请求。",
        "modelWhy": "对方表示可以议价才用这个请求；辅助用言写法允许分写和该处的连写。",
        "acceptableNotes": "写给店员的日常礼貌体短句，照题目规定的词块和次序；句末用半角问号或句号。",
        "rubric": [
          "先核对正在指的商品、颜色或金额。",
          "词内不要拆开，韩元单位前留空格；市场议价与标价付款不同。"
        ],
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "use": "independent-challenge",
        "changeType": "context"
      }
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "原创 TOPIK I 阅读：价签与衣物条件",
        "听力练习源稿独立待接入；未验收，不计真人听力成绩"
      ]
    },
    "vocabNew": [
      {
        "ko": "빨간색",
        "zh": "红色",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "파란색",
        "zh": "蓝色",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "바지",
        "zh": "裤子",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "치마",
        "zh": "裙子",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "사이즈",
        "zh": "尺码；此处指衣物标签",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "다른",
        "zh": "别的；本课只在 다른 사이즈 里使用，不考变形",
        "pos": "固定搭配片段",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "깎다",
        "zh": "减价、往下减一点；此处指降价",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "좀",
        "zh": "一点；也用来放软请求",
        "pos": "副词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-scene-shopping-빨간색",
        "ko": "빨간색",
        "zh": "红色",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "d1",
        "collocation": "빨간색 옷",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": "shop-size-condition",
        "reviewOf": null,
        "plannedRevisit": [
          199
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-shopping-파란색",
        "ko": "파란색",
        "zh": "蓝色",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "p1",
        "collocation": "파란색 바지",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": "shop-size-condition",
        "reviewOf": null,
        "plannedRevisit": [
          199
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-shopping-바지",
        "ko": "바지",
        "zh": "裤子",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "p1",
        "collocation": "이 바지",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": "shop-size-condition",
        "reviewOf": null,
        "plannedRevisit": [
          193
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-shopping-치마",
        "ko": "치마",
        "zh": "裙子",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "d4",
        "collocation": "파란색 치마",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": "shop-size-condition",
        "reviewOf": null,
        "plannedRevisit": [
          193
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-shopping-사이즈",
        "ko": "사이즈",
        "zh": "尺码；此处指衣物标签",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "p1",
        "collocation": "다른 사이즈",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": "shop-size-condition",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-shopping-다른",
        "ko": "다른",
        "zh": "别的；本课只在 다른 사이즈 里使用，不考变形",
        "pos": "固定搭配片段",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "p1",
        "collocation": "다른 사이즈",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": "shop-size-condition",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-shopping-깎다",
        "ko": "깎다",
        "zh": "减价、往下减一点；此处指降价",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 4,
        "firstRequired": "v4",
        "collocation": "깎아 주세요",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》；국립국어원《한글 맞춤법》第47项",
        "targetId": "shop-market",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": [],
        "needsExposure": true
      },
      {
        "id": "l1-scene-shopping-좀",
        "ko": "좀",
        "zh": "一点；也用来放软请求",
        "pos": "副词",
        "role": "productive",
        "firstDemo": 4,
        "firstRequired": "v4",
        "collocation": "좀 깎다",
        "register": "해요체",
        "source": "国立国语院《韩国语基础词典》",
        "targetId": "shop-market",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": [],
        "needsExposure": true
      }
    ],
    "audioPractice": {
      "source": "tts",
      "evidence": false,
      "items": [
        {
          "id": "shop-1",
          "prompt": "听完对话，根据店员最后确认的颜色、尺码和价格，选商品牌。只看选项还不能决定。",
          "script": "파란색 바지도 있어요? 네. 파란색 바지는 작은 사이즈가 있어요. 이 바지를 입어 봐도 돼요? 네. 이 바지는 작은 사이즈예요. 큰 사이즈는 없어요. 네, 괜찮아요. 작은 사이즈는 얼마예요? 삼만 원이에요. 빨간색 바지는 이만 원이에요. 파란색 바지를 살 거예요.",
          "translation": "顾客：也有蓝色裤子吗？店员：有，蓝色裤子有小码。顾客：我可以试穿这条裤子吗？店员：可以。这条是小码，没有大码。顾客：好，没事。小码多少钱？店员：三万韩元，红色裤子两万韩元。顾客：我要买蓝色的。",
          "choices": [
            {
              "label": "蓝裤子 · 大码 · 30,000 韩元",
              "feedback": "价格和颜色对了，尺码与店员确认的不符。先单独听尺码标签。回看第 2 步。"
            },
            {
              "label": "蓝裤子 · 小码 · 30,000 韩元",
              "feedback": "顾客最后保留蓝色；店员替蓝色款给出小码及三万的价。"
            },
            {
              "label": "红裤子 · 小码 · 20,000 韩元",
              "feedback": "这是对照款，不是顾客最后决定买的颜色。先分清两人的回合。回看第 2 步。"
            },
            {
              "label": "红裤子 · 大码 · 20,000 韩元",
              "feedback": "店员用红色价格作对照，并未按这个颜色和尺码成交。重新听确认的顺序。回看第 3 步。"
            }
          ],
          "correctIndex": 1,
          "backStep": 3
        },
        {
          "id": "shop-2",
          "prompt": "在允许议价的市场买裙子。听店员最后同意收多少，别把原价当作结账价。",
          "script": "이 치마는 얼마예요? 파란색 치마는 이만 팔천 원입니다. 빨간색 치마는 삼만 원이에요. 파란색이요. 좀 깎아 주세요. 네. 파란색 치마는 이만 칠천 원이에요. 카드로 계산할 수 있어요? 네. 카드도 돼요. 네. 파란색 치마를 주세요.",
          "translation": "顾客：这条裙子多少钱？店员：蓝色两万八千，红色三万。顾客：蓝的，请便宜一点。店员：好，蓝色两万七千。顾客：可以刷卡付吗？店员：可以，也能刷卡。顾客：好，请给我蓝色裙子。",
          "choices": [
            {
              "label": "28,000 韩元",
              "feedback": "这一价是蓝裙的原价。把同意降价后的价格另记一格。回看第 3 步。"
            },
            {
              "label": "30,000 韩元",
              "feedback": "这一价属于红裙。不要把不同颜色并成同一笔交易。回看第 4 步。"
            },
            {
              "label": "27,000 韩元",
              "feedback": "店员在议价后确认二万七千，这是最后成交价格。"
            }
          ],
          "correctIndex": 2,
          "backStep": 4
        }
      ]
    }
  },
  // Lesson 191 · l1-irreg-d-basics
  {
    "lessonNo": 191,
    "lessonId": "l1-irreg-d-basics",
    "stage": "topik1-1",
    "unitId": "u1-13",
    "edition": 1,
    "title": "听、走、问：什么时候换掉 ㄷ",
    "focus": "按意思认词；元音开头时部分 ㄷ 词干换 ㄹ，辅音前保留。区分同形的 묻다。",
    "goal": "能在听音乐、步行、问路、关门和收礼物五种场景中选择词并改对词尾。",
    "prerequisites": [
      "l1-haeyo-eoyo",
      "l1-irreg-b-basics"
    ],
    "register": [
      "해요체"
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "TOPIK I 基础语汇、语法和语境理解",
        "课内书写为自练，不计 TOPIK I 笔试分数"
      ]
    },
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "“听”不是照着词典形直接拼",
        "display": "아침마다 음악을 들어요.",
        "gloss": "每天早晨听音乐。",
        "body": "듣다 是听。去掉 다，得到词干 듣。接 어요 时，先把下面的 ㄷ 换成 ㄹ：듣 → 들，再接 어요。接辅音开头的 고 时则写 듣고。发音是另一层：들어 的 ㄹ 顺到下一格，写法仍是 들어。",
        "diagram": [
          "flow",
          "先找词尾的第一个音",
          [
            "元音前",
            "듣 + 어요 → 들어요",
            "先换底部收音"
          ],
          [
            "辅音前",
            "듣 + 고 → 듣고",
            "不换底部收音"
          ]
        ],
        "audio": {
          "text": "아침마다 음악을 들어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "morphology",
        "title": "“走路”也变；过去和条件从词干重来",
        "display": "강 옆에서 걸어요.",
        "gloss": "在河边走路。",
        "body": "걷다 在这里指步行。걷 换成 걸，接 어요。过去用 었어요；条件用 으면；预测用 을 거예요。虽然换成 ㄹ，后两种仍从 ㄷ 不规则的有收音接法出发，不套原生 ㄹ。싣다（装车）和 깨닫다（领悟）也会变，本课只认。",
        "diagram": [
          "matrix",
          "把“听”从词干推四次",
          [
            "现在",
            "들 + 어요 → 들어요",
            "日常活动"
          ],
          [
            "过去",
            "들 + 었어요 → 들었어요",
            "已经听了"
          ],
          [
            "条件",
            "들 + 으면 → 들으면",
            "如果听"
          ],
          [
            "将来",
            "들 + 을 거예요 → 들을 거예요",
            "准备听"
          ],
          [
            "认读",
            "실어요 / 깨달아요",
            "装车／领悟"
          ]
        ],
        "audio": {
          "text": "강 옆에서 걸어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "contrast",
        "title": "同写 묻다，先看动作再拼",
        "display": "길을 물어요.",
        "gloss": "问路。",
        "body": "问路是“向人问”，묻 换成 물，再接 어요。把东西埋进土里，或衣服沾上污渍，则保留 묻。先圈动作和对象。问路也常听见 물어봐요；先认作整块，本课用简单的“问”。",
        "diagram": [
          "matrix",
          "同形三义，用对象分组",
          [
            "问",
            "길을 물어요",
            "向人询问信息"
          ],
          [
            "埋",
            "땅에 묻어요",
            "东西被土盖住"
          ],
          [
            "沾",
            "옷에 묻었어요",
            "污渍已经附在衣服上"
          ]
        ],
        "audio": {
          "text": "길을 물어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "boundary",
        "title": "关门、收东西都不换",
        "display": "가게 문을 닫아요.",
        "gloss": "关上店门。",
        "body": "닫다 是关，받다 是收：直接接 아요。相信 믿다、得到 얻다，也保留 ㄷ，本课只认。선물 是礼物。记法不是见 ㄷ 就改，而是记住这个词的这个意思会不会改。",
        "diagram": [
          "matrix",
          "别被同一个收音骗到",
          [
            "关／收",
            "닫 + 아요 / 받 + 아요",
            "保留原写法"
          ],
          [
            "相信／得到",
            "믿어요 / 얻어요",
            "同样不改"
          ],
          [
            "听／走",
            "들어요 / 걸어요",
            "这一组换 ㄹ"
          ]
        ],
        "audio": {
          "text": "가게 문을 닫아요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "把听写拆开看",
          "body": "들어 的规范读音在词典按 [드러] 标示。ㄹ 接到下一元音发音是一回事；듣 先变为 들 是词形变化，属于另一回事。写词时做两次判断：换不换底、声音如何接到下一格。",
          "backStep": 1
        },
        {
          "title": "为什么 들으면 有 으？",
          "body": "第 178 课有一般词尾选择。这里的听，字典形是 듣다，不是一个原生词干以 ㄹ 结尾的词。“听”换成 들 后，本来属于这一类的 으 仍保留；所以条件是 들으면，将来是 들을 거예요。对照原生的 살다：살면／살 거예요。",
          "backStep": 2
        },
        {
          "title": "试着先说、再看图",
          "body": "用自己的日常生活造一句“听音乐”；先说出口再看第 1 步检查有没有把 ㄷ 换掉。再只替换为“已经听了”，用第 2 步确认词尾。自查不计真人口语。",
          "backStep": 2
        },
        {
          "title": "装进车里 vs 一直带着",
          "body": "싣다 指把货物载上车、船等；和衣服或礼物直接“拿着”不同。깨닫다 是从不明白到领悟，不是从听觉上听见。两词先认读，不在本课要求写。",
          "backStep": 2
        }
      ],
      "traps": [
        {
          "id": "d-stem",
          "title": "看到 ㄷ 时先问是哪一个词",
          "body": "只在“这个词义属于 ㄷ 不规则”且“词尾从元音开始”时改。",
          "counterExample": "묻다 问才换；埋或沾不换。",
          "backStep": 3
        },
        {
          "id": "d-original-l",
          "title": "变成 ㄹ 不等于原生 ㄹ",
          "body": "换完词干还要记得自己从哪个词条出发。",
          "counterExample": "条件不能把 들으면 写成 들면。",
          "backStep": 2
        },
        {
          "id": "d-syllable",
          "title": "留在辅音前",
          "body": "发音与改字分开。先查结尾，再读整词。",
          "counterExample": "听音乐正在进行时是 듣고 있어요，不能把 ㄷ 先换了。",
          "backStep": 1
        }
      ],
      "reference": [
        {
          "title": "可核查的原始规范",
          "body": "国立国语院《韩文正字法》第 18 项第 5 款及解说：https://www.korean.go.kr/kornorms/m/m_regltn.do。步行、问、埋、装载各自的词典条目标在词库来源，异义分开登记。",
          "backStep": 3
        }
      ]
    },
    "faq": [
      {
        "q": "걷다 只可能表示走吗？",
        "a": "本课的“走”指步行。另有同形的“卷起、收起”等词，其活用不一定相同。先从对象判断；本课不要求写那些义项。词典对照：https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=29667、https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=15920"
      },
      {
        "q": "“问路”一定要带 봐요 吗？",
        "a": "不用。第 3 步短句是基本问法。加 봐요 的用法本课只听懂，不要求拼接。"
      },
      {
        "q": "预测句里能不能省掉 거예요 前的空格？",
        "a": "本课按第 168 课正式分写：词干加预测接续是一块，거예요 另起一块。"
      }
    ],
    "l1Trap": "不能按中文意思自行改韩文收音；遇到同形词，把“问人”“埋物”“沾上”分别认出来。",
    "compareJa": {
      "text": "日语「聞く、歩く、尋ねる」是不同动词。这里「尋ねる」与「埋める」在韩语词典可同写 묻다，但接词尾的动作不同。",
      "examples": [
        [
          "道を尋ねます。",
          "길을 물어요."
        ],
        [
          "土に埋めます。",
          "땅에 묻어요."
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "d-consonant-keeps",
        "skill": "grammar",
        "backStep": 1,
        "trapId": "d-syllable",
        "prompt": "想说“正在听”，只选“听”的 -고 形式。",
        "audio": null,
        "choices": [
          {
            "text": "듣고",
            "correct": true,
            "why": "这是接辅音 ㄱ 的情形，所以留下原收音。",
            "backStep": 1
          },
          {
            "text": "들고",
            "correct": false,
            "why": "你把元音前的改字搬到这里。找出后缀开头的 ㄱ 再判断。回看第 1 步。",
            "backStep": 1
          },
          {
            "text": "들어",
            "correct": false,
            "why": "你用了元音词尾的接法。圈出题目明确指定的 -고。回看第 1 步。",
            "backStep": 1
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "d-contact-meaning",
        "skill": "grammar",
        "backStep": 3,
        "trapId": "d-stem",
        "prompt": "“这滴油已经沾到衣服上了”，只选谓词的过去礼貌形。",
        "audio": null,
        "choices": [
          {
            "text": "묻었어요",
            "correct": true,
            "why": "沾上是另一义，保留 ㄷ。",
            "backStep": 3
          },
          {
            "text": "물었어요",
            "correct": false,
            "why": "你按“询问”这一义改了收音。这次没有人向另一人询问信息。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "묻어요",
            "correct": false,
            "why": "你辨对词义却用了现在。找中文里的“已经”，用过去词尾。回看第 3 步。",
            "backStep": 3
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "d-vowel-changes",
        "skill": "grammar",
        "backStep": 2,
        "trapId": "d-original-l",
        "prompt": "选出“如果听”的条件形。",
        "audio": null,
        "choices": [
          {
            "text": "들으면",
            "correct": true,
            "why": "先把 듣 改成 들，再接 -으면。",
            "backStep": 2
          },
          {
            "text": "듣으면",
            "correct": false,
            "why": "你缺了一步 ㄷ 不规则。在元音 으 前先变底部收音。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "들면",
            "correct": false,
            "why": "你把这个词当作原生 ㄹ。从词典形 듣다 判断类别，而不是只看改完后的收音。回看第 2 步。",
            "backStep": 2
          }
        ]
      }
    ],
    "production": {
      "id": "p1",
      "targetId": "d-stem",
      "trapId": "d-stem",
      "backStep": 2,
      "prompt": "对同学说“周日我在公园走路”。用 일요일에、공원에서 与 걷다，省略主语，写礼貌现在式陈述句。",
      "accepted": [
        "일요일에 공원에서 걸어요."
      ],
      "format": "sentence",
      "skill": "write",
      "inputMode": "ime",
      "tier": "transfer",
      "allowHintBeforeFirst": false,
      "hint": "保留题面指定的词义和时态。若卡住，可回看第 2 步的另一组例子，再作答。",
      "modelWhy": "步行是这一义。不规则词遇元音，词干从 걷 变 걸。",
      "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
      "rubric": [
        "保持题干指定的人物和动作。",
        "核对接续或事实；按正常词界分写。"
      ]
    },
    "revisit": [
      {
        "id": "d1",
        "targetId": "d-stem",
        "trapId": "d-stem",
        "backStep": 1,
        "prompt": "把“我在房间听音乐”说成过去：用 방에서、음악을、듣다，省略主语，日常礼貌陈述。",
        "accepted": [
          "방에서 음악을 들었어요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 1 步的另一组例子，再作答。",
        "modelWhy": "不仅要标过去，还要先检查过去结尾的第一个音是元音。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      },
      {
        "id": "d4",
        "targetId": "d-stem",
        "trapId": "d-stem",
        "backStep": 3,
        "prompt": "“我在学校问路”，用 학교에서、길을、묻다，礼貌过去、不要加 봐요，只写地点加动作。",
        "accepted": [
          "학교에서 길을 물었어요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 3 步的另一组例子，再作答。",
        "modelWhy": "题中是询问，先换收音；动作已经发生，用过去。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      },
      {
        "id": "d11",
        "targetId": "d-stem",
        "trapId": "d-stem",
        "backStep": 4,
        "prompt": "“我今天晚上关教室的门。”用 오늘 저녁에、교실 문을、닫다，礼貌现在、不写主语。",
        "accepted": [
          "오늘 저녁에 교실 문을 닫아요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 4 步的另一组例子，再作答。",
        "modelWhy": "关门这一义保留原收音。最后音节的元音决定用 -아요。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      }
    ],
    "repairVariants": [
      {
        "id": "v1",
        "targetId": "d-stem",
        "trapId": "d-stem",
        "backStep": 4,
        "prompt": "“我明天收礼物。”用 내일、선물을、받다；固定复习第 168 课的 -(으)ㄹ 거예요，省略主语。",
        "accepted": [
          "내일 선물을 받을 거예요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 4 步的另一组例子，再作答。",
        "modelWhy": "받 保留收音；有收音，用 을，再另写 거예요。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ],
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "id": "v2",
        "targetId": "d-stem",
        "trapId": "d-stem",
        "backStep": 3,
        "prompt": "“我昨天在车站问路。”用 어제、역에서、길을、묻다，礼貌过去，只用“问”这个动词。",
        "accepted": [
          "어제 역에서 길을 물었어요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 3 步的另一组例子，再作答。",
        "modelWhy": "先分辨“问”，再加过去；词义不是埋或沾。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ],
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-irreg-d-basics-lex-01",
        "ko": "듣다",
        "zh": "听",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 1,
        "firstRequired": "d1",
        "collocation": "음악을 듣다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-progressive-go-itta",
        "plannedRevisit": [
          192,
          194,
          199
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-d-basics-lex-02",
        "ko": "걷다",
        "zh": "步行、散步；不是同形的收起",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "p1",
        "collocation": "공원에서 걷다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=29667",
        "reviewOf": null,
        "plannedRevisit": [
          192,
          193,
          198
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-d-basics-lex-03",
        "ko": "묻다",
        "zh": "询问",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "d4",
        "collocation": "길을 묻다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=69471",
        "reviewOf": null,
        "plannedRevisit": [
          192,
          195,
          198
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-d-basics-lex-04",
        "ko": "묻다",
        "zh": "埋；把物放进去盖住",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 3,
        "firstRequired": null,
        "collocation": "땅에 묻다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=15722",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-d-basics-lex-05",
        "ko": "묻다",
        "zh": "沾上；污渍等附着",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 3,
        "firstRequired": null,
        "collocation": "옷에 묻다",
        "register": "해요체",
        "source": "https://www.korean.go.kr/kornorms/m/m_regltn.do",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-d-basics-lex-06",
        "ko": "싣다",
        "zh": "装载到交通工具",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "차에 싣다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=58173",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-d-basics-lex-07",
        "ko": "깨닫다",
        "zh": "领悟到；认读词",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "뜻을 깨닫다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-d-basics-lex-08",
        "ko": "닫다",
        "zh": "关上",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 4,
        "firstRequired": "d11",
        "collocation": "문을 닫다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-haeyo-ayo",
        "plannedRevisit": [
          192,
          194,
          198
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-d-basics-lex-09",
        "ko": "받다",
        "zh": "接收",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 4,
        "firstRequired": "v1",
        "collocation": "선물을 받다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-haeyo-ayo",
        "plannedRevisit": [
          192,
          194,
          198
        ],
        "observedRevisit": [],
        "needsExposure": true
      },
      {
        "id": "l1-irreg-d-basics-lex-10",
        "ko": "믿다",
        "zh": "信、相信",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "친구를 믿다",
        "register": "해요체",
        "source": "https://www.korean.go.kr/kornorms/m/m_regltn.do",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-d-basics-lex-11",
        "ko": "얻다",
        "zh": "获得、得到",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "도움을 얻다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-d-basics-lex-12",
        "ko": "선물",
        "zh": "礼物",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 4,
        "firstRequired": "v1",
        "collocation": "선물을 받다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [
          193,
          194,
          196
        ],
        "observedRevisit": [],
        "needsExposure": true
      }
    ],
    "vocabNew": [
      {
        "ko": "듣다",
        "zh": "听",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-progressive-go-itta"
      },
      {
        "ko": "걷다",
        "zh": "步行、散步；不是同形的收起",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "묻다",
        "zh": "询问",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "묻다",
        "zh": "埋；把物放进去盖住",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "묻다",
        "zh": "沾上；污渍等附着",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "싣다",
        "zh": "装载到交通工具",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "깨닫다",
        "zh": "领悟到；认读词",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "닫다",
        "zh": "关上",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-haeyo-ayo"
      },
      {
        "ko": "받다",
        "zh": "接收",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-haeyo-ayo"
      },
      {
        "ko": "믿다",
        "zh": "信、相信",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "얻다",
        "zh": "获得、得到",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "선물",
        "zh": "礼物",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      }
    ]
  },
  // Lesson 192 · l1-irreg-review-stage1
  {
    "lessonNo": 192,
    "lessonId": "l1-irreg-review-stage1",
    "stage": "topik1-1",
    "unitId": "u1-13",
    "edition": 1,
    "title": "词尾先行：活用四步复查",
    "focus": "现、过、条件、预测四栏逐项判断；先定词尾首音，再按词干与词义分流。",
    "goal": "把同一张四步卡用于新的词形组合，逐格纠正而不猜整行。",
    "prerequisites": [
      "l1-haeyo-eu-drop",
      "l1-formal-question-l-drop",
      "l1-irreg-b-counter",
      "l1-irreg-d-basics"
    ],
    "register": [
      "해요체"
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "TOPIK I 基础语汇、语法和语境理解",
        "课内书写为自练，不计 TOPIK I 笔试分数"
      ]
    },
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "先决定你到底要说哪一栏",
        "display": "아침에는 신문을 읽어요.",
        "gloss": "早上读报纸。",
        "body": "写之前先圈意图：日常现在、已发生、如果、预测。回忆四种词尾；先标开头是元音还是辅音，再看词干最后一格。一般词只是选词尾。比如读报纸用的是 읽다，底部不换。",
        "diagram": [
          "matrix",
          "现在、过去、条件、将来各有各的词尾",
          [
            "现在",
            "-아요 / -어요",
            "听者是同学时用日常礼貌"
          ],
          [
            "过去",
            "-았어요 / -었어요",
            "有 ㅆ"
          ],
          [
            "条件",
            "-(으)면",
            "不单独标过去"
          ],
          [
            "预测",
            "-(으)ㄹ 거예요",
            "前后有空格"
          ]
        ],
        "audio": {
          "text": "아침에는 신문을 읽어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "morphology",
        "title": "两种丢收音与一种丢元音，不走同一条路",
        "display": "비가 오면 우산을 써요.",
        "gloss": "下雨的话就打伞。",
        "body": "ㅡ 词在 -아/어 及对应过去形前，去掉末格的 ㅡ，看前一格元音；没有前一格时多用 어。条件与预测不这样换。原本带 ㄹ 的 살다 用 살면、살 거예요；碰某些词尾的 ㄴ、ㅂ、ㅅ 才另判脱落，如 삽니다。",
        "diagram": [
          "tree",
          "末格碰到哪类词尾",
          [
            "ㅡ，撑伞 쓰다",
            "써요 / 썼어요；쓰면 / 쓸 거예요",
            "只在 아/어 这一支去 ㅡ"
          ],
          [
            "原生 ㄹ，居住 살다",
            "살아요 / 살았어요；살면 / 살 거예요",
            "保留 ㄹ，不重复"
          ],
          [
            "原生 ㄹ，正式句",
            "삽니다",
            "遇 ㅂ 时可见脱落"
          ]
        ],
        "audio": {
          "text": "비가 오면 우산을 써요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "contrast",
        "title": "看到 ㅂ/ㄷ，再核词意和反例",
        "display": "오래 걸으면 다리가 아파요.",
        "gloss": "走久了腿会疼。",
        "body": "同样写 ㅂ：춥다 的词干改成 추우，입다 的词干不变。ㄷ 先问意思：看动作：向人问才换成 물，埋东西不换。直到确定词条，才做 워 等缩合。",
        "diagram": [
          "matrix",
          "不同词干，按结果选择词尾",
          [
            "不规则 ㅂ",
            "춥 → 추우",
            "우＋어 合成 워"
          ],
          [
            "规则 ㅂ",
            "입다 → 입어요",
            "继续按有收音接"
          ],
          [
            "不规则 ㄷ",
            "묻（问） → 물",
            "仍保留应有的 으"
          ],
          [
            "规则 ㄷ",
            "묻（埋） → 묻",
            "收音不改"
          ]
        ],
        "audio": {
          "text": "오래 걸으면 다리가 아파요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "text_analysis",
        "title": "缩合放在最后，错哪一步只改那一步",
        "display": "바람이 불면 외투를 입고 걸어요.",
        "gloss": "刮风时穿外套走路。",
        "body": "看“穿”和“走”分开：入句前者接 고，后者接 어요。练习卡每一行有四格，先点明词义，再逐格写；订正时先问错的是词干还是词尾，不必重背整行。",
        "diagram": [
          "flow",
          "四步卡",
          [
            "一、定词尾",
            "现在／过去／条件／预测",
            "圈开头辅音或元音"
          ],
          [
            "二、认词干",
            "规则／ㅡ／原生 ㄹ／ㅂ／ㄷ",
            "不要离开词典形"
          ],
          [
            "三、问词义",
            "对照词的反例",
            "看当前动作"
          ],
          [
            "四、才缩合",
            "워、어요、았／었",
            "最后查空格"
          ]
        ],
        "audio": {
          "text": "바람이 불면 외투를 입고 걸어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "为什么过去要从词典形重来？",
          "body": "先找到词干，再接 -았어요 或 -었어요，不能把已经带着礼貌 -요 的句子塞进过去词尾。遇到 ㅡ，先看前一格；遇到 ㅂ，先判会不会变成 우。",
          "backStep": 2
        },
        {
          "title": "同写一个 ㄹ，来源不同",
          "body": "살면 的 ㄹ 原本就在词干。들으면 的 ㄹ 是“听”的 ㄷ 变来，接条件保留 으。在脑子里一起保留词典形和义项，不看孤零零一个末格。",
          "backStep": 2
        },
        {
          "title": "说出来再给自己看四格",
          "body": "挑一行，闭上题面先用现在形说一遍，再用过去说一遍；打开其中两格，只记你分错了词干还是词尾。不把这种跟读算真人口语。",
          "backStep": 4
        }
      ],
      "traps": [
        {
          "id": "mix-stem",
          "title": "词尾类别优先，词条义项第二",
          "body": "先识别哪个词尾，再找特殊规则；越像的词越要看意思。",
          "counterExample": "입다 与 춥다 都写 ㅂ，但同一个礼貌词尾下行为不同。",
          "backStep": 3
        },
        {
          "id": "mix-eu",
          "title": "不是凡遇元音就去 ㅡ",
          "body": "这个词干改写适用 -아/-어 及带这些成分的过去形，不搬到条件。",
          "counterExample": "써 与 쓰면 来自同一个 쓰다。",
          "backStep": 2
        },
        {
          "id": "mix-time",
          "title": "别从已经带 -요 的式子出发",
          "body": "要写条件或将来，就回到词典形；不同栏的末尾不能叠起来。",
          "counterExample": "写预测时不在现在式后再加 거예요。",
          "backStep": 4
        }
      ],
      "reference": [
        {
          "title": "正字法核对",
          "body": "国立国语院《韩文正字法》第 18 项及其解说：https://www.korean.go.kr/kornorms/m/m_regltn.do。与写进度分开：四栏检验形态，不能证明对话口语。",
          "backStep": 4
        }
      ]
    },
    "faq": [
      {
        "q": "四步都要写在纸上吗？",
        "a": "刚练时把它们写出来。熟练后只在拿不准时画箭头；速度不用于卡住学习。"
      },
      {
        "q": "为什么题面偶尔给词典形？",
        "a": "这轮只检验你怎么活用，而不是测你能否从中文回忆词头。开放表达另有练习。"
      },
      {
        "q": "一个表走完就不用复习了？",
        "a": "第一次独立写对只说明当时会。间隔几天仍能从词典形推回来，才算保持证据；新的场景另测。"
      }
    ],
    "l1Trap": "中文“如果”和“会”可另放在句子里；韩语中同一个词干会因为词尾而改写，顺序不能倒。",
    "compareJa": {
      "text": "日语也区分动词接续，但不能把五段动词变化搬来当韩语规则。先找韩语词条，再检查右边词尾。",
      "examples": [
        [
          "雨が降れば傘をさします。",
          "비가 오면 우산을 써요."
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "mix-eu-condition",
        "skill": "grammar",
        "backStep": 2,
        "trapId": "mix-eu",
        "prompt": "“撑伞”用 쓰다。若只选“如果撑”的形式，应选哪个？",
        "audio": null,
        "choices": [
          {
            "text": "쓰면",
            "correct": true,
            "why": "条件直接接 -면，这里 ㅡ 保留。",
            "backStep": 2
          },
          {
            "text": "써면",
            "correct": false,
            "why": "你从礼貌现在的 써 出发。退回词典形并圈条件词尾。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "쓰으면",
            "correct": false,
            "why": "把无收音词当成有收音。看 쓰 下方是空的，再选形态。回看第 2 步。",
            "backStep": 2
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "mix-l-future",
        "skill": "grammar",
        "backStep": 2,
        "trapId": "mix-stem",
        "prompt": "用 살다 表达“将住”；不要补人名，只选谓词。",
        "audio": null,
        "choices": [
          {
            "text": "살 거예요",
            "correct": true,
            "why": "原生 ㄹ 已经在词干末尾，不再叠。",
            "backStep": 2
          },
          {
            "text": "살을 거예요",
            "correct": false,
            "why": "给原生 ㄹ 又重复一次有收音预测形。从第 2 步的预测格核对。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "사 거예요",
            "correct": false,
            "why": "把 ㄹ 在部分辅音前的脱落搬到预测。这个场景不是接正式체 ㅂ。回看第 2 步。",
            "backStep": 2
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "mix-b-clothing",
        "skill": "grammar",
        "backStep": 3,
        "trapId": "mix-stem",
        "prompt": "对朋友说外套“容易穿”，只选“穿”的现在礼貌形式。",
        "audio": null,
        "choices": [
          {
            "text": "입어요",
            "correct": true,
            "why": "入词前先识别 입다 是规则词，所以保留。",
            "backStep": 3
          },
          {
            "text": "이워요",
            "correct": false,
            "why": "你把形似的换写规则套到“穿”。检查第 3 步中同为 ㅂ 的两类。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "입었어요",
            "correct": false,
            "why": "你保留了词干却用成过去。读中文“穿”的现在指令，用无 ㅆ 的词尾。回看第 3 步。",
            "backStep": 3
          }
        ]
      }
    ],
    "production": {
      "id": "p1",
      "targetId": "mix-stem",
      "trapId": "mix-stem",
      "backStep": 3,
      "prompt": "“明天我会在家听音乐。”用 내일、집에서、음악을、듣다。用预测结尾，不写主语。",
      "accepted": [
        "내일 집에서 음악을 들을 거예요."
      ],
      "format": "sentence",
      "skill": "write",
      "inputMode": "ime",
      "tier": "transfer",
      "allowHintBeforeFirst": false,
      "hint": "保留题面指定的词义和时态。若卡住，可回看第 3 步的另一组例子，再作答。",
      "modelWhy": "换成 ㄹ 后还是按这个 ㄷ 不规则动词的预测接续，不套原生 ㄹ。",
      "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
      "rubric": [
        "保持题干指定的人物和动作。",
        "核对接续或事实；按正常词界分写。"
      ],
      "missCue": "先定位词干，再按题目顺序核对现在、过去、条件、将来。别把条件和将来写成同一格。"
    },
    "revisit": [
      {
        "id": "d1",
        "targetId": "mix-stem",
        "trapId": "mix-stem",
        "backStep": 2,
        "prompt": "柜台回答“我住在大田”，用 대전에、살다，不写主语。请用正式体 -ㅂ니다/습니다。",
        "accepted": [
          "대전에 삽니다."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 2 步的另一组例子，再作答。",
        "modelWhy": "原生 ㄹ 在这类 ㅂ 前脱落；此处不是条件和预测。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      },
      {
        "id": "d4",
        "targetId": "mix-stem",
        "trapId": "mix-stem",
        "backStep": 3,
        "prompt": "“上周的课很难。”用 지난주、수업이（课）、어렵다，礼貌过去，不另写程度副词。",
        "accepted": [
          "지난주 수업이 어려웠어요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 3 步的另一组例子，再作答。",
        "modelWhy": "先判难这个词条会改干，元音随后接；最后一格用过去，不从现在词尾出发。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      },
      {
        "id": "d11",
        "targetId": "mix-stem",
        "trapId": "mix-stem",
        "backStep": 2,
        "prompt": "“昨天我打了伞。”用 어제、우산을、쓰다，礼貌过去，不写主语。",
        "accepted": [
          "어제 우산을 썼어요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 2 步的另一组例子，再作答。",
        "modelWhy": "末格没有可参考的前一格；先去 ㅡ，再用 어 那组的过去结尾。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      }
    ],
    "repairVariants": [
      {
        "id": "v1",
        "targetId": "mix-stem",
        "trapId": "mix-stem",
        "backStep": 3,
        "prompt": "“星期六我穿冬衣。”用 토요일에、겨울옷을、입다，礼貌现在，不写主语。겨울옷 就是冬衣。",
        "accepted": [
          "토요일에 겨울옷을 입어요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 3 步的另一组例子，再作答。",
        "modelWhy": "词典义是着衣，规则 ㅂ 在元音词尾前不换。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ],
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "id": "v2",
        "targetId": "mix-stem",
        "trapId": "mix-stem",
        "backStep": 2,
        "prompt": "“我星期一撑伞。”用 월요일에、우산을、쓰다，礼貌现在，不写主语。",
        "accepted": [
          "월요일에 우산을 써요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 2 步的另一组例子，再作答。",
        "modelWhy": "末格 ㅡ 的调整跟过去相似，这次不要放 ㅆ。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ],
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-irreg-review-stage1-lex-01",
        "ko": "읽다",
        "zh": "读",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 1,
        "firstRequired": null,
        "collocation": "책을 읽다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-haeyo-eoyo",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-review-stage1-lex-02",
        "ko": "쓰다",
        "zh": "打伞；复查 ㅡ，不增新义",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "d11",
        "collocation": "우산을 쓰다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-progressive-go-itta",
        "plannedRevisit": [
          193,
          197,
          198
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-review-stage1-lex-03",
        "ko": "살다",
        "zh": "居住",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "d1",
        "collocation": "부산에 살다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-haeyo-ayo",
        "plannedRevisit": [
          193,
          195,
          198
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-review-stage1-lex-04",
        "ko": "어렵다",
        "zh": "困难",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "d4",
        "collocation": "수업이 어렵다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-irreg-b-basics",
        "plannedRevisit": [
          193,
          195,
          198
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-irreg-review-stage1-lex-05",
        "ko": "입다",
        "zh": "穿衣",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "v1",
        "collocation": "옷을 입다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-irreg-b-counter",
        "plannedRevisit": [
          193,
          195,
          198
        ],
        "observedRevisit": [],
        "needsExposure": true
      },
      {
        "id": "l1-irreg-review-stage1-lex-06",
        "ko": "듣다",
        "zh": "听",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 4,
        "firstRequired": "p1",
        "collocation": "음악을 듣다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-irreg-d-basics",
        "plannedRevisit": [
          194,
          198,
          199
        ],
        "observedRevisit": []
      }
    ],
    "vocabNew": [
      {
        "ko": "읽다",
        "zh": "读",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-haeyo-eoyo"
      },
      {
        "ko": "쓰다",
        "zh": "打伞；复查 ㅡ，不增新义",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-progressive-go-itta"
      },
      {
        "ko": "살다",
        "zh": "居住",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-haeyo-ayo"
      },
      {
        "ko": "어렵다",
        "zh": "困难",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-irreg-b-basics"
      },
      {
        "ko": "입다",
        "zh": "穿衣",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-irreg-b-counter"
      },
      {
        "ko": "듣다",
        "zh": "听",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-irreg-d-basics"
      }
    ],
    "morphologyPractice": {
      "version": 1,
      "kind": "morphology-grid",
      "title": "同一个词干写四次",
      "officialEvidence": false,
      "instructions": "照每行的意思推四种词尾，写完一格再看反馈。别把右边答案拿来抄左边。不同于整句独立迁移，这是一组已知单词的组合自练。",
      "columns": [
        {
          "id": "present",
          "label": "现在礼貌体"
        },
        {
          "id": "past",
          "label": "过去礼貌体"
        },
        {
          "id": "condition",
          "label": "条件（只写“如果……”）"
        },
        {
          "id": "prediction",
          "label": "预测（含 거예요）"
        }
      ],
      "rows": [
        {
          "id": "regular-verb",
          "lemma": "읽다",
          "meaning": "阅读",
          "context": "朋友读书；只改动词。",
          "backStep": 1,
          "cells": [
            {
              "columnId": "present",
              "answer": "읽어요",
              "why": "这个词干末尾有收音；现在依最后一个元音选词尾。",
              "backStep": 1
            },
            {
              "columnId": "past",
              "answer": "읽었어요",
              "why": "这个规则词不改收音；过去在该词的 어 组词尾上加过去标记。",
              "backStep": 1
            },
            {
              "columnId": "condition",
              "answer": "읽으면",
              "why": "条件看词尾开头；规则词不改词干。",
              "backStep": 1
            },
            {
              "columnId": "prediction",
              "answer": "읽을 거예요",
              "why": "预测要分开词干部分与句尾；这个词末尾有收音。",
              "backStep": 1
            }
          ]
        },
        {
          "id": "eu-large",
          "lemma": "크다",
          "meaning": "大",
          "context": "朋友比较衣物尺码。",
          "backStep": 2,
          "cells": [
            {
              "columnId": "present",
              "answer": "커요",
              "why": "从 크 去掉 ㅡ 只发生在 -어 和相应过去形；另两格留着 ㅡ。",
              "backStep": 2
            },
            {
              "columnId": "past",
              "answer": "컸어요",
              "why": "从 크 去掉 ㅡ 只发生在 -어 和相应过去形；另两格留着 ㅡ。",
              "backStep": 2
            },
            {
              "columnId": "condition",
              "answer": "크면",
              "why": "从 크 去掉 ㅡ 只发生在 -어 和相应过去形；另两格留着 ㅡ。",
              "backStep": 2
            },
            {
              "columnId": "prediction",
              "answer": "클 거예요",
              "why": "从 크 去掉 ㅡ 只发生在 -어 和相应过去形；另两格留着 ㅡ。",
              "backStep": 2
            }
          ]
        },
        {
          "id": "eu-expensive",
          "lemma": "비싸다",
          "meaning": "贵",
          "context": "比较价格；并非 ㅡ 删除，检验反例。",
          "backStep": 1,
          "cells": [
            {
              "columnId": "present",
              "answer": "비싸요",
              "why": "末格是 ㅏ，不是 ㅡ；前两格按一般元音词干处理。",
              "backStep": 1
            },
            {
              "columnId": "past",
              "answer": "비쌌어요",
              "why": "末格是 ㅏ，不是 ㅡ；前两格按一般元音词干处理。",
              "backStep": 1
            },
            {
              "columnId": "condition",
              "answer": "비싸면",
              "why": "末格是 ㅏ，不是 ㅡ；前两格按一般元音词干处理。",
              "backStep": 1
            },
            {
              "columnId": "prediction",
              "answer": "비쌀 거예요",
              "why": "末格是 ㅏ，不是 ㅡ；前两格按一般元音词干处理。",
              "backStep": 1
            }
          ]
        },
        {
          "id": "l-long",
          "lemma": "길다",
          "meaning": "长",
          "context": "比较两条路的长度。",
          "backStep": 2,
          "cells": [
            {
              "columnId": "present",
              "answer": "길어요",
              "why": "原本的 ㄹ 在条件和预测保持，不能重复添加。",
              "backStep": 2
            },
            {
              "columnId": "past",
              "answer": "길었어요",
              "why": "原本的 ㄹ 在条件和预测保持，不能重复添加。",
              "backStep": 2
            },
            {
              "columnId": "condition",
              "answer": "길면",
              "why": "原本的 ㄹ 在条件和预测保持，不能重复添加。",
              "backStep": 2
            },
            {
              "columnId": "prediction",
              "answer": "길 거예요",
              "why": "原本的 ㄹ 在条件和预测保持，不能重复添加。",
              "backStep": 2
            }
          ]
        },
        {
          "id": "b-pleasant",
          "lemma": "반갑다",
          "meaning": "高兴；见面时",
          "context": "见到老朋友很高兴。",
          "backStep": 3,
          "cells": [
            {
              "columnId": "present",
              "answer": "반가워요",
              "why": "先换成 반가우。现在和过去有 워；条件和预测走 우。",
              "backStep": 3
            },
            {
              "columnId": "past",
              "answer": "반가웠어요",
              "why": "先换成 반가우。现在和过去有 워；条件和预测走 우。",
              "backStep": 3
            },
            {
              "columnId": "condition",
              "answer": "반가우면",
              "why": "先换成 반가우。现在和过去有 워；条件和预测走 우。",
              "backStep": 3
            },
            {
              "columnId": "prediction",
              "answer": "반가울 거예요",
              "why": "先换成 반가우。现在和过去有 워；条件和预测走 우。",
              "backStep": 3
            }
          ]
        },
        {
          "id": "b-pick",
          "lemma": "뽑다",
          "meaning": "抽、拔出",
          "context": "从若干号码里抽取一个。",
          "backStep": 3,
          "cells": [
            {
              "columnId": "present",
              "answer": "뽑아요",
              "why": "它是规则 ㅂ。这四种词尾都留下原收音。",
              "backStep": 3
            },
            {
              "columnId": "past",
              "answer": "뽑았어요",
              "why": "它是规则 ㅂ。这四种词尾都留下原收音。",
              "backStep": 3
            },
            {
              "columnId": "condition",
              "answer": "뽑으면",
              "why": "它是规则 ㅂ。这四种词尾都留下原收音。",
              "backStep": 3
            },
            {
              "columnId": "prediction",
              "answer": "뽑을 거예요",
              "why": "它是规则 ㅂ。这四种词尾都留下原收音。",
              "backStep": 3
            }
          ]
        },
        {
          "id": "d-walk",
          "lemma": "걷다",
          "meaning": "步行",
          "context": "描述走路；不是收东西。",
          "backStep": 3,
          "cells": [
            {
              "columnId": "present",
              "answer": "걸어요",
              "why": "走路义的 ㄷ 先变 ㄹ；后两格保留接续需要的 으。",
              "backStep": 3
            },
            {
              "columnId": "past",
              "answer": "걸었어요",
              "why": "走路义的 ㄷ 先变 ㄹ；后两格保留接续需要的 으。",
              "backStep": 3
            },
            {
              "columnId": "condition",
              "answer": "걸으면",
              "why": "走路义的 ㄷ 先变 ㄹ；后两格保留接续需要的 으。",
              "backStep": 3
            },
            {
              "columnId": "prediction",
              "answer": "걸을 거예요",
              "why": "走路义的 ㄷ 先变 ㄹ；后两格保留接续需要的 으。",
              "backStep": 3
            }
          ]
        },
        {
          "id": "d-ask",
          "lemma": "묻다",
          "meaning": "询问",
          "context": "向店员问营业时间。",
          "backStep": 3,
          "cells": [
            {
              "columnId": "present",
              "answer": "물어요",
              "why": "是问人才换。确认是这一义后，再按各格选择。",
              "backStep": 3
            },
            {
              "columnId": "past",
              "answer": "물었어요",
              "why": "是问人才换。确认是这一义后，再按各格选择。",
              "backStep": 3
            },
            {
              "columnId": "condition",
              "answer": "물으면",
              "why": "是问人才换。确认是这一义后，再按各格选择。",
              "backStep": 3
            },
            {
              "columnId": "prediction",
              "answer": "물을 거예요",
              "why": "是问人才换。确认是这一义后，再按各格选择。",
              "backStep": 3
            }
          ]
        },
        {
          "id": "d-bury",
          "lemma": "묻다",
          "meaning": "埋",
          "context": "把东西埋进土中。",
          "backStep": 3,
          "cells": [
            {
              "columnId": "present",
              "answer": "묻어요",
              "why": "是埋东西，不换；四种结尾只改变词尾。",
              "backStep": 3
            },
            {
              "columnId": "past",
              "answer": "묻었어요",
              "why": "是埋东西，不换；四种结尾只改变词尾。",
              "backStep": 3
            },
            {
              "columnId": "condition",
              "answer": "묻으면",
              "why": "是埋东西，不换；四种结尾只改变词尾。",
              "backStep": 3
            },
            {
              "columnId": "prediction",
              "answer": "묻을 거예요",
              "why": "是埋东西，不换；四种结尾只改变词尾。",
              "backStep": 3
            }
          ]
        },
        {
          "id": "d-close",
          "lemma": "닫다",
          "meaning": "关",
          "context": "店主关门。",
          "backStep": 3,
          "cells": [
            {
              "columnId": "present",
              "answer": "닫아요",
              "why": "“关”属于规则 ㄷ，所有四格保留原收音。",
              "backStep": 3
            },
            {
              "columnId": "past",
              "answer": "닫았어요",
              "why": "“关”属于规则 ㄷ，所有四格保留原收音。",
              "backStep": 3
            },
            {
              "columnId": "condition",
              "answer": "닫으면",
              "why": "“关”属于规则 ㄷ，所有四格保留原收音。",
              "backStep": 3
            },
            {
              "columnId": "prediction",
              "answer": "닫을 거예요",
              "why": "“关”属于规则 ㄷ，所有四格保留原收音。",
              "backStep": 3
            }
          ]
        }
      ]
    }
  },
  // Lesson 193 · l1-weather-food-describe
  {
    "lessonNo": 193,
    "lessonId": "l1-weather-food-describe",
    "stage": "topik1-1",
    "unitId": "u1-13",
    "edition": 1,
    "title": "用韩语写喜欢的季节和食物",
    "focus": "分开写天气、本人衣着和一道食物的口味；把句子组织成能读懂的一段。",
    "goal": "能写自己的约 80 字短文，并用内容、接续、措辞、分写量表改稿。",
    "prerequisites": [
      "l1-progressive-go-itta",
      "l1-irreg-review-stage1"
    ],
    "register": [
      "해요체"
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "TOPIK I 基础语汇、语法和语境理解",
        "课内书写为自练，不计 TOPIK I 笔试分数"
      ]
    },
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "先选季节，再说你看到的天气",
        "display": "봄에는 바람이 불어요.",
        "gloss": "春天会刮风。",
        "body": "봄 春、여름 夏、가을 秋、겨울 冬。先说季节，再说能观察到的天气：春天有风、夏天热、冬天下雪。눈이 오다 是“下雪”；눈 在这里指雪。季节后用 에，想把它设为话题可加 는。날씨 是天气，덥다 和 춥다 的变形回忆第 188 课。",
        "diagram": [
          "matrix",
          "天气写一句",
          [
            "话题",
            "봄에는",
            "春天这个时候"
          ],
          [
            "观察",
            "바람이 불어요",
            "刮风"
          ],
          [
            "更换季节",
            "여름／가을／겨울",
            "换季节后检查天气描述是否合适"
          ]
        ],
        "audio": {
          "text": "봄에는 바람이 불어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "contrast",
        "title": "衣服不和鞋帽用同一个动词",
        "display": "겨울에는 외투를 입어요.",
        "gloss": "冬天穿外套。",
        "body": "衣服用 입다，例如外套 외투；鞋袜用 신다；帽、眼镜、用伞用 쓰다。手套和戒指常用 끼다，领带和围巾常用 매다，背包用 메다。先看物件再选动词；后三组只在图上辨认，不抽查名词拼写。",
        "diagram": [
          "matrix",
          "从物件走到动词",
          [
            "옷 衣服",
            "입다",
            "规则 ㅂ，不换"
          ],
          [
            "신발／양말 鞋／袜",
            "신다",
            "穿在脚上"
          ],
          [
            "모자／안경／우산 帽／眼镜／伞",
            "쓰다",
            "现在 써요"
          ],
          [
            "장갑／반지 手套／戒指",
            "끼다",
            "戴在手上"
          ],
          [
            "넥타이／목도리 领带／围巾",
            "매다",
            "系在身上"
          ],
          [
            "배낭 背包",
            "메다",
            "把带子搭到肩上"
          ]
        ],
        "audio": {
          "text": "겨울에는 외투를 입어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "decompose",
        "title": "“味道”后面可以说甜、咸或淡",
        "display": "커피가 조금 써요.",
        "gloss": "咖啡有点苦。",
        "body": "맛 是味道；식혜 是甜米饮，김치 是泡菜，국 是汤。달다 甜、짜다 咸、싱겁다 淡、쓰다 苦、시다 酸、맵다 辣。淡的 ㅂ 改成 우，再并成 워；苦的 쓰다 和写字同形，都接成 써요，不同含义看主语。",
        "diagram": [
          "matrix",
          "先指一道食物，后描述一味",
          [
            "甜／咸／淡",
            "달아요／짜요／싱거워요",
            "觉得淡不等于没味觉"
          ],
          [
            "苦／酸／辣",
            "써요／셔요／매 + 워 + 요",
            "食物的实际感受"
          ],
          [
            "少量",
            "조금",
            "在谓语前说“有点”"
          ]
        ],
        "audio": {
          "text": "커피가 조금 써요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "text_analysis",
        "title": "四句就能写成一小段",
        "display": "저는 가을을 좋아해요.",
        "gloss": "我喜欢秋天。",
        "body": "先写最喜欢的季节；接天气；写自己穿戴或做什么；挑一种食物说味道。想补内容，用听音乐或走路。写完再逐句核对，别先背范文。普通礼貌句末尾用句号，词界按学过的规则留空。",
        "diagram": [
          "flow",
          "先列提纲再写正文",
          [
            "主意",
            "喜欢哪个季节",
            "只选一个"
          ],
          [
            "画面",
            "天气 + 穿戴或活动",
            "用能想象的动作"
          ],
          [
            "味道",
            "一道食物 + 一种口味",
            "可加程度词"
          ],
          [
            "落笔后",
            "检查词干、时态、空格",
            "修改后再读一遍"
          ]
        ],
        "audio": {
          "text": "저는 가을을 좋아해요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "形容词也能走条件形",
          "body": "像第 188 课一样，춥 改写为 추우，后面接 면；它不是现在结尾“冷呢”后再拼 면。用于写“天冷时我做什么”的一句，不要求每段都用条件。",
          "backStep": 2
        },
        {
          "title": "甜、淡和“不咸”差在哪",
          "body": "说 싱겁다 是说味道偏淡，有时暗示不够味。안 짜요 只否认咸度太高；如果你只是想礼貌地说不咸，不必把两句话当作同义。日语对照可关。",
          "backStep": 3
        },
        {
          "title": "自己念一遍找断裂",
          "body": "念时把衣着和口味分成两句。一口气念不顺，检查是不是把两句挤成一串。先要内容清楚，再追求顺口。不记录为口语评分。",
          "backStep": 4
        }
      ],
      "traps": [
        {
          "id": "weather-food",
          "title": "同一个中文“穿/戴”，先看物件",
          "body": "衣服、鞋袜、帽眼镜各有常用动词。选择行动时把物件和动词作为一个搭配回想。",
          "counterExample": "신발을 신다，不把鞋的动词换成穿衣用的 입다。",
          "backStep": 2
        },
        {
          "id": "taste-eu",
          "title": "苦与酸不要被读音牵着走",
          "body": "写“苦”想到字典形 쓰다，去 ㅡ 后接 어；“酸”是 시다，ㅣ 与 어 合为 ㅕ。",
          "counterExample": "苦 써요；酸 셔요。",
          "backStep": 3
        },
        {
          "id": "weather-essay",
          "title": "短文不用复制标准答案",
          "body": "每句负责不同的信息。先让另一个人看懂你喜欢什么、穿什么，再自查词尾。",
          "counterExample": "只反复说天气，读者仍不知道喜欢的食物。",
          "backStep": 4
        }
      ],
      "reference": [
        {
          "title": "这些搭配可查词典",
          "body": "国立国语院《韩国语基础词典》按义项区分 쓰다（苦／戴／打伞）、매다（系）和 메다（背）：https://krdict.korean.go.kr/。课内开放自评不是 TOPIK I 作文分数。",
          "backStep": 3
        }
      ]
    },
    "faq": [
      {
        "q": "“戴围巾”只能用 매다 吗？",
        "a": "系围巾可以说 목도리를 매다；日常也常说 목도리를 하다。图里列的是剪裁清楚、容易分开的搭配，不把其他自然说法统统判错。"
      },
      {
        "q": "我不喜欢范文中的季节，可以改吗？",
        "a": "开放短文由你选季节、衣服和食物。只需要把意思写清楚，固定词形小题才给指定素材。"
      },
      {
        "q": "80 字怎么数？",
        "a": "开放练习约 80 个韩文字母组合成的音节方块，不计空格和标点；70–90 是复查提醒，不是自动判分。"
      }
    ],
    "l1Trap": "不要用同一个动词翻译全部“穿、戴”，也不要把“味淡”直接当作“没有味道”。",
    "compareJa": {
      "text": "日语穿衣和鞋区分「着る／履く」。韩语同样分，但戴眼镜和撑伞在这里都用 쓰다，不强行一对一对照。",
      "examples": [
        [
          "冬にはコートを着ます。",
          "두꺼운 옷을 입어요."
        ],
        [
          "コーヒーが少し苦いです。",
          "커피가 조금 써요."
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "describe-shoes",
        "skill": "grammar",
        "backStep": 2,
        "trapId": "weather-food",
        "prompt": "“穿鞋”在给同龄朋友的日常回答里选哪句？",
        "audio": null,
        "choices": [
          {
            "text": "신발을 신어요.",
            "correct": true,
            "why": "鞋子跟脚上的动作搭配。",
            "backStep": 2
          },
          {
            "text": "신발을 입어요.",
            "correct": false,
            "why": "你把汉语的同一个“穿”照搬了。先看穿在哪个部位。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "신발을 써요.",
            "correct": false,
            "why": "你用成戴帽或用伞的动词。先找图里脚上物件的一行。回看第 2 步。",
            "backStep": 2
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "describe-soup",
        "skill": "grammar",
        "backStep": 3,
        "trapId": "taste-eu",
        "prompt": "哪一句报告“汤有点淡”，不是咸或辣？",
        "audio": null,
        "choices": [
          {
            "text": "국이 조금 싱거워요.",
            "correct": true,
            "why": "싱겁다 表示味道淡，并在元音词尾前变成 워。",
            "backStep": 3
          },
          {
            "text": "국이 조금 짜요.",
            "correct": false,
            "why": "你选成了偏咸。对照咸与淡是两个词。回看第 3 步。",
            "backStep": 3
          },
          {
            "text": "국이 조금 달아요.",
            "correct": false,
            "why": "你选成了有甜味。不要把味道的强弱等成甜不甜。回看第 3 步。",
            "backStep": 3
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "describe-food-content",
        "skill": "read",
        "backStep": 4,
        "trapId": "weather-essay",
        "prompt": "一段介绍已写“我喜欢冬天。冬天很冷。天冷穿厚衣服。”还能补哪类事实，才交代食物？",
        "audio": null,
        "choices": [
          {
            "text": "我喜欢喝某种饮料，它有点甜。",
            "correct": true,
            "why": "补了食物和具体味道，不重复天气。",
            "backStep": 4
          },
          {
            "text": "冬天我喜欢穿厚衣服。",
            "correct": false,
            "why": "你重复了衣服这一点。把最后一句写给食物。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "冬天因为热所以穿厚衣服。",
            "correct": false,
            "why": "你改变了前文的天气事实。保留原事实，然后写新信息。回看第 4 步。",
            "backStep": 4
          }
        ]
      }
    ],
    "production": {
      "id": "p1",
      "targetId": "weather-food",
      "trapId": "weather-food",
      "backStep": 3,
      "prompt": "只写一个口味句：“泡菜又辣又咸。”用 김치가，从 맵다 用 -고 接后面的 짜다；末句礼貌现在。",
      "accepted": [
        "김치가 맵고 짜요."
      ],
      "format": "sentence",
      "skill": "write",
      "inputMode": "ime",
      "tier": "transfer",
      "allowHintBeforeFirst": false,
      "hint": "保留题面指定的词义和时态。若卡住，可回看第 3 步的另一组例子，再作答。",
      "modelWhy": "-고 前保留“辣”的词干；句末的“咸”本来没有收音，直接变成礼貌形。",
      "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
      "rubric": [
        "保持题干指定的人物和动作。",
        "核对接续或事实；按正常词界分写。"
      ]
    },
    "revisit": [
      {
        "id": "d1",
        "targetId": "weather-food",
        "trapId": "weather-food",
        "backStep": 2,
        "prompt": "“夏天我戴眼镜。”用 여름에는、안경을、쓰다，礼貌现在，不写主语。",
        "accepted": [
          "여름에는 안경을 써요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 2 步的另一组例子，再作答。",
        "modelWhy": "不是穿衣的 입다。“戴”用 쓰다，写礼貌形时先按 ㅡ 处理。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      },
      {
        "id": "d4",
        "targetId": "weather-food",
        "trapId": "weather-food",
        "backStep": 3,
        "prompt": "“今天的汤有点酸。”用 오늘은、국이、조금、시다，省略其他成分，写礼貌现在句。",
        "accepted": [
          "오늘은 국이 조금 셔요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 3 步的另一组例子，再作答。",
        "modelWhy": "酸是 시다。ㅣ 加 어 缩成 ㅕ；不是表苦的 쓰다。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      },
      {
        "id": "d11",
        "targetId": "weather-food",
        "trapId": "weather-food",
        "backStep": 2,
        "prompt": "“冬天我穿袜子。”用 겨울에는、양말을、신다，礼貌现在，不另写主语。",
        "accepted": [
          "겨울에는 양말을 신어요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 2 步的另一组例子，再作答。",
        "modelWhy": "袜子也属于脚上穿的东西，和鞋一样跟 신다。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      }
    ],
    "repairVariants": [
      {
        "id": "v1",
        "targetId": "weather-food",
        "trapId": "weather-food",
        "backStep": 3,
        "prompt": "“昨天的咖啡有点苦。”用 어제、커피가、조금、쓰다，写礼貌过去。",
        "accepted": [
          "어제 커피가 조금 썼어요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 3 步的另一组例子，再作答。",
        "modelWhy": "先辨认口味义，再用 ㅡ 的过去做法。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ],
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "id": "v2",
        "targetId": "weather-food",
        "trapId": "weather-food",
        "backStep": 3,
        "prompt": "“米饮很甜。”用 식혜가、아주（很）、달다，写礼貌现在。",
        "accepted": [
          "식혜가 아주 달아요."
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 3 步的另一组例子，再作答。",
        "modelWhy": "食物甜这一义是 달다。-아요 是元音开头，此处不要把原生 ㄹ 丢掉。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ],
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-weather-food-describe-lex-01",
        "ko": "봄",
        "zh": "春天",
        "pos": "名词",
        "role": "receptive",
        "firstDemo": 1,
        "firstRequired": null,
        "collocation": "봄에",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-02",
        "ko": "여름",
        "zh": "夏天",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 1,
        "firstRequired": "d1",
        "collocation": "여름에는",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-particle-boda",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-03",
        "ko": "가을",
        "zh": "秋天",
        "pos": "名词",
        "role": "receptive",
        "firstDemo": 1,
        "firstRequired": null,
        "collocation": "가을을 좋아하다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-04",
        "ko": "겨울",
        "zh": "冬天",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 1,
        "firstRequired": "d11",
        "collocation": "겨울에는",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-particle-boda",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-05",
        "ko": "입다",
        "zh": "穿衣物",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "옷을 입다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-progressive-go-itta",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-06",
        "ko": "신다",
        "zh": "穿鞋袜",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "d11",
        "collocation": "양말을 신다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-progressive-go-itta",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-07",
        "ko": "쓰다",
        "zh": "戴帽或眼镜、打伞",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 2,
        "firstRequired": "d1",
        "collocation": "모자를 쓰다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-progressive-go-itta",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-08",
        "ko": "끼다",
        "zh": "戴手套或戒指",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "장갑을 끼다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-09",
        "ko": "매다",
        "zh": "系领带或围巾",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "넥타이를 매다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-10",
        "ko": "메다",
        "zh": "背，肩上挎",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "배낭을 메다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-11",
        "ko": "외투",
        "zh": "外套",
        "pos": "名词",
        "role": "receptive",
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "외투를 입다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-12",
        "ko": "국",
        "zh": "汤",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "d4",
        "collocation": "국이 시다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [
          195,
          199,
          202
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-13",
        "ko": "김치",
        "zh": "泡菜",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "p1",
        "collocation": "김치가 맵다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [
          195,
          199,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-14",
        "ko": "식혜",
        "zh": "甜米饮",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "v2",
        "collocation": "식혜가 달다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [
          195,
          199,
          202
        ],
        "observedRevisit": [],
        "needsExposure": true
      },
      {
        "id": "l1-weather-food-describe-lex-15",
        "ko": "달다",
        "zh": "甜",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "v2",
        "collocation": "음료가 달다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-formal-question-l-drop",
        "plannedRevisit": [],
        "observedRevisit": [],
        "needsExposure": true
      },
      {
        "id": "l1-weather-food-describe-lex-16",
        "ko": "짜다",
        "zh": "咸",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "p1",
        "collocation": "맛이 짜다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [
          195,
          199,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-17",
        "ko": "싱겁다",
        "zh": "淡，不够咸或不够有味",
        "pos": "形容词",
        "role": "receptive",
        "firstDemo": 3,
        "firstRequired": null,
        "collocation": "국이 싱겁다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-18",
        "ko": "쓰다",
        "zh": "苦（口味新义）",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "v1",
        "collocation": "커피가 쓰다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [
          195,
          199,
          202
        ],
        "observedRevisit": [],
        "needsExposure": true
      },
      {
        "id": "l1-weather-food-describe-lex-19",
        "ko": "시다",
        "zh": "酸（口味）",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "d4",
        "collocation": "맛이 시다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [
          195,
          199,
          202
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-weather-food-describe-lex-20",
        "ko": "맵다",
        "zh": "辣",
        "pos": "形容词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "p1",
        "collocation": "김치가 맵다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-irreg-b-basics",
        "plannedRevisit": [],
        "observedRevisit": []
      }
    ],
    "vocabNew": [
      {
        "ko": "봄",
        "zh": "春天",
        "pos": "名词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "여름",
        "zh": "夏天",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-particle-boda"
      },
      {
        "ko": "가을",
        "zh": "秋天",
        "pos": "名词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "겨울",
        "zh": "冬天",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-particle-boda"
      },
      {
        "ko": "입다",
        "zh": "穿衣物",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-progressive-go-itta"
      },
      {
        "ko": "신다",
        "zh": "穿鞋袜",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-progressive-go-itta"
      },
      {
        "ko": "쓰다",
        "zh": "戴帽或眼镜、打伞",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-progressive-go-itta"
      },
      {
        "ko": "끼다",
        "zh": "戴手套或戒指",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "매다",
        "zh": "系领带或围巾",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "메다",
        "zh": "背，肩上挎",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "외투",
        "zh": "外套",
        "pos": "名词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "국",
        "zh": "汤",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "김치",
        "zh": "泡菜",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "식혜",
        "zh": "甜米饮",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "달다",
        "zh": "甜",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-formal-question-l-drop"
      },
      {
        "ko": "짜다",
        "zh": "咸",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "싱겁다",
        "zh": "淡，不够咸或不够有味",
        "pos": "形容词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "쓰다",
        "zh": "苦（口味新义）",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "시다",
        "zh": "酸（口味）",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "맵다",
        "zh": "辣",
        "pos": "形容词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-irreg-b-basics"
      }
    ],
    "writingPractice": {
      "version": 1,
      "id": "weather-diary",
      "title": "我最喜欢的季节和食物",
      "officialEvidence": false,
      "targetLength": {
        "min": 70,
        "max": 90,
        "unit": "hangul-syllables"
      },
      "prompt": "用韩语写一段约 80 个韩文字块的短文。自己选季节和食物，写下亲身观察：天气怎样，你穿什么或做什么，食物是什么、味道怎样。不能只抄例句。",
      "plan": [
        "先选一个季节，再选一道喜欢吃或喝的东西。",
        "列四格：喜欢的季节、当时的天气、我的穿戴或活动、食物及味道。",
        "挑自己会用的词。可在开着第 3 步词表时起草，但还未看范文。",
        "写 4–6 句，写不够时补一个真实的时间、地点、动作或感觉。"
      ],
      "criteria": [
        {
          "id": "content",
          "question": "没有看题的读者能说出你的季节和一道食物吗？",
          "howToFix": "最后补食物名称和味道，不重复写天气。"
        },
        {
          "id": "pairing",
          "question": "鞋、衣服、帽子与各自的动词配对了吗？",
          "howToFix": "圈物件，再看第 2 步搭配；如果你写活动而没写衣着，此项略过。"
        },
        {
          "id": "forms",
          "question": "描述天气或口味时，先找对了词干再接词尾吗？",
          "howToFix": "给每句最后一个词画线，用第 192 课四步检查。"
        },
        {
          "id": "spacing",
          "question": "助词贴着前词，词之间留空、句末加句号了吗？",
          "howToFix": "把话题词、时间短语和谓语各圈出来。按“词＋助词、空格、下一个词”的顺序自查。"
        },
        {
          "id": "reader",
          "question": "每句有清楚的停顿，句子之间不互相矛盾吗？",
          "howToFix": "逐句读给自己听。若改了季节，连带检查天气、衣着和时段。"
        }
      ],
      "initialDraft": {
        "text": "저는 겨울을 좋아해요. 날씨가 차다. 모자를 입어요. 커피를 마셔요.",
        "note": "这里明确了季节，却没交代食物味道；天气一句还留在词典形，帽子也不能用穿衣动词。初稿供订正，不是标准拼写示范。"
      },
      "example": {
        "text": "저는 겨울을 좋아해요. 겨울에는 눈이 자주 와요. 모자를 쓰고 외투를 입어요. 저녁에는 집에서 음악을 듣고 커피를 마셔요. 커피는 조금 쓰지만 좋아해요. 토요일에는 집 앞에서 친구와 걸어요.",
        "note": "范例只展示怎样让四类事实都清楚。你可以写另一个季节，更换动作和食物，无须与这段相同。"
      },
      "revisionNotes": [
        "第 2 句：把天气写成具体场景。“下雪”示范了能看见的情况。若改写“冷”，应从 춥 先变为 추우 再接礼貌词尾。",
        "第 3 句：帽子用 쓰다；厚衣服再用入衣的动词。",
        "最后：补咖啡的味道和真实生活细节，而不是靠重复来凑字数。",
        "看过范例就标为已看；可以据此改稿，但不能把仿写标为独立首稿。"
      ]
    }
  },
  // Lesson 194 · l1-scene-phone-msg
  {
    "lessonNo": 194,
    "lessonId": "l1-scene-phone-msg",
    "stage": "topik1-1",
    "unitId": "u1-13",
    "edition": 1,
    "title": "接电话、读通知：只抓下一步",
    "focus": "区分电话开场、确认找谁、听不清求助、号码拨错；提取通知的人、时间、地点和动作。",
    "goal": "独立听两段留言并完成两条通知的行动判断，不依赖从中文题面猜录音。",
    "prerequisites": [
      "l1-numbers-clinic",
      "l1-honorific-vocab",
      "l1-irreg-d-basics"
    ],
    "register": [
      "해요체",
      "합니다체"
    ],
    "examMapping": {
      "topikLevel": 1,
      "itemTypes": [
        "TOPIK I 基础语汇、语法和语境理解",
        "课内书写为自练，不计 TOPIK I 笔试分数"
      ]
    },
    "steps": [
      {
        "stepNo": 1,
        "kind": "scene_demo",
        "title": "开头听糊了，先确定对方找谁",
        "display": "여보세요? 은지 씨 계세요?",
        "gloss": "喂？恩智在吗？",
        "body": "接电话说 여보세요?。名字后加 씨，是这类同事或成年熟人间的称呼。问这位尊敬的人在不在，用 계세요?。如果对方是老师，地址栏写职业也可当面称 선생님，不给老师套 씨。",
        "diagram": [
          "parts",
          "电话两步",
          [
            "开场",
            "여보세요?",
            "只在通话场景练"
          ],
          [
            "找人",
            "名字＋씨＋계세요?",
            "本课姓名按题签给出"
          ]
        ],
        "audio": {
          "text": "여보세요? 은지 씨 계세요?",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 2,
        "kind": "boundary",
        "title": "听不清和打错号，是两件事",
        "display": "잘 안 들려요.",
        "gloss": "不太听得清。",
        "body": "听不清，用 잘 안 들려요。可以再请对方说慢些：다시 천천히 말해 주세요。接到打错的号码，可以说 전화 잘못 거셨습니다。它是礼貌提醒“您拨错电话了”，只认整句，不拆来造新词形。",
        "diagram": [
          "register",
          "遇见哪种障碍，选哪句话",
          [
            "声音不清楚",
            "잘 안 들려요.",
            "再请对方重复"
          ],
          [
            "拨错对方",
            "전화 잘못 거셨습니다.",
            "提醒对方核号码"
          ],
          [
            "声音断续",
            "先重复听人名、时间、地点",
            "不要猜开头吞掉的音"
          ]
        ],
        "audio": {
          "text": "잘 안 들려요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 3,
        "kind": "text_analysis",
        "title": "读营业时间，只找什么时候能去",
        "display": "가게는 오전 열 시부터 오후 여섯 시까지 열어요.",
        "gloss": "商店上午十点开门，下午六点关门。",
        "body": "오전 上午，오후 下午。부터 起点，까지 终点。公告先看哪天有效，再看开门和结束时间。점심시간 是午休，문을 닫다 是关门。不要把示范里的时段当成所有商店的规则。",
        "diagram": [
          "timeline",
          "把时间摆出来",
          [
            "开始",
            "오전 열 시부터",
            "从上午十点起"
          ],
          [
            "结束",
            "오후 여섯 시까지",
            "到下午六点"
          ],
          [
            "行动",
            "先找当天有没有例外",
            "再找真正开放的时段"
          ]
        ],
        "audio": {
          "text": "가게는 오전 열 시부터 오후 여섯 시까지 열어요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      },
      {
        "stepNo": 4,
        "kind": "text_analysis",
        "title": "包裹和聚会：把自己要做的事圈出来",
        "display": "소포는 내일 오전에 받아요.",
        "gloss": "包裹明天上午收。",
        "body": "소포 是邮寄包裹；문 앞 是门前；연락하다 是联系。读到时间地点后再问动作：去碰面、签收，还是打电话？听留言也按四栏记。没有说清一栏就先空着，别用常识补。",
        "diagram": [
          "matrix",
          "用一张便条存四个信息",
          [
            "人",
            "谁留话、在找谁",
            "专名不拿来猜性别"
          ],
          [
            "时间／地点",
            "什么时候，在哪里",
            "上午与下午别对调"
          ],
          [
            "行动",
            "要接、等、去还是回复",
            "只填材料真的说了的动作"
          ]
        ],
        "audio": {
          "text": "소포는 내일 오전에 받아요.",
          "clipId": null,
          "blind": false,
          "speed": [
            "1.0",
            "0.8"
          ],
          "evidence": false
        }
      }
    ],
    "layers": {
      "deepDive": [
        {
          "title": "听不清不等于不会听",
          "body": "电话把声音变窄，可能漏掉开头的一点音。第一遍只记“是什么事”，第二遍核时间地点，再把空的那项写成“想问的事”。无法播放时做书面通知，不算听力通过。",
          "backStep": 2
        },
        {
          "title": "听和听得见不是一个动词",
          "body": "第 191 课的 듣다 是听；此处 들리다 表示听得见。잘 안 들려요 先作为求助句来用，不要求把它还原成 듣다 再变。",
          "backStep": 2
        },
        {
          "title": "朗读自查不等于电话实战",
          "body": "把题面给的对方名字换成自己熟悉的名字，自己说开场与找人句，再播放第 1 步音频检查。合成语音可以练，不冒充真人。",
          "backStep": 1
        }
      ],
      "traps": [
        {
          "id": "phone-notice",
          "title": "只填文本或录音真的给出的信息",
          "body": "听到数字不等于知道是上午还是下午；找明确的 오전 或 오후，再归入一栏。",
          "counterExample": "晚上五点不能当成上午五点。",
          "backStep": 3
        },
        {
          "id": "phone-audio",
          "title": "听不清，不先说打错",
          "body": "用求重复的句子。号码确实属于别人时，才用拨错提醒。",
          "counterExample": "잘 안 들려요 不等于您打错电话。",
          "backStep": 2
        },
        {
          "id": "phone-package",
          "title": "地点不是接收动作",
          "body": "문 앞 是放置地点；받다 是接收。看要求当面接还是事后查看。",
          "counterExample": "没有接收时间就不要给自己补一个。",
          "backStep": 4
        }
      ],
      "reference": [
        {
          "title": "素材与考试边界",
          "body": "本课原创电话和通知；短句听辨对应 TOPIK I 听意思、读公告找事实。合成材料不计真人盲听验收；原稿需母语者听审。",
          "backStep": 4
        }
      ]
    },
    "faq": [
      {
        "q": "为什么打招呼不用问对方身体好吗？",
        "a": "电话里的 여보세요 是确认通话和引起对方注意，不等于当面见面问好。"
      },
      {
        "q": "能直接叫老师“名字＋씨”吗？",
        "a": "本课跟同辈确认名字可用 씨。对老师用职位称呼更稳妥。"
      },
      {
        "q": "계셔요 也是对的吗？",
        "a": "是，国立国语院把 시어요 缩成 셔요 与 세요 都认可。本课展示常见的 계세요，也接受同一问题用 계셔요。"
      },
      {
        "q": "资料写“上午六点”可以理解成晚上吗？",
        "a": "不能。先把上午和下午圈出来，再抄数字。十点等时间用固有数词，复习第 155 课。"
      }
    ],
    "l1Trap": "不能因为中文通知习惯先交代原因就凭原因猜行动。把人、时间、地点、动词分别核对。",
    "compareJa": {
      "text": "日语「もしもし」和韩语 여보세요 都是电话场景；韩语称呼对方与礼貌词尾还要按人物关系判断。",
      "examples": [
        [
          "もしもし、ウンジさんはいらっしゃいますか。",
          "여보세요? 은지 씨 계세요?"
        ]
      ]
    },
    "checks": [
      {
        "id": "c1",
        "tier": "recall",
        "targetId": "phone-person-present",
        "skill": "grammar",
        "backStep": 1,
        "trapId": "phone-notice",
        "prompt": "你拨给同龄同事，接通后只想问“恩智在吗？”哪项合适？",
        "audio": null,
        "choices": [
          {
            "text": "은지 씨 계세요?",
            "correct": true,
            "why": "名字明确，询问的是受尊重的人在不在。",
            "backStep": 1
          },
          {
            "text": "은지 씨 잘못 거셨습니다.",
            "correct": false,
            "why": "你把询问对象换成了提醒拨错。这个场景没有号码错误。回看第 1 步。",
            "backStep": 1
          },
          {
            "text": "은지 씨 있어요?",
            "correct": false,
            "why": "你在找人时没有用本题要求的尊敬称呼。先看人物使用 계시 的条件。回看第 1 步。",
            "backStep": 1
          }
        ]
      },
      {
        "id": "c2",
        "tier": "recall",
        "targetId": "phone-audio-problem",
        "skill": "grammar",
        "backStep": 2,
        "trapId": "phone-audio",
        "prompt": "你确认找对人了，但通话断断续续，哪句说明声音问题？",
        "audio": null,
        "choices": [
          {
            "text": "잘 안 들려요.",
            "correct": true,
            "why": "说明听不清，请对方再说一次。",
            "backStep": 2
          },
          {
            "text": "전화 잘못 거셨습니다.",
            "correct": false,
            "why": "你说成号码打错。先区分号码和声音两种问题。回看第 2 步。",
            "backStep": 2
          },
          {
            "text": "다시 전화하지 마세요.",
            "correct": false,
            "why": "你变成阻止对方再联系。这个场景需要继续听，不是请停止通话。回看第 2 步。",
            "backStep": 2
          }
        ]
      },
      {
        "id": "c3",
        "tier": "recall",
        "targetId": "notice-delivery-time",
        "skill": "read",
        "backStep": 4,
        "trapId": "phone-package",
        "prompt": "읽기 文字缩印：소포는 오늘 오후에 와요. 오전에는 집에 안 와요. 题面要求自己在送达时接件，应选哪个时段？",
        "audio": null,
        "choices": [
          {
            "text": "今天下午",
            "correct": true,
            "why": "按 첫句的 오늘 오후 安排；第二句否认上午。",
            "backStep": 4
          },
          {
            "text": "今天上午",
            "correct": false,
            "why": "你漏看时间前的 오전에 在否定句里。先圈 안，再读两句的时间。回看第 4 步。",
            "backStep": 4
          },
          {
            "text": "明天下午",
            "correct": false,
            "why": "你认对时段但读错日期。比较 오늘 和 내일。回看第 4 步。",
            "backStep": 4
          }
        ]
      }
    ],
    "production": {
      "id": "p1",
      "targetId": "phone-notice",
      "trapId": "phone-notice",
      "backStep": 1,
      "prompt": "你电话里找同龄人“志秀”，用 지수 씨 和 계시다。只写实际询问对方在不在的话，采用日常礼貌尊称，末尾写问号。",
      "accepted": [
        "지수 씨 계세요?",
        "지수 씨 계셔요?"
      ],
      "format": "sentence",
      "skill": "write",
      "inputMode": "ime",
      "tier": "transfer",
      "allowHintBeforeFirst": false,
      "hint": "保留题面指定的词义和时态。若卡住，可回看第 1 步的另一组例子，再作答。",
      "modelWhy": "人称接 씨，问的是人的在场情况；用尊称存在词。",
      "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
      "rubric": [
        "保持题干指定的人物和动作。",
        "核对接续或事实；按正常词界分写。"
      ]
    },
    "revisit": [
      {
        "id": "d1",
        "targetId": "phone-notice",
        "trapId": "phone-notice",
        "backStep": 1,
        "prompt": "给学校打电话，问“金老师现在在学校吗？”用 김 선생님、지금、학교에、계시다，写日常礼貌尊称问句。",
        "accepted": [
          "김 선생님 지금 학교에 계세요?",
          "김 선생님 지금 학교에 계셔요?"
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 1 步的另一组例子，再作答。",
        "modelWhy": "问人的在场情况；用职位称呼老师，不套 씨。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      },
      {
        "id": "d4",
        "targetId": "phone-notice",
        "trapId": "phone-notice",
        "backStep": 1,
        "prompt": "打电话找同事，问“秀英今天下午在公司吗？”用 수영 씨、오늘 오후에、회사에、계시다，只写一个日常礼貌尊称问句。",
        "accepted": [
          "수영 씨 오늘 오후에 회사에 계세요?",
          "수영 씨 오늘 오후에 회사에 계셔요?"
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 1 步的另一组例子，再作答。",
        "modelWhy": "确认的是在不在公司，用人的尊称词；不要把存在地点写成动作地点。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      },
      {
        "id": "d11",
        "targetId": "phone-notice",
        "trapId": "phone-notice",
        "backStep": 1,
        "prompt": "接通电话后，你问“敏秀在办公室吗？”只写问句，给定 민수 씨、사무실에（在办公室）、계시다。日常礼貌尊称。",
        "accepted": [
          "민수 씨 사무실에 계세요?",
          "민수 씨 사무실에 계셔요?"
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "spaced",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 1 步的另一组例子，再作答。",
        "modelWhy": "问人的位置，不是拥有物品。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ]
      }
    ],
    "repairVariants": [
      {
        "id": "v1",
        "targetId": "phone-notice",
        "trapId": "phone-notice",
        "backStep": 1,
        "prompt": "电话接通后问“秀珍在家吗？”给定 수진 씨、집에 和 계시다，日常礼貌尊称，只写一个问句。",
        "accepted": [
          "수진 씨 집에 계세요?",
          "수진 씨 집에 계셔요?"
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 1 步的另一组例子，再作答。",
        "modelWhy": "词尾同时顾到被问的人和话语礼貌。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ],
        "use": "same-target-repair",
        "changeType": "lexical"
      },
      {
        "id": "v2",
        "targetId": "phone-notice",
        "trapId": "phone-notice",
        "backStep": 1,
        "prompt": "致电学习小组联系人，问“仁浩在图书馆吗？”用 인호 씨、도서관에、계시다。只写日常礼貌尊称问句。",
        "accepted": [
          "인호 씨 도서관에 계세요?",
          "인호 씨 도서관에 계셔요?"
        ],
        "format": "sentence",
        "skill": "write",
        "inputMode": "ime",
        "tier": "recall",
        "allowHintBeforeFirst": false,
        "hint": "保留题面指定的词义和时态。若卡住，可回看第 1 步的另一组例子，再作答。",
        "modelWhy": "地点后写静态 에，句尾使用日常礼貌尊称。",
        "acceptableNotes": "写本题指定的礼貌体与时态；本槽检查指定词形或信息，不评价其他自然说法。",
        "rubric": [
          "保持题干指定的人物和动作。",
          "核对接续或事实；按正常词界分写。"
        ],
        "use": "same-target-repair",
        "changeType": "lexical"
      }
    ],
    "vocabLedger": [
      {
        "id": "l1-scene-phone-msg-lex-01",
        "ko": "여보세요",
        "zh": "喂？电话开场",
        "pos": "整块",
        "role": "chunk_only",
        "firstDemo": 1,
        "firstRequired": null,
        "collocation": "여보세요?",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-02",
        "ko": "계시다",
        "zh": "受尊敬的人在某处",
        "pos": "动词",
        "role": "productive",
        "firstDemo": 1,
        "firstRequired": "p1",
        "collocation": "이름＋씨＋계세요?",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-honorific-vocab",
        "plannedRevisit": [
          195,
          199,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-03",
        "ko": "씨",
        "zh": "放在成人同辈姓名后的称呼",
        "pos": "称谓",
        "role": "productive",
        "firstDemo": 1,
        "firstRequired": "p1",
        "collocation": "이름＋씨",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-pronouns-names",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-04",
        "ko": "잘 안 들려요",
        "zh": "听不清",
        "pos": "整块",
        "role": "chunk_only",
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "잘 안 들려요.",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-05",
        "ko": "전화 잘못 거셨습니다",
        "zh": "您拨错电话了",
        "pos": "整块",
        "role": "chunk_only",
        "firstDemo": 2,
        "firstRequired": null,
        "collocation": "전화 잘못 거셨습니다.",
        "register": "합니다체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-06",
        "ko": "오전",
        "zh": "上午",
        "pos": "名词",
        "role": "receptive",
        "firstDemo": 3,
        "firstRequired": null,
        "collocation": "오전 아홉 시",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-telling-time",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-07",
        "ko": "오후",
        "zh": "下午",
        "pos": "名词",
        "role": "productive",
        "firstDemo": 3,
        "firstRequired": "d4",
        "collocation": "오후 다섯 시",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-telling-time",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-08",
        "ko": "점심시간",
        "zh": "午餐时间；午休",
        "pos": "名词",
        "role": "receptive",
        "firstDemo": 3,
        "firstRequired": null,
        "collocation": "점심시간에 닫다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-09",
        "ko": "열다",
        "zh": "开门",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 3,
        "firstRequired": null,
        "collocation": "가게가 열다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-formal-question-l-drop",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-10",
        "ko": "소포",
        "zh": "邮寄包裹",
        "pos": "名词",
        "role": "receptive",
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "소포를 받다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=49257",
        "reviewOf": null,
        "plannedRevisit": [
          195,
          199,
          201
        ],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-11",
        "ko": "문 앞",
        "zh": "门前",
        "pos": "方位",
        "role": "receptive",
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "문 앞에",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-position-nouns",
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-12",
        "ko": "연락하다",
        "zh": "联系",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "전화로 연락하다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": null,
        "plannedRevisit": [],
        "observedRevisit": []
      },
      {
        "id": "l1-scene-phone-msg-lex-13",
        "ko": "받다",
        "zh": "接收",
        "pos": "动词",
        "role": "receptive",
        "firstDemo": 4,
        "firstRequired": null,
        "collocation": "소포를 받다",
        "register": "해요체",
        "source": "https://krdict.korean.go.kr/",
        "reviewOf": "l1-haeyo-ayo",
        "plannedRevisit": [],
        "observedRevisit": []
      }
    ],
    "vocabNew": [
      {
        "ko": "여보세요",
        "zh": "喂？电话开场",
        "pos": "整块",
        "role": "chunk_only",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "계시다",
        "zh": "受尊敬的人在某处",
        "pos": "动词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-honorific-vocab"
      },
      {
        "ko": "씨",
        "zh": "放在成人同辈姓名后的称呼",
        "pos": "称谓",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-pronouns-names"
      },
      {
        "ko": "잘 안 들려요",
        "zh": "听不清",
        "pos": "整块",
        "role": "chunk_only",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "전화 잘못 거셨습니다",
        "zh": "您拨错电话了",
        "pos": "整块",
        "role": "chunk_only",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "오전",
        "zh": "上午",
        "pos": "名词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-telling-time"
      },
      {
        "ko": "오후",
        "zh": "下午",
        "pos": "名词",
        "role": "productive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-telling-time"
      },
      {
        "ko": "점심시간",
        "zh": "午餐时间；午休",
        "pos": "名词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "열다",
        "zh": "开门",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-formal-question-l-drop"
      },
      {
        "ko": "소포",
        "zh": "邮寄包裹",
        "pos": "名词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "문 앞",
        "zh": "门前",
        "pos": "方位",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-position-nouns"
      },
      {
        "ko": "연락하다",
        "zh": "联系",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null
      },
      {
        "ko": "받다",
        "zh": "接收",
        "pos": "动词",
        "role": "receptive",
        "hanja": null,
        "reading": null,
        "ruleRef": null,
        "reviewOf": "l1-haeyo-ayo"
      }
    ],
    "audioPractice": {
      "source": "tts",
      "evidence": false,
      "items": [
        {
          "id": "phone-1",
          "backStep": 2,
          "prompt": "留言 A：听一整段。选择与留言相符的便条：什么时候、在哪里、接下来做什么？",
          "script": "여보세요? 저는 민지예요. 오늘 오후에는 못 만나요. 오늘은 학교에 있어요. 내일 오후 세 시에 도서관 앞에서 만나요. 오늘은 도서관에 가지 마세요. 내일은 도서관 앞에 오세요. 세 시에 만나요. 이 말을 들으면 저한테 전화해 주세요.",
          "translation": "喂？我是敏智。今天下午见不了。我今天在学校。明天下午三点在图书馆门前见。今天不用去；明天到门前来，三点见。听到这条留言后请给我打电话。",
          "choices": [
            {
              "label": "明天下午三点／图书馆门前／回电话",
              "feedback": "听到新时间是“明天”，见面的地点在图书馆门前，另有回电话的请求。"
            },
            {
              "label": "今天下午三点／图书馆门前／回电话",
              "feedback": "开头说今天不能见面；重听两次提到“三点”的位置。"
            },
            {
              "label": "明天下午三点／图书馆里面／回电话",
              "feedback": "地点是“门前”，不是“里面”；重听地名后面的方位词。"
            },
            {
              "label": "明天下午三点／图书馆门前／发短信",
              "feedback": "最后说的是打电话；不要用自己偏好的回复方式填答案。"
            }
          ],
          "correctIndex": 0
        },
        {
          "id": "phone-2",
          "backStep": 4,
          "prompt": "留言 B：听一整段。选择与留言相符的便条：什么时候、在哪里、接下来做什么？",
          "script": "여보세요? 소포가 있어요. 오늘 오전에 집에 갔어요. 집에 아무도 없었어요. 오늘 오후 다섯 시에 다시 갈 거예요. 집 앞에서 만나요. 오후 다섯 시에 집 앞에서 소포를 받으세요. 다섯 시에 집에 없으면 저한테 전화해 주세요. 고맙습니다.",
          "translation": "喂？有您的邮寄包裹。今天上午到过您家，当时家里没人。我今天下午五点再去。我们在家门口碰面，下午五点请在家门口接邮寄包裹。五点不在家的话，请给我打电话。谢谢。",
          "choices": [
            {
              "label": "今天上午五点／家门口／当面接件",
              "feedback": "上午是上一次尝试送达。第二次送来的时间是今天下午。"
            },
            {
              "label": "今天下午五点／家里／现场收件",
              "feedback": "碰面的地点说了两遍；是在家门口，不是室内。"
            },
            {
              "label": "今天下午五点／家门口／当面接件",
              "feedback": "听到了再次送的时间、会合地点和交接动作。只有不在家才需要打电话。"
            },
            {
              "label": "今天下午五点／家门口／直接先打电话",
              "feedback": "打电话有条件：如果五点不在家。人在家的下一步是按时收件。"
            }
          ],
          "correctIndex": 2
        }
      ]
    },
    "readingPractice": {
      "version": 1,
      "kind": "notice-actions",
      "officialEvidence": false,
      "items": [
        {
          "id": "notice-shop",
          "backStep": 3,
          "prompt": "星期六想去买东西，哪一个时间可以进店？",
          "text": "가게 안내. 토요일에는 오전 열한 시에 문을 열어요. 오후 네 시에 문을 닫아요. 열두 시부터 한 시까지 점심시간이에요. 점심시간에는 문을 닫아요.",
          "translation": "商店公告：周六上午十一点开门，下午四点关门；十二点到一点午休，午休关门。",
          "choices": [
            {
              "label": "上午十点半",
              "feedback": "开门是十一点，十点半还没到。"
            },
            {
              "label": "中午十二点半",
              "feedback": "仍在明确关闭的午休时段。"
            },
            {
              "label": "下午两点",
              "feedback": "已过午休，又还没达到关门时间。"
            }
          ],
          "correctIndex": 2
        },
        {
          "id": "notice-parcel",
          "backStep": 4,
          "prompt": "读送件通知。收件人回家后先去哪里？",
          "text": "안녕하세요? 소포는 문 앞에 없어요. 오늘 오후 여섯 시까지 가게에 있어요. 집에 오면 가게에 오세요. 여기에서 받으세요.",
          "translation": "您好。邮寄包裹不在门前。今天下午六点前在店里。回家后请到店里来，在这里取件。",
          "choices": [
            {
              "label": "到店里取",
              "feedback": "末句让你在“这里”收件，上一句的地点就是商店。"
            },
            {
              "label": "回家后只查大门外",
              "feedback": "第一句已经否认门前有邮寄包裹。"
            },
            {
              "label": "等过下午六点后再去店里",
              "feedback": "下午六点是能取件的终点，不是开始时间。"
            }
          ],
          "correctIndex": 0
        }
      ]
    }
  }
]
