// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.6 (Lessons 143–147).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'

const UNIT6_IDS = [
  'l1-neg-an-short',
  'l1-neg-ji-anta',
  'l1-neg-mot',
  'l1-neg-an-vs-mot',
  'l1-neg-frequency'
]

const FIXED_READINGS = new Map([
  ['복잡하다', '[복짜파다]'],
  ['않다', '[안타]'],
  ['높다', '[놉따]'],
  ['넓다', '[널따]'],
  ['짧다', '[짤따]'],
  ['늦다', '[늗따]'],
  ['못', '[몯]'],
  ['잘못하다', '[잘모타다]'],
  ['숙제', '[숙쩨]'],
  ['어렵다', '[어렵따]']
])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]

export function checkUnitSix(lessons) {
  assert(Array.isArray(lessons) && lessons.length === 5, 'Unit 1.6 requires exactly 5 lessons (143-147)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [143, 144, 145, 146, 147], 'Unit 1.6 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT6_IDS, 'Unit 1.6 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-06', l.lessonId + ': unitId')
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

  const [l143, l144, l145, l146, l147] = lessons

  // L143: short 안 + N하다 split (never 안 운동해요 / 안 요리해요 / 좋아 안 해요 / 깨끗 안 해요)
  assert(l143.steps.some(s => s.display === '공부 안 해요.') && l143.steps.some(s => s.display === '안 피곤해요.'), 'L143: N하다 split & adj counterexample demos')
  for (const t of allTasks(l143)) {
    for (const ans of t.accepted) {
      assert(!/(?:안 운동해요|안 요리해요|안 공부해요|좋아 안 해요|깨끗 안 해요|조용 안 해요|안먹어요|안해요)/.test(ans), 'L143 forbidden 안 form: ' + ans)
      assert(/안 /.test(ans), 'L143 must use spaced 안: ' + ans)
    }
  }

  // L144: long -지 않아요 / -지 않습니다 (never 안아요 "hug" or unspaced -지않아요)
  assert(l144.steps.some(s => s.display === '먹지 않아요.') && l144.steps.some(s => s.display === '크지 않습니다.'), 'L144: long negation demos')
  for (const t of allTasks(l144)) {
    for (const ans of t.accepted) {
      assert(!/(?:안아요|아나요|지않아요|지않습니다|커지 않아요|머지 않아요)/.test(ans), 'L144 forbidden -지 않다 form: ' + ans)
      assert(/지 (?:않아요|않습니다)\.$/.test(ans), 'L144 must end in 지 않아요./않습니다.: ' + ans)
    }
  }

  // L145: 못 & -지 못해요 (never 못 운전해요 / 잘못해요 for "not good at" / adj + 못)
  assert(l145.steps.some(s => s.display === '수영 못 해요.') && l145.steps.some(s => s.display === '요리를 잘 못 해요.'), 'L145: 못 & 잘 못 해요 demos')
  for (const t of allTasks(l145)) {
    for (const ans of t.accepted) {
      assert(!/(?:못 운전해요|못 공부해요|한국어를 잘못해요|지못해요|못 커요|못 알아요)/.test(ans), 'L145 forbidden 못 form: ' + ans)
      assert(/(?:못 |지 못해요\.)/.test(ans), 'L145 must use 못 or -지 못해요.: ' + ans)
    }
  }

  // L146: clinic 안 (habit/choice) vs 못 (ability/polite refusal)
  assert(l146.steps.some(s => s.display === '술을 안 마셔요.') && l146.steps.some(s => s.display === '술을 못 마셔요.') && l146.steps.some(s => s.display === '파티에 못 가요.'), 'L146: pragmatic contrast demos')
  const l146Answers = allTasks(l146).flatMap(t => t.accepted)
  assert(l146Answers.some(a => a.includes('안 ')) && l146Answers.some(a => a.includes('못 ')), 'L146 must contrast both 안 and 못')
  for (const ans of l146Answers) {
    assert(!/(?:회의에 안 가요|파티에 안 가요|수영을 안 해요|약을 못 먹어요)/.test(ans), 'L146 pragmatic mismatch: ' + ans)
  }

  // L147: negative-polarity adverbs 별로/전혀/하나도/아직 must pair with negation
  assert(l147.steps.some(s => s.display === '별로 안 비싸요.') && l147.steps.some(s => s.display === '전혀 어렵지 않아요.') && l147.steps.some(s => s.display === '돈이 하나도 없어요.'), 'L147: polarity adverb demos')
  for (const t of allTasks(l147)) {
    for (const ans of t.accepted) {
      assert(/(?:별로|전혀|하나도|아직) /.test(ans), 'L147 must use negative-polarity adverb: ' + ans)
      assert(/(?:안 |지 않아요\.|없어요\.|몰라요\.)/.test(ans), 'L147 polarity adverb must pair with negation: ' + ans)
    }
  }
}

export function testUnitSixMutations(allStage1Lessons) {
  const expectFail = (name, mutate) => {
    const copy = structuredClone(allStage1Lessons)
    mutate(copy)
    assert.throws(() => checkUnitSix(copy.slice(26, 31)), 'Unit 1.6 mutation should fail: ' + name)
  }
  expectFail('L143 unsplit 안 운동해요', l => { l[26].revisit[0].accepted = ['안 운동해요.'] })
  expectFail('L143 split adj 깨끗 안 해요', l => { l[26].revisit[1].accepted = ['방이 깨끗 안 해요.'] })
  expectFail('L144 hug typo 안아요', l => { l[27].production.accepted = ['가방이 크지 안아요.'] })
  expectFail('L145 wrong 잘못해요', l => { l[28].revisit[2].accepted = ['한국어를 잘못해요.'] })
  expectFail('L146 rude 안 refusal', l => { l[29].revisit[0].accepted = ['회의에 안 가요.'] })
  expectFail('L147 별로 without negation', l => { l[30].production.accepted = ['한국어가 별로 어려워요.'] })
}
