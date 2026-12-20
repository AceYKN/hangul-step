// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.3 (Lessons 127–131).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'

const UNIT3_IDS = [
  'l1-formal-statement',
  'l1-formal-question-l-drop',
  'l1-formal-vs-polite',
  'l1-greetings-chunks',
  'l1-scene-intro'
]

const FIXED_READINGS = new Map([
  ['시작하다', '[시ː자카다]'],
  ['끝나다', '[끈나다]'],
  ['도착하다', '[도차카다]'],
  ['빵집', '[빵찝]'],
  ['독서', '[독써]'],
  ['반갑다', '[반갑따]'],
  ['부탁하다', '[부타카다]'],
  ['국적', '[국쩍]'],
  ['직업', '[지겁]'],
  ['유학생', '[유학쌩]']
])

const allTasks = l => [l.production, ...l.revisit, ...l.repairVariants]

export function checkUnitThree(lessons) {
  assert(Array.isArray(lessons) && lessons.length === 5, 'Unit 1.3 requires exactly 5 lessons (127-131)')
  assert.deepEqual(lessons.map(l => l.lessonNo), [127, 128, 129, 130, 131], 'Unit 1.3 lesson numbers')
  assert.deepEqual(lessons.map(l => l.lessonId), UNIT3_IDS, 'Unit 1.3 stable lesson IDs')

  for (const l of lessons) {
    assert.equal(l.stage, 'topik1-1', l.lessonId + ': stage')
    assert.equal(l.unitId, 'u1-03', l.lessonId + ': unitId')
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

  const [l127, l128, l129, l130, l131] = lessons

  assert.equal(l127.vocabNew.find(v=>v.ko==='시작하다')?.reading, FIXED_READINGS.get('시작하다'))
  const readingQuestion = l127.checks.find(c=>c.id==='c3')
  assert.equal(readingQuestion.skill, 'read')
  assert.equal(readingQuestion.audio, null)
  assert(l127.steps[0].body.includes('[시자캄니다]'), 'L127: aspiration + nasalization in explanation')
  assert(JSON.stringify(l127.steps[0].diagram).includes('[시자캄니다]'), 'L127: diagram reading')
  assert(readingQuestion.prompt.includes('[수어블 시자캄니다]'), 'L127: spelling from reading cue')
  assert.doesNotMatch(JSON.stringify(l127), /시작카|시작캄/u, 'L127: no doubled ㄱ before ㅋ')
  assert.match(l127.steps[0].body,/수업을 读 \[수어블\]/,'L127: introduce both chunks in the required reading cue')
  assert.match(readingQuestion.prompt,/这题不播声音/,'L127: mark a written cue instead of listening')
  assert.deepEqual(l127.steps[3].diagram.slice(2).map(row=>row[0]),['会议 회의','准备 준비하다','公司职员 회사원','公交车 버스','到达 도착하다'],'L127: spell the required task words before the quiz')

  // L127: formal statement -(스)ㅂ니다 / 입니다 (never spelled with ㅁ-coda like 함니다 or 가습니다)
  assert(l127.steps.some(s => s.display === '수업을 시작합니다.') && l127.steps.some(s => s.display === '간호사입니다.'), 'L127: core formal statement demos')
  for (const t of allTasks(l127)) {
    for (const ans of t.accepted) {
      assert(!/(?:가습니다|하습니다|간호사니다|회사원니다)/.test(ans), 'L127 forbidden spelling: ' + ans)
      const m = ans.match(/([가-힣])니다\.$/u)
      assert(m && (m[1].charCodeAt(0) - 0xAC00) % 28 === 17, 'L127 must end in ㅂ-coda + 니다.: ' + ans)
    }
  }

  // L128: formal question -(스)ㅂ니까? & ㄹ drop (never 살습니다 / 만들습니까)
  assert(l128.steps.some(s => s.display === '서울에 삽니다.') && l128.steps.some(s => s.display === '빵집이 멉니까?'), 'L128: ㄹ-drop demos')
  assert.match(l128.steps[1].body,/第 123 课的果汁：주스 的末格 스 没有收音/,'L128: recall the now-productive noun before D4')
  assert.match(l128.steps[2].body,/商店写 가게，末格 게 无收音/,'L128: teach the production noun spelling before p1')
  assert.match(l128.production.prompt,/采访里问店主.*开门营业/,'L128: target the action of opening for business rather than an open state')
  for (const t of allTasks(l128)) {
    for (const ans of t.accepted) {
      assert(!/(?:살습니다|살습니까|열습니다|열습니까|만들습니다|만들습니까|팔습니다|알습니까|달습니까|니다\?)/.test(ans), 'L128 forbidden ㄹ-drop/question form: ' + ans)
      const m = ans.match(/([가-힣])(?:니다\.|니까\?)$/u)
      assert(m && (m[1].charCodeAt(0) - 0xAC00) % 28 === 17, 'L128 must use dropped-ㄹ + ㅂ-coda formal ending: ' + ans)
    }
  }

  // Guided examples stay in the core. These six scored reading checks
  // must require a fresh application, not finding the exact model above.
  for (const [lesson,keys] of [[l127,['닫습니다.','기자입니다.','수업을 합니다.']],
    [l128,['놉니다.','수업이 깁니까?','팔아요. / 팝니다.']]]) {
    assert.deepEqual(lesson.checks.map(c=>c.id),['c1','c2','c3'])
    assert.deepEqual(lesson.checks.map(c=>c.choices.find(v=>v.correct).text),keys)
    for (const c of lesson.checks) {
      assert.equal(c.audio,null,lesson.lessonId+' '+c.id+': reading, not listening')
      assert.equal(c.choices.findIndex(v=>v.correct),0,lesson.lessonId+' '+c.id+': retain original correct index')
    }
    const visible=JSON.stringify([lesson.steps,lesson.layers,lesson.vocabNew,lesson.faq,lesson.l1Trap,lesson.compareJa])
    const squash=text=>text.normalize('NFC').replace(/[^가-힣]/gu,'')
    for (const key of keys) assert(!squash(visible).includes(squash(key)),lesson.lessonId+': no copied answer '+key)
  }
  assert(readingQuestion.prompt.includes('[수어블 함니다]'), 'L127: novel reading cue preserves taught liaison and nasalization')
  assert.match(l128.steps[3].body,/길다 长/, 'L128: give the spelling and meaning used in c2 before assessing')
  assert(l128.steps[2].diagram.some(row=>Array.isArray(row)&&row[0]==='팔다（卖）'), 'L128: teach c3 stem without showing the solved pair')

  // L129: formal vs polite register switching
  assert(l129.steps.some(s => s.display === '저는 대학생입니다.') && l129.steps.some(s => s.display === '제 취미는 독서예요.'), 'L129: register contrast demos')
  const l129Answers = allTasks(l129).flatMap(t => t.accepted)
  assert(l129Answers.some(a => a.endsWith('니다.')), 'L129 must include formal 하십시오체 tasks')
  assert(l129Answers.some(a => a.endsWith('요.')), 'L129 must include polite 해요체 tasks')
  for (const ans of l129Answers) {
    assert(!/(?:입에요|여행예요|요리이에요|한국어예요입니다)/.test(ans), 'L129 forbidden register mix: ' + ans)
  }

  // L130: farewell pair 안녕히 가세요 (to leaver) vs 안녕히 계세요 (to stayer) + cultural etiquette
  assert(l130.steps.some(s => s.display === '안녕히 가세요.') && l130.steps.some(s => s.display === '안녕히 계세요.'), 'L130: farewell pair demos')
  assert(l130.layers.traps.some(t => t.id === 'sugo-superior-trap'), 'L130: must warn against 수고하세요 to superiors')
  for (const t of allTasks(l130)) {
    for (const ans of t.accepted) {
      assert(!/(?:안녕히가세요|안녕히계세요|잘부탁합니다|선생님, 수고)/.test(ans), 'L130 forbidden spacing/etiquette: ' + ans)
    }
  }

  // L131: Scene 1 multi-turn self-intro & register switch
  assert(l131.steps.some(s => s.display === '저는 중국 사람입니다.') && l131.steps.some(s => s.display === '전공이 무엇입니까?'), 'L131: scene demos')
  const l131Answers = allTasks(l131).flatMap(t => t.accepted)
  assert(l131Answers.some(a => a.endsWith('니다.')), 'L131 formal statements')
  assert(l131Answers.some(a => a.endsWith('입니까?')), 'L131 formal questions')
  assert(l131Answers.some(a => a.endsWith('예요?') || a.endsWith('이에요.')), 'L131 polite 해요체 turns')
  for (const ans of l131Answers) {
    assert(!/(?:중국사람|뭐입니까|저는 중국입니다|부산에 살습니다)/.test(ans), 'L131 forbidden form: ' + ans)
  }
}

export function testUnitThreeMutations(allStage1Lessons) {
  const expectFail = (name, mutate) => {
    const copy = structuredClone(allStage1Lessons)
    mutate(copy)
    assert.throws(() => checkUnitThree(copy.slice(10, 15)), 'Unit 1.3 mutation should fail: ' + name)
  }
  expectFail('L127 dictionary double coda', l => { l[10].vocabNew.find(v=>v.ko==='시작하다').reading = '[시작카다]' })
  expectFail('L127 body double coda', l => { l[10].steps[0].body = l[10].steps[0].body.replace('시자캄니다','시작캄니다') })
  expectFail('L127 diagram double coda', l => { l[10].steps[0].diagram.at(-1)[2] = '读作 [시작캄니다]' })
  expectFail('L127 cue double coda', l => { l[10].checks[2].prompt = '[수어블 시작캄니다]' })
  expectFail('L127 phonetic typo -ㅁ니다', l => { l[10].production.accepted = ['회의를 준비함니다.'] })
  expectFail('L128 forgot ㄹ drop 열습니까', l => { l[11].production.accepted = ['가게를 열습니까?'] })
  expectFail('L128 statement ending with ?', l => { l[11].revisit[0].accepted = ['음식을 만듭니다?'] })
  expectFail('L129 wrong copula 여행예요', l => { l[12].revisit[0].accepted = ['취미는 여행예요.'] })
  expectFail('L130 unspaced 안녕히계세요', l => { l[13].production.accepted = ['김 선생님, 안녕히계세요.'] })
  expectFail('L131 unspaced 중국사람', l => { l[14].revisit[0].accepted = ['저는 중국사람이에요.'] })
  expectFail('L131 register clash 뭐입니까', l => { l[14].revisit[1].accepted = ['직업이 뭐입니까?'] })
}
