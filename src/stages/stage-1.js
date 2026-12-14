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
          body: '只看名词最后一格有没有底下的收音：有收音用有收音组，无收音用无收音组，别看前面几格。',
          counterExample: '小狗末格无收音配无收音标记；熊末格有收音配闭音节标记。',
          backStep: 3
        },
        {
          id: 'svo-space',
          title: '把动作夹到中间，或把助词空开写',
          body: '韩语中性完整句把动作放句末，助词必须紧贴名词，不能在名词与助词之间加空格。',
          counterExample: '不要照中文把“看”夹在两个动物中间，也不要把助词空开。',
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
        body: '韩语词典里，以 다 结尾的词分成两大阵营：动词（동사）表示看得见或做出来的动作变化，比如看、睡觉、读、喝；形容词（형용사）表示事物的大小、好坏、贵贱等性质状态，比如大、小、好、便宜。',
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
        body: '和英语不同，韩语形容词不需要前面硬加“是（be）”就能直接做句子的谓语——就像阶段 0 的 나무가 커요.（树大）。另外，现阶段我们先把已知词义的词典形拆清词干、分清动形，下一单元再学怎样从任意词干推导出礼貌体。',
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
          counterExample: '“看”的词干只取首格，不带尾巴；“小”的词干也只取首格。',
          backStep: 1
        },
        {
          id: 'pos-confusion',
          title: '把表示状态性质的词错判为动词',
          body: '判断动形先想中文画面：能不能“主动去做这个动作”？睡觉、读书、喝水是动作；大、小、好、便宜描述特征或感受，属于形容词。',
          counterExample: '“好”是形容词；后面学到的“喜欢”才是动词。',
          backStep: 2
        },
        {
          id: 'sound-spelling-mix',
          title: '按读音把 좋다 错拼成 조타',
          body: 'ㅎ 撞上 ㄷ 读作送气音是嘴里的连读规律，查词和写字必须保留词干原收音 ㅎ。',
          counterExample: '写原收音 ㅎ，读送气音；双收音 ㄺ 也始终保留原字形。',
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
          body: '在韩语语法里，-이다（是）是附着在名词后的助词，所以必须紧贴名词不空格；而 아니다（不是）是一个独立的形容词，前面要带补语助词，所以名词连助词和否定谓语之间必须空一格。',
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
          body: '否定句里名词后必须贴主格助词，然后再空一格写否定谓语；肯定句尾则紧贴名词不空格。',
          counterExample: '否定句有空格，肯定判断句不留空格。',
          backStep: 1
        },
        {
          id: 'copula-coda-mix',
          title: '肯定与否定句的收音规则搞混',
          body: '有收音配闭音节形式，无收音配开音节形式，只看名词最后一格。',
          counterExample: '公司职员末格有收音，护士末格无收音。',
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
    l1Trap: '中文“不是学生”只需在“是”前加“不”，初学者容易照搬写成 안 학생이에요；韩语名词判断句绝不用 안，必须用独立否定谓语。',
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
          title: '照搬中文“有+宾语”误贴宾格助词',
          body: '存在词和反义词前面绝不能用宾格助词，必须换成主格助词。',
          counterExample: '时间后贴主格助词才对，贴宾格助词是常见中式病句。',
          backStep: 4
        },
        {
          id: 'eopseoyo-spell',
          title: '按读音把 없어요 误拼成 업써요',
          body: '双收音 ㅄ 遇元音连读发紧音，但词干原貌永远保留双收音。',
          counterExample: '书写永远保留双收音，绝不把连读紧音写进纸面。',
          backStep: 2
        },
        {
          id: 'an-itta-error',
          title: '生造“안 있어요”表示没有',
          body: '“有”有专属反义词“没有”，直接换反义词，不要在前面加否定副词。',
          counterExample: '没时间直接换用反义存在词，不加否定副词。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '这里标 있다 是形容词，听说它有时也算动词？',
        a: '非常敏锐！表示“拥有”或某物静止“存在”时它按形容词规律走；当表示人主动“待在某处”时（3 级书面体会细讲）可作动词。1 级先记清“前贴主格助词，不用宾格”这一条黄金法则即可。'
      },
      {
        q: '시계 的 계 可以读成 [게] 吗？',
        a: '可以！韩国标准发音法第 5 条明确容许非词首的 계 读作 [게]，所以两种读法都标准，但书写必须保留 계。'
      }
    ],
    l1Trap: '中文母语者把“有书/没时间”里的“书/时间”当成宾语，最容易误贴宾格助词；务必记死存在与拥有句前面一律用主格助词！',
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
          body: '对陌生人、新同学或老师绝不能用平语第二人称或广告/吵架用词；请改用全名加平辈称呼、头衔或直接省略主语。',
          counterExample: '面对新同学不直呼平语“你”，改用姓名加平辈称呼或直接发问。',
          backStep: 2
        },
        {
          id: 'surname-ssi-trap',
          title: '对老师贴平辈称呼，或只用“单姓 + 平辈称呼”当面叫人',
          body: '平辈称呼不用于老师/长辈，也不单独跟在单姓后面当面叫人；称呼老师请用姓或全名加空格接老师头衔。',
          counterExample: '不要对金老师只叫单姓加平辈称呼，要改叫敬称头衔。',
          backStep: 3
        },
        {
          id: 'name-title-space',
          title: '称呼头衔与姓名之间漏空格',
          body: '按正字法规范，人名与称呼词或头衔之间留一格空格；但全名本身姓和名连写不空格。',
          counterExample: '全名连写不拆开，称呼词前面留一格空格。',
          backStep: 2
        }
      ]
    },
    faq: [
      {
        q: '跟韩国朋友认识不久、年龄一样大，可以用平称“我”吗？',
        a: '不行！在韩国，哪怕同龄，只要双方还没商量好改说半语，就依然用谦称搭配礼貌体，贸然切换平称会显得失礼。'
      },
      {
        q: '可以叫老师的“名字 + 老师头衔”吗？',
        a: '通常称呼“姓 + 老师头衔”或“全名 + 老师头衔”，也可以单叫老师头衔，一般不单用老师的名字不带姓。'
      }
    ],
    l1Trap: '中文一句“你/您”走天下，初学者最容易把“你”翻成平语词、把“您”误翻成吵架或夫妻用词；韩语必须按对象换用姓名加称呼、头衔或干脆省略。',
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
  }
]
