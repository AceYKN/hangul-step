// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.4 (Lessons 132–136).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'

const UNIT4_IDS = [
  'l1-topic-eun-neun',
  'l1-pronoun-ga-contraction',
  'l1-topic-vs-subject-core',
  'l1-double-subject',
  'l1-topic-contrast-object'
]

const FIXED_READINGS = new Map([
  ['맛있다', '[마싣따]'],
  ['재미있다', '[재미읻따]'],
  ['발음', '[바름]'],
  ['학교', '[학꾜]']
])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]

export function checkUnitFour(lessons) {
  assert(Array.isArray(lessons) && lessons.length === 5, 'Unit 1.4 requires exactly 5 lessons (132-136)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [132, 133, 134, 135, 136], 'Unit 1.4 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT4_IDS, 'Unit 1.4 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-04', l.lessonId + ': unitId')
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

  const [l132, l133, l134, l135, l136] = lessons

  // L132: 은/는 coda matching & contrast pairs
  assert(l132.steps.some(s => s.display === '학생은 바빠요.') && l132.steps.some(s => s.display === '사과는 있어요. 배는 없어요.'), 'L132: topic/contrast demos')
  for (const t of allTasks(l132)) {
    for (const ans of t.accepted) {
      assert(!/(?:책는|연필는|이름는|오늘는|내일는|가방는|빵는|커피은|주스은|시계은|차은)/.test(ans), 'L132 wrong 은/는 coda match: ' + ans)
      assert(/[은는] /.test(ans), 'L132 must use topic particle 은/는: ' + ans)
    }
  }

  // L133: 제가/내가/네가/누가 contractions (never 저가/누구가/제는/니가)
  assert(l133.steps.some(s => s.display === '제가 가요.') && l133.steps.some(s => s.display === '누가 봐요?') && l133.steps.some(s => s.display === '네가 읽어요.'), 'L133: contraction demos')
  for (const t of allTasks(l133)) {
    for (const ans of t.accepted) {
      assert(!/(?:저가|누구가|나가|제는|니가)/.test(ans), 'L133 forbidden uncontracted/typo pronoun: ' + ans)
      assert(/^(?:제가|누가) /.test(ans), 'L133 must test polite 제가 or 누가 subject contraction: ' + ans)
    }
  }

  // L134: 은/는 vs 이/가 four-way discrimination
  assert(l134.steps.some(s => s.display === '여기에 강아지가 있어요.') && l134.steps.some(s => s.display === '강아지는 예뻐요.') && l134.steps.some(s => s.display === '눈이 와요.'), 'L134: 4-way matrix demos')
  const l134Answers = allTasks(l134).flatMap(t => t.accepted)
  assert(l134Answers.some(a => /(?:비가|친구가|제가|영화가)/.test(a)), 'L134 must include 이/가 answers')
  assert(l134Answers.some(a => /(?:강아지는|날씨는)/.test(a)), 'L134 must include 은/는 answers')

  // L135: double-subject N1은/는 + N2이/가 + Adj/있다·없다
  assert(l135.steps.some(s => s.display === '친구는 키가 커요.') && l135.steps.some(s => s.display === '저는 친구가 많아요.'), 'L135: double-subject demos')
  for (const t of allTasks(l135)) {
    for (const ans of t.accepted) {
      assert(!/(?:의 |시간을|키를|발음을|코를|기어요)/.test(ans), 'L135 forbidden translationese/particle/ㄹ-drop: ' + ans)
      assert(/^[가-힣]+[은는] [가-힣]+[이가] [가-힣]+\.$/.test(ans), 'L135 must follow N1은/는 N2이/가 predicate.: ' + ans)
    }
  }

  // L136: auxiliary 은/는 replaces 을/를, stacks after 에/에서 as 에는/에서는
  assert(l136.steps.some(s => s.display === '사과는 먹어요.') && l136.steps.some(s => s.display === '집에는 가방이 있어요.') && l136.steps.some(s => s.display === '카페에서는 공부해요.'), 'L136: object contrast & 에는/에서는 demos')
  const l136Answers = allTasks(l136).flatMap(t => t.accepted)
  assert(l136Answers.some(a => a.includes('에는 ')), 'L136 must test 에는 stacking')
  assert(l136Answers.some(a => a.includes('에서는 ')), 'L136 must test 에서는 stacking')
  for (const ans of l136Answers) {
    assert(!/(?:을은|를는|에은|에서은)/.test(ans), 'L136 forbidden double particle: ' + ans)
  }
}

export function testUnitFourMutations(allStage1Lessons) {
  const expectFail = (name, mutate) => {
    const copy = structuredClone(allStage1Lessons)
    mutate(copy)
    assert.throws(() => checkUnitFour(copy.slice(15, 20)), 'Unit 1.4 mutation should fail: ' + name)
  }
  expectFail('L132 wrong coda 책는', l => { l[15].production.accepted = ['책는 있어요. 연필은 없어요.'] })
  expectFail('L133 uncontracted 저가', l => { l[16].production.accepted = ['저가 요리해요.'] })
  expectFail('L133 uncontracted 누구가', l => { l[16].revisit[0].accepted = ['누구가 와요?'] })
  expectFail('L135 object particle 시간을', l => { l[18].production.accepted = ['저는 시간을 없어요.'] })
  expectFail('L135 wrong ㄹ-drop 기어요', l => { l[18].repairVariants[0].accepted = ['코끼리는 코가 기어요.'] })
  expectFail('L136 stacked 을은', l => { l[19].production.accepted = ['빵을은 먹어요.'] })
  expectFail('L136 wrong 에은', l => { l[19].revisit[0].accepted = ['집에은 있어요.'] })
}
