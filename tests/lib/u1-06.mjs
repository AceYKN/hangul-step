// Fixed semantic & adversarial whitelist for Stage 1 · Unit 1.6 (Lessons 143–147).
// Never derive expected orthography, readings, or conjugations from the input data.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'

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

  // Context, not mere spacing familiarity, is the new teaching invariant.
  // Archive rows below remain old and ungraded; do not promote their spellings.
  const prose = l => {
    const {checks,production,revisit,repairVariants,...instruction}=l
    return JSON.stringify(instruction)
  }
  const ability=l145.steps[1]
  const level=l145.steps[3]
  assert(ability.display==='요리를 못해요.'&&ability.gloss.includes('能力')
    &&ability.body.includes('没学会做饭')&&ability.body.includes('今天电灶没电')
    &&ability.body.includes('오늘은 요리를 못 해요')&&ability.body.includes('不是看到 오늘 就分写'),
    'L145: exact skill lexeme vs separate contextual action, cause explicit')
  assert(level.display==='노래를 잘 못해요.'&&level.body.includes('잘못해요 是另一个词'),
    'L145: low proficiency is not a mistake verb')
  assert(l145.steps[2].display==='운전하지 못해요.'&&l145.steps[2].body.includes('못 和 해요 连写'),
    'L145: attached -지 with attached auxiliary after a space')
  assert(!/(?:수영 못 해요|요리를 잘 못 해요|绝不能|必须拆|一律|可以换着用)/u.test(prose(l145)),
    'L145: no obsolete ability or categorical interchange taught visibly')
  const frozenHeld=[
    [145,l145.checks.filter(t=>['c1','c3'].includes(t.id)),allTasks(l145).filter(t=>['p1','d11'].includes(t.id))],
    [146,[],allTasks(l146).filter(t=>t.id==='d4')]
  ]
  assert.equal(createHash('sha256').update(JSON.stringify(frozenHeld)).digest('hex'),
    '95a73305eade6870b08d2730295ed1816bb43a3c0a6e1d0a36ed3f1505e2f79c', 'exact historical five-row archival wire')
  for (const t of allTasks(l145)) {
    for (const ans of t.accepted) {
      assert(!/(?:못 운전해요|못 공부해요|한국어를 잘못해요|지못해요|못 커요|못 알아요)/.test(ans), 'L145 forbidden 못 form: ' + ans)
      assert(/(?:못 |지 못해요\.)/.test(ans), 'L145 must use 못 or -지 못해요.: ' + ans)
    }
  }

  // L146 still tests actual inability in the specified sick/busy scenarios,
  // but refusal advice must not require fabrication or declare 안 impolite.
  assert(l146.steps[0].display==='술을 안 마셔요.'&&l146.steps[1].display==='술을 못 마셔요.'
    &&l146.steps[2].display==='고마워요. 오늘은 좀 어려워요.'
    &&l146.steps[2].body.includes('并不需要交代理由')&&l146.steps[2].body.includes('안 本身并不表示失礼'),
    'L146: exact habitual vs inability and honest context-sensitive refusal')
  const medicine=l146.layers.deepDive[0].body
  assert(medicine.includes('약을 먹다')&&medicine.includes('液体药')
    &&medicine.includes('이 약을 마셔요')&&!/液体药[^。]*(?:不能|不许)(?:说|用)[^。]*마시다/u.test(medicine),
    'L146: conventional taking and possible liquid drinking context')
  assert(!/(?:极易伤人|千万用|一定要用|必须用 못|务必|礼貌满分|一律|不说 마셔요|不用 마셔요)/u.test(prose(l146)),
    'L146: no blanket refusal hierarchy or false liquid prohibition')
  assert(l145.steps[2].body.includes('辅助动词')&&!prose(l145).includes('补助词'), 'L145: glossary introduces the auxiliary as a verb, not a particle')
  const property=l145.checks.find(x=>x.id==='c2')
  assert.equal(property.prompt,'结合每句话前的小场景，选出韩语表达不符合场景的一项。','L145: no translation or grammar clue in the standalone prompt')
  assert.deepEqual(property.choices.map(x=>[x.text,x.correct,x.backStep]),[
    ['只说明书包现在的大小：가방이 못 커요.',true,1],
    ['去见朋友的路封了，没有别的路：오늘 못 가요.',false,1],
    ['到了游泳馆，发现没有开放：수영 못 해요.',false,2]
  ],'L145: three balanced scenario cues, exact Korean and scoring retained')
  const drinks=l146.checks.find(x=>x.id==='c2')
  assert.equal(drinks.prompt,'读聚餐时的两句话。甲说「술을 안 마셔요.」，乙说「술을 못 마셔요.」。哪种理解最合适？','L146: judge original Korean, not a Chinese rendering of the answers')
  assert.equal(drinks.choices.filter(x=>x.correct).length,1)
  assert(drinks.choices[0].correct&&drinks.choices[0].why.includes('不能断定乙的具体原因'),'L146: exactly one scored response, no invented rationale')
  assert(l146.layers.traps[0].counterExample.includes('在回复之前'),'L146: readable refusal drawer')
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
  expectFail('L146 changes explicit fever inability into voluntary refusal', l => { l[29].revisit[0].accepted = ['회의에 안 가요.'] })
  expectFail('L145 falls back to spaced lexical skill', l => {
    l[28].steps[1].display='요리를 못 해요.'
    l[28].steps[1].audio.text=l[28].steps[1].display
  })
  expectFail('L145 joins externally prevented action', l => {
    l[28].steps[1].body=l[28].steps[1].body.replace('오늘은 요리를 못 해요','오늘은 요리를 못해요')
  })
  expectFail('L145 rejects the retired swimming ability demonstration', l => {
    l[28].steps[1].display='수영 못 해요.'
    l[28].steps[1].audio.text=l[28].steps[1].display
  })
  expectFail('L145 rejects the retired spaced cooking proficiency demonstration', l => {
    l[28].steps[3].display='요리를 잘 못 해요.'
    l[28].steps[3].audio.text=l[28].steps[3].display
  })
  expectFail('L145 confuses low proficiency and making an error', l => {
    l[28].steps[3].display='노래를 잘못해요.'
    l[28].steps[3].audio.text=l[28].steps[3].display
  })
  expectFail('L145 splits auxiliary after -지', l => {
    l[28].steps[2].display='운전하지 못 해요.'
    l[28].steps[2].audio.text=l[28].steps[2].display
  })
  expectFail('L145 restores the answer-bearing adjective marker in c2', l => {l[28].checks[1].choices[0].text+='（给形容词加 못）'})
  expectFail('L146 c2 restores the translated stem and omits the Korean challenge', l => {l[29].checks[1].prompt='一个人平时不喝酒、另一个人身体不适不能喝。哪种理解最合适？'})
  expectFail('L146 brings back categorical refusal', l => {
    l[29].layers.traps[0].body+='礼貌拒绝必须用 못。'
  })
  expectFail('L146 brings back false liquid prohibition', l => {
    l[29].layers.deepDive[0].body+='液体药也不能用 마시다。'
  })
  expectFail('held reading packet changed', l => {l[28].checks[0].prompt+='（历史题意已变）'})
  expectFail('held clinic writing packet changed', l => {l[29].revisit[1].hint+='（历史题意已变）'})
  expectFail('held p1 archived key reclassified as newly scored skill', l => {l[28].production.targetId='mot-lexical-revised'})
  expectFail('L147 별로 without negation', l => { l[30].production.accepted = ['한국어가 별로 어려워요.'] })
}
