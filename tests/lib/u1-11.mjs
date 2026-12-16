// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.11 (Lessons 174–179).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'

const UNIT11_IDS = [
  'l1-conn-go',
  'l1-conn-jiman',
  'l1-conn-aseo-cause',
  'l1-conn-aseo-seq',
  'l1-cond-eumyeon',
  'l1-conn-geona-clinic'
]

const FIXED_READINGS = new Map([
  ['숙제하다', '[숙쩨하다]'],
  ['교통', '[교통]'],
  ['김밥', '[김ː밥]'],
  ['만약', '[마ː냑]'],
  ['산책하다', '[산ː채카다]']
])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]

export function checkUnitEleven(lessons) {
  assert(Array.isArray(lessons) && lessons.length === 6, 'Unit 1.11 requires exactly 6 lessons (174-179)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [174, 175, 176, 177, 178, 179], 'Unit 1.11 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT11_IDS, 'Unit 1.11 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-11', l.lessonId + ': unitId')
    const prod = l.vocabNew.filter(v => v.role === 'productive')
    assert(prod.length >= 1 && prod.length <= 8, l.lessonId + ': productive vocab cap (1..8)')
    for (const v of l.vocabNew) {
      assert(['productive', 'receptive'].includes(v.role), l.lessonId + ': vocab role ' + v.ko)
      if (FIXED_READINGS.has(v.ko)) {
        assert.equal(v.reading, FIXED_READINGS.get(v.ko), l.lessonId + ': dictionary reading for ' + v.ko)
      }
    }
    const trapIds = new Set((l.layers?.traps || []).map(t => t.id))
    assert(trapIds.size >= 2, l.lessonId + ': needs at least 2 trap drawers')
    for (const c of l.checks) assert(trapIds.has(c.trapId), l.lessonId + ' ' + c.id + ': trapId')
    for (const t of allTasks(l)) assert(trapIds.has(t.trapId), l.lessonId + ' ' + t.id + ': trapId')
  }

  const [l174, l175, l176, l177, l178, l179] = lessons

  for (const [ko, reading] of FIXED_READINGS) {
    const entry = lessons.flatMap(l => l.vocabNew).find(v => v.ko === ko)
    assert.equal(entry?.reading, reading, 'Missing required dictionary entry: ' + ko)
  }
  // Review links must lead to the lesson teaching *that sense*, not just any existing ID.
  for (const [lesson, word, id] of [
    [l177, '과일', 'l1-conj-wa-hago-rang'], [l177, '시장', 'l1-loc-eseo-action'],
    [l178, '은행', 'l1-loc-e-static'], [l179, '차', 'l1-topic-eun-neun'],
    [l177, '의자', 's27-compound-vowels'], [l179, '김밥', 's35-cafe-menu']
  ]) assert.equal(lesson.vocabNew.find(w => w.ko === word)?.reviewOf, id, word + ' review anchor')
  assert.equal(l177.vocabNew.find(w => w.ko === '과일').hanja, null, 'Do not classify 과일 as 果實')
  assert(l179.faq.some(x => x.a.includes('[김ː밥]') && x.a.includes('[김ː빱]')), 'L179: both dictionary readings of 김밥')
  assert(l176.l1Trap.includes('있어서'), 'L176: ㅆ in a stem is not a past tense marker')
  assert(l177.steps[3].body.includes('请看'), 'L177: gloss request before asking about it')
  assert(l178.steps[2].body.includes('살면') && l178.steps[2].body.includes('사면'), 'L178: teach live vs buy explicitly')
  for (const l of lessons) {
    for (const step of l.steps) {
      assert.equal(step.audio.text, step.display, l.lessonId + ': canonical TTS spelling')
      assert(!/[ː\[\]]/.test(step.display), l.lessonId + ': dictionary reading in display')
    }
    for (const t of allTasks(l)) {
      assert(t.accepted.every(a => !/[ː\[\]]/.test(a)), l.lessonId + ': dictionary reading in writing')
    }
  }

  // A productive label must correspond to an authored task with a real cue.
  // The lesson may show a lemma or a smaller phrase, not the whole answer.
  const productive = [
    ['숙제하다', 'd1', /숙제했어요/], ['일', 'd4', /일이 있었지만/],
    ['교통', 'v2', /교통이 복잡해서/], ['의자', 'd1', /의자를/],
    ['만약', 'd1', /^만약 /], ['김밥', 'd1', /김밥을/]
  ]
  for (const [i, l] of lessons.entries()) {
    const label = 'L' + l.lessonNo + ': '
    const [word, slot, form] = productive[i]
    const tasks = allTasks(l)
    const main = l.production.targetId
    assert(main && tasks.every(t => t.targetId === main), label + 'keep writing goal through recall and repair')
    assert(l.repairVariants.every(v => v.use === 'same-target-repair' && v.changeType === 'lexical'), label + 'repair credit')
    assert.deepEqual(l.vocabLedger.map(v => [v.ko, v.role, v.reviewOf, v.reading]),
      l.vocabNew.map(v => [v.ko, v.role, v.reviewOf ?? null, v.reading]), label + 'word card and ledger disagree')
    const active = l.vocabLedger.filter(v => v.role === 'productive')
    assert.deepEqual(active.map(v => v.ko), [word], label + 'unassessed productive entry')
    const [entry] = active
    assert.equal(entry.firstRequired, slot, label + 'first required writing slot')
    const step = l.steps.find(s => s.stepNo === entry.firstDemo)
    assert(step && (step.body + step.display).includes(word), label + 'teach active word on the main path')
    assert.equal(new Set(entry.plannedRevisit.filter(n => n > 187)).size, 3, label + 'future review plan')
    assert(tasks.find(t => t.id === slot).accepted.every(a => form.test(a)), label + 'writing does not require the active word')
    assert.equal(entry.needsExposure === true, slot.startsWith('v'), label + 'expose repair-only word after a perfect attempt')
    assert(l.steps.map(s => s.body).join('').length <= 350, label + 'core explanation exceeds 350 characters')
  }
  assert.equal(l176.repairVariants.find(t => t.id === 'v2').changeType, 'lexical', 'L176: lexical change alone is not transfer')
  assert(!JSON.stringify(l178).includes('[마냑]'), 'L178: use the same dictionary length in all reading notes')

  // L174: -고 (parallel & sequence; never 와/하고 on verbs/adjs)
  assert(l174.steps.some(s => s.display === '사과가 싸고 맛있어요.') && l174.steps.some(s => s.display === '밥을 먹고 학교에 갔어요.'), 'L174: -고 demos')
  for (const t of allTasks(l174)) {
    for (const ans of t.accepted) {
      assert(!/(?:크와|크하고|마시와|먹와)/.test(ans), 'L174 forbidden noun particle on predicate: ' + ans)
      assert(/고 /.test(ans), 'L174 must use -고 connector: ' + ans)
    }
  }

  // L175: -지만 (contrast; no double -지만 하지만)
  assert(l175.steps.some(s => s.display === '비싸지만 맛있어요.') && l175.steps.some(s => s.display === '어제는 바빴지만 오늘은 쉬어요.'), 'L175: -지만 demos')
  for (const t of allTasks(l175)) {
    for (const ans of t.accepted) {
      assert(!/(?:지만 하지만|지만 그렇지만)/.test(ans), 'L175 double contrast error: ' + ans)
      assert(/지만 /.test(ans), 'L175 must use -지만: ' + ans)
    }
  }

  // L176: -아/어서 cause (never past tense in first clause like 아팠어서 / 없었어서; anti-absolutism note in lesson!)
  assert(l176.steps.some(s => s.display === '바빠서 못 갔어요.') && l176.steps.some(s => s.display === '늦어서 죄송합니다.'), 'L176: -아/어서 cause demos')
  for (const t of allTasks(l176)) {
    for (const ans of t.accepted) {
      assert(!/(?:아팠어서|없었어서|좋았어서|피곤했어서|복잡했어서)/.test(ans), 'L176 forbidden past marker before -아서/어서: ' + ans)
      assert(/(?:아서 |어서 |해서 |파서 |라서 )/.test(ans), 'L176 must use causal -아/어서/(이)라서: ' + ans)
    }
  }

  // L177: -아/어서 sequence/manner (explicitly permits imperative/request!)
  assert(l177.steps.some(s => s.display === '시장에 가서 사과를 샀어요.') && l177.steps.some(s => s.display === '여기에 와서 보세요.'), 'L177: sequence & imperative-allowed demos')
  for (const t of allTasks(l177)) {
    for (const ans of t.accepted) {
      assert(!/(?:갔어서|만났어서|왔어서)/.test(ans), 'L177 forbidden past before -아서: ' + ans)
      assert(/(?:가서 |만나서 |와서 )/.test(ans), 'L177 must use sequential -아서: ' + ans)
    }
  }

  // L178: -(으)면 condition (ㄹ-stem KEEPS ㄹ: 살면, never 사면 for "if live"!)
  assert(l178.steps.some(s => s.display === '시간이 있으면 만나요.') && l178.steps.some(s => s.display === '한국에 살면 재미있을 거예요.'), 'L178: -(으)면 & ㄹ-retention demos')
  for (const t of allTasks(l178)) {
    for (const ans of t.accepted) {
      assert(!/(?:서울에 사면|살으면|가으면|오으면|있면)/.test(ans), 'L178 forbidden -(으)면 form: ' + ans)
      assert(/(?:면 |으면 )/.test(ans), 'L178 must use -(으)면: ' + ans)
    }
  }

  // L179: -거나 (predicate or) vs (이)나 (noun or) + connector clinic
  assert(l179.steps.some(s => s.display === '주말에 책을 읽거나 영화를 봐요.') && l179.steps.some(s => s.display === '커피나 차를 마셔요.'), 'L179: -거나 vs (이)나 demos')
  const l179Ans = allTasks(l179).flatMap(t => t.accepted)
  assert(l179Ans.some(a => a.includes('거나 ')) && l179Ans.some(a => /(?:이나 |나 )/.test(a)), 'L179 must practice both -거나 and (이)나')
  // A conjunction review alone is not a repair of choosing alternatives.
  const [nounRepair, actionRepair] = l179.repairVariants
  assert(nounRepair.accepted.every(a => /(?:이나|나) /.test(a) && !a.includes('거나 ')), 'L179: noun-choice repair')
  assert(actionRepair.accepted.every(a => a.includes('거나 ')), 'L179: predicate-choice repair')
  assert.equal(nounRepair.backStep, 2, 'L179: return to the noun-choice example')
  assert.equal(actionRepair.backStep, 1, 'L179: return to the predicate-choice example')
  for (const ans of l179Ans) {
    assert(!/(?:빵거나|주스거나|운동이나 산책|쉬나 요리)/.test(ans), 'L179 predicate/noun choice mismatch: ' + ans)
  }
}

