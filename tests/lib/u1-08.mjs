// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.8 (Lessons 156–162).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'

const UNIT8_IDS = [
  'l1-conj-wa-hago-rang',
  'l1-particle-do-man',
  'l1-particle-ege-hante',
  'l1-particle-euro',
  'l1-particle-boda',
  'l1-scene-transport',
  'l1-midstage-fluency-bridge'
]

const FIXED_READINGS = new Map([
  ['같이', '[가치]'],
  ['녹차', '[녹차]'],
  ['젓가락', '[젇까락]'],
  ['숟가락', '[숟까락]'],
  ['출구', '[출구]'],
  ['정류장', '[정뉴장]']
])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]

export function checkUnitEight(lessons) {
  assert(Array.isArray(lessons) && lessons.length === 7, 'Unit 1.8 requires exactly 7 lessons (156-162)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [156, 157, 158, 159, 160, 161, 162], 'Unit 1.8 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT8_IDS, 'Unit 1.8 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-08', l.lessonId + ': unitId')
    const prod = l.vocabNew.filter(v => v.role === 'productive')
    if (l.lessonNo === 162) {
      // Zero-new-word fluency bridge: strictly 0 productive new words, all review cards
      assert.equal(prod.length, 0, 'L162 midstage fluency bridge must introduce 0 new productive words')
      assert(l.vocabNew.length >= 4 && l.vocabNew.every(v => v.role === 'receptive' && Boolean(v.reviewOf)), 'L162 vocabNew must all be receptive review cards with reviewOf')
    } else {
      assert(prod.length >= 1 && prod.length <= 8, l.lessonId + ': productive vocab cap (1..8)')
    }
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

  const [l156, l157, l158, l159, l160, l161, l162] = lessons

  // L156: 와/과 vs 하고 vs (이)랑 + 같이[가치]
  assert(l156.steps.some(s => s.display === '책과 연필을 사요.') && l156.steps.some(s => s.display === '친구랑 같이 영화를 봐요.'), 'L156: noun conjunction demos')
  for (const t of allTasks(l156)) {
    for (const ans of t.accepted) {
      assert(!/(?:빵와|책와|사과과|우유과|책랑|친구이랑)/.test(ans), 'L156 coda mismatch: ' + ans)
      assert(/(?:과 |와 |하고 |이랑 |랑 )/.test(ans), 'L156 must use noun conjunction particle: ' + ans)
    }
  }

  assert.equal(l157.vocabNew.find(v=>v.ko==='녹차')?.reading, FIXED_READINGS.get('녹차'))
  // L157: 도 and 만 replacement vs stacking
  assert(l157.steps.some(s => s.display === '저도 학생이에요.') && l157.steps.some(s => s.display === '학교에서만 공부해요.'), 'L157: 도/만 demos')
  for (const t of allTasks(l157)) {
    for (const ans of t.accepted) {
      assert(!/(?:저가도|친구가도|커피를만|빵을만|집도에서|도서관도에)/.test(ans), 'L157 forbidden 도/만 stacking: ' + ans)
      assert(/(?:도 |만 )/.test(ans), 'L157 must use 도 or 만: ' + ans)
    }
  }

  // L158: 에게/한테/께/에게서/한테서 vs inanimate 에
  assert(l158.steps.some(s => s.display === '선생님께 선물을 드려요.') && l158.steps.some(s => s.display === '회사에 전화해요.'), 'L158: honorific 께 & inanimate 에 demos')
  for (const t of allTasks(l158)) {
    for (const ans of t.accepted) {
      assert(!/(?:은행에게|회사에게|교수님한테|선생님한테 드려요)/.test(ans), 'L158 animate/honorific mismatch: ' + ans)
      assert(/(?:에게|한테|께|은행에)/.test(ans), 'L158 must use target recipient/source particle: ' + ans)
    }
  }

  // L159: (으)로 with ㄹ-coda exception (지하철로, 연필로)
  assert(l159.steps.some(s => s.display === '지하철로 가요.') && l159.steps.some(s => s.display === '비빔밥으로 주세요.'), 'L159: ㄹ-coda 로 & menu choice demos')
  for (const t of allTasks(l159)) {
    for (const ans of t.accepted) {
      assert(!/(?:지하철으로|연필으로|택시으로|젓가락로|왼쪽로|김밥로)/.test(ans), 'L159 forbidden (으)로 form: ' + ans)
      assert(/(?:로 |으로 )/.test(ans), 'L159 must use (으)로: ' + ans)
    }
  }

  // L160: 보다 + 더 / 제일 / 가장
  assert(l160.steps.some(s => s.display === '사과가 배보다 커요.') && l160.steps.some(s => s.display === '수박이 제일 맛있어요.'), 'L160: 보다 & 제일 demos')
  for (const t of allTasks(l160)) {
    for (const ans of t.accepted) {
      assert(/(?:보다 |제일 |가장 )/.test(ans), 'L160 must practice 보다, 제일, or 가장: ' + ans)
    }
  }

  // L161: Scene 4 transport (을/를 타다 vs 에서 내리다 vs (으)로 갈아타다)
  assert(l161.steps.some(s => s.display === '지하철 이 호선을 타요.') && l161.steps.some(s => s.display === '서울역에서 내려요.'), 'L161: transport scene demos')
  for (const t of allTasks(l161)) {
    for (const ans of t.accepted) {
      assert(!/(?:버스에서 타요|학교 앞에 내려요|병원 앞에 내려요|일 호선에서 타요)/.test(ans), 'L161 transport particle mismatch: ' + ans)
      assert(/(?:타요\.|내려요\.|갈아타요\.|충전해요\.)/.test(ans), 'L161 must use transport verb: ' + ans)
    }
  }

  // L162: Midstage fluency bridge (0 new words, pure L117-161 synthesis)
  assert(l162.steps.some(s => s.display === '집에서 학교까지 지하철로 이십 분 걸려요.'), 'L162: multi-unit fluency synthesis demo')
  for (const t of allTasks(l162)) {
    for (const ans of t.accepted) {
      assert(ans.split(' ').length >= 4, 'L162 fluency synthesis expects >=4 spaced chunks: ' + ans)
    }
  }
}

export function testUnitEightMutations(allStage1Lessons) {
  const expectFail = (name, mutate) => {
    const copy = structuredClone(allStage1Lessons)
    mutate(copy)
    assert.throws(() => checkUnitEight(copy.slice(39, 46)), 'Unit 1.8 mutation should fail: ' + name)
  }
  expectFail('L156 wrong coda 빵와', l => { l[39].production.accepted = ['빵와 우유를 사요.'] })
  expectFail('L157 ㅊ is aspirated', l => { l[40].vocabNew.find(v=>v.ko==='녹차').reading = '[녹짜]' })
  expectFail('L157 double nominative 친구가도', l => { l[40].production.accepted = ['친구가도 한국어를 좋아해요.'] })
  expectFail('L158 inanimate 에게', l => { l[41].revisit[2].accepted = ['은행에게 전화해요.'] })
  expectFail('L159 ㄹ-coda 연필으로', l => { l[42].production.accepted = ['연필으로 써요.'] })
  expectFail('L161 wrong disembark 에 내려요', l => { l[44].revisit[0].accepted = ['학교 앞에 내려요.'] })
  expectFail('L162 adds new productive word', l => { l[45].vocabNew[0].role = 'productive' })
}
