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
    {word:'머',title:'把 ㅓ 接到熟字母 ㅁ 后',body:'双唇起音 ㅁ 加上短横朝左的 ㅓ，就成了第二格「머」。元音 ㅓ 永远站在开头字母右边。',gloss:'第 2 格 meo'},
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
    {id:'s05-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'어',meaning:'音节 eo',audioSource:'tts',prompt:'盲听三选一：刚才听到的是放松的 ㅓ、张嘴的 ㅏ 还是拢圆的 ㅗ？',options:[{label:'아',why:'아 开口更大，短横朝右。'},{label:'어',why:'正确！어 嘴唇放松不拢圆，短横朝左。'},{label:'오',why:'오 双唇明显拢圆，短竖朝上。'}],correctIndex:1,trapId:'s05-eo'},
    {id:'s05-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'遮住文字，听音按三格独立拼出“母亲”。',answer:'어머니',hints:['一共三格。前两格嘴唇放松，元音相同，最后一格嘴角向两边展开。','第一格以元音开头；第二格先闭唇，用方框起音。最后一格的开头和熟人间说的“我”相同。'],padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜ',trapId:'s05-eo'},
    {id:'s05-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'翻到一张家庭合照，指着妈妈说出课里学的“母亲”。',cue:'听示范时留意前两拍嘴唇有没有拢圆。',modelText:'어머니',meaning:'母亲'}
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
    reference:[{kind:'faq',title:'为什么只换「누」里的一个字母？',body:'看上半格的 ㄴ，舌尖起音不变。用手遮住下半格的短竖，只剩一条横线。对比两次写法，再比较发音时嘴唇还拢不拢圆。'}],
    jaNote:'日语「う」单独读时嘴唇也可能向前。韩语 으 与 우 是两个要分辨的音，前者不拢圆，后者拢圆，别用同一个假名替代。'
   },
   vocabNew:[],
   exercises:[
    {id:'s06-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范「으」，跟拼一次展唇横线音。',answer:'으',modelWord:'으',padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡ'},
    {id:'s06-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'으',meaning:'练习音 eu',audioSource:'tts',prompt:'盲听辨音：嘴唇是拢圆的还是展平的？选出听到的那一格。',options:[{label:'우',why:'우 双唇明显拢圆。'},{label:'으',why:'正确！으 嘴唇展平不拢圆。'}],correctIndex:1,trapId:'s06-eu'},
    {id:'s06-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'单步替换：把「누」下面的元音换成「ㅡ」，开头 ㄴ 不变，拼出新音节。',answer:'느',allowHintBeforeFirst:false,padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡ',trapId:'s06-eu'},
    {id:'s06-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'先发学过的圆唇音 우，再放松嘴唇，发出这课学的横线音。',cue:'示范只读第二个音。对照时留意嘴唇是否还向前凸。',modelText:'으',meaning:'展唇横线音'}
   ]
  },
  {
   code:'S07',unit:1,stage:0,lessonId:'s07-glide-yu',edition:1,
   title:'滑音起步：牛奶',word:'우유',meaning:'牛奶',add:'ㅠ',
   goal:'数一数 ㅜ 和 ㅠ 横线下的短竖，听出 우 和 유 的不同，再看图拼出「우유」（牛奶）。',
   coreSteps:[
    {word:'우유',title:'先听“牛奶”',body:'「우유」意思是“牛奶”，两格都很轻快。第一格是熟格 우，第二格在 ㅜ 上多添了一根短竖。',gloss:'牛奶'},
    {word:'유',title:'多一根短竖，声音怎么变？',body:'对比听：우 直接读 u。读 유 时，嘴角先像读 i 那样展开，再迅速拢圆滑到 u。这一下很快的过渡叫 y 滑音。两者都只读一拍。',gloss:'音节 yu',contrastPairs:[['우','1 根朝下 · u'],['유','2 根朝下 · yu']]},
    {word:'우유',title:'两格节奏一起听',body:'只数横线下的短竖，不数整个字的笔画。第一格 우 的 ㅜ 有一根短竖，第二格 유 的 ㅠ 有两根。把两格连起来读。',gloss:'우 + 유',contrastPairs:[['우','第 1 格 · 一根短竖'],['유','第 2 格 · 两根短竖']]}
   ],
   layers:{
    deepDive:[{title:'滑音是怎么连起来的？',body:'嘴型先轻轻经过 i，再迅速滑向 u，连成完整的一拍 유，不要拆成两拍念。'}],
    traps:[{id:'s07-yu',title:'数清第二格有两根短竖',body:'牛奶第一格 1 根短竖（우），第二格 2 根短竖（유）。',counterExample:'우우（错）→ 우유（对）'}],
    reference:[{kind:'faq',title:'多一根短竖，为什么不多读一拍？',body:'多出来的短竖改变了嘴形的起点，不是另写一格。试着拍两下手：第一下说 우，第二下说 유。'}],
    jaNote:'近似日语「ゆ」，但收尾双唇更圆。'
   },
   vocabNew:[{word:'우유',meaning:'牛奶',role:'productive'}],
   exercises:[
    {id:'s07-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'유',meaning:'音节 yu',audioSource:'tts',prompt:'听这一拍：是直接读 u，还是很快地从 i 滑到 u？选出对应的一格。',options:[{label:'우',why:'우 里的 ㅜ 只有一根朝下的短竖，没有 y 滑音。'},{label:'유',why:'正确！유 是两根短竖朝下的 ㅠ，带 y 滑音。'}],correctIndex:1,trapId:'s07-yu'},
    {id:'s07-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范「우유」，按两格跟拼一遍“牛奶”。',answer:'우유',modelWord:'우유',padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡㅠ'},
    {id:'s07-r1',scenes:['milk'],tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“牛奶”，给牛奶盒贴上标签。',answer:'우유',hints:['两格开头都用圆圈占位，元音放在下面。','只数横线下的短竖：第一格一根，第二格两根。'],padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡㅠ',trapId:'s07-yu'},
    {id:'s07-l2',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'우유',meaning:'牛奶',audioSource:'tts',prompt:'听词选义：刚才听到的词对应哪一项？',options:[{label:'牛奶',why:'正确！우유 就是牛奶。'},{label:'黄瓜',why:'오이 才是黄瓜。'},{label:'母亲',why:'어머니 才是母亲。'}],correctIndex:0},
    {id:'s07-sp1',scenes:['milk'],tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'早餐桌上有一杯牛奶。只说杯子里这种饮品的名字。',cue:'听示范，比较第一拍和第二拍的起头。',modelText:'우유',meaning:'牛奶'}
   ]
  },
  {
   code:'S08',unit:1,stage:0,lessonId:'s08-glide-yo',edition:1,
   title:'向上滑音与单元流利度：悠悠球',word:'요요',meaning:'悠悠球',add:'ㅛ',
   goal:'对比 ㅗ / ㅛ / ㅠ，跟拼并独立回忆「요요」（悠悠球），完成第二单元多词流利度快听。',
   coreSteps:[
    {word:'요요',title:'两拍一样的“悠悠球”',body:'「요요」意思是“悠悠球”。在 ㅗ 上多加一根朝上的短竖就是 ㅛ，带 y 滑音读作 yo。',gloss:'悠悠球'},
    {word:'요',title:'逐个对比：오 vs 요 vs 유',body:'点下方按钮连听三音：오 1 根朝上，요 2 根朝上，유 2 根朝下。数清方向和笔数就不会混。',gloss:'滑音对比',contrastPairs:[['오','1 根朝上 · o'],['요','2 根朝上 · yo'],['유','2 根朝下 · yu']]},
    {word:'요요',title:'两拍连读记词形',body:'悠悠球两格完全相同：요 · 요。等会儿先看着跟拼一遍，再遮住文字独立拼出它。',gloss:'요 + 요'}
   ],
   layers:{
    deepDive:[{title:'为什么这一课直接拼真实词「요요」？',body:'学会新字母后先独立回忆刚学过的真实熟词，比强行拼无意义组合更能帮你记住词形和词义。'}],
    traps:[{id:'s08-yo',title:'不要把 ㅛ 和 ㅠ 方向写反',body:'ㅛ 两根短竖向上（yo），ㅠ 两根短竖向下（yu）。',counterExample:'把悠悠球写成 유유（错）→ 요요（对）'}],
    reference:[{kind:'faq',title:'以后还会经常看到 요 吗？',body:'会！韩语最常用的礼貌句尾 -요 就是它，几乎每句日常对话结尾都会出现。'}],
    jaNote:'近似日语「よ」，保持圆唇即可。'
   },
   vocabNew:[{word:'요요',meaning:'悠悠球',role:'productive'}],
   exercises:[
    {id:'s08-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'요',meaning:'音节 yo',audioSource:'tts',prompt:'盲听三选一：刚才听到的是 ㅛ（朝上两笔）、ㅠ（朝下两笔）还是 ㅗ？',options:[{label:'오',why:'오 只有 1 根朝上短竖，不带 y 滑音。'},{label:'요',why:'正确！요 两根短竖朝上，带 y 滑音。'},{label:'유',why:'유 两根短竖朝下。'}],correctIndex:1,trapId:'s08-yo'},
    {id:'s08-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范「요요」，先跟拼一遍“悠悠球”。',answer:'요요',modelWord:'요요',padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡㅠㅛ'},
    {id:'s08-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'遮住文字，听音独立给“悠悠球”贴上韩文标签。',answer:'요요',hints:['两格完全相同，元音都在圆圈下面。','别和“牛奶”的第二格混了。这里的两根短竖从长横往上伸，不是往下。'],padLetters:'ㅇㄴㅁㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s08-yo'},
    {id:'s08-fl1',tier:'spaced',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'어머니',meaning:'母亲',audioSource:'licensed-demo',prompt:'第二单元熟词快听（1/2）：听完立刻选出词义。',options:[{label:'母亲',why:'正确！어머니 是母亲。'},{label:'牛奶',why:'우유 是牛奶。'},{label:'悠悠球',why:'요요 是悠悠球。'}],correctIndex:0},
    {id:'s08-fl2',tier:'spaced',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'우유',meaning:'牛奶',audioSource:'tts',prompt:'第二单元熟词快听（2/2）：听完立刻选出词义。',options:[{label:'黄瓜',why:'오이 是黄瓜。'},{label:'牛奶',why:'正确！우유 是牛奶。'},{label:'树',why:'나무 是树。'}],correctIndex:1},
    {id:'s08-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'你手里拿着一个悠悠球。用韩语说出它的名字。',cue:'两拍相同，每一拍都要把嘴唇拢圆。',modelText:'요요',meaning:'悠悠球'}
   ]
  },

  // =========================================================================
  // UNIT S03 (S09 - S12) — Early Real Communication!
  // =========================================================================
  {
   code:'S09',unit:2,stage:0,lessonId:'s09-onset-g',edition:1,
   title:'舌后起音：肉',word:'고기',meaning:'肉',add:'ㄱ',
   goal:'学会松音辅音 ㄱ，听辨词首与词中微差，并拼出「고기」（肉）。',
   coreSteps:[
    {word:'고기',title:'听一听“肉”',body:'「고기」意思是“肉”，两格都用同一个新辅音 ㄱ 开头。ㄱ 像舌根抬起挡住气流的拐角。',gloss:'肉'},
    {word:'고',title:'听听词首与词中的小变化',body:'第一格 ㄱ 在词首，听起来清爽略轻；第二格夹在元音中间，听起来柔和圆润。但写下来都是同一个 ㄱ！',gloss:'音节 go'}
   ],
   layers:{
    deepDive:[{title:'为什么同一个 ㄱ 两格听着不太一样？',body:'韩语松音（ㄱ/ㄷ/ㅂ/ㅈ）在词首不浊化、略带微弱气流；夹在元音中间时自动变柔和（浊化）。这是自然规律，书写始终不变。'}],
    traps:[{id:'s09-g',title:'别把 ㄱ 的拐角方向画反',body:'ㄱ 先横后竖向下折，开口朝左下；ㄴ 先竖后横向右折，开口朝右上。',counterExample:'노니（错）→ 고기（对）'}],
    reference:[{kind:'faq',title:'고기 听起来像 k 还是 g？',body:'词首偏清音（不重送气），词中偏浊音 g。不要死套英文 k/g 字母，直接听原音模仿最准。'}],
    jaNote:'词中接近日语「ぎ」，词首接近不送气的「か行」。'
   },
   vocabNew:[{word:'고기',meaning:'肉',role:'productive'}],
   exercises:[
    {id:'s09-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'고',meaning:'音节 go',audioSource:'tts',prompt:'盲听辨音：选出舌根起音的那一格。',options:[{label:'고',why:'고 是舌根起音 ㄱ。'},{label:'노',why:'노 是舌尖鼻音 ㄴ。'},{label:'모',why:'모 是双唇鼻音 ㅁ。'}],correctIndex:0,trapId:'s09-g'},
    {id:'s09-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'给盘子里的“肉”写上韩文标签。',answer:'고기',hints:['两格的开头写同一个字母，别因为听起来有点不同而换字。','找舌根挡住气流的那个拐角。第一格元音放下方，第二格用右侧一条竖线。'],padLetters:'ㅇㄴㅁㄱㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s09-g'},
    {id:'s09-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'指着盘子里的肉，说出“肉”这个词。',cue:'听示范时注意两拍之间怎样连起来。',modelText:'고기',meaning:'肉'}
   ]
  },
  {
   code:'S10',unit:2,stage:0,lessonId:'s10-onset-bd',edition:1,
   title:'双唇与舌尖爆破：香蕉与皮鞋',word:'바나나',meaning:'香蕉',add:'ㅂㄷ',
   goal:'学会松音 ㅂ 与 ㄷ，听音分辨「바나나」（香蕉）与「구두」（皮鞋）并独立拼写。',
   coreSteps:[
    {word:'바나나',title:'双唇轻爆的 ㅂ：香蕉',body:'「바나나」就是“香蕉”。开头 ㅂ 像装了水的半满杯子，双唇轻轻合拢再放开（不哼鼻音）。',gloss:'香蕉'},
    {word:'구두',title:'舌尖挡气的 ㄷ：皮鞋',body:'「구두」意思是“皮鞋”。第二格 ㄷ 像在 ㄴ 顶上加了盖子，舌尖挡住气流再放开。',gloss:'皮鞋'}
   ],
   layers:{
    deepDive:[{title:'ㅂ vs ㅁ、ㄷ vs ㄴ 一眼分清',body:'ㅁ、ㄴ 是鼻音，发声时鼻子微震；ㅂ、ㄷ 是清脆的口部爆破，气流从嘴里放出来，不走鼻腔。'}],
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
    {word:'안녕하세요.',title:'见面先说一句“你好”',body:'不必等到学完所有字母才开口！「안녕하세요.」是韩国日常最通用的礼貌问候，早晨、下午、晚上见人都能用。',gloss:'你好'},
    {word:'안녕하세요.',title:'跟着五拍节奏念自然',body:'先听 3 遍，跟着五拍轻轻读：an-nyeong-ha-se-yo，尾音自然微微上扬或平稳收住即可。',gloss:'你好（礼貌通用）'}
   ],
   layers:{
    deepDive:[{title:'为什么现在先整块学，以后再拆？',body:'这句话原意是“您安宁吗？”，里面包含还未学到的 ㅎ、ㅅ、收音与敬语词尾。先会听会说，第 1 级（第 130 课）再完整拆解结构。'}],
    traps:[{id:'s11-tone',title:'对陌生人和长辈一定要说完整五拍',body:'只说前两拍“안녕”是半语，只能对亲近好友或小孩用；在商店、课堂、初次见面都用「안녕하세요.」。'}],
    reference:[{kind:'faq',title:'进商店、见老师、打招呼都用这一句吗？',body:'是的！无论早中晚，见人第一句说「안녕하세요.」永远安全得体。'}],
    jaNote:'不像日语分早上/白天/晚上三句，韩语一句「안녕하세요.」全天候通用。'
   },
   vocabNew:[{word:'안녕하세요.',meaning:'你好',role:'productive'}],
   exercises:[
    {id:'s11-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'안녕하세요.',meaning:'你好',audioSource:'tts',prompt:'先听音频，判断对方现在在表达什么意思。',options:[{label:'礼貌打招呼（你好）',why:'안녕하세요. 是最常用的礼貌问候。'},{label:'说“这是牛奶”',why:'우유 才是牛奶。'},{label:'说“这是香蕉”',why:'바나나 才是香蕉。'}],correctIndex:0},
    {id:'s11-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'你刚走进面包店，和第一次见面的店员打声招呼。',cue:'用学过的礼貌问候，不必报名字。',modelText:'안녕하세요.',meaning:'你好'}
   ]
  },
  {
   code:'S12',unit:2,stage:0,lessonId:'s12-greet-thanks',edition:1,chunkOnly:true,
   title:'说“谢谢”与“抱歉”及流利度串演',word:'감사합니다.',meaning:'谢谢',add:'',
   goal:'听辨并开口回应「감사합니다.」（谢谢）与「죄송합니다.」（抱歉），完成第三单元听说流利度串演。',
   coreSteps:[
    {word:'감사합니다.',title:'礼貌道谢：谢谢',body:'接过店员递来的东西或得到帮助时说「감사합니다.」。注意听最后两拍：虽然写 ㅂ+ㄴ，实际自然连读成 [함니다]。',gloss:'谢谢'},
    {word:'죄송합니다.',title:'礼貌致歉：对不起',body:'不小心碰到别人或想客气打扰时说「죄송합니다.」。和道谢一样，先抓开头一拍：감사（谢）vs 죄송（歉）。',gloss:'对不起 / 抱歉'}
   ],
   layers:{
    deepDive:[{title:'为什么 합니다 听起来像 [함니다]？',body:'这是韩语高频的鼻音化现象（ㅂ 遇 ㄴ 读成 ㅁ）。现在先跟着耳朵念顺，单元 S08（S31）和第 127 课会彻底讲透原理！'}],
    traps:[{id:'s12-mix',title:'用开头第一拍秒分三句高频寒暄',body:'안…（你好）、감…（谢谢）、죄…（抱歉）。先听准首拍就不会慌。'}],
    reference:[{kind:'faq',title:'고마워요 和 감사합니다 有区别吗？',body:'两者都表感谢，감사합니다 更正式万能，对陌生人、店员、长辈、职场都绝不失礼。'}],
    jaNote:'功能相当于日语「ありがとうございます」与「すみません／申し訳ありません」。'
   },
   vocabNew:[
    {word:'감사합니다.',meaning:'谢谢',role:'productive'},
    {word:'죄송합니다.',meaning:'对不起 / 抱歉',role:'productive'}
   ],
   exercises:[
    {id:'s12-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'죄송합니다.',meaning:'对不起',audioSource:'tts',prompt:'先听音频，判断这句话该用在哪个场景。',options:[{label:'进店打招呼（你好）',why:'打招呼是 안녕하세요.。'},{label:'接过物品道谢（谢谢）',why:'道谢是 감사합니다.。'},{label:'不小心撞到人道歉（抱歉）',why:'正确！죄송합니다. 是礼貌道歉。'}],correctIndex:2,trapId:'s12-mix'},
    {id:'s12-fl1',tier:'spaced',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'감사합니다.',meaning:'谢谢',audioSource:'tts',prompt:'第三单元快速听辨：听到声音后立刻选出对应意图。',options:[{label:'你好',why:'你好是 안녕하세요.。'},{label:'谢谢',why:'正确！감사합니다. 是谢谢。'},{label:'抱歉',why:'抱歉是 죄송합니다.。'}],correctIndex:1},
    {id:'s12-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'演一遍：进店问好，接过面包道谢，不小心碰掉东西再道歉。',cue:'示范只读中间的道谢句，先把三句都说完。',modelText:'감사합니다.',meaning:'谢谢'}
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
    {word:'문',title:'格底多出一个字母：收音',body:'以前每格只有 2 个字母，现在给「무」最底下加上 ㄴ，就成了「문」（门）。底下的辅音叫“收音”。',gloss:'门'},
    {word:'안',title:'收音 ㄴ 怎么收住？',body:'念完元音后，舌尖轻轻抵住上牙龈，让鼻音收住再停。对比听「무 / 문」和「아 / 안」。',gloss:'里面'}
   ],
   layers:{
    deepDive:[{title:'收音写在什么位置？',body:'不管上面是左右结构（안）还是上下结构（문），收音永远稳稳托在整格最下方，绝不另起新格。'}],
    traps:[{id:'s13-split',title:'不要把收音拆成第二格',body:'「문」是一拍三字母（ㅁ + ㅜ + ㄴ），不要写成两格。',counterExample:'무느（错）→ 문（对）'}],
    reference:[{kind:'faq',title:'收音 ㄴ 末尾要补元音吗？',body:'不要！舌尖抵住上牙龈收住鼻音就结束，不要顺嘴滑出“呢”。'}],
    jaNote:'类似日语拨音「ん」在齿龈前的收尾感，但位置更稳定在舌尖。'
   },
   vocabNew:[
    {word:'문',meaning:'门',role:'productive'},
    {word:'안',meaning:'里面',role:'receptive'}
   ],
   exercises:[
    {id:'s13-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'문',meaning:'门',audioSource:'tts',prompt:'盲听分辨：这个音节末尾有没有舌尖收音？',options:[{label:'무',why:'무 没有收音，以元音结尾。'},{label:'문',why:'문 末尾有舌尖鼻音收尾 ㄴ。'}],correctIndex:1,trapId:'s13-split'},
    {id:'s13-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'看词义，独立拼出“门”。',answer:'문',hints:['只占一格。先看开头和元音下方是不是还空着，那里要写收音。','开头先闭唇。收尾时嘴唇分开，舌尖贴住上牙龈，别再添一个元音。'],padLetters:'ㅇㄴㅁㄱㅂㄷㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s13-split'},
    {id:'s13-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'指着房间的门，只说“门”这个词。',cue:'听示范，留意最后舌尖停在哪里。',modelText:'문',meaning:'门'}
   ]
  },
  {
   code:'S14',unit:3,stage:0,lessonId:'s14-coda-m',edition:1,
   title:'闭唇收尾：心意与身体',word:'마음',meaning:'心意',add:'',
   goal:'学会闭唇收音 ㅁ，区分 ㄴ 与 ㅁ 收尾，独立拼出「마음」（心意）和「몸」（身体）。',
   coreSteps:[
    {word:'마음',title:'念完把嘴唇合上：心意',body:'「마음」意思是“心意”。第二格底下的 ㅁ 也是收音：念完 ㅡ 立刻把双唇轻轻合上，让鼻音收住。',gloss:'心意'},
    {word:'몸',title:'对比听：문 vs 몸',body:'「몸」意思是“身体”，开头和收尾都是闭唇 ㅁ。对比「문」（舌尖收）与「몸」（闭唇收）。',gloss:'身体'}
   ],
   layers:{
    deepDive:[{title:'为什么中文母语者容易混 ㄴ 和 ㅁ 收音？',body:'普通话只有前鼻音 -n 和后鼻音 -ng，没有闭唇鼻音 -m。发韩语 ㅁ 收音时，养成“念完立刻闭紧双唇”的肌肉动作即可彻底分清。'}],
    traps:[{id:'s14-m',title:'闭唇收尾写 ㅁ，不写 ㄴ',body:'念完嘴唇合拢的是 ㅁ（마음 / 몸），舌尖顶牙龈的是 ㄴ（문 / 안）。',counterExample:'마은（错）→ 마음（对）'}],
    reference:[{kind:'faq',title:'마음 为什么听起来像两拍？',body:'마 一拍、음 一拍，合起来就是两拍；不要把 ㅁ 单独拉成第三拍。'}],
    jaNote:'粤语/闽南语中的 -m 韵尾（如“心”）与韩语 ㅁ 收音完全同源！'
   },
   vocabNew:[
    {word:'마음',meaning:'心意',role:'productive'},
    {word:'몸',meaning:'身体',role:'productive'}
   ],
   exercises:[
    {id:'s14-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'몸',meaning:'身体',audioSource:'licensed-demo',prompt:'先听音频，听清是舌尖收尾还是闭唇收尾，再选中文意思。',options:[{label:'门',why:'门是 문（舌尖收尾）。'},{label:'身体',why:'正确！몸 是闭唇收尾的“身体”。'},{label:'心意',why:'心意是两拍的 마음。'}],correctIndex:1,trapId:'s14-m'},
    {id:'s14-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'独立拼出“心意”。',answer:'마음',hints:['两格，只有后一格带收音。读完第二格要把嘴唇轻轻合上。','第一格开头和第二格最底下用同一个方框。第二格的元音是一道平横。'],padLetters:'ㅇㄴㅁㄱㅂㄷㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s14-m'},
    {id:'s14-r2',tier:'recall',strand:'language_focused',kind:'spell',prompt:'独立拼出“身体”。',answer:'몸',hints:['一格。读之前和读完时都要闭唇，开头和收音写同一个字母。','两个方框之间是元音。想想“黄瓜”第一格的那一根短竖朝哪边。'],padLetters:'ㅇㄴㅁㄱㅂㄷㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s14-m'}
   ]
  },
  {
   code:'S15',unit:3,stage:0,lessonId:'s15-coda-ng-l',edition:1,
   title:'舌后鼻音与边音收尾：水与大麦',word:'물',meaning:'水',add:'ㄹ',
   goal:'分清格底 ㅇ（ng）与开头 ㅇ（静音），掌握 ㄹ 在词中与格底的读法，拼出「물」（水）与「응」（嗯）。',
   coreSteps:[
    {word:'응',title:'两个圆圈分工不同',body:'「응」（嗯，熟人间答应）上下各有一个 ㅇ：顶上的 ㅇ 不发音，底下的 ㅇ 发舌后鼻音 ng！',gloss:'嗯（熟人间）'},
    {word:'물',title:'舌尖贴牙龈的 ㄹ：水',body:'「물」意思是“水”。格底 ㄹ 发声时舌尖轻贴上牙龈，让气从舌头两侧流过，不要卷舌成儿化音。',gloss:'水'},
    {word:'보리',title:'元音间的 ㄹ：大麦',body:'「보리」（大麦）里 ㄹ 站在开头夹在两个元音中间，舌尖快速轻弹一下上牙龈即可。',gloss:'大麦'}
   ],
   layers:{
    deepDive:[{title:'一个 ㄹ 为什么有两种手感？',body:'站在音节开头（如 보리 的 리）舌尖轻弹一下；落在格底收尾（如 물）舌尖贴住上牙龈不动，类似轻柔的 l。'}],
    traps:[{id:'s15-rl',title:'格底 ㄹ 绝不要读成中文儿化音“er”',body:'发 물 时舌尖贴住上牙龈即可，不要把舌尖向后卷起。',counterExample:'把 물 写成 무（漏收音，错）'}],
    reference:[{kind:'faq',title:'怎么知道 ㄹ 要贴住还是轻轻弹一下？',body:'先看它在格子里的位置。单独读 물（水），ㄹ 在格底，舌尖贴住上牙龈。再读 보리（大麦），第二格 리 的 ㄹ 夹在两个元音之间，舌尖轻碰一下就离开。'}],
    jaNote:'元音间的 ㄹ 接近日语「ら行」，格底 ㄹ 则类似英语 dark/clear l 的收尾。'
   },
   vocabNew:[
    {word:'물',meaning:'水',role:'productive'},
    {word:'응',meaning:'嗯（熟人间）',role:'productive'},
    {word:'보리',meaning:'大麦',role:'receptive'}
   ],
   exercises:[
    {id:'s15-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'응',meaning:'嗯',audioSource:'tts',prompt:'盲听分辨：末尾有没有舌后鼻音收尾？',options:[{label:'으',why:'으 没有收音。'},{label:'응',why:'응 底部圆圈发舌后鼻音 ng。'}],correctIndex:1},
    {id:'s15-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'看水杯词义，独立拼出“水”。',answer:'물',hints:['想想“门”怎么写。“水”和它的开头、元音一样，只换底下的收音。','收尾时舌尖轻贴上牙龈，气从舌头两边走。选折了几次的那个字母。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛ',trapId:'s15-rl'},
    {id:'s15-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'先说“水”，再说“大麦”。',cue:'示范只读“水”。比较这个词收尾时的舌尖动作和“大麦”两拍间的轻碰。',modelText:'물',meaning:'水'}
   ]
  },
  {
   code:'S16',unit:3,stage:0,lessonId:'s16-polite-yes-no',edition:1,
   title:'礼貌答应与说“不”：是的 / 不是',word:'네',meaning:'是的（礼貌）',add:'ㅔㅖ',
   goal:'认识 ㅔ 与 ㅖ，分清熟人「응」与礼貌「네 / 예 / 아니요」，完成第四单元流利度快听。',
   coreSteps:[
    {word:'네',title:'日常礼貌答应：네 / 예',body:'对老师、店员或陌生人答应“是的”，不能说 응，要用「네」或「예」（两者都礼貌，네 更柔和常用）。',gloss:'是的（礼貌）'},
    {word:'예',title:'带滑音的 ㅖ：예',body:'ㅔ 是 ㅓ + ㅣ 组成的单元音；多加一笔短横变成 ㅖ，加上 ㅇ 就是礼貌应答「예」。',gloss:'是的（偏正式）'},
    {word:'아니요',title:'礼貌说“不”：아니요',body:'礼貌回答“不是/不用”说「아니요」，三格都是熟字母。注意末尾写 요，不写 유。',gloss:'不 / 不是（礼貌）'}
   ],
   layers:{
    deepDive:[{title:'네 为什么听着有时像 [데]？',body:'韩国人在句首快速发 ㄴ 时鼻音偏弱，有时听起来略像轻柔的 d，属于自然语音现象，书写永远是 네。'}],
    traps:[{id:'s16-reg',title:'绝对不要对老师或长辈回「응」',body:'응 是半语答应；对长辈、老师、店员一律用 네 或 예，说“不是”用 아니요。'}],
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
    {id:'s16-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'独立拼出礼貌的“不是”（三格）。',answer:'아니요',hints:['这是对别人问题的单独回答，不用补上东西的名字。三格都没有收音。','中间一格用舌尖起音。末格看长横上的两根短竖，别把它们写到下面。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖ'},
    {id:'s16-fl1',tier:'spaced',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'마음',meaning:'心意',audioSource:'licensed-demo',prompt:'第四单元熟词快听：听清收音后立刻选出中文意思。',options:[{label:'门',why:'门是 문。'},{label:'水',why:'水是 물。'},{label:'心意',why:'正确！마음 是心意。'}],correctIndex:2},
    {id:'s16-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'老师点到了你的名字。用这课学的日常礼貌说法应一声“是”。',cue:'更正式的答法也可以，示范用日常的那一种。',modelText:'네',meaning:'是的（礼貌）'}
   ]
  },

  // =========================================================================
  // UNIT S05 (S17 - S20) — Copula, Q&A, Polite Correction
  // =========================================================================
  {
   code:'S17',unit:4,stage:0,lessonId:'s17-copula-open',edition:1,
   title:'说出“是牛奶”：无收音判断句',word:'우유예요.',meaning:'是牛奶。',add:'',
   goal:'掌握无收音名词后紧贴「예요」，能独立迁移造出新的判断句！',
   coreSteps:[
    {word:'우유예요.',title:'名词紧贴 예요：是……',body:'想说“是牛奶”，只要把名词「우유」和句尾「예요」紧贴在一起，写成「우유예요.」。',gloss:'是牛奶。'},
    {word:'우유예요.',title:'什么时候选 예요？',body:'只看名词最后一格有没有收音：유 底部光溜溜的没有收音，所以接两格的「예요」。',gloss:'无收音 + 예요'}
   ],
   layers:{
    deepDive:[{title:'为什么名词和 예요 之间不空格？',body:'예요 是附着在名词上的判断词尾（源自 이다），韩文正字法规定必须紧贴名词书写，不留空格。'}],
    traps:[{id:'s17-space',title:'不要空格，也不要把 예요 写成 에요',body:'无收音名词后必须是带滑音的 예요（우유예요.），且与名词紧贴。',counterExample:'우유 예요.（多空格，错）→ 우유예요.（对）'}],
    reference:[{kind:'faq',title:'有收音的名词后面也接 예요 吗？',body:'不是！有收音的名词要接三格的 이에요，下一课 S18 立刻揭晓。'}],
    jaNote:'功能对应日语「〜です」，但韩语根据前词有无收音分化为 예요 / 이에요 两形。'
   },
   vocabNew:[],
   exercises:[
    {id:'s17-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'有人问这是什么。请写出完整的礼貌回答：“是牛奶。”',answer:'우유예요',orthography:'우유예요.',audioWord:'우유예요.',hints:['先回想“牛奶”的两个字，想一想第二格底下有没有收音。','末格没有收音，选两格的“是”。名词和句尾紧贴，不要加空格。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖ',trapId:'s17-space'},
    // TRUE RULE TRANSFER: 나무 is taught in S04 and NEVER appears in S17 coreSteps/layers/hints!
    {id:'s17-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'规则迁移：用同样的方法，写出“是树”。',answer:'나무예요',orthography:'나무예요.',allowHintBeforeFirst:false,padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖ',trapId:'s17-space'},
    {id:'s17-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'有人指着杯子问里面是什么。礼貌地回答“是牛奶”。',cue:'说成完整的一句，别只说饮品的名字。',modelText:'우유예요.',meaning:'是牛奶。'}
   ]
  },
  {
   code:'S18',unit:4,stage:0,lessonId:'s18-copula-closed',edition:1,writeEdition:2,
   title:'说出“是门”与初步连读：문이에요 / 왕',word:'문이에요.',meaning:'是门。',add:'ㅘ',
   goal:'掌握有收音名词后接「이에요」与初步连读，学会复合元音 ㅘ 并回忆熟词「왕」（国王），迁移选择判断句尾。',
   coreSteps:[
    {word:'문이에요.',title:'有收音接 이에요，声音顺势连读',body:'「문」底部有收音 ㄴ，所以接三格的「이에요」。念的时候 ㄴ 顺势滑进下一格读 [무니에요]，但写仍保持原词「문이에요.」。',gloss:'是门。'},
    {word:'왕',title:'合体元音 ㅘ：国王',body:'ㅗ 和 ㅏ 快速连成一拍就是 ㅘ（wa），底部加 ㅇ 鼻音就是「왕」（国王）。',gloss:'国王'},
    {word:'왕이에요.',title:'圆圈收音 ㅇ 不连读',body:'「왕이에요.」里收音 ㅇ 留在原格发鼻音，绝不跑去下一格。写法同样是原词紧贴 이에요。',gloss:'是国王。'}
   ],
   layers:{
    deepDive:[{title:'为什么连读不改写法？',body:'韩文是表意兼表音的文字：保持原词「문」不动，读者一眼就能认出这是“门”。连读只是说话时的自然省力。'}],
    traps:[{id:'s18-link',title:'绝不要照读音写成 무니에요',body:'听见 [무니에요] 时，先把原词 문 写完，再接 이에요。',counterExample:'무니에요（错）→ 문이에요（对）'}],
    reference:[{kind:'faq',title:'为什么这一课直接练「왕」和「문이에요」？',body:'先稳稳掌握真实词「왕」和「문이에요」，再把判断句尾规则迁移到你学过的真实词，不考无意义生造音节。'}],
    jaNote:'ㅘ 近似日语快速连读的「わ」，ㅇ 收音留在前格不移动。'
   },
   vocabNew:[{word:'왕',meaning:'国王',role:'productive'}],
   exercises:[
    {id:'s18-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'문이에요.',meaning:'是门。',audioSource:'tts',prompt:'先听音频，选出符合规范正字法的写法（不要按读音拆字）。',options:[{label:'문이에요.',why:'正确！原词 문 保持完整，紧贴 이에요。'},{label:'무니에요.',why:'那是连读时的听感，不是规范写法。'}],correctIndex:0,trapId:'s18-link'},
    {id:'s18-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'看词义，独立拼出“国王”（一格）。',answer:'왕',hints:['一格里有两个圆圈：前一个占开头的位置，后一个才是听得见的收音。','中间的合体元音要同时占下方和右侧。先找有一根短竖朝上的部分。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘ'},
    // TRUE RULE TRANSFER: 물 is taught in S15 and NEVER appears in S18 coreSteps/layers!
    {id:'s18-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'规则迁移：想想“水”有没有收音，独立写出“是水”。',answer:'물이에요',orthography:'물이에요.',allowHintBeforeFirst:false,padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘ',trapId:'s18-link'}
   ]
  },
  {
   code:'S19',unit:4,stage:0,lessonId:'s19-what-where',edition:1,
   title:'问名称与指地方：这是什么 / 这里 / 哪里',word:'이거 뭐예요?',meaning:'这是什么？',add:'ㅝㅑㅕ',
   goal:'认识 ㅝ、ㅑ、ㅕ，靠纯听辨区分“问名称”与“猜物品”，并拼出「뭐예요?」与「여기」。',
   coreSteps:[
    {word:'이거 뭐예요?',title:'指着物品问：这是什么？',body:'「이거」是“这个”，「뭐」是“什么”（ㅜ + ㅓ 合体成 ㅝ）。合起来「이거 뭐예요?」就是最实用的“这是什么？”。',gloss:'这是什么？'},
    {word:'여기',title:'加一笔的 ㅕ：这里',body:'ㅓ 多加一笔短横变成 ㅕ（yeo）。「여기」意思是“这里”，「어디」意思是“哪里”。',gloss:'这里'},
    {word:'야옹',title:'顺带认一笔 ㅑ：喵',body:'ㅏ 多加一笔短横变成 ㅑ（ya），小猫叫声「야옹」的第一格就是它。',gloss:'喵（拟声）'}
   ],
   layers:{
    deepDive:[{title:'怎么用耳朵秒分“问名称”和“猜物品”？',body:'问名称一定带着疑问词「뭐」（뭐예요?，你得报出物品名）；猜物品没有 뭐（如 우유예요?，你先答 네 或 아니요）。'}],
    traps:[{id:'s19-q',title:'不要只看问号，要听开头有没有 뭐',body:'句尾都是 예요? 升调，决定怎么回答的关键在前面有没有「뭐」。'}],
    reference:[{kind:'faq',title:'이거 和 이것 有什么区别？',body:'이것 是书面完整形，日常口语几乎都说 이거，更自然。'}],
    jaNote:'이거 뭐예요? 对应日语「これは何ですか？」。'
   },
   vocabNew:[
    {word:'이거',meaning:'这个',role:'productive'},
    {word:'뭐예요?',meaning:'是什么？',role:'productive'},
    {word:'여기',meaning:'这里',role:'productive'},
    {word:'어디',meaning:'哪里',role:'productive'}
   ],
   exercises:[
    {id:'s19-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'뭐예요?',meaning:'是什么？',audioSource:'tts',prompt:'音频门控辨意：听清问句，判断对方是在“问名称”还是“猜牛奶”？',options:[{label:'在问“这是什么？”（要报名称）',why:'正确！听到 뭐예요? 就是在问名称。'},{label:'在猜“这是牛奶吗？”（答是或不是）',why:'猜牛奶会说 우유예요?，不会出现 뭐。'}],correctIndex:0,trapId:'s19-q'},
    {id:'s19-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'独立拼出“这里”。',answer:'여기',hints:['第一格由元音起音，记得空开头也要占位。第二格和“肉”的第二格相同。','第一格的两根短横向左伸；只写一根，读音就变了。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ'},
    {id:'s19-r2',tier:'recall',strand:'language_focused',kind:'spell',prompt:'独立拼出“是什么”。',answer:'뭐예요',orthography:'뭐예요?',audioWord:'뭐예요?',hints:['这里问“是什么”，不用写“这个”。先写一格的“什么”，再把判断句尾接上。','开头先闭唇，元音由下方和右侧两部分合成。这格没有收音，用两格礼貌句尾。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ'}
   ]
  },
  {
   code:'S20',unit:4,stage:0,lessonId:'s20-deny-correct',edition:1,
   title:'礼貌纠正猜测与前 20 课情景收官',word:'아니요, 오이예요.',meaning:'不是，是黄瓜。',add:'',
   goal:'听懂同伴猜错，礼貌用「아니요, ~예요/이에요.」纠正，并完成前 20 课综合流利度检验。',
   coreSteps:[
    {word:'아니요, 오이예요.',title:'同伴猜错了，分两步礼貌纠正',body:'对方指着黄瓜猜「우유예요?」（是牛奶吗？）。先用「아니요」礼貌否定，再补上正确的「오이예요.」（是黄瓜）。',gloss:'不是，是黄瓜。'},
    {word:'아니요, 오이예요.',title:'记住两个小词的区别',body:'句首单独说“不/不是”写「아니요」；以后 1 级学句尾“不是某某”才写「아니에요」。今天先稳稳练熟单回合礼貌纠正！',gloss:'单回合纠正模板'}
   ],
   layers:{
    deepDive:[{title:'为什么把纠正拆成单回合？',body:'一次只让你听对方的一句猜测，再交出你自己的纠正句，贴近真实交际，不增加无关记忆负担。'}],
    traps:[{id:'s20-no',title:'分清 아니요（不）和 아니에요（不是某某）',body:'单独放在句首回应“不是”时，永远写三格的「아니요」。',counterExample:'아니에요, 오이예요.（不自然）→ 아니요, 오이예요.（地道）'}],
    reference:[{kind:'faq',title:'学完 S01–S20 我已经能做什么了？',body:'你已经能听懂并说出日常问候与致谢道歉，能拼读核心基础元辅音与四大收音，还能问名称、做判断并礼貌纠正猜测！'}],
    jaNote:'结构与日语「いいえ、きゅうりです。」高度平行。'
   },
   vocabNew:[],
   exercises:[
    {id:'s20-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'우유예요?',meaning:'是牛奶吗？',audioSource:'tts',prompt:'同伴指着桌上物品向你提问，先听音频判断他猜的是什么。',options:[{label:'他在猜“这是牛奶吗？”',why:'正确！우유예요? 是“这是牛奶吗？”。'},{label:'他在问“这是什么？”',why:'问“是什么”会说 뭐예요?。'},{label:'他在向你道谢',why:'道谢是 감사합니다.。'}],correctIndex:0},
    // TRUE CONTEXT TRANSFER: Companion guessed wrong about a DOOR (문), never shown in S20 text!
    {id:'s20-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'单回合情景迁移：同伴指着“门”却猜成了牛奶。请用“不是，是门”礼貌纠正。',answer:'아니요문이에요',orthography:'아니요, 문이에요.',allowHintBeforeFirst:false,padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ',trapId:'s20-no'},
    {id:'s20-fl1',tier:'spaced',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'안녕하세요.',meaning:'你好',audioSource:'tts',prompt:'前 20 课综合流利度快听：立刻识别这句话的含义。',options:[{label:'你好',why:'正确！안녕하세요. 是礼貌问候。'},{label:'谢谢',why:'谢谢是 감사합니다.。'},{label:'这里',why:'这里是 여기。'}],correctIndex:0},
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