export function testUnitElevenMutations(allStage1Lessons) {
  const expectFail = (name, mutate) => {
    const copy = structuredClone(allStage1Lessons)
    mutate(copy)
    assert.throws(() => checkUnitEleven(copy.slice(57, 63)), 'Unit 1.11 mutation should fail: ' + name)
  }
  expectFail('L174 noun particle on adj', l => { l[57].production.accepted = ['교실이 크와 깨끗해요.'] })
  expectFail('L175 double contrast', l => { l[58].production.accepted = ['가방이 작지만 하지만 비싸요.'] })
  expectFail('L176 past before -아서', l => { l[59].production.accepted = ['아팠어서 학교에 못 갔어요.'] })
  expectFail('L178 ㄹ-drop 서울에 사면', l => { l[61].revisit[2].accepted = ['서울에 사면 지하철을 자주 타요.'] })
  expectFail('L179 -거나 on noun', l => { l[62].revisit[0].accepted = ['빵거나 김밥을 먹을 거예요.'] })
  expectFail('L176 false ban on ㅆ', l => { l[59].l1Trap = '不能出现 ㅆ。' })
  expectFail('L177 lost interpretation of request', l => { l[60].steps[3].body = '照着读。' })
  expectFail('L177 past before sequence', l => { l[60].production.accepted = ['도서관에 갔어서 공부했어요.'] })
  expectFail('L177 incorrect fruit origin', l => { l[60].vocabNew.find(v => v.ko === '과일').hanja = '果實' })
  expectFail('L179 tea linked to wrong sense', l => { l[62].vocabNew.find(v => v.ko === '차').reviewOf = 'l1-conj-wa-hago-rang' })
  expectFail('L179 lost vowel length', l => { l[62].vocabNew.find(v => v.ko === '김밥').reading = '[김빱]' })
  expectFail('L179 unrelated conditional repair', l => { l[62].repairVariants[0].accepted = ['시간이 있으면 전화해요.'] })
  expectFail('L179 unrelated sequence repair', l => { l[62].repairVariants[1].accepted = ['아침에 공원에 가서 산책했어요.'] })
  expectFail('L174 no active writing', l => { l[57].revisit[0].accepted = ['커피를 마시고 공부했어요.'] })
  expectFail('L175 unassessed adverb', l => { l[58].vocabNew.find(v => v.ko === '그렇지만').role = 'productive' })
  expectFail('L176 missing optional exposure', l => { delete l[59].vocabLedger.find(v => v.ko === '교통').needsExposure })
  expectFail('L177 wrong review slot', l => { l[60].vocabLedger.find(v => v.ko === '의자').firstRequired = 'v1' })
  expectFail('L178 missing explicit adverb', l => { l[61].revisit[0].accepted = ['날씨가 좋으면 산책할 거예요.'] })
  expectFail('L179 missing demonstration', l => { l[62].vocabLedger.find(v => v.ko === '김밥').firstDemo = 4 })
}
