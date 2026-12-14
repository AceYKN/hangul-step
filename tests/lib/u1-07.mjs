// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.7 (Lessons 148–155).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'

const UNIT7_IDS = [
  'l1-sino-numbers',
  'l1-sino-large-money',
  'l1-native-numbers',
  'l1-counters-contraction',
  'l1-telling-time',
  'l1-dates-days',
  'l1-duration-from-to',
  'l1-numbers-clinic'
]

const FIXED_READINGS = new Map([
  ['합계', '[합께]'],
  ['몇', '[멷]'],
  ['말씀', '[말씀]'],
  ['영수증', '[영수증]']
])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]

export function checkUnitSeven(lessons) {
  assert(Array.isArray(lessons) && lessons.length === 8, 'Unit 1.7 requires exactly 8 lessons (148-155)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [148, 149, 150, 151, 152, 153, 154, 155], 'Unit 1.7 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT7_IDS, 'Unit 1.7 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-07', l.lessonId + ': unitId')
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

  const [l148, l149, l150, l151, l152, l153, l154, l155] = lessons

  // L148: Sino numbers (no 일백/일천/심뉵 spelling; phone 0 = 공)
  assert(l148.steps.some(s => s.display === '십육 층이에요.') && l148.steps.some(s => s.display.includes('공일공에')), 'L148: 십육 & phone demos')
  for (const t of allTasks(l148)) {
    for (const ans of t.accepted) {
      assert(!/(?:일백|일천|일십|심뉵|영일|백영)/.test(ans), 'L148 forbidden sino spelling: ' + ans)
    }
  }

  // L149: Large money (4-digit 만 spacing & 원이에요.)
  assert(l149.steps.some(s => s.display === '만 이천팔백 원이에요.'), 'L149: 만 spacing demo')
  for (const t of allTasks(l149)) {
    for (const ans of t.accepted) {
      assert(!/(?:일만|일천|원예요|만[일이삼사오육칠팔구천])/.test(ans), 'L149 forbidden money spelling/spacing: ' + ans)
      assert(/ 원이에요\.$/.test(ans), 'L149 must end with spaced 원이에요.: ' + ans)
    }
  }

  // L150: Native numbers 11-99 & 스물/스무 contraction + 여덟 spelling
  assert(l150.steps.some(s => s.display === '스무 살이에요.') && l150.steps.some(s => s.display === '여덟 개예요.'), 'L150: 스무 & 여덟 demos')
  for (const t of allTasks(l150)) {
    for (const ans of t.accepted) {
      assert(!/(?:스물 살|스무한|스무두|스무다섯|여덜|이십 살|삼십 살|사십 살)/.test(ans), 'L150 forbidden native age form: ' + ans)
      assert(/ 살이에요\.$/.test(ans), 'L150 must end with 살이에요.: ' + ans)
    }
  }

  // L151: Counters & 1-4 contraction + spacing
  assert(l151.steps.some(s => s.display === '사과 한 개 주세요.') && l151.steps.some(s => s.display === '책 세 권을 읽어요.'), 'L151: counter demos')
  for (const t of allTasks(l151)) {
    for (const ans of t.accepted) {
      assert(!/(?:하나 개|둘 마리|둘 잔|셋 개|넷 권|한병|두마리|세개|네권|삼 권|사 병)/.test(ans), 'L151 forbidden counter form: ' + ans)
      assert(/(?:한|두|세|네|다섯) (?:개|명|분|마리|병|권|장|잔)/.test(ans), 'L151 must use spaced native counter: ' + ans)
    }
  }

  // L152: Telling time (native 시 + sino 분; 시 vs 시간)
  assert(l152.steps.some(s => s.display === '세 시 사십오 분이에요.') && l152.steps.some(s => s.display === '한 시간 공부해요.'), 'L152: time & duration demos')
  for (const t of allTasks(l152)) {
    for (const ans of t.accepted) {
      assert(!/(?:일 시|이 시|삼 시|십 시|두 시간에|세 시간에|한 시 공부|두 시 운동)/.test(ans), 'L152 forbidden time/duration form: ' + ans)
      assert(/(?:시|시간)/.test(ans), 'L152 must practice 시 or 시간: ' + ans)
    }
  }

  // L153: Dates & days (유월/시월, 며칠, 오늘/내일 에 boundary)
  assert(l153.steps.some(s => s.display === '유월 오 일이에요.') && l153.steps.some(s => s.display === '시월 구 일이에요.') && l153.steps.some(s => s.display === '오늘이 몇 월 며칠이에요?'), 'L153: 유월/시월/며칠 demos')
  for (const t of allTasks(l153)) {
    for (const ans of t.accepted) {
      assert(!/(?:육월|십월|몇 일|오늘에|내일에)/.test(ans), 'L153 forbidden date form: ' + ans)
      assert(/(?:월 |요일에 )/.test(ans), 'L153 must practice date or weekday: ' + ans)
    }
  }

  // L154: 부터~까지 vs 에서~까지 + 동안 + 걸려요
  assert(l154.steps.some(s => s.display === '아홉 시부터 여섯 시까지 일해요.') && l154.steps.some(s => s.display === '집에서 회사까지 이십 분 걸려요.'), 'L154: from-to & duration demos')
  for (const t of allTasks(l154)) {
    for (const ans of t.accepted) {
      assert(!/(?:시에서 |요일에서 |시간동안|걸리어요|걸러요|시 부터|시 까지)/.test(ans), 'L154 forbidden from-to/duration form: ' + ans)
      assert(/(?:부터|에서 .*까지| 동안 )/.test(ans), 'L154 must use 부터, 에서~까지, or 동안: ' + ans)
    }
  }

  assert.equal(l155.vocabNew.find(v=>v.ko==='영수증')?.reading, FIXED_READINGS.get('영수증'))
  // L155: Scene 3 survival rescue phrases + store/ticket counter
  assert(l155.steps.some(s => s.display === '다시 한 번 말씀해 주세요.') && l155.steps.some(s => s.display === '천천히 말해 주세요.'), 'L155: rescue phrase demos')
  for (const t of allTasks(l155)) {
    for (const ans of t.accepted) {
      assert(!/(?:일 번 말씀|표 하나 장|표 셋 장|만사천원|원예요)/.test(ans), 'L155 forbidden scene 3 form: ' + ans)
    }
  }
}

