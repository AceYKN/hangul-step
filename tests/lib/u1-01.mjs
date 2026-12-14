// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.1 (Lessons 117–121).
// Never derive expected orthography, readings, or grammatical classifications from the input data.
import assert from 'node:assert/strict'
import {validateStage1} from './stage-contract.mjs'

const UNIT_IDS = [
  'l1-sov-word-order',
  'l1-dict-form-pos',
  'l1-ida-anida',
  'l1-itta-eopta-exist',
  'l1-pronouns-names'
]

const FIXED_READINGS = new Map([
  ['좋다', '[조타]'],
  ['읽다', '[익따]'],
  ['학생', '[학쌩]'],
  ['있다', '[읻따]'],
  ['없다', '[업ː따]'],
  ['시계', '[시계]']
])

const FIXED_VERBS = new Set(['보다', '자다', '읽다', '마시다'])
const FIXED_ADJS = new Set(['크다', '작다', '좋다', '싸다'])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]
const hasCoda = block => {
  const code = block.codePointAt(0)
  return code >= 0xac00 && code <= 0xd7a3 && (code - 0xac00) % 28 !== 0
}
const lastHangul = word => [...word].filter(ch => /[가-힣]/u.test(ch)).at(-1)

export function checkUnitOne(lessons, prior) {
  assert(Array.isArray(lessons) && lessons.length === 5, 'Unit 1.1 requires exactly 5 lessons (117-121)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [117, 118, 119, 120, 121], 'Unit 1.1 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT_IDS, 'Unit 1.1 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-01', l.lessonId + ': unitId')
    const prodVocab = l.vocabNew.filter(v => v.role === 'productive')
    assert(prodVocab.length >= 1 && prodVocab.length <= 8, l.lessonId + ': productive vocab cap (1..8)')
    for (const v of l.vocabNew) {
      assert(['productive', 'receptive'].includes(v.role), l.lessonId + ': vocab role ' + v.ko)
      if (FIXED_READINGS.has(v.ko)) {
        assert.equal(v.reading, FIXED_READINGS.get(v.ko), l.lessonId + ': dictionary reading for ' + v.ko)
      }
    }
    const trapIds = new Set((l.layers?.traps || []).map(t => t.id))
    assert(trapIds.size >= 2, l.lessonId + ': needs at least 2 explicit trap drawers')
    for (const c of l.checks) assert(trapIds.has(c.trapId), l.lessonId + ' ' + c.id + ': missing trapId')
    for (const t of allTasks(l)) assert(trapIds.has(t.trapId), l.lessonId + ' ' + t.id + ': missing trapId')
  }

  // L117: SOV word order & particle roles
  const [l117, l118, l119, l120, l121] = lessons
  assert(l117.steps.some(s => s.display === '강아지가 거북이를 봐요.'), 'L117: neutral SOV demo')
  assert(l117.steps.some(s => s.display === '거북이를 강아지가 봐요.'), 'L117: OSV contrast demo')
  for (const t of allTasks(l117)) {
    assert.equal(t.format, 'sentence', 'L117 ' + t.id + ': sentence format')
    for (const ans of t.accepted) {
      const m = ans.match(/^([가-힣]+)(이|가) ([가-힣]+)(을|를) 봐요\.$/u)
      assert(m, 'L117 ' + t.id + ': neutral SOV sentence shape: ' + ans)
      const [, subj, sp, obj, op] = m
      assert.equal(sp, hasCoda(lastHangul(subj)) ? '이' : '가', 'L117 subject particle for ' + subj)
      assert.equal(op, hasCoda(lastHangul(obj)) ? '을' : '를', 'L117 object particle for ' + obj)
    }
  }

  // L118: Dictionary form & verb/adjective classification
  assert(l118.steps.some(s => s.display === '보다') && l118.steps.some(s => s.display === '좋다'), 'L118: core dictionary forms')
  for (const t of allTasks(l118)) {
    assert.equal(t.format, 'sort', 'L118 ' + t.id + ': sort format')
    for (const ans of t.accepted) {
      const pairs = ans.split(', ')
      assert.equal(pairs.length, 2, 'L118 ' + t.id + ': two classified dictionary forms')
      for (const item of pairs) {
        const [lemma, pos] = item.split(' ')
        assert(lemma.endsWith('다'), 'L118 lemma must end in 다: ' + lemma)
        if (FIXED_VERBS.has(lemma)) assert.equal(pos, '동사', 'L118 ' + lemma + ' must be 동사')
        else if (FIXED_ADJS.has(lemma)) assert.equal(pos, '형용사', 'L118 ' + lemma + ' must be 형용사')
        else assert.fail('L118 unlisted lemma in fixed semantic whitelist: ' + lemma)
      }
    }
  }

  // L119: Noun negation N이/가 아니에요. + correction N이에요/예요.
  assert(l119.steps.some(s => s.display === '학생이 아니에요.'), 'L119: closed-coda negation demo')
  assert(l119.steps.some(s => s.display === '커피가 아니에요.'), 'L119: open-coda negation demo')
  for (const t of allTasks(l119)) {
    assert.equal(t.format, 'pair', 'L119 ' + t.id + ': pair format')
    assert(t.accepted.some(a => a.includes('아니에요.')), 'L119 ' + t.id + ': canonical 아니에요')
    assert(t.accepted.some(a => a.includes('아녜요.')), 'L119 ' + t.id + ': standard contracted 아녜요')
    for (const ans of t.accepted) {
      assert(!ans.includes('아니예요'), 'L119 ' + t.id + ': forbidden typo 아니예요')
      const m = ans.match(/^([가-힣]+)(이|가) (?:아니에요|아녜요)\. ([가-힣]+)(이에요|예요)\.$/u)
      assert(m, 'L119 ' + t.id + ': pair syntax ' + ans)
      const [, n1, p1, n2, cop] = m
      assert.equal(p1, hasCoda(lastHangul(n1)) ? '이' : '가', 'L119 negation particle for ' + n1)
      assert.equal(cop, hasCoda(lastHangul(n2)) ? '이에요' : '예요', 'L119 copula for ' + n2)
    }
  }

  // L120: Existence & possession N이/가 있어요/없어요.
  assert(l120.steps.some(s => s.display === '가방이 있어요.') && l120.steps.some(s => s.display === '가방이 없어요.'), 'L120: concrete existence contrast')
  assert(l120.steps.some(s => s.display === '시간이 있어요.'), 'L120: abstract possession demo')
  for (const t of allTasks(l120)) {
    assert.equal(t.format, 'sentence', 'L120 ' + t.id + ': sentence format')
    for (const ans of t.accepted) {
      assert(!/(?:을|를) (?:있어요|없어요)/.test(ans), 'L120 ' + t.id + ': forbidden object particle with 있다/없다')
      assert(!ans.includes('업써요') && !ans.includes('안 있어요'), 'L120 ' + t.id + ': forbidden form')
      const m = ans.match(/^([가-힣]+)(이|가) (있어요|없어요)\.$/u)
      assert(m, 'L120 ' + t.id + ': existence syntax ' + ans)
      const [, noun, p] = m
      assert.equal(p, hasCoda(lastHangul(noun)) ? '이' : '가', 'L120 subject particle for ' + noun)
    }
  }

  // L121: Pronouns, names, titles, and 우리 집
  assert(l121.steps.some(s => s.display === '우리 집'), 'L121: 우리 집 cultural expression')
  assert(l121.vocabNew.some(v => v.ko === '저') && l121.vocabNew.some(v => v.ko === '나'), 'L121: 저 vs 나 contrast')
  for (const t of allTasks(l121)) {
    for (const ans of t.accepted) {
      assert(!/\b(?:너|당신)\b/u.test(ans) && !ans.startsWith('나는 '), 'L121 ' + t.id + ': improper register pronoun ' + ans)
      if (t.format === 'sentence') {
        const m = ans.match(/^저는 ([가-힣]{2,4})(이에요|예요)\.$/u)
        assert(m, 'L121 ' + t.id + ': polite self-intro ' + ans)
        assert.equal(m[2], hasCoda(lastHangul(m[1])) ? '이에요' : '예요', 'L121 copula for ' + m[1])
      } else if (t.format === 'label') {
        const okTitle = /^[가-힣]{1,4} (?:선생님|교수님)$/u.test(ans)
        const okSsi = /^[가-힣]{2,4} 씨$/u.test(ans)
        assert(okTitle || okSsi, 'L121 ' + t.id + ': proper spaced address label (never single-surname + 씨): ' + ans)
      }
    }
  }
  if (prior) validateStage1(lessons, prior)
}

