// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.5 (Lessons 137–142).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'

const UNIT5_IDS = [
  'l1-loc-e-static',
  'l1-position-nouns',
  'l1-loc-eseo-action',
  'l1-e-vs-eseo-faq',
  'l1-demonstratives-triad',
  'l1-scene-campus-office'
]

const FIXED_READINGS = new Map([
  ['식당', '[식땅]'],
  ['밑', '[믿]'],
  ['앞', '[압]'],
  ['옆', '[엽]'],
  ['밖', '[박]'],
  ['탁자', '[탁짜]'],
  // NIKL KRDict 57309 and Online 가나다 308803: retain ㅎ in the standard form.
  ['일하다', '[일ː하다]'],
  ['기숙사', '[기숙싸]'],
  ['산책하다', '[산채카다]'],
  ['앉다', '[안따]'],
  ['극장', '[극짱]'],
  ['눕다', '[눕따]'],
  ['이것', '[이걷]'],
  ['그것', '[그걷]'],
  ['저것', '[저걷]'],
  ['한국어로', '[한구거로]']
])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]

export function checkUnitFive(lessons) {
  assert(Array.isArray(lessons) && lessons.length === 6, 'Unit 1.5 requires exactly 6 lessons (137-142)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [137, 138, 139, 140, 141, 142], 'Unit 1.5 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT5_IDS, 'Unit 1.5 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-05', l.lessonId + ': unitId')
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

  const [l137, l138, l139, l140, l141, l142] = lessons

  const writtenPronunciation = l138.checks.find(c => c.id === 'c2')
  assert.equal(writtenPronunciation.skill, 'read', 'L138 c2 is written pronunciation recognition')
  assert.equal(writtenPronunciation.audio, null, 'L138 c2 must not imply audio evidence')
  assert.match(writtenPronunciation.prompt, /文字注音.*\[은행 여페 이써요\].*不是听力题/u)
  assert(l139.steps.some(s => s.body.includes('[일ː해요]')) &&
    !l139.steps.some(s => s.body.includes('[이래요]')), 'L139: teach standard 일해요 with retained ㅎ')

  // L137: static existence & destination 에 in these prescribed forms; not a universal ban on 을/를
  assert(l137.steps.some(s => s.display === '집에 있어요.') && l137.steps.some(s => s.display === '회사에 다녀요.'), 'L137: core 에 demos')
  for (const t of allTasks(l137)) {
    for (const ans of t.accepted) {
      assert(!/(?:다니요|병원을 가요|학교를 다녀요| 에 )/.test(ans), 'L137 forbidden form: ' + ans)
      assert(/[가-힣]+에 /.test(ans), 'L137 must attach 에 tightly to location: ' + ans)
    }
  }

  // L138: position nouns N + space + pos + 에 (never phonetic 아페/여페/바께 or unspaced)
  assert(l138.steps.some(s => s.display === '탁자 위에 있어요.') && l138.steps.some(s => s.display === '은행 옆에 있어요.'), 'L138: position demos')
  for (const t of allTasks(l138)) {
    for (const ans of t.accepted) {
      assert(!/(?:아페|여페|미테|바께|학교앞에|도서관뒤에|병원옆에|교실안에|의자위에|집밖에)/.test(ans), 'L138 forbidden form: ' + ans)
      assert(/ (?:위에|아래에|밑에|앞에|뒤에|옆에|안에|밖에) 있어요\.$/.test(ans), 'L138 must use N ␣ pos에 있어요.: ' + ans)
    }
  }

  // L139: action location & origin 에서 (never 에 for actions/origin)
  assert(l139.steps.some(s => s.display === '도서관에서 공부해요.') && l139.steps.some(s => s.display === '집에서 출발해요.'), 'L139: 에서 demos')
  for (const t of allTasks(l139)) {
    for (const ans of t.accepted) {
      assert(!/(?:식당에 |공원에 |시장에 |기숙사에 |공항에 |운동장에 )/.test(ans), 'L139 must use 에서 not 에: ' + ans)
      assert(/[가-힣]+에서 /.test(ans), 'L139 must attach 에서 tightly: ' + ans)
    }
  }

  // L140: clinic 에 vs 에서 (앉다/서다 -> 에, 살다 -> both accepted, 만나다/공부하다/보다 -> 에서)
  assert(l140.steps.some(s => s.display === '서울에 살아요.') && l140.steps.some(s => s.display === '서울에서 살아요.') && l140.steps.some(s => s.display === '의자에 앉아요.'), 'L140: clinic demos')
  assert(l140.revisit[1].accepted.includes('부산에 살아요.') && l140.revisit[1].accepted.includes('부산에서 살아요.'), 'L140: 살다 must accept both 에 and 에서')
  for (const t of allTasks(l140)) {
    for (const ans of t.accepted) {
      assert(!/(?:소파에서 앉아요|역 앞에서 서요|카페에 선생님을|기숙사에 공부해요|극장에 영화를)/.test(ans), 'L140 forbidden particle choice: ' + ans)
    }
  }

  // L141: 이/그/저 triad spacing & anaphoric 그
  assert(l141.steps.some(s => s.display === '이 책이 재미있어요.') && l141.steps.some(s => s.display === '그 카페가 깨끗해요.') && l141.steps.some(s => s.display === '저 건물이 도서관이에요.'), 'L141: triad demos')
  for (const t of allTasks(l141)) {
    for (const ans of t.accepted) {
      assert(!/(?:이가방|그음식|저건물|이 것|저 음식이)/.test(ans), 'L141 forbidden spacing/triad choice: ' + ans)
    }
  }

  // L142: Scene 2 campus/office & meta-communication
  assert(l142.steps.some(s => s.display === '이거 한국어로 뭐예요?') && l142.steps.some(s => s.display === '화장실이 어디에 있어요?'), 'L142: scene 2 demos')
  for (const t of allTasks(l142)) {
    for (const ans of t.accepted) {
      assert(!/(?:한국어에|질문을 있어요|어디에서 있어요|탁자위에|도서관옆에)/.test(ans), 'L142 forbidden form: ' + ans)
    }
  }
}

export function testUnitFiveMutations(allStage1Lessons) {
  const expectFail = (name, mutate) => {
    const copy = structuredClone(allStage1Lessons)
    mutate(copy)
    assert.throws(() => checkUnitFive(copy.slice(20, 26)), 'Unit 1.5 mutation should fail: ' + name)
  }
  expectFail('L137 uncontracted 다니요', l => { l[20].revisit[2].accepted = ['학교에 다니요.'] })
  expectFail('L138 phonetic 여페', l => { l[21].revisit[1].accepted = ['병원 여페 있어요.'] })
  expectFail('L138 unspaced 학교앞에', l => { l[21].production.accepted = ['학교앞에 있어요.'] })
  expectFail('L139 에 for action', l => { l[22].production.accepted = ['식당에 밥을 먹어요.'] })
  expectFail('L140 에서 with 앉다', l => { l[23].production.accepted = ['소파에서 앉아요.'] })
  expectFail('L141 unspaced 이가방', l => { l[24].production.accepted = ['이가방이 커요.'] })
  expectFail('L142 wrong 한국어에', l => { l[25].revisit[0].accepted = ['그거 한국어에 뭐예요?'] })
}