export function testUnitSevenMutations(allStage1Lessons) {
  const expectFail = (name, mutate) => {
    const copy = structuredClone(allStage1Lessons)
    mutate(copy)
    assert.throws(() => checkUnitSeven(copy.slice(31, 39)), 'Unit 1.7 mutation should fail: ' + name)
  }
  expectFail('L148 phonetic spelling 심뉵', l => { l[31].revisit[2].accepted = ['사심뉵 층이에요.'] })
  expectFail('L149 unspaced 만 오천', l => { l[32].revisit[0].accepted = ['만오천 원이에요.'] })
  expectFail('L150 uncontracted 스물 살', l => { l[33].production.accepted = ['스물 살이에요.'] })
  expectFail('L151 sino counter 삼 권', l => { l[34].revisit[1].accepted = ['공책 삼 권을 사요.'] })
  expectFail('L152 duration with 에', l => { l[35].revisit[1].accepted = ['두 시간에 운동해요.'] })
  expectFail('L153 forbidden 육월', l => { l[36].production.accepted = ['육월 십이 일이에요.'] })
  expectFail('L154 time start 에서', l => { l[37].production.accepted = ['열 시에서 열두 시까지 공부해요.'] })
  expectFail('L155 false fortition', l => { l[38].vocabNew.find(v=>v.ko==='영수증').reading = '[영수쯩]' })
  expectFail('L155 uncontracted 표 셋 장', l => { l[38].revisit[0].accepted = ['표 셋 장 주세요.'] })
}
