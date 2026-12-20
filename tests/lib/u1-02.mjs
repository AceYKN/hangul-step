// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.2 (Lessons 122–126).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'
import {validateStage1} from './stage-contract.mjs'

const UNIT2_IDS = [
  'l1-haeyo-ayo',
  'l1-haeyo-eoyo',
  'l1-haeyo-haeyo',
  'l1-haeyo-eu-drop',
  'l1-haeyo-question-meaning'
]

const FIXED_READINGS = new Map([
  ['받다', '[받따]'],
  ['닫다', '[닫따]'],
  ['찾다', '[찯따]'],
  ['먹다', '[먹따]'],
  ['한국어', '[한구거]'],
  ['문자', '[문짜]'],
  ['좋아하다', '[조아하다]'],
  ['깨끗하다', '[깨끄타다]'],
  ['어떻게', '[어떠케]']
])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]

export function checkUnitTwo(lessons, prior) {
  assert(Array.isArray(lessons) && lessons.length === 5, 'Unit 1.2 requires exactly 5 lessons (122-126)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [122, 123, 124, 125, 126], 'Unit 1.2 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT2_IDS, 'Unit 1.2 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-02', l.lessonId + ': unitId')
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

  const [l122, l123, l124, l125, l126] = lessons

  // L122: -아요 positive harmony & contraction
  assert(l122.steps.some(s => s.display === '만나요.') && l122.steps.some(s => s.display === '와요.'), 'L122: contraction demos')
  for (const t of allTasks(l122)) {
    for (const ans of t.accepted) {
      assert(!/(?:만나아요|가아요|자아요|오아요|노라요|조아요)/.test(ans), 'L122 forbidden form: ' + ans)
      assert(/(?:아요|가요|와요|나요|자요|봐요)\.$/.test(ans), 'L122 must end in positive -아요 form: ' + ans)
    }
  }

  // L123: -어요 non-ㅏ/ㅗ harmony, contraction & 되다 -> 돼요 (never 되요)
  assert(l123.steps.some(s => s.display === '돼요.') && l123.steps.some(s => s.display === '쉬어요.'), 'L123: 돼요 & 쉬어요 boundary demos')
  // Learners must encounter the D4 noun before being asked to write the sentence.
  assert.equal(l123.vocabNew.find(v=>v.ko==='주스')?.role,'productive','L123: the D4 noun is productive')
  assert.match(l123.steps[3].body,/果汁写 주스：주 用 ㅈ 和 ㅜ，스 用 ㅅ 和 ㅡ，两格都没有收音/,'L123: teach the D4 noun in layer 1')
  assert.equal(l123.steps[3].audio.text,'쉬어요.','L123: no fabricated recording for the spelling card')
  assert.match(l123.steps[3].body,/示范音只读“休息”这句/,'L123: explicitly separate demonstrated audio and the new word card')
  assert.deepEqual(l123.steps[3].diagram.slice(2).map(row=>row[1]),['주','스'],'L123: separate visually identified spelling card')
  assert.match(l123.steps[1].body,/都可用全形/,'L123: explain optional contraction in layer 1')
  assert.match(l123.steps[1].diagram[4][0],/보내다/,'L123: narrow ㅐ reduction example to this verb')
  for (const q of allTasks(l123)) {
    assert.match(q.prompt,/句末加半角句号/,'L123 '+q.id+': explain the required punctuation before grading')
  }
  for (const q of [l123.checks[1],l123.checks[2],l123.production,...l123.revisit.slice(0,2)]) {
    assert.match(q.prompt,/短形/,'L123 '+q.id+': explicitly ask for the targeted variant')
  }
  assert.match(l123.checks[1].choices[2].why,/보내어요 是规范全形/,'L123: distinguish task format from a spelling error')
  for (const t of allTasks(l123)) {
    for (const ans of t.accepted) {
      assert(!/(?:되요|쉬요|배와요|먹아요)/.test(ans), 'L123 forbidden form: ' + ans)
      assert(/(?:어요|워요|셔요|내요|서요|줘요|돼요)\.$/.test(ans), 'L123 must end in -어요 form: ' + ans)
    }
  }

  // L124: -하다 -> -해요 & 좋아하다 (object) vs 좋다 (subject)
  assert(l124.steps.some(s => s.display === '사과를 좋아해요.'), 'L124: 좋아하다 object demo')
  for (const t of allTasks(l124)) {
    for (const ans of t.accepted) {
      assert(!/(?:하요|하어요|깨끄태요)/.test(ans), 'L124 forbidden form: ' + ans)
      assert(ans.endsWith('해요.'), 'L124 must end in 해요.: ' + ans)
      if (ans.includes('좋아해요')) assert(/[을를] 좋아해요\.$/.test(ans), 'L124 좋아하다 takes object particle')
    }
  }

  // L125: ㅡ drop (1-syllable -> -어요, multi-syllable -> check penultimate vowel) + coda counterexamples
  assert(l125.steps.some(s => s.display === '커요.') && l125.steps.some(s => s.display === '바빠요.') && l125.steps.some(s => s.display === '예뻐요.'), 'L125: core ㅡ-drop demos')
  for (const t of allTasks(l125)) {
    for (const ans of t.accepted) {
      assert(!/(?:바뻐요|아퍼요|나뻐요|예빠요|기빠요|크어요|쓰어요)/.test(ans), 'L125 forbidden ㅡ-drop form: ' + ans)
      assert(/(?:바빠요|아파요|나빠요|예뻐요|기뻐요|슬퍼요|커요|써요)\.$/.test(ans), 'L125 valid ㅡ-drop ending: ' + ans)
    }
  }

  // L126: 해요체 interrogatives in-situ + 반각 '?'
  assert(l126.steps.some(s => s.display === '어디에 가요?') && l126.steps.some(s => s.display === '언제 와요?'), 'L126: interrogative demos')
  const lesson126Uses=l126.steps[0].diagram.slice(2)
  assert.deepEqual(lesson126Uses.map(r=>r[0].split('：')[0]),['陈述','提问','邀请一起做','请对方做'],'L126: distinguish four uses in layer 1')
  assert.match(l126.steps[2].body,/出发写 출발하다：출 和 발 的底下都是 ㄹ/,'L126: teach the p1 verb in layer 1')
  for (const q of [l126.production,l126.revisit[1],l126.repairVariants[1]]) {
    assert.match(q.prompt,/短形/,'L126 '+q.id+': explicitly require the targeted short form')
  }
  for (const t of allTasks(l126)) {
    for (const ans of t.accepted) {
      assert(ans.endsWith('?'), 'L126 question must end in ?: ' + ans)
      assert(!/(?:언제에|어떠케|어떡해 가요|누구가)/.test(ans), 'L126 forbidden interrogative form: ' + ans)
      assert(/(?:누구|무엇|뭐|어디|언제|왜|어떻게)/.test(ans), 'L126 must contain core interrogative: ' + ans)
    }
  }

  // L124: requirements must be taught in the main screen, not inferred
  // from a recognition-only label or an answer counted as the sole spelling.
  assert.equal(l124.vocabNew.find(v=>v.ko==='교실')?.role,'productive','L124: the D11 noun is productive')
  assert.match(l124.steps[2].body,/教室写 교실：교 用 ㄱ 和 ㅛ，실 用 ㅅ 和 ㅣ，底下有 ㄹ/,'L124: teach the D11 noun in layer 1')
  assert.match(l124.steps[1].body,/音乐写 음악/,'L124: teach the p1 noun in layer 1')
  assert.match(l124.faq[0].a,/사과는 좋아요.*省略宾语助词/,'L124: distinguish topic and zero particles from this exercise')
  assert.match(l124.checks[1].prompt,/本题要写出苹果作宾语时的格助词/,'L124: restrict c2 case marking claim to the exercise')
  assert.match(l124.steps[0].body,/全形 공부하여요/,'L124: teach the full form before targeting the short form')
  for(const q of [l124.checks[0],...allTasks(l124)]){
    assert.match(q.prompt,/短形/,'L124 '+q.id+': explicitly require the targeted short form')
  }
}

export function testUnitTwoMutations(allStage1Lessons, prior) {
  const expectFail = (name, mutate) => {
    const copy = structuredClone(allStage1Lessons)
    mutate(copy)
    assert.throws(() => checkUnitTwo(copy.slice(5, 10), prior), 'Unit 1.2 mutation should fail: ' + name)
  }
  expectFail('L122 uncontracted 만나아요', l => { l[5].production.accepted = ['친구를 만나아요.'] })
  expectFail('L123 typo 되요', l => { l[6].production.accepted = ['한국어를 되요.'] })
  expectFail('L124 wrong 하요', l => { l[7].revisit[0].accepted = ['오늘 운동하요.'] })
  expectFail('L124 subject particle with 좋아하다', l => { l[7].production.accepted = ['음악이 좋아해요.'] })
  expectFail('L125 wrong 바뻐요', l => { l[8].production.accepted = ['오늘 바뻐요.'] })
  expectFail('L126 redundant 언제에', l => { l[9].production.accepted = ['언제에 출발해요?'] })
  expectFail('L126 typo 어떠케', l => { l[9].revisit[1].accepted = ['어떠케 가요?'] })
}
