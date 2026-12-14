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
      { ko: '시작하다', pos: '动词', zh: '开始', role: 'productive', hanja: '始作', reading: '[시작카다]', ruleRef: '标准发音法第 12 条（送气化）' },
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
        body: '上个单元学的是日常礼貌体 해요체，今天解锁韩语另一大礼貌支柱——正式体 하십시오체！先看动词/形容词词干没有收音的情况（如 가다、보다、시작하다、준비하다）：只要把 ㅂ 放进词干末格底下当收音，后面再接 니다 即可！于是 가다 → 갑니다.、시작하다 → 시작합니다.。读音上因为 ㅂ 撞上后面的 ㄴ，自动发生你在 S31 和专题 R11 学过的鼻音化，全部顺口读成 [ㅁ니다]（[시작캄니다]），千万别硬念成 [ㅂ니다]！',
        diagram: [
          'flow',
          '无收音词干变正式陈述体',
          ['词典形', '시작하다（去 다 剩 시작하-）', '末格 하 无收音'],
          ['挂上 -ㅂ니다', '하 + ㅂ → 합，再接 니다', '시작합니다.'],
          ['实际发音', 'ㅂ 遇 ㄴ 鼻音化为 ㅁ', '读作 [시작캄니다]']
        ],
        audio: demoAudio('수업을 시작합니다.')
      },
      {
        stepNo: 2,
        kind: 'morphology',
        title: '有收音词干：底下占满了，直接接 -습니다',
        display: '밥을 먹습니다.',
        gloss: '吃饭。',
        body: '如果词干最后一格底下已经有收音（如 먹다 吃、읽다 读、받다 收、좋다 好、있다 有），没地方再塞 ㅂ 了，怎么办？直接整块接上 -습니다 就搞定！먹다 → 먹습니다.、좋다 → 좋습니다.、있다 → 있습니다.。完全不用像 해요체 那样判断阴阳元音，也不用考虑元音缩约，反而省心得多！',
        diagram: [
          'parts',
          '正式体只需看“有没有收音”，不看阴阳元音',
          ['词干类型', '接续形式', '示范例句'],
          ['无收音词干', '词干 + -ㅂ니다', '수업을 시작합니다.'],
          ['有收音词干', '词干 + -습니다', '밥을 먹습니다.']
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
          body: '只有词干末格无收音时才能把 ㅂ 挂到末格底下成 -ㅂ니다；已有收音（如 먹-、읽-、받-）必须接 -습니다。绝不能写成 먹ㅂ니다 或 가습니다。',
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
        prompt: '听见新闻播报“开始上课”读作 [수어블 시작캄니다]，正确的韩文拼写是哪一项？',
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
  }
]
