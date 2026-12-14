// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.9 (Lessons 163–167).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'

const UNIT9_IDS = [
  'l1-past-verb-adj',
  'l1-past-ida-anida',
  'l1-progressive-go-itta',
  'l1-scene-daily-routine',
  'l1-diary-past-practice'
]

const FIXED_READINGS = new Map([
  ['작년', '[장년]'],
  ['일어나다', '[이러나다]'],
  ['점심', '[점심]'],
  ['항상', '[항상]'],
  ['신다', '[신따]'],
  ['입다', '[입따]']
])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]

export function checkUnitNine(lessons) {
  assert(Array.isArray(lessons) && lessons.length === 5, 'Unit 1.9 requires exactly 5 lessons (163-167)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [163, 164, 165, 166, 167], 'Unit 1.9 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT9_IDS, 'Unit 1.9 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-09', l.lessonId + ': unitId')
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

  const [l163, l164, l165, l166, l167] = lessons

  // L163: past tense -았/었/했어요 (no double-vowel typos like 먹았어요 / 마시었어요 / 바쁘었어요)
  assert(l163.steps.some(s => s.display === '어제 집에 갔어요.') && l163.steps.some(s => s.display === '한국어를 공부했어요.'), 'L163: past tense demos')
  for (const t of allTasks(l163)) {
    for (const ans of t.accepted) {
      assert(!/(?:먹았어요|마시었어요|만나았어요|바쁘었어요|읽았어요|하었어요)/.test(ans), 'L163 forbidden past conjugation: ' + ans)
      assert(/(?:았어요|었어요|했어요|갔어요|왔어요|봤어요|셨어요|났어요|빴어요)\.$/.test(ans), 'L163 must end in past 해요체: ' + ans)
    }
  }

  // L164: noun past -이었어요 / -였어요 & 아니었어요 (never 예었어요 / 이였어요)
  assert(l164.steps.some(s => s.display === '작년에 학생이었어요.') && l164.steps.some(s => s.display === '학생이 아니었어요.'), 'L164: noun past demos')
  for (const t of allTasks(l164)) {
    for (const ans of t.accepted) {
      assert(!/(?:예었어요|이였어요|요리사이었어요|회사원였어요|아니였어요)/.test(ans), 'L164 forbidden noun past form: ' + ans)
      assert(/(?:이었어요|였어요|아니었어요|였습니다|이었습니다)\.$/.test(ans), 'L164 must end in noun past form: ' + ans)
    }
  }

  // L165: progressive & wearing state -고 있어요 (never adj + -고 있어요; space before 있어요)
  assert(l165.steps.some(s => s.display === '지금 밥을 먹고 있어요.') && l165.steps.some(s => s.display === '안경을 쓰고 있어요.'), 'L165: progressive & wearing demos')
  for (const t of allTasks(l165)) {
    for (const ans of t.accepted) {
      assert(!/(?:고있어요|크고 있어요|예쁘고 있어요|좋고 있어요)/.test(ans), 'L165 forbidden -고 있다 form: ' + ans)
      assert(/고 있어요\.$/.test(ans), 'L165 must end in spaced -고 있어요.: ' + ans)
    }
  }

  // L166: Scene 5 daily routine & frequency adverbs (항상/보통/자주/가끔/거의 안)
  assert(l166.steps.some(s => s.display === '아침 일곱 시에 일어나요.') && l166.steps.some(s => s.display === '밤에는 거의 안 먹어요.'), 'L166: routine & frequency demos')
  const l166Answers = allTasks(l166).flatMap(t => t.accepted)
  assert(l166Answers.some(a => a.includes('거의 안 ')), 'L166 must test 거의 안 + negation')
  for (const ans of l166Answers) {
    assert(!/(?:거의 마셔요|거의 먹어요|일어나아요)/.test(ans), 'L166 forbidden routine/frequency form: ' + ans)
  }

  // L167: Weekend diary with past tense + sentence connectors (그리고/그래서/하지만)
  assert(l167.steps.some(s => s.display === '그리고 같이 밥을 먹었어요.') && l167.steps.some(s => s.display === '그래서 기분이 좋았어요.'), 'L167: diary connector demos')
  const l167Answers = allTasks(l167).flatMap(t => t.accepted)
  assert(l167Answers.some(a => a.startsWith('그리고 ')) && l167Answers.some(a => a.startsWith('그래서 ')) && l167Answers.some(a => a.startsWith('하지만 ')), 'L167 must practice 그리고/그래서/하지만')
  for (const ans of l167Answers) {
    assert(/(?:했어요|마셨어요|기뻤어요|나빴어요|쉬었어요|있었어요)\.$/.test(ans), 'L167 must use past tense: ' + ans)
  }
}

export function testUnitNineMutations(allStage1Lessons) {
  const expectFail = (name, mutate) => {
    const copy = structuredClone(allStage1Lessons)
    mutate(copy)
    assert.throws(() => checkUnitNine(copy.slice(46, 51)), 'Unit 1.9 mutation should fail: ' + name)
  }
  expectFail('L163 wrong vowel harmony 먹았어요', l => { l[46].production.accepted = ['어제 밥을 먹았어요.'] })
  expectFail('L164 forbidden 예었어요', l => { l[47].revisit[0].accepted = ['친구는 요리사예었어요.'] })
  expectFail('L165 unspaced 고있어요', l => { l[48].production.accepted = ['커피를 마시고있어요.'] })
  expectFail('L166 거의 without negation', l => { l[49].repairVariants[0].accepted = ['커피를 거의 마셔요.'] })
  expectFail('L167 non-past diary line', l => { l[50].production.accepted = ['어제 공원에서 산책해요.'] })
}
