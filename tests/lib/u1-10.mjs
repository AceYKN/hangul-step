// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.10 (Lessons 168–173).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'

const UNIT10_IDS = [
  'l1-future-eul-geoyeyo',
  'l1-abil-eul-su-itta',
  'l1-want-go-sipta',
  'l1-purpose-euro-gada',
  'l1-scene-weekend-hobby',
  'l1-future-wish-clinic'
]

const FIXED_READINGS = new Map([
  ['찍다', '[찍따]'],
  ['일정', '[일쩡]'],
  ['결제하다', '[결쩨하다]']
])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]

export function checkUnitTen(lessons) {
  assert(Array.isArray(lessons) && lessons.length === 6, 'Unit 1.10 requires exactly 6 lessons (168-173)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [168, 169, 170, 171, 172, 173], 'Unit 1.10 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT10_IDS, 'Unit 1.10 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-10', l.lessonId + ': unitId')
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

  const [l168, l169, l170, l171, l172, l173] = lessons

  // L168: -(으)ㄹ 거예요 / -(으)ㄹ 겁니다 (never 거에요 / 꺼예요 / 만들을 거예요)
  assert(l168.steps.some(s => s.display === '내일 학교에 갈 거예요.') && l168.steps.some(s => s.display === '주말에 빵을 만들 거예요.'), 'L168: future & ㄹ-stem demos')
  for (const t of allTasks(l168)) {
    for (const ans of t.accepted) {
      assert(!/(?:거에요|꺼예요|만들을|놀을|갈거예요|읽을거예요)/.test(ans), 'L168 forbidden future spelling/spacing: ' + ans)
      assert(/(?: 거예요| 겁니다)\.$/.test(ans), 'L168 must end with spaced 거예요./겁니다.: ' + ans)
    }
  }

  // L169: -(으)ㄹ 수 있다/없다 (dependent noun 수 MUST have spaces on both sides!)
  assert(l169.steps.some(s => s.display === '한국어를 조금 할 수 있어요.') && l169.steps.some(s => s.display === '빵을 만들 수 있어요.'), 'L169: -(으)ㄹ 수 있다 demos')
  for (const t of allTasks(l169)) {
    for (const ans of t.accepted) {
      assert(!/(?:할수|수있|수없|만들을 수|찍을수|앉을수)/.test(ans), 'L169 forbidden 수 spacing/ㄹ-stem: ' + ans)
      assert(/ 수 (?:있어요|없어요)[.?]$/.test(ans), 'L169 must use spaced 수 있어요/없어요: ' + ans)
    }
  }

  // L170: -고 싶다 (1st/2nd) vs -고 싶어 하다 (3rd person!)
  assert(l170.steps.some(s => s.display === '한국에 가고 싶어요.') && l170.steps.some(s => s.display === '친구가 영화를 보고 싶어 해요.'), 'L170: 1st vs 3rd person wish demos')
  const l170Ans = allTasks(l170).flatMap(t => t.accepted)
  assert(l170Ans.some(a => a.includes('고 싶어 해요.')), 'L170 must practice 3rd person -고 싶어 해요.')
  for (const ans of l170Ans) {
    assert(!/(?:친구가 .*고 싶어요|동생이 .*고 싶어요|고싶어요|고싶어)/.test(ans), 'L170 forbidden wish form: ' + ans)
    assert(/고 (?:싶어요|싶어 해요|싶지 않아요)\.$/.test(ans), 'L170 must use spaced -고 싶다/싶어 하다: ' + ans)
  }

  // L171: -(으)러 가다/오다 (only motion verbs; ㄹ-stem direct -러!)
  assert(l171.steps.some(s => s.display === '식당에 밥을 먹으러 가요.') && l171.steps.some(s => s.display === '공원에 놀러 가요.'), 'L171: -(으)러 가다 demos')
  // ㄹ + ㄹ is spelled in both morphemes; no ㄴ undergoes assimilation.
  const purpose = l171.steps.find(s=>s.display==='공원에 놀러 가요.')
  assert.match(purpose.body, /词干.*收音.*词尾.*-러/u, 'L171: explain both original ㄹ')
  assert.doesNotMatch(purpose.body, /读作流音化|发生流音化/u)
  assert.match(l171.steps[3].body, /之间可以放地点/u, 'L171: both word orders')
  assert.doesNotMatch(l171.steps[3].body, /必须紧跟/u)
  assert.match(l171.checks[2].prompt, /目的地.*过去时/u, 'L171: both cue dimensions')
  for (const t of allTasks(l171)) {
    for (const ans of t.accepted) {
      assert(!/(?:놀으러|만들으러|사으러|읽러|먹러)/.test(ans), 'L171 forbidden -(으)러 form: ' + ans)
      assert(/(?:러 |으러 ).*(?:가요|와요|왔어요|갈 거예요)\.$/.test(ans), 'L171 must pair -(으)러 with motion verb: ' + ans)
    }
  }

  // L172: Scene 6 weekend hobbies & polite reschedule
  assert(l172.steps.some(s => s.display === '일요일에 만날 수 있어요?'), 'L172: Scene 6 weekend demo')
  for (const t of allTasks(l172)) {
    for (const ans of t.accepted) {
      assert(!/(?:거에요|할수|친구가 .*고 싶어요)/.test(ans), 'L172 forbidden form: ' + ans)
    }
  }

  // L173: Clinic contrasting future, ability, wish, and motion purpose
  assert(l173.steps.some(s => s.display === '내일 빵을 만들 거예요.') && l173.steps.some(s => s.display === '빵을 만들러 가요.'), 'L173: clinic ㄹ-stem contrast demos')
  const planTasks = [l173.production, ...l173.revisit, ...l173.repairVariants.slice(0, 2)]
  assert(planTasks.every(t => t.targetId === 'future-plan' && t.accepted.every(a => / 거예요\.$/u.test(a))),
    'L173 retention chain is for own plans, not a different grammar skill')
  assert(l173.repairVariants.slice(0, 2).every(t => t.use === 'same-target-repair'), 'L173 needs two fresh plan repairs')
  const contrasts = [['clinic-ability', / 수 없어요\.$/u], ['clinic-wish', /고 싶어 해요\.$/u], ['clinic-purpose', /러 가요\.$/u]]
  assert.equal(l173.repairVariants.length, 5)
  contrasts.forEach(([id, pattern], i) => {
    const entry = l173.repairVariants[i + 2]
    assert(entry.targetId === id && entry.use === 'independent-challenge' && entry.accepted.every(a => pattern.test(a)),
      'L173 independent challenge: ' + id)
  })
  const l173Ans = allTasks(l173).flatMap(t => t.accepted)
  assert(l173Ans.some(a => a.includes('거예요.')) && l173Ans.some(a => a.includes(' 수 ')) && l173Ans.some(a => a.includes('고 싶')) && l173Ans.some(a => a.includes('러 ')), 'L173 clinic must test all four structures')
}

