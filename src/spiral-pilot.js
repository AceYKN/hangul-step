// Spiral Foundation Pilot (S01-S20, 5 Units) strictly aligned with:
// - SPEC.md v2.1, spec/00-phonology-orthography.md, spec/foundation-plan.md
// - spec/ai-authoring-guide.md v2.0 (Layer 1 <=350 chars, 4-tier scaffolding,
//   mute-proof audio gates, speak self-check, Four Strands, zero nonsense riddles).
;(function(root){
 const SPIRAL_UNITS=[
  {id:'u-s01',code:'单元 S01',title:'第一批元音与辅音：孩子、黄瓜、我、树',range:[0,4]},
  {id:'u-s02',code:'单元 S02',title:'更多基础元音与滑音：母亲、牛奶、悠悠球',range:[4,8]},
  {id:'u-s03',code:'单元 S03',title:'高频辅音与第一句打招呼：肉、香蕉、你好、谢谢',range:[8,12]},
  {id:'u-s04',code:'单元 S04',title:'四大基础收音与礼貌应答：门、心意、水、是的',range:[12,16]},
  {id:'u-s05',code:'单元 S05',title:'判断句、问名称与礼貌纠正：前 20 课实战收官',range:[16,20]}
 ]

 const SPIRAL_LESSONS=[
  // =========================================================================
  // UNIT S01 (S01 - S04)
  // =========================================================================
  {
   code:'S01',unit:0,stage:0,lessonId:'s01-block-ai',edition:1,
   title:'第一格韩文：孩子',word:'아이',meaning:'孩子',add:'ㅇㅏㅣ',
   goal:'认出韩文方块结构，听懂、说出并拼出「아이」（孩子）。',
   coreSteps:[
    {word:'아이',title:'先听第一个韩语词',body:'点喇叭听「아이」，意思是“孩子”。这是一个词，有两拍，写成两格：从左到右，先 아、再 이。一拍叫一个音节，一格由几个字母拼成。',gloss:'孩子'},
    {word:'아',title:'第一格：占位圆圈 + ㅏ',body:'听 아。自然张口，舌头放低，双唇不拢圆（不收成圆孔），跟读一遍。能像这样直接发出的音叫元音。ㅏ 是写这个元音的字母。开头空着怎么办？先点圆圈 ㅇ 占位，它在开头不发音。再点 ㅏ，两个字母就拼成 아。',gloss:'开口的那一格'},
    {word:'이',title:'第二格：占位圆圈 + ㅣ',body:'从 아 换到 이：嘴张小一些，把舌面（舌头朝上的那一面）的前部抬高，双唇仍不拢圆。这个元音写作一条竖线 ㅣ。第二格也先点 ㅇ，再点 ㅣ，拼成 이。下一页用屏幕上的字母键试试：每填完一格，光标会自动移到下一格。',gloss:'音节 i'}
   ],
   layers:{
    deepDive:[{title:'为什么元音不能单独写？',body:'要写完整的一格，开头和元音两个位置都得填。韩语里，能放在开头位置的字母叫辅音字母。直接从元音读起时，也要用辅音字母 ㅇ 把开头补上。'}],
    traps:[{id:'s01-zero',title:'千万别漏掉开头的 ㅇ',body:'手写或按键拼元音音节时，必须先点 ㅇ 再点元音。',counterExample:'只写 ㅏ（错）→ 아（对）'}],
    reference:[{kind:'faq',title:'ㅇ 永远都不发音吗？',body:'在这一格的开头，它不发音。放在格子最下方表示结尾的音时，它会发出鼻音。这个结尾叫收音，第 4 单元再练。'}],
    jaNote:'日语「あ」到「い」也能练先张口、再抬高舌面前部的动作。回到韩语时跟读 아、이，不要用假名代读。'
   },
   vocabNew:[{word:'아이',meaning:'孩子',role:'productive'}],
   exercises:[
    {id:'s01-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'跟着拼“孩子”：先点 ㅇ、ㅏ，再点 ㅇ、ㅣ。两格填好，点“检查拼写”。',answer:'아이',modelWord:'아이',padLetters:'ㅇㅏㅣ'},
    {id:'s01-r1',scenes:['child'],tier:'recall',strand:'language_focused',kind:'spell',prompt:'看图，用下方的字母键拼出“孩子”。从左到右填两格。',answer:'아이',hints:['两格都从元音直接读起，想想开头要用什么占位。','第一格张嘴，第二格嘴角向两边展开。两格的元音都放在右边。'],padLetters:'ㅇㅏㅣ',trapId:'s01-zero'},
    {id:'s01-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'아',meaning:'音节 a',audioSource:'licensed-demo',prompt:'先听音频，再选出刚才听到的那一格。',options:[{label:'아',why:'张嘴的 a 写作 아。'},{label:'이',why:'这个选项把舌面前部抬高，嘴张得较小。重听时先看自己有没有自然张口，再选听到的一格。'}],correctIndex:0},
    {id:'s01-sp1',scenes:['child'],tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'想象有人指着一个小朋友，问你这是谁。只说“孩子”这个词。',cue:'分两拍说，别把两格挤成一拍。',modelText:'아이',meaning:'孩子',checklist:['我先自己说，再听示范。','我说了两拍，没有把两格挤成一拍。','第一拍自然张口，第二拍嘴张小一些、舌面前部抬高。']}
   ]
  },
  {
   code:'S02',unit:0,stage:0,lessonId:'s02-vowels-ou',edition:1,
   title:'上下结构与圆唇：黄瓜',word:'오이',meaning:'黄瓜',add:'ㅗㅜ',
   goal:'分清圆唇元音 ㅗ 与 ㅜ 的短竖朝向，听辨并拼出「오이」（黄瓜）。',
   coreSteps:[
    {word:'오이',title:'听一听“黄瓜”',body:'这次听到的两拍是「오이」（黄瓜）。第二格你刚学过，新面孔在第一格。',gloss:'黄瓜'},
    {word:'오',title:'横着放下面的 ㅗ',body:'ㅗ 有一条长横和朝上的短竖，所以它写在 ㅇ 的正下方。双唇拢成圆孔，跟读 오。先摆好口型再出声，中途不变口型。',gloss:'音节 o'},
    {word:'우',title:'短竖朝下的 ㅜ',body:'把短竖翻到横线下方就是 ㅜ。点下面两个按钮交替听。两次都把双唇拢圆；从 오 换到 우 时，试着把舌面后部稍抬高，不必用力噘嘴。',gloss:'音节 u',contrastPairs:[['오','短竖朝上'],['우','短竖朝下']]}
   ],
   layers:{
    deepDive:[{title:'元音放右边还是放下面？',body:'以竖线为主的元音（ㅏ、ㅣ）站在开头右边；以横线为主的元音（ㅗ、ㅜ）躺在开头下面。'}],
    traps:[{id:'s02-dir',title:'分清短竖朝上还是朝下',body:'ㅗ 像太阳升在横线上（o），ㅜ 像水流在横线下（u）。',counterExample:'把黄瓜写成 우이（错）→ 오이（对）'}],
    reference:[{kind:'faq',title:'ㅗ 和中文的 o 一样吗？',body:'普通话单韵母 o 也拢圆嘴唇，但这不表示两个音相同。拼音 uo 有从一个音滑向另一个音的过程，读 오 则直接起这个音。如果开头多出一小段 우，先摆好口型再发声。'}],
    jaNote:'日语「う」也可能有嘴唇前移的动作。练韩语 오 和 우 时都要圆唇，别只根据噘嘴多少来区分。'
   },
   vocabNew:[{word:'오이',meaning:'黄瓜',role:'productive'}],
   exercises:[
    {id:'s02-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'우',meaning:'音节 u',audioSource:'tts',prompt:'先点播放，听完才会出现选项。选刚才听到的那一格。',options:[{label:'오',why:'你选的是短竖朝上的 ㅗ。两音都圆唇，不能只看嘴唇；回看 S02 第 3 步，交替听，再比舌面后部的高低。'},{label:'우',why:'听到的是短竖朝下的 ㅜ。保持圆唇，试着比 ㅗ 再抬高一点舌面后部。'}],correctIndex:1,trapId:'s02-dir'},
    {id:'s02-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范「오이」，跟着拼出“黄瓜”。',answer:'오이',modelWord:'오이',padLetters:'ㅇㅏㅣㅗㅜ'},
    {id:'s02-r1',scenes:['cucumber'],tier:'recall',strand:'language_focused',kind:'spell',prompt:'看图，自己给“黄瓜”写个韩文标签。',answer:'오이',hints:['第一格先拢圆嘴唇，元音放在开头下面。','第一格的短竖朝上。第二格和“孩子”的第二格相同。'],padLetters:'ㅇㅏㅣㅗㅜ',trapId:'s02-dir'},
    {id:'s02-sp1',scenes:['cucumber'],tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'面前放着一根黄瓜。用韩语说出它的名字。',cue:'听示范时留意第一拍嘴唇的形状。',modelText:'오이',meaning:'黄瓜',checklist:['我先自己说，再听示范。','我说了两拍，第一拍先拢圆嘴唇。','第二拍的嘴唇不再拢圆。']}
   ]
  },
  {
   code:'S03',unit:0,stage:0,lessonId:'s03-onset-n',edition:1,writeEdition:2,
   title:'舌尖起音：我（熟人间）',word:'나',meaning:'我（熟人间）',add:'ㄴ',
   goal:'分清 아 与 나，拼出熟人之间说的“我”，再试着用 ㄴ 给学过的一格换个开头。',
   coreSteps:[
    {word:'나',title:'舌尖轻碰的 ㄴ',body:'先让舌尖轻碰上门牙后面的凸起处。一边出声，一边让气从鼻子出来；再放下舌尖、张口读 ㅏ。开头写直角形的 ㄴ，不写占位圆圈。拼成「나」，是熟人间的“我”。',gloss:'我（熟人间）'},
    {word:'아',title:'对比听：아 和 나',body:'点下面两个按钮，先听 아，再听 나。아 直接张口；나 张口前先用舌尖起音。两格右边都是 ㅏ，只换左边。',gloss:'开头不一样',contrastPairs:[['아','直接张口'],['나','舌尖先轻碰']]}
   ],
   layers:{
    deepDive:[{title:'为什么只教“熟人间的我”？',body:'对长辈或初次见面要说谦称 저（单元 S06 的 S23 会学）。先记住 나 用在平辈熟人或自言自语。'}],
    traps:[{id:'s03-n',title:'有辅音时不再写 ㅇ',body:'一旦用 ㄴ 开头，它就坐进了开头位置，不需要再多写一个 ㅇ。',counterExample:'ㅇㄴㅏ（错）→ 나（对）'}],
    reference:[{kind:'faq',title:'ㄴ 放在不同元音前面形状会变吗？',body:'不会，只是遇到 ㅗ、ㅜ 等横元音时，ㄴ 写在正上方。'}],
    jaNote:'类似日语「な行」辅音，舌尖轻触上齿龈即可。'
   },
   vocabNew:[{word:'나',meaning:'我（熟人间）',role:'productive'}],
   exercises:[
    {id:'s03-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'나',meaning:'我（熟人间）',audioSource:'licensed-demo',prompt:'点播放，听清张口前有没有舌尖起的鼻音，再选所听到的一格。',options:[{label:'아',why:'这个音节直接张口，没有舌尖起音。回看 S03 第 2 步，轮流听两格，只比较张口前那一小段。'},{label:'나',why:'听到的是舌尖轻碰后再张口的一格，左边用 ㄴ。'}],correctIndex:1},
    {id:'s03-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'指着自己，写出熟人间说的“我”。',answer:'나',hints:['先读第一课的 아，再试试“我”。这次发声之前舌尖要先轻碰上牙龈。','开头找直角形的字母，不用占位圆圈。元音放在右边，短横朝右。'],padLetters:'ㅇㄴㅏㅣㅗㅜ',trapId:'s03-n'},
    {id:'s03-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'规则小迁移：把「오」的开头换成 ㄴ，拼出新音节。',answer:'노',allowHintBeforeFirst:false,padLetters:'ㅇㄴㅏㅣㅗㅜ',trapId:'s03-n'}
   ]
  },
  {
   code:'S04',unit:0,stage:0,lessonId:'s04-onset-m',edition:1,
   title:'双唇起音与首轮流利度：树',word:'나무',meaning:'树',add:'ㅁ',
   goal:'会用双唇起音读出 ㅁ，能拼出「나무」（树），再看图回想本单元的四个词。',
   coreSteps:[
    {word:'나무',title:'听一听“树”',body:'「나무」意思是“树”。第一格是熟悉的 나，第二格下半部还是 ㅜ，上面换成新的 ㅁ。',gloss:'树'},
    {word:'무',title:'像嘴巴的小方框 ㅁ',body:'发 ㅁ 时先轻轻合上双唇，让声音从鼻子出来，像哼一声；再把嘴唇打开成圆口，接着读 ㅜ，中间不停。写的时候，上面是方框 ㅁ、下面是 ㅜ。点下面两格，听开头哪里不同。',gloss:'音节 mu',contrastPairs:[['우','直接圆唇发声'],['무','先合唇出声']]}
   ],
   layers:{
    deepDive:[{title:'对比 누 与 무',body:'两格的后半都是 ㅜ。读 누 前先用舌尖轻碰上门牙后方；读 무 前先合住双唇出声。轮流试两格，不改变后面的圆唇动作。'}],
    traps:[{id:'s04-m',title:'开头的圆圈和方框不是一回事',body:'放在开头时，圆圈 ㅇ 只占位，不发音；方框 ㅁ 不是占位，它要先合唇出声。',counterExample:'把树写成 나우（错）→ 나무（对）'}],
    reference:[{kind:'faq',title:'刚学了 ㅁ，为什么还要把四个词连着说？',body:'单看“树”时，你知道要用 ㅁ。换着看四幅图，还能顺利想起每个词吗？先慢慢说准，再试着缩短看图和开口之间的停顿。'}],
    jaNote:'ㅁ 对应日语「ま行」的闭唇辅音。'
   },
   vocabNew:[{word:'나무',meaning:'树',role:'productive'}],
   exercises:[
    {id:'s04-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'무',meaning:'音节 mu',audioSource:'tts',prompt:'这次只播一个音节。听完后，选出你听到的那一格。',options:[{label:'누',why:'你选的是舌尖先碰的起音。实际先合唇出声；回看 S04 第 2 步，先做合唇动作，再接圆唇音。'},{label:'무',why:'听到的开头要先合唇出声。两格下面都是 ㅜ，区别在开头。'}],correctIndex:1,trapId:'s04-m'},
    {id:'s04-r1',scenes:['tree'],tier:'recall',strand:'language_focused',kind:'spell',prompt:'给“树”图写上韩文标签。',answer:'나무',hints:['第一格就是和朋友聊天时说的“我”。','第二格先闭拢双唇。用小方框开头，下面的元音有一根朝下的短竖。'],padLetters:'ㅇㄴㅁㅏㅣㅗㅜ',trapId:'s04-m'},
    {id:'s04-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'오이',meaning:'黄瓜',audioSource:'tts',prompt:'第一单元熟词听辨：先听清，再选对应的中文；不计时。',options:[{label:'孩子',why:'아이 才是孩子。'},{label:'黄瓜',why:'正确！오이 是黄瓜。'},{label:'树',why:'나무 才是树。'}],correctIndex:1},
    {id:'s04-sp1',scenes:['child','cucumber','self','tree'],tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'按图上的序号说出四个词：孩子、黄瓜、我、树。第 3 幅图指的是和朋友聊天时说的“我”。',cue:'示范只读最后一个词“树”。前面三个先回想，不用这个示范给它们打分。',modelText:'나무',meaning:'树',checklist:['我先按图说了一遍，再听“树”的示范。','我最后一个词说了两拍。','最后一拍先合住双唇出声，再把嘴唇打开成圆口。']}
   ]
  },

  // =========================================================================
  // UNIT S02 (S05 - S08)
  // =========================================================================
  {
   code:'S05',unit:1,stage:0,lessonId:'s05-vowel-eo',edition:1,
   title:'放松嘴唇：母亲',word:'어머니',meaning:'母亲',add:'ㅓ',
   goal:'对比 아 / 어 / 오 三种口型，听辨并分格拼出三拍词「어머니」（母亲）。',
   coreSteps:[
    {word:'어머니',title:'先听三拍词“母亲”',body:'「어머니」意思是“母亲”，一共三拍。前两格都带新元音 ㅓ，第三格是熟字母 ㄴ + ㅣ。',gloss:'母亲'},
    {word:'어',title:'短横朝左、嘴唇放松的 ㅓ',body:'把 ㅏ 的短横翻到竖线左边就是 ㅓ。依次听 아、어、오。读 아 时自然张口；读 어 时试着把舌面后部略抬起，嘴唇仍不拢圆；换到 오 时再拢圆嘴唇。',gloss:'音节 eo',contrastPairs:[['아','张大嘴 · 朝右'],['어','嘴放松 · 朝左'],['오','嘴拢圆 · 朝上']]},
    {word:'머',title:'把 ㅓ 接到熟字母 ㅁ 后',body:'先合唇读 ㅁ，再接 ㅓ，拼成第二格「머」。ㅓ 整个字母放在开头字母的右边；朝左的只是它自己的短横。',gloss:'第 2 格 meo'},
    {word:'어머니',title:'三格连读一遍',body:'把三格逐拍听顺：어 · 머 · 니。记住前两格元音都是朝左的 ㅓ，最后一格是熟格 니。',gloss:'어 + 머 + 니',contrastPairs:[['어','第 1 格'],['머','第 2 格'],['니','第 3 格']]}
   ],
   layers:{
    deepDive:[{title:'怎么把 ㅓ 和 ㅗ 彻底分开？',body:'对镜读 오，再松开圆唇读 어。若第二次双唇还拢成圆孔，先停下来，把嘴唇放松再起音。镜子只能看唇形，最后还要听示范，比比自己发的音。'}],
    traps:[{id:'s05-eo',title:'别把 ㅓ 写成 ㅗ 或 ㅏ',body:'ㅓ 短横朝左，站在辅音右边；ㅗ 是长横放下面。',counterExample:'오머니（错）→ 어머니（对）'}],
    reference:[{kind:'faq',title:'어머니 和 엄마 有什么区别？',body:'어머니 更庄重礼貌，엄마 是亲切口语“妈妈”。'}],
    jaNote:'日语没有独立对应 ㅓ 的单音，避免用日语「お」圆唇替代。'
   },
   vocabNew:[{word:'어머니',meaning:'母亲',role:'productive'}],
   exercises:[
    {id:'s05-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范「어머니」，按格跟拼一遍“母亲”。',answer:'어머니',modelWord:'어머니',padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜ'},
    {id:'s05-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'어',meaning:'音节 eo',audioSource:'tts',prompt:'先听一格，播完再选。比较嘴唇是否拢圆、嘴张得有多大。',options:[{label:'아',why:'你选的这一格张口更大。回看 S05 第 2 步，再听两个不拢圆的音，只比较舌面的位置和开口。'},{label:'어',why:'听到的一格不拢圆；比起自然张口的 아，舌面后部稍抬高。短横朝左，整个元音仍放右边。'},{label:'오',why:'你选的这一格要拢圆双唇。回看 S05 第 2 步，先松开嘴唇，再轮流听两格。'}],correctIndex:1,trapId:'s05-eo'},
    {id:'s05-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'给“母亲”拼三格韩文。可以先回想拼法，再点“听一遍”核对声音。',answer:'어머니',hints:['一共三格。前两格嘴唇放松，元音相同，最后一格嘴角向两边展开。','第一格以元音开头；第二格先闭唇，用方框起音。最后一格的开头和熟人间说的“我”相同。'],padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜ',trapId:'s05-eo'},
    {id:'s05-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'翻到一张家庭合照，指着妈妈说出课里学的“母亲”。',cue:'听示范时留意前两拍嘴唇有没有拢圆。',modelText:'어머니',meaning:'母亲',checklist:['我先自己说，再听示范。','我说了三拍，没有把前两拍合并。','前两拍双唇不拢圆，最后一拍抬高舌面前部。']}
   ]
  },
  {
   code:'S06',unit:1,stage:0,lessonId:'s06-vowel-eu',edition:1,
   title:'不圆唇的横线：ㅡ',word:'으',meaning:'练习音 eu',add:'ㅡ',
   goal:'听辨圆唇 ㅜ 与展平 ㅡ，先跟拼「으」，再通过直给单步替换拼出新音节。',
   coreSteps:[
    {word:'으',title:'嘴唇不拢圆，舌面后部抬高',body:'ㅡ 是一条横线，写在开头字母正下方。先读 우，再放松双唇，不再拢圆。让舌面后部保持较高，不用把舌头使劲往后缩。听示范，跟读 으。',gloss:'练习音 eu'},
    {word:'우',title:'逐个对比：우 vs 으 vs 어',body:'点下方按钮连续听：우 双唇拢圆，으 嘴唇展平且开口很小，어 嘴放松略微张开。',gloss:'音节对比',contrastPairs:[['우','双唇拢圆 · u'],['으','双唇不拢圆 · eu'],['어','自然微张 · eo']]},
    {word:'으',title:'放进方块的位置规律',body:'因为 ㅡ 是横线，它和 ㅗ、ㅜ 一样，永远躺在开头辅音的正下方。换掉下面的元音，开头辅音保持不动。',gloss:'上下结构'}
   ],
   layers:{
    deepDive:[{title:'为什么单独用一课练 ㅡ？',body:'读 우 和 으 时舌面都抬得较高。先对镜检查：从 우 换到 으，嘴唇有没有从圆形放松？再闭眼听两个示范，听完各跟读一次，不拿拼音替代。'}],
    traps:[{id:'s06-eu',title:'读 으 时别把嘴唇收圆',body:'如果听起来像 우，先把拢圆的嘴唇松开；若像 어，试着把舌面后部抬高些，再对照示范。不用咬紧牙齿或使劲咧嘴。',counterExample:'把 으 听写成 우（错）'}],
    reference:[{kind:'faq',title:'为什么从 우 换到 으 时，上面不变？',body:'这两格都直接从元音读起，所以开头仍是占位圆圈。把下方 ㅜ 换成 ㅡ，变的是圆唇与否，不是开头。对照第 2 步再听一次。'}],
    jaNote:'日语「う」单独读时嘴唇也可能向前。韩语 으 与 우 是两个要分辨的音，前者不拢圆，后者拢圆，别用同一个假名替代。'
   },
   vocabNew:[],
   exercises:[
    {id:'s06-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范「으」，跟拼一次展唇横线音。',answer:'으',modelWord:'으',padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡ'},
    {id:'s06-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'으',meaning:'练习音 eu',audioSource:'tts',prompt:'只听这一格，播完再选。回想拢圆双唇和不拢圆时，两个音各是什么样。',options:[{label:'우',why:'你选的这一格要拢圆双唇。回看 S06 第 2 步，保持舌面后部较高，只对比嘴唇。'},{label:'으',why:'听到的是不拢圆的一格。嘴唇放松，不必用力往两边拉。'}],correctIndex:1,trapId:'s06-eu'},
    {id:'s06-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'单步替换：把「누」下面的元音换成「ㅡ」，开头 ㄴ 不变，拼出新音节。',answer:'느',allowHintBeforeFirst:false,padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡ',trapId:'s06-eu'},
    {id:'s06-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'先发学过的圆唇音 우，再放松嘴唇，发出这课学的横线音。',cue:'示范只读第二个音。对照时留意双唇是否还拢圆。',modelText:'으',meaning:'展唇横线音',checklist:['我先试了两个音，再听第二个音的示范。','第一个音双唇拢圆，第二个音双唇放松。','换成第二个音时舌面后部仍较高。']}
   ]
  },
  {
   code:'S07',unit:1,stage:0,lessonId:'s07-glide-yu',edition:1,
   title:'滑音起步：牛奶',word:'우유',meaning:'牛奶',add:'ㅠ',
   goal:'数一数 ㅜ 和 ㅠ 横线下的短竖，听出 우 和 유 的不同，再看图拼出「우유」（牛奶）。',
   coreSteps:[
    {word:'우유',title:'先听“牛奶”',body:'「우유」意思是“牛奶”，两格都很轻快。第一格是熟格 우，第二格在 ㅜ 上多添了一根短竖。',gloss:'牛奶'},
    {word:'유',title:'多一根短竖，声音怎么变？',body:'우 直接拢圆嘴唇起音。读 유 时，舌面前部略抬，像正要读 ㅣ；不停下来念完 ㅣ，立即滑到拢圆的 ㅜ。这一下过渡叫滑音。两格都只读一拍。',gloss:'音节 yu',contrastPairs:[['우','1 根朝下 · u'],['유','2 根朝下 · yu']]},
    {word:'우유',title:'两格节奏一起听',body:'只数横线下的短竖，不数整个字的笔画。第一格 우 的 ㅜ 有一根短竖，第二格 유 的 ㅠ 有两根。把两格连起来读。',gloss:'우 + 유',contrastPairs:[['우','第 1 格 · 一根短竖'],['유','第 2 格 · 两根短竖']]}
   ],
   layers:{
    deepDive:[{title:'滑音是怎么连起来的？',body:'起点像刚要读 ㅣ，舌面马上移到 ㅜ 的位置，同时唇形拢圆。把整格放进同一拍，不要先念完整的 이、再念完整的 우。'}],
    traps:[{id:'s07-yu',title:'数清第二格有两根短竖',body:'牛奶第一格 1 根短竖（우），第二格 2 根短竖（유）。',counterExample:'우우（错）→ 우유（对）'}],
    reference:[{kind:'faq',title:'多一根短竖，为什么不多读一拍？',body:'多出来的短竖改变了嘴形的起点，不是另写一格。试着拍两下手：第一下说 우，第二下说 유。'}],
    jaNote:'近似日语「ゆ」，但收尾双唇更圆。'
   },
   vocabNew:[{word:'우유',meaning:'牛奶',role:'productive'}],
   exercises:[
    {id:'s07-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'유',meaning:'音节 yu',audioSource:'tts',prompt:'先听一格，再选。注意是直接起音，还是开头有一小段滑动。',options:[{label:'우',why:'你选的是直接起音的一格。回看 S07 第 2 步，交替听两格，只比较拢圆前的起头。'},{label:'유',why:'你听到了开头的短滑音。这仍只是一拍；下面的 ㅠ 有两根朝下的短竖。'}],correctIndex:1,trapId:'s07-yu'},
    {id:'s07-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范「우유」，按两格跟拼一遍“牛奶”。',answer:'우유',modelWord:'우유',padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡㅠ'},
    {id:'s07-r1',scenes:['milk'],tier:'recall',strand:'language_focused',kind:'spell',prompt:'给牛奶盒拼一张两格的韩文标签。想核对声音，可以先点“听一遍”。',answer:'우유',hints:['两格开头都用圆圈占位，元音放在下面。','只数横线下的短竖：第一格一根，第二格两根。'],padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡㅠ',trapId:'s07-yu'},
    {id:'s07-l2',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'우유',meaning:'牛奶',audioSource:'tts',prompt:'听词选义：刚才听到的词对应哪一项？',options:[{label:'牛奶',why:'正确！우유 就是牛奶。'},{label:'黄瓜',why:'오이 才是黄瓜。'},{label:'母亲',why:'어머니 才是母亲。'}],correctIndex:0},
    {id:'s07-sp1',scenes:['milk'],tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'早餐桌上有一杯牛奶。只说杯子里这种饮品的名字。',cue:'听示范，比较第一拍和第二拍的起头。',modelText:'우유',meaning:'牛奶',checklist:['我先自己说，再听示范。','第一拍直接起音，第二拍带短滑音。','整词只说两拍，没有把滑音多读一拍。']}
   ]
  },
  {
   code:'S08',unit:1,stage:0,lessonId:'s08-glide-yo',edition:1,
   title:'向上滑音与单元流利度：悠悠球',word:'요요',meaning:'悠悠球',add:'ㅛ',
   goal:'听出三格的起头与尾音差别，跟拼后再回想「요요」（悠悠球），用学过的词练听辨。',
   coreSteps:[
    {word:'요요',title:'两拍一样的“悠悠球”',body:'「요요」意思是“悠悠球”。单格的 ㅛ 从 ㅗ 多加一根朝上的短竖，写在圆圈下面。像上一课的 유 一样有短滑音，但这次滑到 ㅗ，不是 ㅜ。',gloss:'悠悠球'},
    {word:'요',title:'逐个对比：오、요、유',body:'先听 오 和 요：末尾都是 ㅗ，只有后者从像要读 ㅣ 的位置滑过来。再听 요 和 유：开头都滑一下，但末尾分别是 ㅗ 和 ㅜ。练拼写时再看短竖有几根、朝哪边。',gloss:'滑音对比',contrastPairs:[['오','1 根朝上 · o'],['요','2 根朝上 · yo'],['유','2 根朝下 · yu']]},
    {word:'요요',title:'两拍连读记词形',body:'悠悠球两格完全相同：요 · 요。等会儿先跟着示范拼，再用不显示示范答案的那一题自己回想。',gloss:'요 + 요'}
   ],
   layers:{
    deepDive:[{title:'为什么这一课直接拼真实词「요요」？',body:'学会新字母后先独立回忆刚学过的真实熟词，比强行拼无意义组合更能帮你记住词形和词义。'}],
    traps:[{id:'s08-yo',title:'不要把 ㅛ 和 ㅠ 方向写反',body:'ㅛ 两根短竖向上（yo），ㅠ 两根短竖向下（yu）。',counterExample:'把悠悠球写成 유유（错）→ 요요（对）'}],
    reference:[{kind:'faq',title:'以后还会经常看到 요 吗？',body:'会，韩语有一套常见的日常礼貌说法，许多这类句子末尾能看到 요，但不是所有日常句都用它，也不能给任意词硬加一个 요。这课只认这格和它的读音。'}],
    jaNote:'近似日语「よ」，保持圆唇即可。'
   },
   vocabNew:[{word:'요요',meaning:'悠悠球',role:'productive'}],
   exercises:[
    {id:'s08-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'요',meaning:'音节 yo',audioSource:'tts',prompt:'先听一格，播完再选。先听开头有没有滑动，再听滑到哪个末尾。',options:[{label:'오',why:'你选的这一格直接起音。回看 S08 第 2 步，听同为 ㅗ 结尾的两格，比较前面有没有短滑音。'},{label:'요',why:'听到了短滑音，末尾是 ㅗ。拼写时两根短竖都朝上。'},{label:'유',why:'这个选项开头也滑一下，但末尾是 ㅜ。回看 S08 第 2 步，只比两个滑音末尾，别只看有没有滑音。'}],correctIndex:1,trapId:'s08-yo'},
    {id:'s08-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范「요요」，先跟拼一遍“悠悠球”。',answer:'요요',modelWord:'요요',padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡㅠㅛ'},
    {id:'s08-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'给“悠悠球”拼一张两格的韩文标签。可以先回想，再点“听一遍”核对声音。',answer:'요요',hints:['两格完全相同，元音都在圆圈下面。','别和“牛奶”的第二格混了。这里的两根短竖从长横往上伸，不是往下。'],padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s08-yo'},
    {id:'s08-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'어머니',meaning:'母亲',audioSource:'licensed-demo',prompt:'第二单元熟词听辨（1/2）：先听清，再选词义；不计时。',options:[{label:'母亲',why:'正确！어머니 是母亲。'},{label:'牛奶',why:'우유 是牛奶。'},{label:'悠悠球',why:'요요 是悠悠球。'}],correctIndex:0},
    {id:'s08-fl2',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'우유',meaning:'牛奶',audioSource:'tts',prompt:'第二单元熟词听辨（2/2）：先听清，再选词义；不计时。',options:[{label:'黄瓜',why:'오이 是黄瓜。'},{label:'牛奶',why:'正确！우유 是牛奶。'},{label:'树',why:'나무 是树。'}],correctIndex:1},
    {id:'s08-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'你手里拿着一个悠悠球。用韩语说出它的名字。',cue:'两拍相同，每一拍末尾才拢圆。',modelText:'요요',meaning:'悠悠球',checklist:['我先说，再听示范。','我说了两拍，两拍开头都带短滑音。','每拍都滑到 ㅗ，不在前面的滑动另分一拍。']}
   ]
  },

  // =========================================================================
  // UNIT S03 (S09 - S12) — Early Real Communication!
  // =========================================================================
  {
   code:'S09',unit:2,stage:0,lessonId:'s09-onset-g',edition:1,
   title:'舌后起音：肉',word:'고기',meaning:'肉',add:'ㄱ',
   goal:'学会舌根起音的 ㄱ，听它在整词开头与中间的差别，并拼出「고기」（肉）。',
   coreSteps:[
    {word:'고기',title:'听一听“肉”',body:'「고기」是“肉”。先听整词。读两格的开头时，让舌头靠后的部分抬向上腭后部，短暂挡住气，再放开接元音。这就是 ㄱ 的动作。',gloss:'肉'},
    {word:'고',title:'比较三个开头，再拼“肉”',body:'先点下面三格：下面都是 ㅗ，只听开头哪里不同。再回上一步听整词：第二格的开头可能听起来更有声，但仍写 ㄱ。第一格上 ㄱ 下 ㅗ；第二格左 ㄱ 右 ㅣ。',gloss:'起音练习，不用背词义',contrastPairs:[['고','舌头后部挡气后放开'],['노','舌尖贴上方，先从鼻子出声'],['모','双唇合上，先从鼻子出声']]}
   ],
   layers:{
    deepDive:[{title:'为什么同一个 ㄱ 两格听着不太一样？',body:'在这个词里，第二个 ㄱ 夹在两个元音之间，常伴随声带振动，叫做浊化。只听整词里的差别就好；单点一个音节是在听它单独发出的声音。'}],
    traps:[{id:'s09-g',title:'别把 ㄱ 的拐角方向画反',body:'ㄱ 先横后竖向下折，开口朝左下；ㄴ 先竖后横向右折，开口朝右上。',counterExample:'노니（错）→ 고기（对）'}],
    reference:[{kind:'faq',title:'고기 听起来像 k 还是 g？',body:'这不是在两种字母里选一个。“肉”的两格都写 ㄱ。先模仿整词，别照搬英文拼法。'}],
    jaNote:'可留意日语清浊的听感差别，但 고기 两格写相同的 ㄱ，不等于日语的两套写法。'
   },
   vocabNew:[{word:'고기',meaning:'肉',role:'productive'}],
   exercises:[
    {id:'s09-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'고',meaning:'起音练习',audioSource:'tts',prompt:'只听这一格，再选你听到的写法。',options:[{label:'고',why:'고 是舌根起音 ㄱ。'},{label:'노',why:'노 是舌尖鼻音 ㄴ。'},{label:'모',why:'모 是双唇鼻音 ㅁ。'}],correctIndex:0,trapId:'s09-g'},
    {id:'s09-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'给盘子里的“肉”写上韩文标签。',answer:'고기',hints:['两格的开头写同一个字母，别因为听起来有点不同而换字。','找舌根挡住气流的那个拐角。第一格元音放下方，第二格用右侧一条竖线。'],padLetters:'ㅇㄴㅁㄱㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s09-g'},
    {id:'s09-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'指着盘子里的肉，说出“肉”这个词。',cue:'听示范时注意两拍之间怎样连起来。',modelText:'고기',meaning:'肉'}
   ]
  },
  {
   code:'S10',unit:2,stage:0,lessonId:'s10-onset-bd',edition:1,
   title:'双唇与舌尖爆破：香蕉与皮鞋',word:'바나나',meaning:'香蕉',add:'ㅂㄷ',
   goal:'学会用双唇起音的 ㅂ 和用舌尖起音的 ㄷ，听音分辨「바나나」（香蕉）与「구두」（皮鞋）并独立拼写。',
   coreSteps:[
    {word:'바나나',title:'双唇轻爆的 ㅂ：香蕉',body:'「바나나」是“香蕉”。开头 ㅂ：先合上双唇，短暂挡住气，再放开接 ㅏ。不先用鼻子哼，和 ㅁ 不一样。三格的右边都是 ㅏ：左边依次写 ㅂ、ㄴ、ㄴ。',gloss:'香蕉'},
    {word:'구두',title:'舌尖挡气的 ㄷ：皮鞋',body:'「구두」是“皮鞋”。先听整词。第二格用舌尖抵住上门牙后方的牙龈，挡一下气再放开，不先哼鼻音；开头写 ㄷ。两格的 ㅜ 都放下边，上边先写 ㄱ、再写 ㄷ。',gloss:'皮鞋'}
   ],
   layers:{
    deepDive:[{title:'ㅂ vs ㅁ、ㄷ vs ㄴ 一眼分清',body:'试着用双唇来做一对动作：读 ㅁ 时，双唇合着就能哼出声音；读 ㅂ 时，双唇先挡住气，到放开接元音时再出声。用舌尖试 ㄴ 和 ㄷ 也是一样的对比。'}],
    traps:[{id:'s10-bd',title:'别把 ㅂ 和 ㅁ、ㄷ 和 ㄴ 混写',body:'香蕉开头是爆破 ㅂ（不是鼻音 ㅁ）；皮鞋第二格是爆破 ㄷ（不是鼻音 ㄴ）。',counterExample:'마나나（错）→ 바나나（对）'}],
    reference:[{kind:'faq',title:'구두 第一格是 ㄱ 还是 ㄷ？',body:'第一格是舌根 ㄱ + ㅜ（구），第二格是舌尖 ㄷ + ㅜ（두）。'}],
    jaNote:'ㅂ、ㄷ 同样在词中自然柔和化，不必刻意用力。'
   },
   vocabNew:[
    {word:'바나나',meaning:'香蕉',role:'productive'},
    {word:'구두',meaning:'皮鞋',role:'productive'}
   ],
   exercises:[
    {id:'s10-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'구두',meaning:'皮鞋',audioSource:'tts',prompt:'先听音频，再选出对应的物品。',options:[{label:'香蕉',why:'바나나 才是香蕉。'},{label:'皮鞋',why:'正确！구두 是皮鞋。'},{label:'肉',why:'고기 才是肉。'}],correctIndex:1},
    {id:'s10-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'独立拼出“皮鞋”。',answer:'구두',hints:['两格的元音一样，都放在开头字母下方。','前一格从舌根起音，后一格换成舌尖。后一格的开头像在直角上添了盖子。'],padLetters:'ㅇㄴㅁㄱㅂㄷㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s10-bd'},
    {id:'s10-r2',tier:'recall',strand:'language_focused',kind:'spell',prompt:'独立拼出“香蕉”。',answer:'바나나',hints:['三格都用同一个元音，第二格和第三格连开头都一样。','第一格先闭唇，再轻轻放开，别哼鼻音。后两格就是你学过的熟人间说的“我”。'],padLetters:'ㅇㄴㅁㄱㅂㄷㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s10-bd'}
   ]
  },
  {
   code:'S11',unit:2,stage:0,lessonId:'s11-greet-annyeong',edition:1,chunkOnly:true,
   title:'开口第一句问候：你好',word:'안녕하세요.',meaning:'你好',add:'',
   goal:'先听懂、会开口说最常用的韩语问候「안녕하세요.」，暂不考未学字母拼写！',
   coreSteps:[
    {word:'안녕하세요.',title:'见面先说一句“你好”',body:'不必等到学完所有字母才开口！「안녕하세요.」是日常见面时的礼貌问候，早晨、下午、晚上都常用。先听意思、练开口，不用认识这五格的每个字母。',gloss:'你好'},
    {word:'안녕하세요.',title:'跟着五拍节奏念自然',body:'先听一遍整句，再点慢速示范。跟着字面数五拍：안 · 녕 · 하 · 세 · 요。数拍只是为了知道哪里没跟上；第二遍把五拍连成一句，别每拍都停顿。',gloss:'你好（礼貌通用）'}
   ],
   layers:{
    deepDive:[{title:'为什么现在先整块学，以后再拆？',body:'这句话原意是“您安宁吗？”，里面包含还未学到的 ㅎ、ㅅ、收音与敬语词尾。先会听会说，第 1 级（第 130 课）再完整拆解结构。'}],
    traps:[{id:'s11-tone',title:'对陌生人和长辈一定要说完整五拍',body:'「안녕」是随意的简短招呼，也可用于熟人之间的告别。刚见老师、店员或不熟悉的人，先用完整的礼貌说法，暂不用记另一套词尾。'}],
    reference:[{kind:'faq',title:'进商店、见老师、打招呼都用这一句吗？',body:'日常见老师、初见同学、进店见店员都常用。接电话的第一声和离开时的告别不是这节课要练的场景。'}],
    jaNote:'日语日常有不同的晨间、白天、夜间问候；韩语这句用于不同时段的日常见面。'
   },
   vocabNew:[{word:'안녕하세요.',meaning:'你好',role:'productive'}],
   exercises:[
    {id:'s11-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'안녕하세요.',meaning:'你好',audioSource:'tts',prompt:'先听音频，判断对方现在在表达什么意思。',options:[{label:'礼貌打招呼（你好）',why:'안녕하세요. 是最常用的礼貌问候。'},{label:'报出物品名“牛奶”',why:'우유 才是牛奶。'},{label:'报出物品名“香蕉”',why:'바나나 才是香蕉。'}],correctIndex:0},
    {id:'s11-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'你刚走进面包店，和第一次见面的店员打声招呼。',cue:'用学过的礼貌问候，不必报名字。',checklist:['我先自己说，再听示范。','我把整句连起来了，没有只说最前两拍。','我听了示范，能找到一处要再练的地方。'],modelText:'안녕하세요.',meaning:'你好'}
   ]
  },
  {
   code:'S12',unit:2,stage:0,lessonId:'s12-greet-thanks',edition:1,chunkOnly:true,
   title:'说“谢谢”与“抱歉”及流利度串演',word:'감사합니다.',meaning:'谢谢',add:'',
   goal:'听辨并开口回应「감사합니다.」（谢谢）与「죄송합니다.」（抱歉），完成第三单元听说流利度串演。',
   coreSteps:[
    {word:'감사합니다.',title:'礼貌道谢：谢谢',body:'接过店员递来的东西，说「감사합니다.」。先跟整句，再听最后两拍。它们和下一步的道歉句听起来一样，所以别只靠句尾猜意思。',gloss:'谢谢'},
    {word:'죄송합니다.',title:'礼貌致歉：对不起',body:'不小心碰到别人，可以说「죄송합니다.」。把开头两拍和道谢对照着听：죄송 是道歉的线索，감사 是道谢的线索。这一课只听和说，不要求默写。',gloss:'对不起 / 抱歉'}
   ],
   layers:{
    deepDive:[{title:'为什么 합니다 听起来像 [함니다]？',body:'先听句尾。写出来时，前一格底部的 ㅂ 碰到后一格开头的 ㄴ；读出来，嘴唇仍合上，但声音从鼻子出来，成了 [함니다]。整体还是原来的写法。单元 S08 的 S31 会展开这个规则。'}],
    traps:[{id:'s12-mix',title:'三句容易混时，先听开头',body:'只比较本单元的三句时，可先听开头，分出问候、道谢、道歉。尤其是后两句，共有同一个句尾。'}],
    reference:[{kind:'faq',title:'还没学到句尾的字，怎样跟读？',body:'先用慢速听一遍整句，再用正常速度跟着说。暂不凭字去推读音，不选写法，也不用记句尾语法。'}],
    jaNote:'功能相当于日语「ありがとうございます」与「すみません／申し訳ありません」。'
   },
   vocabNew:[
    {word:'감사합니다.',meaning:'谢谢',role:'productive'},
    {word:'죄송합니다.',meaning:'对不起 / 抱歉',role:'productive'}
   ],
   exercises:[
    {id:'s12-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'죄송합니다.',meaning:'对不起',audioSource:'tts',prompt:'先听音频，判断这句话该用在哪个场景。',options:[{label:'进店打招呼（你好）',why:'打招呼是 안녕하세요.。'},{label:'接过物品道谢（谢谢）',why:'道谢是 감사합니다.。'},{label:'不小心撞到人道歉（抱歉）',why:'正确！죄송합니다. 是礼貌道歉。'}],correctIndex:2,trapId:'s12-mix'},
    {id:'s12-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'감사합니다.',meaning:'谢谢',audioSource:'tts',prompt:'当堂再听一题：听完选出对应意图。不计时，可以重听。',options:[{label:'你好',why:'你好是 안녕하세요.。'},{label:'谢谢',why:'正确！감사합니다. 是谢谢。'},{label:'抱歉',why:'抱歉是 죄송합니다.。'}],correctIndex:1},
    {id:'s12-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'演一遍：进店问好，接过面包道谢，不小心碰掉东西再道歉。',cue:'先按三个场景各说一句。这里的示范按钮只核对中间的道谢；忘了问候回看 S11，忘了致歉回到本课第二步。',checklist:['我先自己说完三个场景，再听示范。','我能把接过东西时的道谢和碰到人时的道歉分开。','我用示范核对中间一句，把没说顺的那一句再练一遍。'],modelText:'감사합니다.',meaning:'谢谢'}
   ]
  },

  // =========================================================================
  // UNIT S04 (S13 - S16) — Four Basic Codas + Polite Yes/No
  // =========================================================================
  {
   code:'S13',unit:3,stage:0,lessonId:'s13-coda-n',edition:1,
   title:'舌尖收尾：门',word:'문',meaning:'门',add:'',
   goal:'认识第一个收音（格底辅音 ㄴ），听辨有无收音，独立拼出「문」（门）。',
   coreSteps:[
    {word:'문',title:'格底多出一个字母：收音',body:'先写上面 ㅁ、下面 ㅜ，组成「무」。现在把 ㄴ 放到整格最底下，成了「문」（门）。字母多了一个，还是同一个格子、同一拍；格底用来收住声音的辅音叫“收音”。',gloss:'门'},
    {word:'안',title:'收音 ㄴ 怎么收住？',body:'元音念完，把舌尖轻轻贴到上门牙后方，让鼻音收住再停。点下面两组对比：前一格在元音停下，后一格多了舌尖收尾。这里的 안 是方位词，意思是“里面”。',gloss:'里面',contrastPairs:[['무','没有收音'],['문','舌尖收尾'],['아','没有收音'],['안','舌尖收尾']]}
   ],
   layers:{
    deepDive:[{title:'收音写在什么位置？',body:'不管上面是左右结构（안）还是上下结构（문），收音永远稳稳托在整格最下方，绝不另起新格。'}],
    traps:[{id:'s13-split',title:'不要把收音拆成第二格',body:'「문」是一拍三字母（ㅁ + ㅜ + ㄴ），不要写成两格。',counterExample:'무느（错）→ 문（对）'}],
    reference:[{kind:'faq',title:'收音 ㄴ 末尾要补元音吗？',body:'不用。舌尖贴住上门牙后方，鼻音一结束就停，不要为了放开舌尖又发一个元音。说完后再放松就好。'}],
    jaNote:'类似日语拨音「ん」在齿龈前的收尾感，但位置更稳定在舌尖。'
   },
   vocabNew:[
    {word:'문',meaning:'门',role:'productive'},
    {word:'안',meaning:'里面',role:'receptive'}
   ],
   exercises:[
    {id:'s13-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'문',meaning:'门',audioSource:'tts',prompt:'先完整听一格，再选你听到的写法。',options:[{label:'무',why:'무 没有收音，以元音结尾。'},{label:'문',why:'문 末尾有舌尖鼻音收尾 ㄴ。'}],correctIndex:1,trapId:'s13-split'},
    {id:'s13-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'看词义，独立拼出“门”。',answer:'문',hints:['只占一格。先输入开头和元音，再点收音；底下多写一个字母，不另起一格。','开头先闭唇。收尾时嘴唇分开，舌尖贴住上牙龈，别再添一个元音。'],padLetters:'ㅇㄴㅁㄱㅂㄷㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s13-split'},
    {id:'s13-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'指着房间的门，只说“门”这个词。',cue:'听示范，留意最后舌尖停在哪里。',modelText:'문',meaning:'门'}
   ]
  },
  {
   code:'S14',unit:3,stage:0,lessonId:'s14-coda-m',edition:1,
   title:'闭唇收尾：心意与身体',word:'마음',meaning:'心意',add:'',
   goal:'学会闭唇收音 ㅁ，区分 ㄴ 与 ㅁ 收尾，独立拼出「마음」（心意）和「몸」（身体）。',
   coreSteps:[
    {word:'마음',title:'念完把嘴唇合上：心意',body:'「마음」是“心意”。先念 마；第二格上面像熟悉的 으，底下再添 ㅁ。念完第二格的元音，把双唇轻轻合上，让声音从鼻子出来，发完就停。',gloss:'心意'},
    {word:'몸',title:'对比听：문 vs 몸',body:'「몸」是“身体”。上面的 모 加一个底部 ㅁ，还是一拍。交替听下面两格：모 到元音就停，몸 的末尾要轻轻合唇，再把鼻音停住。',gloss:'身体',contrastPairs:[['모','到元音就停'],['몸','轻轻合唇收音']]}
   ],
   layers:{
    deepDive:[{title:'为什么中文母语者容易混 ㄴ 和 ㅁ 收音？',body:'普通话的常见韵尾没有末尾闭唇的 -m。试读上一课的 문 和本课的 몸，只比较最后一步：读“门”时末尾用舌尖贴住，读“身体”时末尾用双唇轻轻合拢，不用抿紧。'}],
    traps:[{id:'s14-m',title:'闭唇收尾写 ㅁ，不写 ㄴ',body:'念完嘴唇合拢的是 ㅁ（마음 / 몸），舌尖顶牙龈的是 ㄴ（문 / 안）。',counterExample:'마은（错）→ 마음（对）'}],
    reference:[{kind:'faq',title:'마음 为什么听起来像两拍？',body:'마 一拍、음 一拍，合起来就是两拍；不要把 ㅁ 单独拉成第三拍。'}],
    jaNote:'不要仅按日语「ん」的字形去猜。读本课 몸 的最后，要让双唇轻轻合拢。'
   },
   vocabNew:[
    {word:'마음',meaning:'心意',role:'productive'},
    {word:'몸',meaning:'身体',role:'productive'}
   ],
   exercises:[
    {id:'s14-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'몸',meaning:'身体',audioSource:'licensed-demo',prompt:'听完再选词义；需要时可以重听，不抢答。',options:[{label:'门',why:'门是 문（舌尖收尾）。'},{label:'身体',why:'正确！몸 是闭唇收尾的“身体”。'},{label:'心意',why:'心意是两拍的 마음。'}],correctIndex:1,trapId:'s14-m'},
    {id:'s14-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'独立拼出“心意”。',answer:'마음',hints:['两格，只有后一格带收音。读完第二格要把嘴唇轻轻合上。','第一格开头和第二格最底下用同一个方框。第二格的元音是一道平横。'],padLetters:'ㅇㄴㅁㄱㅂㄷㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s14-m'},
    {id:'s14-r2',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'独立拼出“身体”。',answer:'몸',hints:['一格。读之前和读完时都要闭唇，开头和收音写同一个字母。','两个方框之间是元音。想想“黄瓜”第一格的那一根短竖朝哪边。'],padLetters:'ㅇㄴㅁㄱㅂㄷㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s14-m'}
   ]
  },
  {
   code:'S15',unit:3,stage:0,lessonId:'s15-coda-ng-l',edition:1,
   title:'舌后鼻音与边音收尾：水与大麦',word:'물',meaning:'水',add:'ㄹ',
   goal:'分清格底和开头的 ㅇ，比较 ㄹ 在“水”和“大麦”里的动作。先认出「응」（熟人的“嗯”），再独立拼出「물」（水）。',
   coreSteps:[
    {word:'응',title:'两个圆圈分工不同',body:'「응」是熟人间应一声“嗯”。先听 으，开头的 ㅇ 只占位置。加了格底的圆圈，念完元音让舌头后部往上抬、声音从鼻子出来再停；舌尖不用去碰牙龈。',gloss:'嗯（熟人间）',contrastPairs:[['으','没有收音'],['응','舌头后部收住鼻音']]},
    {word:'물',title:'舌尖贴牙龈的 ㄹ：水',body:'「물」是“水”。写法先拼上面的 무，再把 ㄹ 放在整格最底下。收尾时舌尖轻贴上门牙后方，让气从两边过去；舌尖不往后卷，不另加一拍。',gloss:'水'},
    {word:'보리',title:'元音间的 ㄹ：大麦',body:'「보리」是“大麦”。看第二格：开头的 ㄹ 夹在前后两个元音之间，舌尖只轻碰一下就离开。再听 물，舌尖是在末尾贴住才停。',gloss:'大麦',contrastPairs:[['보리','第二格起音轻碰'],['물','整格末尾贴住']]}
   ],
   layers:{
    deepDive:[{title:'一个 ㄹ 为什么有两种手感？',body:'只比较这里的两个词：보리 的第二格开头位于两个元音之间，常轻弹；물 单独读时，ㄹ 在整词最后，舌尖贴住。遇到其它字连在一起怎么读，后面再学。'}],
    traps:[{id:'s15-rl',title:'格底 ㄹ 不卷舌',body:'发 물 时舌尖贴住上牙龈即可，不要把舌尖向后卷起。',counterExample:'把 물 写成 무（漏收音，错）'}],
    reference:[{kind:'faq',title:'怎么知道 ㄹ 要贴住还是轻轻弹一下？',body:'先看它在格子里的位置。单独读 물（水），ㄹ 在格底，舌尖贴住上牙龈。再读 보리（大麦），第二格 리 的 ㄹ 夹在两个元音之间，舌尖轻碰一下就离开。'}],
    jaNote:'보리 第二格的起音有点像日语「ら行」轻碰一下的感觉；물 的末尾要把舌尖轻轻贴住才停，不能照搬前一种动作。'
   },
   vocabNew:[
    {word:'물',meaning:'水',role:'productive'},
    {word:'응',meaning:'嗯（熟人间）',role:'productive'},
    {word:'보리',meaning:'大麦',role:'receptive'}
   ],
   exercises:[
    {id:'s15-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'응',meaning:'嗯',audioSource:'tts',prompt:'听完整格，再选你听到的写法。',options:[{label:'으',why:'으 没有收音。'},{label:'응',why:'응 底部圆圈发舌后鼻音 ng。'}],correctIndex:1},
    {id:'s15-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'看水杯词义，独立拼出“水”。',answer:'물',hints:['想想“门”怎么写。“水”和它的开头、元音一样，只换底下的收音。','收尾时舌尖轻贴上牙龈，气从舌头两边走。选折了几次的那个字母。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s15-rl'},
    {id:'s15-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'先说“水”，再说“大麦”。',cue:'示范只读“水”。比较这个词收尾时的舌尖动作和“大麦”两拍间的轻碰。',modelText:'물',meaning:'水'}
   ]
  },
  {
   code:'S16',unit:3,stage:0,lessonId:'s16-polite-yes-no',edition:1,
   title:'礼貌答应与说“不”：是的 / 不是',word:'네',meaning:'是的（礼貌）',add:'ㅔㅖ',
   goal:'认识 ㅔ 与 ㅖ，分清熟人「응」与礼貌「네 / 예 / 아니요」，完成第四单元流利度快听。',
   coreSteps:[
    {word:'네',title:'日常礼貌答应：네 / 예',body:'老师点到你，或店员问你是否听清，可以礼貌应一声「네」或「예」；熟人间才常说「응」。네 左边是 ㄴ，右边是 ㅔ：读 ㅔ 时舌面靠前，嘴唇不拢圆，一次把声音念完。',gloss:'是的（礼貌）'},
    {word:'예',title:'带滑音的 ㅖ：예',body:'写法上，ㅔ 左边像 ㅓ，右边是一竖；左边多添一笔短横，成了 ㅖ。不要把 ㅔ 拆成两个音。读「예」时，用不发音的 ㅇ 占位，从像 ㅣ 的舌位快速滑向 ㅔ，两段动作合成一拍。点两格听听。',gloss:'是的（也较正式）',contrastPairs:[['에','一拍，不滑'],['예','一拍，开头短滑']]},
    {word:'아니요',title:'礼貌说“不”：아니요',body:'礼貌回答“不是/不用”说「아니요」，三格都是熟字母。注意末尾写 요，不写 유。',gloss:'不 / 不是（礼貌）'}
   ],
   layers:{
    deepDive:[{title:'네 为什么听着有时像 [데]？',body:'有人在话语一开头，说 네 时能听见的鼻音较弱，可能让你听错。本课先按 ㄴ 的动作学：舌尖在上门牙后方起音，不凭这点听感另换字母。'}],
    traps:[{id:'s16-reg',title:'初见或不熟悉时，优先用礼貌应答',body:'응 是随意应答。课堂点名、刚见面的店员问话，这里练 네 或 예；明确说“不”时可礼貌说 아니요。不是每次听到 네 都表示赞成，也可能只是表示听到了。'}],
    reference:[{kind:'faq',title:'아니요 和 아니에요 是一回事吗？',body:'아니요 是单独回应“不/不是”（相当于 No）；아니에요 是句尾“不是某某”（S20 会清晰对比）。'}],
    jaNote:'네/예 类似日语「はい」，응 类似「うん」。'
   },
   vocabNew:[
    {word:'네',meaning:'是的（礼貌）',role:'productive'},
    {word:'예',meaning:'是的（偏正式）',role:'productive'},
    {word:'아니요',meaning:'不 / 不是（礼貌）',role:'productive'}
   ],
   exercises:[
    {id:'s16-c1',tier:'recall',strand:'language_focused',kind:'choice',prompt:'老师点名问你到了没有，下面哪种回应最得体？',options:[{label:'응',why:'응 只能对亲近好友或晚辈用，对老师不礼貌。'},{label:'네（或 예）',why:'正确！对老师应使用礼貌应答 네 或 예。'}],correctIndex:1,trapId:'s16-reg'},
    {id:'s16-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'独立拼出礼貌的“不是”（三格）。',answer:'아니요',hints:['这是对别人问题的单独回答，不用补上东西的名字。三格都没有收音。','中间一格用舌尖起音。末格看长横上的两根短竖，别把它们写到下面。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖ'},
    {id:'s16-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'마음',meaning:'心意',audioSource:'licensed-demo',prompt:'第四单元当堂复听：听完选词义。可以重播，不计时。',options:[{label:'门',why:'门是 문。'},{label:'水',why:'水是 물。'},{label:'心意',why:'正确！마음 是心意。'}],correctIndex:2},
    {id:'s16-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'老师点到了你的名字。用这课学的日常礼貌说法应一声“是”。',cue:'两种礼貌说法都可以。先应一声，再用按钮听日常常用的一种。',checklist:['我先自己应了一声，再开示范。','我对老师用的是礼貌应答。','整格只说一拍；我没有把字形分成两拍。'],modelText:'네',meaning:'是的（礼貌）'}
   ]
  },

  // =========================================================================
  // UNIT S05 (S17 - S20) — Copula, Q&A, Polite Correction
  // =========================================================================
  {
   code:'S17',unit:4,stage:0,lessonId:'s17-copula-open',edition:1,
   title:'说出“是牛奶”：无收音判断句',word:'우유예요.',meaning:'是牛奶。',add:'',
   goal:'能看出名称末格有没有收音，把学过的无收音名称接成礼貌的‘是……’。',
   coreSteps:[
    {word:'우유예요.',title:'先听名称，再听完整回答',body:'点下面两个播放键，先听「우유」是“牛奶”，再听「우유예요.」是“是牛奶”。问你这是什么时，可以给出后面那句完整的礼貌回答。名字和 예요 紧贴写，不留空格。',gloss:'是牛奶。',contrastPairs:[['우유','牛奶 · 只报名称'],['우유예요.','是牛奶 · 完整回答']]},
    {word:'우유예요.',title:'别把元音的短画当收音',body:'只看名称的最后一格「유」。它由开头 ㅇ 和元音 ㅠ 组成，ㅠ 的两条短画也属于元音，下面没有另一个辅音。这才叫无收音。这类名称本课练紧贴两格的 예요；第一格写元音 ㅖ，不写 ㅔ。',gloss:'无收音的名称，紧贴 예요'}
   ],
   layers:{
    deepDive:[{title:'为什么名词和 예요 之间不空格？',body:'可以把 예요 看成贴在名称后面、把它变成判断句的一部分，意思是“是……”。它不是单独说的“是”；写的时候前后贴在一起。'}],
    traps:[{id:'s17-space',title:'不要空格，也不要把 예요 写成 에요',body:'练本课这个常用的礼貌形式时，先写完整的名称，再紧贴 예요。예 里有元音 ㅖ；别把它换成 에 里的 ㅔ，也别再加空格。',counterExample:'우유 예요.（多空格，错）→ 우유예요.（对）'}],
    reference:[{kind:'faq',title:'有收音的名词后面也接 예요 吗？',body:'先别套这一步。看到元音后又多了一个收音，就走下一课 S18 的写法。这里先练没有收音的名称。'}],
    jaNote:'功能近似日语「〜です」。韩语需先看名称最后一格是否还有收音；这里只练无收音的例子。'
   },
   vocabNew:[],
   exercises:[
    {id:'s17-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'有人问这是什么。请写出完整的礼貌回答：“是牛奶。”',answer:'우유예요',orthography:'우유예요.',audioWord:'우유예요.',hints:['先写熟词“牛奶”的两格。看第二格：标出元音后，它下方有没有另一个辅音？','回看第 2 步确认无收音，再把这一课学的两个句尾字格紧贴在名称后面。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖ',trapId:'s17-space'},
    // TRUE RULE TRANSFER: 나무 is taught in S04 and NEVER appears in S17 coreSteps/layers/hints!
    {id:'s17-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'规则迁移：用同样的方法，写出“是树”。',answer:'나무예요',orthography:'나무예요.',allowHintBeforeFirst:false,padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖ',trapId:'s17-space'},
    {id:'s17-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'有人指着杯子问里面是什么。礼貌地回答“是牛奶”。',cue:'说成完整的一句，别只说饮品的名字。',modelText:'우유예요.',meaning:'是牛奶。'}
   ]
  },
  {
   code:'S18',unit:4,stage:0,lessonId:'s18-copula-closed',edition:1,writeEdition:2,
   title:'说出“是门”与初步连读：문이에요 / 왕',word:'문이에요.',meaning:'是门。',add:'ㅘ',
   goal:'先用有收音的名称说‘是……’，再比较 ㄴ 和 ㅇ 收音遇到这个句尾时的读法。认识 ㅘ，并学会拼写新词‘国王’。',
   coreSteps:[
    {word:'문이에요.',title:'有收音接 이에요，声音顺势连读',body:'先听「문」是‘门’，再听「문이에요.」是‘是门’。문 的末格有收音 ㄴ，把 이에요 紧贴在后面。发音时下一格 이 的开头不发辅音，ㄴ 接到后面的元音前，听起来是 [무니에요]；书写时 ㄴ 仍留在 문 的下方。',gloss:'是门。',contrastPairs:[['문','门 · 只报名称'],['문이에요.','是门 · 完整回答']]},
    {word:'왕',title:'合体元音 ㅘ：国王',body:'先写不发声的开头 ㅇ。元音 ㅘ 由下面的 ㅗ 和右边的 ㅏ 合成；嘴唇先圆，再张开，整个元音只占一拍。最后在底部另加一个发鼻音的 ㅇ，合起来就是‘国王’。',gloss:'国王'},
    {word:'왕이에요.',title:'比一比：ㅇ 收音留在前一格',body:'在这句里，왕 的底部 ㅇ 在前一格发鼻音，后面的 이 没有辅音起头；不像刚才的 ㄴ。书写仍先保留完整的 왕，再紧贴 이에요。',gloss:'是国王。'}
   ],
   layers:{
    deepDive:[{title:'为什么连读不改写法？',body:'韩文字母记录声音，拼写规则同时让读者认出原词。两个字格放在一起发音时可能重新分配声音，但这不等于把原词的字母移到另一格。'}],
    traps:[{id:'s18-link',title:'绝不要照读音写成 무니에요',body:'听见 [무니에요] 时，先把原词 문 写完，再接 이에요。',counterExample:'무니에요（错）→ 문이에요（对）'}],
    reference:[{kind:'faq',title:'为什么这一课直接练「왕」和「문이에요」？',body:'先把本课的两个名称、各自的收音和完整回答分清楚。写没演示过的熟词时，先自己找末格收音，再选句尾。'}],
    jaNote:'ㅘ 近似日语快速连读的「わ」，ㅇ 收音留在前格不移动。'
   },
   vocabNew:[{word:'왕',meaning:'国王',role:'productive'}],
   exercises:[
    {id:'s18-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'문이에요.',meaning:'是门。',audioSource:'tts',prompt:'先听音频，选出符合规范正字法的写法（不要按读音拆字）。',options:[{label:'문이에요.',why:'正确！原词 문 保持完整，紧贴 이에요。'},{label:'무니에요.',why:'那是连读时的听感，不是规范写法。'}],correctIndex:0,trapId:'s18-link'},
    {id:'s18-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'看词义，独立拼出“国王”（一格）。',answer:'왕',hints:['一格里有两个圆圈：前一个占开头的位置，后一个才是听得见的收音。','中间的合体元音要同时占下方和右侧。先找有一根短竖朝上的部分。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘ'},
    // TRUE RULE TRANSFER: 물 is taught in S15 and NEVER appears in S18 coreSteps/layers!
    {id:'s18-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'规则迁移：想想“水”有没有收音，独立写出“是水”。',answer:'물이에요',orthography:'물이에요.',allowHintBeforeFirst:false,padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘ',trapId:'s18-link'}
   ]
  },
  {
   code:'S19',unit:4,stage:0,lessonId:'s19-what-where',edition:1,
   title:'问名称与指地方：这是什么 / 这里 / 哪里',word:'이거 뭐예요?',meaning:'这是什么？',add:'ㅝㅑㅕ',
   goal:'认识 ㅝ、ㅑ、ㅕ，用本课音频练习分清“问名称”与“猜物品”，并拼出「뭐예요?」与「여기」。',
   coreSteps:[
    {word:'이거 뭐예요?',title:'指着物品问：这是什么？',body:'指着东西时，「이거」是‘这个’，后面空一格再问名字。「뭐」只有一格：先闭唇发 ㅁ，下面是 ㅜ、右边是 ㅓ，两部分滑成一拍的 ㅝ。把第 17 课学过的两格礼貌句尾紧贴在它后面，再加问号。',gloss:'这是什么？'},
    {word:'여기',title:'加一笔的 ㅕ：这里',body:'ㅓ 多加一笔短横变成 ㅕ（yeo）。「여기」意思是“这里”，「어디」意思是“哪里”。',gloss:'这里'},
    {word:'야옹',title:'顺带认一笔 ㅑ：喵',body:'ㅏ 多加一笔短横变成 ㅑ（ya），小猫叫声「야옹」的第一格就是它。',gloss:'喵（拟声）'}
   ],
   layers:{
    deepDive:[{title:'怎么用耳朵秒分“问名称”和“猜物品”？',body:'比较本课两种问法：直接问‘是什么’时，答案是物品的名称；已经猜了‘是牛奶吗’时，先确认或否定这项猜测。先听清说话人有没有提出某个名称，不必靠猜语调来选。'}],
    traps:[{id:'s19-q',title:'这是两种问题，不是同一个问号的两种读法',body:'看见问号只知道对方在提问。不确定名称的问句里会问‘什么’；猜测的问句里说出了一个物品名。只看最后两格不能决定怎么回答。'}],
    reference:[{kind:'faq',title:'이거 和 이것 有什么区别？',body:'都指‘这个’。이것 是较完整的形式，也可以在口语用；이거 在随手指物的口语里很常见，本课练后者，不要求掌握前者之后的变化。'}],
    jaNote:'이거 뭐예요? 对应日语「これは何ですか？」。'
   },
   vocabNew:[
    {word:'이거',meaning:'这个',role:'productive'},
    {word:'뭐예요?',meaning:'是什么？',role:'productive'},
    {word:'여기',meaning:'这里',role:'productive'},
    {word:'어디',meaning:'哪里',role:'productive'}
   ],
   exercises:[
    {id:'s19-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'뭐예요?',meaning:'是什么？',audioSource:'tts',prompt:'先听完一句，再判断说话人是在请你报出名字，还是请你确认他的猜测。',options:[{label:'在问“这是什么？”（要报名称）',why:'正确！听到 뭐예요? 就是在问名称。'},{label:'在猜“这是牛奶吗？”（答是或不是）',why:'猜牛奶会说 우유예요?，不会出现 뭐。'}],correctIndex:0,trapId:'s19-q'},
    {id:'s19-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'独立拼出“这里”。',answer:'여기',hints:['第一格由元音起音，记得空开头也要占位。第二格和“肉”的第二格相同。','第一格的两根短横向左伸；只写一根，读音就变了。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ'},
    {id:'s19-r2',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'独立拼出“是什么”。',answer:'뭐예요',orthography:'뭐예요?',audioWord:'뭐예요?',hints:['这里问“是什么”，不用写“这个”。先写一格的“什么”，再把判断句尾接上。','开头先闭唇，元音由下方和右侧两部分合成。这格没有收音，用两格礼貌句尾。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ'}
   ]
  },
  {
   code:'S20',unit:4,stage:0,lessonId:'s20-deny-correct',edition:1,
   title:'礼貌纠正猜测与前 20 课情景收官',word:'아니요, 오이예요.',meaning:'不是，是黄瓜。',add:'',
   goal:'听出同伴猜错了，礼貌用「아니요, ~예요/이에요.」纠正；回想前面学过的表达，不把当堂听懂当成隔天还记得。',
   coreSteps:[
    {word:'아니요, 오이예요.',title:'同伴猜错了，分两步礼貌纠正',body:'对方指着黄瓜猜「우유예요?」（是牛奶吗？）。先用「아니요」礼貌否定，再补上正确的「오이예요.」（是黄瓜）。',gloss:'不是，是黄瓜。'},
    {word:'아니요, 오이예요.',title:'记住两个小词的区别',body:'句首单独说“不/不是”写「아니요」；否定词说完可稍停，再给出正确的名称和礼貌句尾；本课先练这种回应，不把第一个词接到名称后面。',gloss:'单回合纠正模板'}
   ],
   layers:{
    deepDive:[{title:'为什么把纠正拆成单回合？',body:'一次只让你听对方的一句猜测，再交出你自己的纠正句，贴近真实交际，不增加无关记忆负担。'}],
    traps:[{id:'s20-no',title:'把礼貌说‘不’和后面的纠正分开',body:'按本课这一种礼貌回应，先把 아니요 当独立的一声‘不’，再说正确答案。写整句时在两部分之间用逗号。别把第一部分直接黏在正确的名称前面。',counterExample:'아니요오이예요.（两部分挤在一起）→ 아니요, 오이예요.（本课写法）'}],
    reference:[{kind:'faq',title:'学完 S01–S20 我已经能做什么了？',body:'到这里，你练过打招呼、道谢、道歉、问名称和纠正猜测，也练过几类字母和收音。课内听辨不计时；这次认出来，不代表隔天也能认出来。想检查自己能否独立纠正，就换一种物品，不看讲解，再试着说完整句。'}],
    jaNote:'结构与日语「いいえ、きゅうりです。」高度平行。'
   },
   vocabNew:[],
   exercises:[
    {id:'s20-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'우유예요?',meaning:'是牛奶吗？',audioSource:'tts',prompt:'同伴指着桌上物品向你提问，先听音频判断他猜的是什么。',options:[{label:'他在猜“这是牛奶吗？”',why:'正确！우유예요? 是“这是牛奶吗？”。'},{label:'他在问“这是什么？”',why:'问“是什么”会说 뭐예요?。'},{label:'他在向你道谢',why:'道谢是 감사합니다.。'}],correctIndex:0},
    // TRUE CONTEXT TRANSFER: Companion guessed wrong about a DOOR (문), never shown in S20 text!
    {id:'s20-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'单回合情景迁移：同伴指着“门”却猜成了牛奶。请用“不是，是门”礼貌纠正。',answer:'아니요문이에요',orthography:'아니요, 문이에요.',allowHintBeforeFirst:false,padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ',trapId:'s20-no'},
    {id:'s20-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'안녕하세요.',meaning:'你好',audioSource:'tts',prompt:'先听完整句，再选出它的意思。',options:[{label:'你好',why:'正确！안녕하세요. 是礼貌问候。'},{label:'谢谢',why:'谢谢是 감사합니다.。'},{label:'这里',why:'这里是 여기。'}],correctIndex:0},
    {id:'s20-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'朋友把黄瓜认成了牛奶。先说“不是”，再告诉他“是黄瓜”。',cue:'两个部分之间稍停一下，回答时保持礼貌。',modelText:'아니요, 오이예요.',meaning:'不是，是黄瓜。'}
   ]
  }
 ]

 // Fixes to previously exposed spelling tasks invalidate only that evidence.
 // Completion, listening and other skills keep their original edition.
 const skillEdition=(lesson,skill)=>skill==='write'&&lesson.writeEdition!=null
  ?Math.max(lesson.edition,lesson.writeEdition):lesson.edition
 const api=Object.freeze({SPIRAL_UNITS,SPIRAL_LESSONS,skillEdition})
 if(typeof module!=='undefined'&&module.exports)module.exports=api
 root.HangulSpiralPilot=api
})(typeof globalThis!=='undefined'?globalThis:this);