export function testMutations(lessons, prior) {
  const expectFail = (name, mutate, checkFn = l => checkUnitOne(l, prior)) => {
    const copy = structuredClone(lessons)
    mutate(copy)
    assert.throws(() => checkFn(copy), 'Adversarial mutation should be rejected: ' + name)
  }

  expectFail('L117 wrong subject particle for closed syllable', l => {
    l[0].revisit[2].accepted = ['곰가 거북이를 봐요.']
  })
  expectFail('L118 swapped verb/adjective POS', l => {
    l[1].production.accepted = ['마시다 형용사, 싸다 동사']
  })
  expectFail('L119 typo 아니예요 accepted', l => {
    l[2].production.accepted.push('요리사가 아니예요. 선생님이에요.')
  })
  expectFail('L120 object particle 을 with 있어요', l => {
    l[3].revisit[1].accepted = ['책을 있어요.']
  })
  expectFail('L121 single surname + 씨 address', l => {
    l[4].revisit[1].accepted = ['송 씨']
  })
  expectFail('L121 missing space before 씨', l => {
    l[4].revisit[1].accepted = ['송하린씨']
  })
  expectFail('Cross-field spoiler in L120 FAQ', l => {
    l[3].faq[0].a += ' ' + l[3].production.accepted[0]
  })
}