export function testUnitTenMutations(allStage1Lessons) {
  const expectFail = (name, mutate) => {
    const copy = structuredClone(allStage1Lessons)
    mutate(copy)
    assert.throws(() => checkUnitTen(copy.slice(51, 57)), 'Unit 1.10 mutation should fail: ' + name)
  }
  expectFail('L168 typo 거에요', l => { l[51].production.accepted = ['내일 친구를 만날 거에요.'] })
  expectFail('L168 ㄹ-stem 만들을', l => { l[51].revisit[1].accepted = ['내일 김밥을 만들을 거예요.'] })
  expectFail('L169 unspaced 할수있어요', l => { l[52].production.accepted = ['운전할수있어요.'] })
  expectFail('L170 3rd person 싶어요', l => { l[53].revisit[1].accepted = ['친구가 비빔밥을 먹고 싶어요.'] })
  expectFail('L171 false assimilation', l => { l[54].steps[2].body += '读作流音化' })
  expectFail('L171 false adjacency', l => { l[54].steps[3].body += '必须紧跟' })
  expectFail('L171 ambiguous alternatives', l => { l[54].checks[2].prompt = '过去时放在哪儿？' })
  expectFail('L173 mixed retention', l => { l[56].revisit[0].targetId = 'clinic-ability' })
  expectFail('L173 challenge may not repair plan', l => { l[56].repairVariants[2].use = 'same-target-repair' })
  expectFail('L171 non-motion verb', l => { l[54].production.accepted = ['도서관에 책을 읽으러 앉아요.'] })
}
