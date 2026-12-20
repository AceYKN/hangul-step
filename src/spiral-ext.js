// Spiral Foundation Main Track Extension (Units S06-S12, S21-S48)
// Extends HangulSpiralPilot cleanly while preserving every S01-S20 unit/lesson.
;(function(root){
 const EXT_UNITS=[
  {id:'u-s06',code:'单元 S06',title:'高频声母与开口自我介绍：帽子、茶、我是……',range:[20,24]},
  {id:'u-s07',code:'单元 S07',title:'补齐 40 字母与常用动作：咖啡、草莓、谁在看什么',range:[24,28]},
  {id:'u-s08',code:'单元 S08',title:'7 类收音与三大实用音变：连读、腭化、紧音与鼻音',range:[28,32]},
  {id:'u-s09',code:'单元 S09',title:'咖啡店与餐厅点单实战：请给我、礼貌改口与读菜单',range:[32,36]},
  {id:'u-s10',code:'单元 S10',title:'核心两套数词与询价买单：几杯、多少钱',range:[36,40]},
  {id:'u-s11',code:'单元 S11',title:'时间、营业牌与日常安排：几点几分、去咖啡店',range:[40,44]},
  {id:'u-s12',code:'单元 S12',title:'韩语键盘快桥与阶段 0 四维结业验收',range:[44,48]}
 ]

 const EXT_LESSONS=[
  // =========================================================================
  // UNIT S06 (S21 - S24)
  // =========================================================================
  {
   code:'S21',unit:5,stage:0,lessonId:'s21-onset-js',edition:1,
   title:'摩擦与塞擦声母：帽子、裤子、雨伞',word:'모자',meaning:'帽子',add:'ㅈㅅ',
   goal:'分清先挡再擦的 ㅈ 与直接擦气的 ㅅ，听辨并拼出「모자」「바지」「우산」。',
   coreSteps:[
    {word:'모자',title:'先挡再擦的 ㅈ：帽子与裤子',body:'「모자」是“帽子”，「바지」是“裤子”。听第二格：舌头前部先挡住气流，再稍放开，让气从变窄的缝里擦过去；有先挡、再擦两个动作。',gloss:'帽子'},
    {word:'우산',title:'直接留缝擦气的 ㅅ：雨伞',body:'「우산」是“雨伞”。第二格开头写 ㅅ。舌头和上方留一点缝，从一开始就让气擦过去；不要先把气堵住再放开。',gloss:'雨伞'},
    {word:'사',title:'对比听：자 vs 사、지 vs 시',body:'先听同用 ㅏ 的两格，找一下起头有没有短暂停住；再换同用 ㅣ 的两格，检查这一点有没有变。元音换了，声母字形并不会跟着换。',gloss:'声母对比',contrastPairs:[['자','先挡再擦 · ㅈ'],['사','直接擦气 · ㅅ'],['지','ㅈ + ㅣ'],['시','ㅅ + ㅣ']]}
   ],
   layers:{
    deepDive:[{title:'为什么换成 ㅣ 时擦气声会变？',body:'读 ㅣ 时舌面本来就会向上抬。发 시 时，舌头在起音阶段已开始准备这个位置，因此擦气声和 사 不全一样。依旧写 ㅅ 加 ㅣ，不另换一个声母。'}],
    traps:[{id:'s21-js',title:'别把 ㅈ 和 ㅅ 混淆',body:'辨字时看顶部：ㅈ 有一横、ㅅ 没有。横画只帮你记住哪个字母，发音仍按先挡再擦／直接擦气来区分。',counterExample:'要写帽子：모사（错）→ 모자（对）'}],
    reference:[{kind:'faq',title:'바지 里 ㅈ 听着像轻浊音正常吗？',body:'可能会听到声带也在振动。词中两个元音夹着 ㅈ、词首单独发 ㅈ，听感可以不同，拼写仍然一样。'}],
    jaNote:'日语读者可留意「し」也有舌面抬高的感觉；这里只比较动作，不用日语音节替代韩语发音。'
   },
   vocabNew:[
    {word:'모자',meaning:'帽子',role:'productive'},
    {word:'바지',meaning:'裤子',role:'productive'},
    {word:'우산',meaning:'雨伞',role:'productive'}
   ],
   exercises:[
    {id:'s21-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'사',meaning:'音节 sa',audioSource:'tts',prompt:'听完这一格，再选你听到的写法。',options:[{label:'자',why:'자 有先挡气再擦出的动作。'},{label:'사',why:'正确！사 直接留缝擦气。'}],correctIndex:1,trapId:'s21-js'},
    {id:'s21-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范「모자」，按两格跟拼一遍“帽子”。',answer:'모자',modelWord:'모자',padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ'},
    {id:'s21-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“雨伞”。',answer:'우산',hints:['第一格和“牛奶”的第一格相同，第二格才有收音。','第二格开头让气从窄缝擦过，找像人字的字母；收尾时舌尖轻抵上牙龈。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ',trapId:'s21-js'},
    {id:'s21-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'先说出“帽子”和“雨伞”，再想象同学指着雨伞问你是什么。',cue:'用“是雨伞”回应。示范只读“雨伞”这个词。',modelText:'우산',meaning:'雨伞'}
   ]
  },
  {
   code:'S22',unit:5,stage:0,lessonId:'s22-onset-chh',edition:1,
   title:'送气 ㅊ 与喉音 ㅎ：茶、大麦茶、红茶',word:'차',meaning:'茶',add:'ㅊㅎ',
   goal:'认识明显送气的 ㅊ 与喉部轻呼的 ㅎ，听辨对比并拼出「차」「홍차」。',
   coreSteps:[
    {word:'차',title:'ㅈ 上加一笔强送气：ㅊ（茶）',body:'在饮品情境里，「차」是‘茶’。顶部多一画，区分 ㅊ 和 ㅈ。嘴里的动作也要比较：先挡一下，放开时试着带出较明显的气，再接元音。',gloss:'茶'},
    {word:'홍차',title:'圆顶戴帽的喉音 ㅎ：红茶',body:'「홍차」是‘红茶’，「보리차」是‘大麦茶’。分开读 홍：ㅎ 是上方的喉部呼气，ㅗ 是元音，底部另有一个 ㅇ，用鼻音收尾。ㅎ 的圆圈不是收音。',gloss:'红茶'},
    {word:'차',title:'对比听：자 vs 차、오 vs 호',body:'先对照 자 与 차，听放开的一刻，再听后面元音的音高。再对照 오 与 호，听开始有没有呼气。每次只比较同一组。',gloss:'送气对比',contrastPairs:[['자','松音 · ㅈ'],['차','送气 · ㅊ'],['오','无声起 · ㅇ'],['호','喉部呼气 · ㅎ']]}
   ],
   layers:{
    deepDive:[{title:'怎么检验 ㅊ 送气够不够？',body:'把手掌放在嘴前，慢慢练同样带 ㅏ 的这两格。用气流帮助练习，不把手感当成答题标准；说话人不同，气流和音高的表现也会不同。'}],
    traps:[{id:'s22-ch',title:'不要把 ㅊ 漏掉顶部短笔写成 ㅈ',body:'茶是强送气的 차，不是 자。',counterExample:'要写红茶：홍자（错）→ 홍차（对）'}],
    reference:[{kind:'faq',title:'ㅎ 在词中间为什么听着很轻？',body:'有的说话人把词中的 ㅎ 读得较轻。先学本课这两个开头的对照，不用这一点去猜所有位置的 ㅎ。'}],
    jaNote:'日语读者可由「は」体会呼气，但韩语按本站的对照音练，不用日语代读。'
   },
   vocabNew:[
    {word:'차',meaning:'茶',role:'productive'},
    {word:'홍차',meaning:'红茶',role:'productive'},
    {word:'보리차',meaning:'大麦茶',role:'receptive'}
   ],
   exercises:[
    {id:'s22-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'차',meaning:'茶',audioSource:'tts',prompt:'听完整个音节，再选你听到的写法。',options:[{label:'자',why:'자 写 ㅈ；和顶上加一笔的 ㅊ 不同，本题可回听两者的起音。'},{label:'차',why:'正确！示范里的 차 用 ㅊ 起头。回到对照卡自由重听，不用单凭气流强弱来背答案。'}],correctIndex:1,trapId:'s22-ch'},
    {id:'s22-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“红茶”。',answer:'홍차',hints:['先写表示“红”的一格，再写“茶”。前一格带收音，后一格不带。','第一格开头从喉部呼气，最后用底下的圆圈收住鼻音。第二格开头练送气，字形比 ㅈ 多一笔。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ',trapId:'s22-ch'},
    {id:'s22-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'菜单上有茶和红茶。说出“红茶”这个词。',cue:'再听示范，留意开头的呼气和后一拍的送气。',modelText:'홍차',meaning:'红茶'}
   ]
  },
  {
   code:'S23',unit:5,stage:0,lessonId:'s23-self-intro-name',edition:1,
   title:'开口自我介绍：저는 ~이에요/예요',word:'저는 미나예요.',meaning:'我是美娜。',add:'',
   goal:'用谦称「저는」搭配判断句尾，听完能认出对方报的练习名，也能用站内给的名字写一句自我介绍。',
   coreSteps:[
    {word:'저는 미나예요.',title:'礼貌介绍自己：저는 + 名字',body:'第一次见面，先学把自己说得礼貌一点：저 是‘我’，는 紧贴在它后面，表示‘接下来介绍的是我’。空一格写名字；名字末格 나 没有收音，所以紧贴 예요。',gloss:'我是美娜。'},
    {word:'저는 왕민이에요.',title:'名字有收音时换 이에요',body:'如果名字最后一格有收音（如 왕민 的 민 有收音 ㄴ），句尾就用「이에요」：「저는 왕민이에요.」。',gloss:'我是王敏。'},
    {word:'저는 학생이에요.',title:'同样能介绍身份',body:'也可以先报身份。把 학생 当一个完整声音单元听，意思是‘学生’；这两格有现在还不要求自己拆写的字母。本课只认出这份身份，不考拼写。',gloss:'我是学生。'}
   ],
   layers:{
    deepDive:[{title:'为什么 저 后面要加 는？',body:'는 是话题标记，意思是“至于我嘛……”。自我介绍时先亮出“저는”，后面再报名字或身份，是本课用来练自我介绍的一种礼貌说法；自然对话里也可能省略已知的‘我’。'}],
    traps:[{id:'s23-jeo',title:'本课从初次见面的礼貌说法练起',body:'按本课这套开头，先写 저는，和后面的名字空一格。名字与句尾紧贴，先看末格有没有收音再选形式；不要只把两课的字框当成一个固定句子。',counterExample:'저는 왕민예요.（错）→ 저는 왕민이에요.（对）'}],
    reference:[{kind:'faq',title:'怎么把自己的中文名字变成韩语？',body:'第 121 课会讲初见怎样称呼别人，这不等于自动翻译姓名。当前先用页面给出的虚构姓名练开头和句尾；你的名字没有确定写法时不需要临时猜。'}],
    jaNote:'「저는 〜이에요/예요」功能近似日语「私は〜です」。'
   },
   vocabNew:[
    {word:'저는',meaning:'我（谦称话题）',role:'productive'},
    {word:'학생',meaning:'学生',role:'receptive'}
   ],
   exercises:[
    {id:'s23-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'저는 미나예요.',meaning:'我是美娜。',audioSource:'tts',prompt:'先听对方自我介绍，选出正确的信息。',options:[{label:'自我介绍的人叫美娜',why:'正确！저는 미나예요. 是“我是美娜”。'},{label:'自我介绍的人叫王敏',why:'王敏是 저는 왕민이에요.。'},{label:'说话人在道谢',why:'道谢是 감사합니다.。'}],correctIndex:0},
    {id:'s23-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“我是美娜”。',answer:'저는미나예요',orthography:'저는 미나예요.',audioWord:'저는 미나예요.',hints:['初次见面先用谦称“我”，再把话题标记贴在后面。名字另起一个词。','名字的最后一格是 나，底下没有收音。想想介绍牛奶时用的两格句尾。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ',trapId:'s23-jeo'},
    // Transfer: unexposed name '유나' (uses familiar letters only, never shown in lesson!)
    {id:'s23-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'规则迁移：假设你的名字是「유나」，写出“我是 유나”。',answer:'저는유나예요',orthography:'저는 유나예요.',allowHintBeforeFirst:false,padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ',trapId:'s23-jeo'},
    {id:'s23-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'初次见面，先用韩语说“我是美娜”，再用自己的名字说一次。',cue:'示范用美娜的名字。换成自己的名字时，先看最后一格有没有收音。',modelText:'저는 미나예요.',meaning:'我是美娜。'}
   ]
  },
  {
   code:'S24',unit:5,stage:0,lessonId:'s24-self-intro-scene',edition:1,chunkOnly:true,
   title:'初次见面完整交流：很高兴认识你',word:'만나서 반갑습니다.',meaning:'很高兴认识你。',add:'',
   goal:'听懂并开口说「만나서 반갑습니다.」，跟着已有示范串起问候、报姓名和这句礼貌回应；本课不考拆写新的句子。',
   coreSteps:[
    {word:'만나서 반갑습니다.',title:'初次见面可以用这一句收尾',body:'初次见面时，报完名字可以说「만나서 반갑습니다.」，意思是‘见到您很高兴’。先听整句，照整体节奏说，不要求按字拆出写法。',gloss:'很高兴认识你。'},
    {word:'안녕하세요.',title:'三句串起完整初次见面',body:'把第 11、23 课练过的两句和今天的整句排在一起。按顺序听，问候之后可以停一下，报名字之后再停一下，照自己的速度说。',gloss:'三步自我介绍',contrastPairs:[['안녕하세요.','先打招呼'],['저는 미나예요.','再报名字'],['만나서 반갑습니다.','说认识你很高兴']]}
   ],
   layers:{
    deepDive:[{title:'为什么 반갑습니다 听着像 [반갑씀니다]？',body:'整句听起来和逐字念不一样；[반갑씀니다] 只记录说出来的声音，没有改写原句。今天先按示范听说。收音怎样带动后面的变化，之后会单独拆讲。'}],
    traps:[{id:'s24-scene',title:'抓住顺序，不要为了连贯而抢着说',body:'先让对方知道你在打招呼，再报姓名，最后礼貌收尾。一句说完自然停顿，也可以留给对方回应的空隙。'}],
    reference:[{kind:'faq',title:'日常对同龄新同学也能说 반갑습니다 吗？',body:'可以。这句话比较有礼貌，在第一次见面的场景用得上。还有别的礼貌说法，这里只学本课能够整句模仿的版本。'}],
    jaNote:'相当于日语初次见面的「はじめまして、どうぞよろしくお願いします」。'
   },
   vocabNew:[{word:'만나서 반갑습니다.',meaning:'很高兴认识你。',role:'productive'}],
   exercises:[
    {id:'s24-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'만나서 반갑습니다.',meaning:'很高兴认识你。',audioSource:'tts',prompt:'先听音频，判断说话人正在表达什么意思。',options:[{label:'很高兴认识你',why:'正确！만나서 반갑습니다. 是初次见面客套语。'},{label:'对不起',why:'对不起是 죄송합니다.。'},{label:'我是学生',why:'我是学生是 저는 학생이에요.。'}],correctIndex:0},
    {id:'s24-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'저는 학생이에요.',meaning:'我是学生。',audioSource:'tts',prompt:'先听完整句，再选出对方给出的信息。',options:[{label:'对方是学生',why:'正确！저는 학생이에요. = 我是学生。'},{label:'对方在问这是什么',why:'问名称是 이거 뭐예요?。'},{label:'对方在买红茶',why:'红茶是 홍차。'}],correctIndex:0},
    {id:'s24-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'遇见新同学，先打招呼，再报名字，最后说“很高兴认识你”。',cue:'听示范时只核对最后一句。',modelText:'만나서 반갑습니다.',meaning:'很高兴认识你。'}
   ]
  },

  // =========================================================================
  // UNIT S07 (S25 - S28)
  // =========================================================================
  {
   code:'S25',unit:6,stage:0,lessonId:'s25-aspirated-kpt',edition:1,
   title:'送气声母与菜单饮品：咖啡、可可、吐司',word:'커피',meaning:'咖啡',add:'ㅋㅍㅌ',
   goal:'分辨 ㅋ、ㅍ、ㅌ 起音时哪里先合住，再打开送气；对照听音，拼写咖啡和吐司。',
   coreSteps:[
    {word:'커피',title:'咖啡店双送气：ㅋ 与 ㅍ',body:'咖啡有两格：커 把 ㅋ 和 ㅓ 拼在一起，피 把 ㅍ 和 ㅣ 拼在一起。发 ㅋ 时舌面后部先碰上腭后方，发 ㅍ 时先合上双唇；松开后，气跟着出来。',gloss:'咖啡'},
    {word:'토스트',title:'舌尖送气 ㅌ：吐司',body:'把吐司拆成 토、스、트。第一格和第三格都是用 ㅌ 起音：舌尖先抵住上齿背附近，再放开送气。中间一格从 ㅅ 的摩擦起音。三格字底都空着，末格的 ㅌ 不是收音。',gloss:'吐司'},
    {word:'코코아',title:'对比听：松音 vs 送气音',body:'先听 고／코，再听 바／파。每对只换开头：第一对用舌面后部，第二对用双唇。留意放开到元音开始的那一下；同一对也可能听到元音开头的高低不同。不要只凭音量或音高猜。',gloss:'可可',contrastPairs:[['고','松音 · ㄱ'],['코','送气 · ㅋ'],['바','松音 · ㅂ'],['파','送气 · ㅍ']]}
   ],
   layers:{
    deepDive:[{title:'哪些形状可以成对记？',body:'把 ㄱ／ㅋ、ㄷ／ㅌ、ㅂ／ㅍ、ㅈ／ㅊ 成对记。每对在口中起音的位置相近，但放开时的送气不同。ㅋ、ㅌ 可用多一横来记；ㅂ 和 ㅍ 则要看清横竖的位置，不用数笔画。'}],
    traps:[{id:'s25-asp',title:'别把 커피 写成 거비',body:'咖啡两格都是强送气音：ㅋ + ㅓ、ㅍ + ㅣ。',counterExample:'거비（错）→ 커피（对）'}],
    reference:[{kind:'faq',title:'菜单上的外来词能靠原文猜拼法吗？',body:'不能逐个字母照搬。先把常见词当成一整个词认，再用本课的方法按格拆开。看菜单和拼词时都以韩语词形为准。'}],
    jaNote:'外来词可类比日语片假名「コーヒー」「トースト」；这个对照只帮你认词，送气请听韩语示范。'
   },
   vocabNew:[
    {word:'커피',meaning:'咖啡',role:'productive'},
    {word:'토스트',meaning:'吐司',role:'productive'},
    {word:'코코아',meaning:'可可',role:'receptive'}
   ],
   exercises:[
    {id:'s25-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'코',meaning:'练习音节',audioSource:'tts',prompt:'先播练习音，再在两个字形里选。留意开头放开时的气流；这是练习音节，不需要猜词义。',options:[{label:'고',why:'고 从松音 ㄱ 开始；这次示范用的是送气音。'},{label:'코',why:'코 从送气音 ㅋ 开始。再和 고 对听，注意释放后的气流。'}],correctIndex:1,trapId:'s25-asp'},
    {id:'s25-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'看着示范「커피」，跟拼一遍“咖啡”。',answer:'커피',modelWord:'커피',padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ'},
    {id:'s25-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'读菜单记忆：听音独立拼出“咖啡”。',answer:'커피',hints:['两格开头都送气。先听哪一格用舌根起音，哪一格用双唇起音。','第一格元音的短横朝左，第二格元音只有一竖。第二格开头找两横夹两竖的字母。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ',trapId:'s25-asp'},
    {id:'s25-r2',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“吐司”。',answer:'토스트',hints:['分三格写。第一和第三格开头相同，第二和第三格元音相同。','两头用舌尖送气，中间用人字形起音。第一格元音有一根短竖朝上，后两格只留平横。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ',trapId:'s25-asp'}
   ]
  },
  {
   code:'S26',unit:6,stage:0,lessonId:'s26-tense-onsets',edition:1,
   title:'分清松音、送气与紧音：兔子、草莓、面包、米',word:'토끼',meaning:'兔子',add:'ㄲㄸㅃㅆㅉ',
   goal:'认出 5 个双写紧音，知道它们各占一个起音位；在同一元音前对照松音、送气音、紧音。',
   coreSteps:[
    {word:'토끼',title:'同一位置，换成紧音 ㄲ、ㄸ',body:'兔子的第二格 끼 用舌面后部起音，草莓的第一格 딸 用舌尖起音。先按各自的位置合住再放开。紧音通常很快接上元音，不必憋气，也别把嗓子越绷越紧。',gloss:'兔子'},
    {word:'빵',title:'合唇、摩擦与先堵后擦：ㅃ、ㅆ、ㅉ',body:'面包 빵 的 ㅃ 从闭唇开始；大米 쌀 的 ㅆ 从窄缝里的摩擦声开始；只听一个音节 찌，感受 ㅉ 先挡住气流再放出摩擦声。双写的字母只占一格里的一个起音位。',gloss:'面包'},
    {word:'기',title:'三阶最小对立：기 vs 키 vs 끼',body:'点下方逐个对比：三个音节的元音都是 ㅣ，只换开头。听 키 放开后的气流，再听 끼 怎样迅速接上元音，最后回听 기。别把这三种音当成从小声到大声。',gloss:'三阶对比',contrastPairs:[['기','松音 · 轻柔'],['키','送气 · 吹气'],['끼','紧音 · 紧脆']]}
   ],
   layers:{
    deepDive:[{title:'要用力把紧音喊出来吗？',body:'不用。把音量保持舒服，先分清发音位置，再跟示范练开头怎么接上元音。松音和送气音有时也靠元音开头的高低帮助区别；不能把紧音当成普通话声调。'}],
    traps:[{id:'s26-tense',title:'双写紧音是一个整体，不拆两格',body:'写「빵」时开头直接选 ㅃ，不是按两次 ㅂ。',counterExample:'방（房间）vs 빵（面包）'}],
    reference:[{kind:'faq',title:'看起来是两个字母，要按两次吗？',body:'不用。拼读台上直接点双写的那一键。例如写面包时，第一下点 ㅃ，第二下选元音，最后再放字底的 ㅇ；开头不是两个分开的起音。'}],
    jaNote:'不要把韩语紧音等同于日语促音「っ」——韩语紧音可以稳稳站在词首！'
   },
   vocabNew:[
    {word:'토끼',meaning:'兔子',role:'productive'},
    {word:'딸기',meaning:'草莓',role:'productive'},
    {word:'빵',meaning:'面包',role:'productive'},
    {word:'쌀',meaning:'大米',role:'receptive'}
   ],
   exercises:[
    {id:'s26-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'끼',meaning:'一餐（紧音）',audioSource:'tts',prompt:'盲听三阶：听完再选与示范音相同的字形。三个选项元音相同，开头不同。',options:[{label:'기',why:'기 的开头是松音 ㄱ；再对照元音接上之前的起音。'},{label:'키',why:'키 有明显送气气流。'},{label:'끼',why:'끼 的开头是紧音 ㄲ；示范里元音紧接着起音出来。'}],correctIndex:2,trapId:'s26-tense'},
    {id:'s26-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“面包”（一格）。',answer:'빵',hints:['一格。开头双唇闭紧后短促地放开，不是用力往外吹气。','开头要双写，底下用圆圈收住鼻音。别把底下的圆圈当作开头。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ',trapId:'s26-tense'},
    {id:'s26-r2',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“兔子”。',answer:'토끼',hints:['前一格送气，后一格发得紧。读快一点也别把两个开头都双写。','第一格和“吐司”的第一格一样。第二格选双写的舌根音，元音只用一竖。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕ',trapId:'s26-tense'},
    {id:'s26-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'面包店的柜台上有面包和草莓。依次说出这两样东西的名字。',cue:'示范只读“面包”。留意开头紧住又短促放开的感觉。',modelText:'빵',meaning:'面包'}
   ]
  },
  {
   code:'S27',unit:6,stage:0,lessonId:'s27-compound-vowels',edition:1,
   title:'补齐七个元音字形：梨、猕猴桃、猪、椅子',word:'배',meaning:'梨 / 肚子 / 船',add:'ㅐㅟㅞㅚㅒㅙㅢ',
   goal:'认齐最后七个元音字形。能看着字形拆开四个例词，不把发音相近的元音当作同一个拼法。',
   coreSteps:[
    {word:'배',title:'先会拆格：梨的 ㅐ、猕猴桃的 ㅟ',body:'梨 배 左边是 ㅂ，右边是 ㅐ。猕猴桃 키위 的第二格从元音起音，先放不发声的 ㅇ，再把 ㅟ 的 ㅜ 放下方、ㅣ 放右边。两个字都不是分开念字母的名字。',gloss:'梨'},
    {word:'돼지',title:'下方与右边一起用：ㅙ、ㅢ',body:'猪 돼지 的第一格，ㄷ 起音，ㅙ 是下边 ㅗ 加右边 ㅐ。椅子 의자 的第一格从元音起音：放占位 ㅇ，下面 ㅡ、右边 ㅣ；听示范，把两个口形连在同一格里。',gloss:'猪'},
    {word:'의자',title:'听一遍四个标签，再找各自的元音',body:'跟着按钮听梨、猕猴桃、猪和椅子。每听一个，先找它在示例里的关键元音，再对回整词。音近时不靠耳朵硬猜。认形补齐三个：ㅒ 在右边有两道短横；ㅞ 是下边 ㅜ 加右边 ㅔ；ㅚ 是下边 ㅗ 加右边 ㅣ。连同前两步共七个，本课只要求拼示范过的词。',gloss:'椅子',contrastPairs:[['배','梨 · ㅐ'],['키위','猕猴桃 · ㅟ'],['돼지','猪 · ㅙ'],['의자','椅子 · ㅢ']]}
   ],
   layers:{
    deepDive:[{title:'为什么 ㅐ/ㅔ、ㅚ/ㅙ/ㅞ 听起来几乎一样？',body:'不少现代首尔话使用者会把 ㅐ、ㅔ 读得很接近；标准允许 ㅚ、ㅟ 读成单元音（口形不滑动）或带滑动的音；ㅚ 的滑音读法可能和 ㅙ、ㅞ 接近。听起来近不等于拼法相同。本课按四个有词义的例子记字形，不考单靠听音选拼写。'}],
    traps:[{id:'s27-ae',title:'别把「돼지」和「배」拼混',body:'梨写作 배（ㅂ + ㅐ），猪第一格写作 돼（ㄷ + ㅙ）。',counterExample:'베（错）→ 배（梨，对）'}],
    reference:[{kind:'faq',title:'의 什么时候读作 [이] 或 [에]？',body:'同一字格内，ㅢ 前有辅音时读 [이]；字格 의 不在词首时也允许读 [이]，表示所属的助词 의 也允许读 [에]。本课先学词首的 의자；其余位置按需查 R15，不是本课必答。'}],
    jaNote:'키위 可以用「キウイ」辅助认词，写法仍按韩文字格；关掉对照也不影响练习。'
   },
   vocabNew:[
    {word:'배',meaning:'梨',role:'productive'},
    {word:'키위',meaning:'猕猴桃',role:'productive'},
    {word:'돼지',meaning:'猪',role:'productive'},
    {word:'의자',meaning:'椅子',role:'productive'},
    {word:'얘기',meaning:'故事 / 聊天',role:'receptive'}
   ],
   exercises:[
    {id:'s27-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'의자',meaning:'椅子',audioSource:'licensed-demo',prompt:'先听音频，再选出听到的物品。',options:[{label:'猪',why:'猪是 돼지。'},{label:'椅子',why:'正确！의자 是椅子。'},{label:'猕猴桃',why:'猕猴桃是 키위。'}],correctIndex:1},
    {id:'s27-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“椅子”。',answer:'의자',hints:['第一格是合体元音起音，开头先留一个占位圆圈，下面和右侧都要写。','第一格下面是平横，右侧是一竖。第二格开头和“帽子”的第二格一样。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s27-ae'},
    {id:'s27-r2',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“猕猴桃”。',answer:'키위',hints:['第一格用舌根送气；第二格从元音直接起音，别漏掉占位圆圈。','两格的右边各有一竖。只有第二格的元音还占下方，长横下伸一根短竖。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ'}
   ]
  },
  {
   code:'S28',unit:6,stage:0,lessonId:'s28-first-verbs',edition:1,
   title:'谁在看什么：常用动词与主宾语序',word:'나무가 커요.',meaning:'树很大。',add:'',
   goal:'用「커요」（大）和「봐요」（看）初识韩语“主语 + 宾语 + 动词”语序与 이/가、을/를；先确定名词在说谁或指向什么，再按收音选标记。',
   coreSteps:[
    {word:'나무가 커요.',title:'先说谁很大：主语标记 이 / 가',body:'树很大：先认 나무 是“树”，커요 是礼貌地说“大”。句子在说树的特点，所以树是主语。나무 最后一格字底空着，贴 가；如果换成最后一格有字底的 빵，就贴 이，写成 빵이 커요.',gloss:'树很大。'},
    {word:'토끼가 봐요.',title:'用 봐요 说动作：兔子在看',body:'「토끼가 봐요.」（兔子在看）。这句里先说谁在看，再把动作 봐요 放最后。没说看什么也可以；要把看的东西说出来，先说那个名词，给它贴上 을 或 를，再说动作。',gloss:'兔子在看。'},
    {word:'나무를 봐요.',title:'贴上宾语标记：无收音 를 / 有收音 을',body:'先找看的对象，再看它最后一格的字底。树 나무 的字底空着，贴 를；面包 빵 字底有 ㅇ，贴 을。和表示“谁很大”的主语标记不是一回事。',gloss:'看树。'}
   ],
   layers:{
    deepDive:[{title:'如果三部分都说，要怎样排？',body:'中文说“兔子看树”，韩语说“兔子 + 树 + 看”（토끼가 나무를 봐요.）。这是一种基本语序。标谁在看用主语标记，标看什么用宾语标记；说树很大时，树也是主语，但它没做动作。两种标记都贴着名词写，跟下一个词隔开。'}],
    traps:[{id:'s28-obj',title:'别把主语标记 이/가 和宾语标记 을/를 贴反',body:'有收音用 이 / 을（빵이 / 빵을），无收音用 가 / 를（나무가 / 나무를）。',counterExample:'나무을 봐요.（错）→ 나무를 봐요.（对）'}],
    reference:[{kind:'faq',title:'커요 和 봐요 的原形是什么？',body:'分别是 크다（大，ㅡ 脱落）和 보다（看，元音缩约），这两种变法在第 1 级继续展开；本课先把两种礼貌说法当成整块使用。'}],
    jaNote:'这个例子的语序可和日语「うさぎが木を見ます」对照，이/가 近似「が」，을/를 近似「を」。'
   },
   vocabNew:[
    {word:'커요',meaning:'大（礼貌）',role:'productive'},
    {word:'봐요',meaning:'看（礼貌）',role:'productive'}
   ],
   exercises:[
    {id:'s28-c1',tier:'recall',strand:'language_focused',kind:'choice',prompt:'想表达“看面包”（빵 有收音），应该选哪一句？',options:[{label:'빵을 봐요.',why:'正确！빵 底部有收音 ㅇ，宾语助词用 을。'},{label:'빵를 봐요.',why:'를 只跟在没有收音的名词后面。'}],correctIndex:0,trapId:'s28-obj'},
    // The legacy #71 review already uses this exact answer; keep the task as recall.
    {id:'s28-t1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'闭卷练习：用今天学的宾语标记和“看”，写出“看帽子”。',answer:'모자를봐요',orthography:'모자를 봐요.',allowHintBeforeFirst:false,hints:['先写被看的东西，再用助词标出它是“看”的对象。动词放在后面。','“帽子”末格没有收音。选接在无收音名词后的宾语标记；标记不和名词分开。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s28-obj'},
    {id:'s28-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'토끼가 봐요.',meaning:'兔子在看。',audioSource:'tts',prompt:'听示范过的短句，再选对应画面。这是回想学过的句子，不用抢时间。',options:[{label:'树很大',why:'听到表示“大”的词，才选树很大。'},{label:'兔子在看',why:'这次听到兔子和表示“看”的词。'},{label:'这是牛奶',why:'这段没有在介绍物品是什么。'}],correctIndex:1},
    {id:'s28-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'看到一棵很大的树，用一句礼貌的话说“树很大”。',cue:'用本课的说法把特点放在句末。',modelText:'나무가 커요.',meaning:'树很大。'}
   ]
  },

  // =========================================================================
  // UNIT S08 (S29 - S32) — 7 Codas & 3 Essential Sound Changes
  // =========================================================================
  {
   code:'S29',unit:7,stage:0,lessonId:'s29-seven-codas',edition:1,
   title:'声音只有 7 类，格底怎么写？',word:'밥',meaning:'米饭',add:'',
   goal:'分清字底写的字母和停顿时听到的声音。练三种闭住就停的收尾，再按词义记住汤、米饭和衣服的写法。',
   coreSteps:[
    {word:'밥',title:'先听三种闭住就停的声音',body:'先说米饭 밥，最后合上双唇就停，不再补一个元音。汤 국 用舌面后部挡住；衣服 옷 用舌尖挡住。方括号 [ㅂ]、[ㄱ]、[ㄷ] 只记听到的收尾，不是让你改字底。',gloss:'米饭'},
    {word:'옷',title:'写法多种，停顿音只有 7 个！',body:'单独念完就停时，字底 ㄷ、ㅅ、ㅆ、ㅈ、ㅊ、ㅌ 收在同一类 [ㄷ]。例如衣服 옷 和菜地 밭 拼法不同，却都用舌尖闭住。字底 ㄱ、ㄲ、ㅋ 收成 [ㄱ]，ㅂ、ㅍ 收成 [ㅂ]。',gloss:'衣服'},
    {word:'국',title:'停顿对比：不送气、不补元音',body:'下方按钮播的是三种挡住就停的声音：[ㄱ] 用舌面后部、[ㅂ] 合双唇、[ㄷ] 用舌尖。还有 [ㄴ]、[ㅁ]、[ㅇ] 三种鼻音，都让气从鼻腔出去；[ㄹ] 则用舌尖贴住上牙龈，让气从舌头两侧出去。加起来共七种，下一格接上来时另外判断。',gloss:'汤',contrastPairs:[['국','舌面后部挡住 · [ㄱ]'],['밥','闭唇停 · [ㅂ]'],['옷','舌尖停 · [ㄷ]']]}
   ],
   layers:{
    deepDive:[{title:'为什么韩语收音听起来很短促？',body:'这里的“塞音”指气流被挡住。练习单独收尾时，挡住之后就结束这个音节，不把放开的声响或另一个元音念出来。'}],
    traps:[{id:'s29-coda',title:'听到 [ㄷ] 收尾，能直接写成 ㄷ 吗？',body:'不能。例如 빗（梳子）、빚（债）和 빛（光）单读都收成 [빋]。先根据上下文认出是哪个词，再用记过的写法。接上助词有时听得出分别，下一课才讲，不是本课的必答条件。',counterExample:'把衣服写成 옫（错）→ 옷（对）'}],
    reference:[{kind:'nikl',title:'标准发音法第 8–9 条',body:'收音位置只能发出 ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ 七种代表音；双收音看 R06–R09；ㅎ 有单独的连读规则，本课不拿它套这一行。'}],
    jaNote:'不要把韩语塞音收尾发成日语「ク/プ/ト」带出末尾元音！'
   },
   vocabNew:[
    {word:'국',meaning:'汤',role:'productive'},
    {word:'밥',meaning:'米饭',role:'productive'},
    {word:'옷',meaning:'衣服',role:'productive'},
    {word:'밭',meaning:'菜地',role:'receptive'},
    {word:'앞',meaning:'前面',role:'receptive'}
   ],
   exercises:[
    {id:'s29-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'밥',meaning:'米饭',audioSource:'tts',prompt:'先听这个学过的词，再选词义。可以同时利用整格声音和收尾位置，不必只凭字底猜。',options:[{label:'汤',why:'汤是用舌面后部挡住收尾的 국。'},{label:'米饭',why:'正确！밥 是闭唇收尾的米饭。'},{label:'衣服',why:'衣服是舌尖收尾的 옷。'}],correctIndex:1,trapId:'s29-coda'},
    {id:'s29-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“汤”。',answer:'국',hints:['一格。开头和收尾都用舌面后部挡气，写同一个字母。开头挡一下就放开；收尾挡住后结束这一格。','元音的短竖向下。收尾时舌面后部挡住气流就停，不另加元音。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s29-coda'},
    {id:'s29-r2',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'写出“衣服”（一格）。',answer:'옷',hints:['一格。先写占位的圆圈和元音，再回想“衣服”这个词原来收哪个字母。','最后听见舌尖挡住就停，但不能只凭这个声音选字。这件“衣服”底下写人字形。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s29-coda'}
   ]
  },
  {
   code:'S30',unit:7,stage:0,lessonId:'s30-liaison-palatal',edition:1,
   title:'接上助词声音怎么变？连读与腭化',word:'같이',meaning:'一起',add:'',
   goal:'听懂一般连读（옷이 / 밭을）与高频腭化（밭이 / 같이[가치]），养成“声音连过去，写法留原词”的直觉。',
   coreSteps:[
    {word:'밭을',title:'一般连读：原形收音顺势移过去',body:'밭 单独念时以 [ㄷ] 那类声音收住。接上宾语标记 을 时，念下一格的起音用字底原有的 ㅌ，所以听成 [바틀]。回想 S28 的标记：옷 接主语标记 이，听成 [오시]，字底仍写 ㅅ。',gloss:'菜地（宾语）'},
    {word:'같이',title:'腭化：为什么 밭이 的第二格听成 [치]？',body:'再把菜地 밭 接主语标记 이，对比刚才的 밭을：字底仍写 ㅌ，念到下一格时开头却是先挡气、再擦着放开的 [ㅊ]，所以读 [바치]。这叫腭化：舌面向口腔上方抬，收音接过去时变了音。本步播放的是表示“一起”的 같이；这个词里面也有同样的连接，读 [가치]。',gloss:'一起'},
    {word:'같이',title:'读法变了，例词仍按原来的字写',body:'上面的方括号只记录读法。听到 [바틀] 且意思是“菜地”加宾语标记，先写词 밭，再贴 을。表达“一起”则记住整个词 같이，不照 [가치] 抄写。',gloss:'正字守原词',contrastPairs:[['밭','单读 [받]'],['밭을','连读 [바틀]'],['같이','腭化 [가치]']]}
   ],
   layers:{
    deepDive:[{title:'看到 ㄷ、ㅌ 后有 이，就一定腭化吗？',body:'本课只练字底 ㄷ、ㅌ 后接以 이 起头的黏着成分，也就是贴着前词写、这里不另起一个词的部分，如助词 이。读 이 时舌面抬向上腭，前一格的收音换成后一格的起音 [ㅈ] 或 [ㅊ]。先认清接上的成分，不把这条用到所有相邻的字；隔开两个词时请看 R01。'}],
    traps:[{id:'s30-pal',title:'绝不要把「같이」写成 가치',body:'가치 是另一个本身就正确的词，意思是“价值”。如果想说“一起”，本课词写作 같이。',counterExample:'가치 먹어요（错）→ 같이 먹어요（对）'}],
    reference:[{kind:'nikl',title:'按需深入：专题 R01（隔音）与 R02（腭化反例）',body:'菜地和“下面”分别成词时，跟 밭이 接助词不是一种情况，按需看 R01。잔디（草坪）原本就把 ㄷ 写在第二格开头，不是本课的“字底 ㄷ 接 이”；对照看 R02。'}],
    jaNote:'日语对照只帮助认词义：같이 在表示一起做事时可对照「一緒に」，读音仍以韩语示范为准。'
   },
   vocabNew:[{word:'같이',meaning:'一起',role:'productive'}],
   exercises:[
    {id:'s30-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'같이',meaning:'一起',audioSource:'tts',prompt:'播放示范，再回想学过的“一起”怎样写。这题给了词义，只核对熟词写法，不是陌生词盲听。',options:[{label:'같이',why:'正确！这里的字底 ㅌ 遇到连在词里的 이，读 [가치]，拼法保留 같이。'},{label:'가치',why:'这个写法念起来相同，但表示“价值”，不是“一起”。回看第 2 步，想想听到的送气起音来自前一格底下哪个字母。'}],correctIndex:0,trapId:'s30-pal'},
    {id:'s30-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'写出“一起”（两格）。',answer:'같이',hints:['两格。听起来第二格开头像送气音，拼写时却要把这个音的来源放回前一格。','第一格底下用舌尖送气的字母。第二格是占位圆圈加一竖，不把听到的音直接搬过来。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s30-pal'},
    {id:'s30-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'先说“一起”，再把“菜地”接上学过的宾语助词念出来。',cue:'示范只读“一起”。比较第二拍起音和拼写的差别。',modelText:'같이',meaning:'一起'}
   ]
  },
  {
   code:'S31',unit:7,stage:0,lessonId:'s31-tensify-nasal',edition:1,
   title:'为什么 국밥 读紧、감사합니다 读鼻音？',word:'국밥',meaning:'汤饭',add:'',
   goal:'用汤饭、汤汁和已经会说的感谢语，找出两条改变声音的规律：哪里变成紧音，哪里变成鼻音。',
   coreSteps:[
    {word:'국밥',title:'紧音化：汤饭是后面一格变了',body:'把“汤”국 和“饭”밥 接起来，就是汤饭 국밥。前格以 [ㄱ] 收住，后格原写 ㅂ，读时变成紧音 [ㅃ]，所以听成 [국빱]。只把后一格的开头读紧，不把 ㅃ 写进去。',gloss:'汤饭'},
    {word:'국물',title:'鼻音化：汤汁是前面一格变了',body:'汤汁 국물 由“汤”和“水”组成。后格的 ㅁ 本来就是闭唇的鼻音。读前格时，舌面后部还在原来的位置，不过改让气从鼻腔出去，前格的 ㄱ 听起来成了 [ㅇ]，整词读 [궁물]。这次变的是前一格的收尾，后格仍从 ㅁ 起音。',gloss:'汤汁'},
    {word:'감사합니다.',title:'终于破案：S12 的 감사합니다！',body:'回听 S12 的感谢语。합 写闭唇收音 ㅂ，后面 니 从鼻音 ㄴ 起头。读时保持双唇合拢，让气从鼻子走，合的位置没变，声音成 [ㅁ]。标准读音是 [감사함니다]。',gloss:'谢谢 [감사함니다]',contrastPairs:[['국밥','紧音化 [국빱]'],['국물','鼻音化 [궁물]'],['감사합니다.','鼻音化 [감사함니다]']]}
   ],
   layers:{
    deepDive:[{title:'两条变化怎么不弄反？',body:'先看后格开头：前格收在 [ㄱ]、[ㄷ] 或 [ㅂ]，后面接 ㄴ、ㅁ 时，改变前格的收尾，分别成 [ㅇ]、[ㄴ]、[ㅁ]。后格如果是 ㄱ、ㄷ、ㅂ、ㅅ、ㅈ，则本课例型里先找后格变紧的声音。'}],
    traps:[{id:'s31-nasal',title:'永远按原词写，绝不照鼻音/紧音改字',body:'说的是汤汁，就按“汤＋水”的词写 국물；说的是汤饭，就按“汤＋饭”的词写 국밥。读音提示不是写法。',counterExample:'궁물（错）→ 국물（对）'}],
    reference:[{kind:'nikl',title:'按需深入：专题 R10（紧音化 5 条件）与 R11（双重鼻音化）',body:'同一个起音在别的词里也可能变紧，但条件不一定相同。下课先看一个需要认词义的例子，细分条件时查 R10 或 R11。'}],
    jaNote:'口语省力同化现象，类似日语里拨音「ん」随后面声母改变发音部位。'
   },
   vocabNew:[
    {word:'국밥',meaning:'汤饭',role:'productive'},
    {word:'국물',meaning:'汤汁',role:'productive'}
   ],
   exercises:[
    {id:'s31-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_form',audioGate:true,audioText:'국물',meaning:'汤汁',audioSource:'tts',prompt:'播放示范，再回想学过的“汤汁”怎样写。这题给了词义，只核对熟词写法，不是陌生词盲听。',options:[{label:'국물',why:'正确！국（汤）+ 물（水），ㄱ 遇 ㅁ 鼻音化读 [궁물]。'},{label:'궁물',why:'你写的是听到的鼻音。回看第 2 步：后格仍是“水”，前格要按“汤”原来的写法。'}],correctIndex:0,trapId:'s31-nasal'},
    {id:'s31-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'写出“汤饭”（两格）。',answer:'국밥',hints:['先想“汤”和“饭”各自怎么写。第二格开头听着紧，是前一格的收音造成的。','前一格收 ㄱ。后一格还按“饭”的原字写，开头不按紧音双写。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s31-nasal'},
    {id:'s31-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'分开读“汤饭”和“汤汁”。对每个词，留意第一格收在哪里、第二格怎样开始。',cue:'示范只读“汤汁”。听第一格收尾是不是鼻音；再回第 1 步，听“汤饭”变的是哪一格。',modelText:'국물',meaning:'汤汁'}
   ]
  },
  {
   code:'S32',unit:7,stage:0,lessonId:'s32-phonology-fluency',edition:1,isFluencyOnly:true,
   title:'回听熟词里的音变，认识同形词',word:'신다',meaning:'穿（鞋）',add:'',
   goal:'用前几课学过的词回想收音和音变。不新增必写词，不用答题速度证明已经听懂自然对话。',
   coreSteps:[
    {word:'신다',title:'不新增必答词，先回想再听',body:'先想刚学过的三步：找字底，再找下一格开头，最后比较是前格变了还是后格变了。想不起来就回 S29–S31 的示范，再听本课的熟词。',gloss:'穿（鞋）'},
    {word:'신다',title:'一个写法有两种读法，靠什么分辨？',body:'看一个不必背写的例子：신고 如果是“穿（鞋）”后接“然后……”的形式，读 [신꼬]；如果是指“向有关部门报告”的名词，读 [신고]。写法一样：在说穿鞋，留意第二格起音会变紧；在说办申报，第二格不变紧。这个例子只要看懂，不考默写；想再对照，站内 R10 有讲解。',gloss:'语境与词典边界'}
   ],
   layers:{
    deepDive:[{title:'为什么阶段 0 不强求“见任何生词零误差读出”？',body:'一个写法可以对应不同的词。第一次看见时，用场景排除不合意思的解释，再在站内看对应例子；本课不要求推断所有没学过的词。'}],
    traps:[{id:'s32-bound',title:'遇到没见过的双收音或例外，随时点专题库 R01–R18',body:'同一格底下并排写两个辅音，叫双收音。十一种写法不要求现在一次记完；遇到具体词再用站内专题拆开看。'}],
    reference:[{kind:'faq',title:'下一步进入单元 S09 学什么？',body:'从 S33 开始进入超实用的咖啡店点单、两套数词询价与时间日程！'}],
    jaNote:'如同日语多音汉字须靠语境定音，韩语少数同形词亦以词典与语境为准。'
   },
   vocabNew:[],
   exercises:[
    {id:'s32-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'국밥',meaning:'汤饭',audioSource:'tts',prompt:'先听一个学过的词，再回想它的意思。听不清可以重播，不计速度。',options:[{label:'汤饭',why:'正确！국밥 读 [국빱]，意思是汤饭。'},{label:'汤汁',why:'汤汁是 국물[궁물]。'},{label:'一起',why:'一起是 같이[가치]。'}],correctIndex:0},
    {id:'s32-fl2',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'같이',meaning:'一起',audioSource:'tts',prompt:'再听一个学过的词，回想第二格怎样起音，再选词义。',options:[{label:'衣服',why:'衣服是 옷。'},{label:'一起',why:'正确！같이 腭化读 [가치]。'},{label:'米饭',why:'米饭是 밥。'}],correctIndex:1},
    {id:'s32-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'不看韩文，依次说“汤饭、汤汁、一起”。',cue:'示范只读“汤饭”，用来核对第二格开头。另两词想不起来，可以回 S31 第 2 步和 S30 第 2 步再听。这里只做口语自查，不给发音打分。',modelText:'국밥',meaning:'汤饭'}
   ]
  },

  // =========================================================================
  // UNIT S09 (S33 - S36) — Cafe & Restaurant Ordering
  // =========================================================================
  {
   code:'S33',unit:8,stage:0,lessonId:'s33-order-juseyo',edition:1,
   title:'柜台点单：请给我……（~ 주세요）',word:'차 주세요.',meaning:'请给我茶。',add:'',
   goal:'会用柜台点单句「名词 + 주세요.」，分清介绍物品（이에요/예요）与提出请求（주세요），完成单回合柜台点单。',
   coreSteps:[
    {word:'주세요',title:'一句话怎么点单：名称 + 주세요',body:'주세요 是礼貌的“请给我”。先写你想要的东西，再空一格写 주세요。这里的空格把饮品名称和请求分开；句尾的句号不属于这个词。',gloss:'请给我'},
    {word:'차 주세요.',title:'单回合点单：只说出自己要的那一句',body:'S23 用 이에요 或 예요 介绍身份；同样能说明饮品是什么。点单是提出请求，不是介绍名称。店员说 물이에요. 是在介绍水；你现在想点茶，就把“茶”차 放前面，再空一格加 주세요，整句写作「차 주세요.」。',gloss:'请给我茶。'}
   ],
   layers:{
    deepDive:[{title:'주세요 是怎么来的？',body:'以后会看到它的原形 주다，意思是“给”；去掉原形结尾的 다，주 加礼貌形式 -세요，就成 주세요。第 180 课再练别的动词怎样变，这里先会用整块。'}],
    traps:[{id:'s33-space',title:'分清「이에요/예요」（是）和「주세요」（请给我）',body:'要别人把茶给你，用 차 주세요.。如果已经知道杯里是茶，只是告诉别人是什么，用 차예요.（是茶）。两句都可以说，但在做不同的事。',counterExample:'물이에요.（这是水；说明）／물 주세요.（请给我水；请求）'}],
    reference:[{kind:'faq',title:'名词后一定要加 을/를 再接 주세요 吗？',body:'柜台已经知道你在点单时，可以省略宾语标记，只说 커피 주세요. 或 물 주세요.。加上宾语标记也可以。只有题目明确要求用标记时，才按 S28 的方法保留它。'}],
    jaNote:'在这里的点单场景，可对照日语「〜ください」，但韩文名称与 주세요 分开写。'
   },
   vocabNew:[{word:'주세요',meaning:'请给我',role:'productive'}],
   exercises:[
    {id:'s33-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'차 주세요.',meaning:'请给我茶。',audioSource:'tts',prompt:'先听合成语音，再判断说话人是在介绍饮品还是在点单。',options:[{label:'顾客在点茶（请给我茶）',why:'正确！听到 주세요 就是在提出请求。'},{label:'店员在介绍“这是水”',why:'介绍饮品用 이에요/예요（물이에요.）。'}],correctIndex:0,trapId:'s33-space'},
    {id:'s33-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'单回合演练：你现在想喝茶，写出你的点单句“请给我茶”。',answer:'차주세요',orthography:'차 주세요.',audioWord:'차 주세요.',hints:['把你要点的饮品放在最前面，后面才说“请给我”。','“茶”是一格，开头要送气。“请给我”另写三格，最后是礼貌的 요。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s33-space'},
    // The exact response is already in legacy course and guide; never count as unseen transfer.
    {id:'s33-t1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'在面包店请店员给你面包。只写名称和请求，不写数量。',answer:'빵주세요',orthography:'빵 주세요.',allowHintBeforeFirst:false,hints:['你是在开口要东西，不是在说明“这是面包”。句末用请求说法。','先写要的东西，再空一格接礼貌请求。这题不写数量。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s33-space'},
    {id:'s33-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'在柜台点茶。用一句礼貌的话请店员给你茶。',cue:'只点茶，不说数量。',modelText:'차 주세요.',meaning:'请给我茶。'}
   ]
  },
  {
   code:'S34',unit:8,stage:0,lessonId:'s34-order-fix',edition:2,
   title:'店员听错了怎么礼貌改口？',word:'아니요, 홍차예요.',meaning:'不是，是红茶。',add:'',
   goal:'区分店员说的饮品和自己点的饮品。两者相同就确认，不同就纠正。',
   coreSteps:[
    {word:'아니요, 홍차예요.',title:'先否定，再说出正确的名字',body:'你点了红茶，店员却问「코코아예요?」（是可可吗？）。先用「아니요」说“不是”，再补上“是红茶”。红茶是 홍차，最后一格 차 没有收音，所以紧接 예요。',gloss:'不是，是红茶。'},
    {word:'물 주세요.',title:'也可以把请求再说一遍',body:'这次你要水，店员却听成了茶。先说「아니요」，再用上节的点单句「물 주세요.」。连起来就是「아니요, 물 주세요.」（不是，请给我水）。注意 물 和 주세요 中间空一格。',gloss:'请给我水。'}
   ],
   layers:{
    deepDive:[{title:'确认名称还是提出请求？',body:'只想说明点的是哪一种，用“是……”的句尾。比如 홍차 后面接 예요，물 有收音就接 이에요。想请店员给你某样东西，直接在名称后空一格加 주세요。'}],
    traps:[{id:'s34-fix',title:'只答 아니요，店员还不知道你要什么',body:'先对照你点的饮品和店员说的名字。两者不同，答完“不是”再说自己想要的那一种。'}],
    reference:[{kind:'faq',title:'店员说对了呢？',body:'说「네」（对）就能确认。想顺便道谢，可以说「네, 감사합니다.」（对，谢谢）。'}],
    jaNote:'「いいえ、紅茶です」是在纠正名称；「お水をください」是在提出请求。'
   },
   vocabNew:[],
   exercises:[
    {id:'s34-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'우유예요?',meaning:'是牛奶吗？',audioSource:'tts',prompt:'你点了红茶。听店员核对订单，选出你听到的饮品和合适的回应。',options:[{label:'问的是红茶，直接确认。',why:'红茶开头是 홍。你听到的开头是 우，和你点的不同，不能直接确认。'},{label:'问的是牛奶，改口说你点的红茶。',why:'前两格 우유 是牛奶。先答 아니요，再说明自己点的是红茶。'},{label:'问的是可可，改口说你点的红茶。',why:'你听出要改口了。可可是三格 코코아，刚才问句里饮品名只有两格 우유。'}],correctIndex:1},
    {id:'s34-c1',tier:'recall',strand:'language_focused',kind:'choice',prompt:'你要的是水，店员却问「차예요?」（是茶吗？）。哪一句能更正订单？',options:[{label:'네, 감사합니다.',why:'네 会让店员以为你点的就是茶。先说“不是”，再说你需要水。'},{label:'아니요, 물 주세요.',why:'아니요 否定了店员的猜测，后面的请求又说明了你要的是水。'}],correctIndex:1,trapId:'s34-fix'},
    {id:'s34-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'店员把你的红茶听成了可可。请先开口纠正，再听示范。',cue:'先说“不是”，再说“是红茶”。',modelText:'아니요, 홍차예요.',meaning:'不是，是红茶。'}
   ]
  },
  {
   code:'S35',unit:8,stage:0,lessonId:'s35-cafe-menu',edition:1,
   title:'读真实咖啡与小吃菜单：冰热与主食',word:'아이스 커피',meaning:'冰咖啡',add:'',
   goal:'读懂韩国咖啡馆和小吃店高频菜单词（아이스 / 녹차 / 김밥 / 라면 / 여기요!），开口组合点单。',
   coreSteps:[
    {word:'아이스 커피',title:'点饮品必看冷热：아이스 / 따뜻한',body:'看两个菜单词：아이스 表示冰的，따뜻한 表示温热的，这三个字先整块认，不必拆词尾。冰咖啡写作 아이스 커피，冷饮标记在前，饮品名在后，中间空一格。',gloss:'冰咖啡'},
    {word:'김밥',title:'看菜名：紫菜包饭、拉面和绿茶',body:'紫菜包饭 김밥 的第一格 김 是海苔，第二格 밥 是饭。再认读 라면（拉面）和 녹차（绿茶）：차 和 S33 的“茶”是同一个字。先认出菜单上写的是什么，再决定点什么。',gloss:'紫菜包饭'},
    {word:'여기요!',title:'在餐厅礼貌叫服务员：여기요!',body:'在需要桌边服务的餐馆，想让店员注意到你，可以等对方看过来，稍抬手，用平常音量说 여기요!（这里，需要您过来一下）。在柜台已轮到你时，不必先叫人，直接点单即可。',gloss:'这边请（叫店员）',contrastPairs:[['아이스 커피','冰咖啡'],['녹차','绿茶'],['김밥','紫菜包饭'],['라면','拉面']]}
   ],
   layers:{
    deepDive:[{title:'紫菜包饭为什么会听到两种起音？',body:'这个词的第二格读成松音 [ㅂ] 或紧音 [ㅃ]，都符合标准。它不像 S31 的 국밥：前一格收的是 [ㅁ]，不能套用 [ㄱ] 后读紧的规则。两种读法都只写 김밥。'}],
    traps:[{id:'s35-call',title:'这里的 여기요 是招呼，不是道歉',body:'여기 是“这里”，在桌边说 여기요 可以让店员注意到这桌；别把它翻成“请给我这个东西”。如果想请求某样东西，接着说相应的点单句。'}],
    reference:[{kind:'faq',title:'冰咖啡是不是一定指冰美式？',body:'不一定。아이스 커피 泛指冰咖啡；想指定冰美式就照菜单那一项点。看到较长的名字可以先指那一行，把名字听清或跟读一次，不用猜简称。'}],
    jaNote:'「여기요!」相当于在日料店喊「すみません！」。'
   },
   vocabNew:[
    {word:'아이스',meaning:'冰的',role:'productive'},
    {word:'녹차',meaning:'绿茶',role:'productive'},
    {word:'김밥',meaning:'紫菜包饭',role:'productive'},
    {word:'라면',meaning:'拉面',role:'productive'},
    {word:'여기요!',meaning:'这边请（叫店员）',role:'productive'},
    {word:'따뜻한',meaning:'热的',role:'receptive'}
   ],
   exercises:[
    {id:'s35-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'김밥',meaning:'紫菜包饭',audioSource:'tts',prompt:'先听店员说出菜单上的一项，再选出听到的是哪一样。',options:[{label:'绿茶',why:'绿茶是 녹차。'},{label:'紫菜包饭',why:'正确！김밥 是紫菜包饭。'},{label:'拉面',why:'拉面是 라면。'}],correctIndex:1},
    {id:'s35-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'看菜单词义，独立拼出“紫菜包饭”。',answer:'김밥',hints:['回想这道菜由哪两样东西组成。先写海苔，再写饭，两格都带收音。','前一格收尾时双唇合上发鼻音；后一格闭唇挡住就停。想想“汤饭”的第二格。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ'},
    {id:'s35-r2',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'独立拼出“拉面”。',answer:'라면',hints:['第一格没有收音，第二格才有。留意第二格元音短横的方向和数量。','开头是轻弹舌尖的字母。第二格从闭唇鼻音开始，两根短横朝左，最后用舌尖鼻音收住。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ'},
    {id:'s35-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'菜单上有冰咖啡。先念饮品名，再把它说成一句完整的点单请求。',cue:'示范只读饮品名，请求部分自己再接一次。',modelText:'아이스 커피',meaning:'冰咖啡'}
   ]
  },
  {
   code:'S36',unit:8,stage:0,lessonId:'s36-cafe-fluency',edition:1,isFluencyOnly:true,
   title:'咖啡店全流程流利度演练（0 新词）',word:'아이스 커피 주세요.',meaning:'请给我冰咖啡。',add:'',
   goal:'用学过的词走一遍：问候、要冰咖啡、发现店员核对成绿茶时纠正、收到后道谢。练清回应，不测真实柜台的语速。',
   coreSteps:[
    {word:'아이스 커피 주세요.',title:'走一遍柜台：要的始终是冰咖啡',body:'① 走到柜台，说「안녕하세요.」。② 点冰咖啡，说「아이스 커피 주세요.」。③ 店员问「녹차예요?」（是绿茶吗？），可说 아니요，再把第②步原样说一遍。不是换成点绿茶。④ 拿到冰咖啡后，说「감사합니다.」。',gloss:'完整进店四步'}
   ],
   layers:{
    deepDive:[{title:'不加新词，这课练什么？',body:'单个词会说以后，练习在对话里及时找到该用的那一句。先按步骤慢练，第二遍可以只看中文场景提示。两遍说的都是熟句；不把跟读当成陌生场景的独立表现。'}],
    traps:[{id:'s36-flow',title:'不必追求完美语速，先保证每步都自然接上',body:'一次没听清就再听。先听饮品名称，再留意句末是在点单还是核对；把店员说的名字和自己原来的订单对一下。'}],
    reference:[{kind:'faq',title:'下个单元 S10 学什么？',body:'学会点“一杯/两杯”和听懂韩元价格、问“多少钱”，这里只做单件点单，数量和价格留到下个单元。'}],
    jaNote:'两边都可以先认出是在请求还是核对；不必假设每间店的流程相同。'
   },
   vocabNew:[],
   exercises:[
    {id:'s36-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'아이스 커피 주세요.',meaning:'请给我冰咖啡。',audioSource:'tts',prompt:'听顾客说完，再选这句话的意思。可以重播，不计速度。',options:[{label:'请给我冰咖啡',why:'你听到的是冰咖啡；后面是提出请求的 주세요。'},{label:'请给我绿茶',why:'绿茶是 녹차。'},{label:'这边请',why:'这里听到的是点饮品，不是先招呼店员过来。'}],correctIndex:0},
    {id:'s36-fl2',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'여기요!',meaning:'这边请（叫店员）',audioSource:'tts',prompt:'再听顾客说一句话，选出说话人在做什么。',options:[{label:'礼貌叫服务员',why:'正确！여기요! 用于呼叫店员。'},{label:'向店员道歉',why:'这段是在请店员注意，不是在为打扰道歉。'},{label:'介绍自己名字',why:'没有说名字或介绍身份，只有请店员注意的一声。'}],correctIndex:0},
    {id:'s36-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'进店问好，点冰咖啡。店员却问是不是绿茶；先说“不是”，再原样点一次冰咖啡，拿到后道谢。',cue:'示范只读点单句，可用同一句重申原订单；问候、否定和道谢留给你自己说。',modelText:'아이스 커피 주세요.',meaning:'请给我冰咖啡。'}
   ]
  },

  // =========================================================================
  // UNIT S10 (S37 - S40) — Two Number Systems & Prices
  // =========================================================================
  {
   code:'S37',unit:9,stage:0,lessonId:'s37-native-counters',edition:1,
   title:'数杯数与个数：固有词与量词缩形',word:'한 잔',meaning:'一杯',add:'',
   goal:'从一杯和两杯学会点多份：先选量词，再换成量词前的数词形式；点单时按“东西＋数量＋请求”说。',
   coreSteps:[
    {word:'한 잔',title:'数杯子、数个数用固有词：한 잔 / 두 잔',body:'韩语有两套常用的数法。这里先学用在少量物品上的一套，叫固有词数词。数杯用 잔（杯）；数一般东西的个数可以用 개（个），这两个词都叫量词。单说“一、二”是 하나、둘；在这两个量词前改用 한、두。数词和量词之间留空，例如 한 잔（一杯）。',gloss:'一杯'},
    {word:'두 잔',title:'点单语序：名词 + 数词 ␣ 量词',body:'先说要什么（커피），再说几杯（두 잔），最后加 S33 的请求 주세요。这一句是「커피 두 잔 주세요.」。数三或四时，在本课的量词前把 셋（3）换成 세、넷（4）换成 네，先看 세 개、네 개。',gloss:'两杯',contrastPairs:[['한 잔','一杯'],['두 잔','两杯'],['한 개','一个'],['두 개','两个']]}
   ],
   layers:{
    deepDive:[{title:'量词前缩形的 5 个词',body:'하나→한、둘→두、셋→세、넷→네、스물(20)→스무。这五个是常见形式，先练数量小的实际说法。第 150–151 课再练更多数量和量词，不用在这里背完。'}],
    traps:[{id:'s37-order',title:'点单时先说饮品，数量放后面',body:'在本课的点单句里，饮品在前，数量是 한 잔，不用单说数字的 하나。先练这一个清楚的顺序，不代表所有韩语名词短语都只能这样排。',counterExample:'하나 잔（单说数字的形式用错）→ 한 잔；完整请求是 커피 한 잔 주세요.'}],
    reference:[{kind:'nikl',title:'正字法第 43 条：数词与量词原则空格',body:'用韩文字写数量时，한 잔、두 개 各留一格空白。价签或菜单用阿拉伯数字时，也会看到 2잔；数字紧贴单位是允许的，不要照那种写法把韩文字连起来。'}],
    jaNote:'语序与日语「コーヒーを二杯ください」类似，名词放最前。'
   },
   vocabNew:[
    {word:'한 잔',meaning:'一杯',role:'productive'},
    {word:'두 잔',meaning:'两杯',role:'productive'},
    {word:'개',meaning:'个（量词）',role:'productive'},
    {word:'하나',meaning:'一（固有词）',role:'receptive'},
    {word:'둘',meaning:'二（固有词）',role:'receptive'}
   ],
   exercises:[
    {id:'s37-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'두 잔',meaning:'两杯',audioSource:'tts',prompt:'听订单里的数量，选出正确杯数。',options:[{label:'一杯',why:'一杯是 한 잔。'},{label:'两杯',why:'正确！두 잔 是两杯。'}],correctIndex:1,trapId:'s37-order'},
    {id:'s37-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'独立拼出“一杯”。',answer:'한잔',orthography:'한 잔',audioWord:'한 잔',hints:['点饮料，先说数量，再用数杯子的量词。','单说“一”是 하나。放在量词前要缩成一格，下面收 ㄴ。量词另写一格。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s37-order'},
    // This guided-number stem and the Stage 1 examples rule out cross-route unseen transfer.
    {id:'s37-t1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'换一个数量：只写“三杯”。先用量词前的数字形式，再写“杯”。',answer:'세잔',orthography:'세 잔',allowHintBeforeFirst:false,hints:['这不是单独报数字，是在给杯子计数。想想“三”放到量词前时用哪种形式。','像本课写过的“一杯”一样，先用韩文写数词，再写数杯子的量词，中间留一格。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s37-order'},
    {id:'s37-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'向店员点两杯咖啡，用一句话说清饮品和数量。',cue:'先尝试说整句。示范只读“两杯”，用来核对杯数。忘了饮品放哪边，可以回看第 2 步的整句。',modelText:'두 잔',meaning:'两杯'}
   ]
  },
  {
   code:'S38',unit:9,stage:0,lessonId:'s38-sino-prices',edition:1,
   title:'看懂韩元标价牌：汉字词数词与千/万',word:'사천 원',meaning:'四千韩元',add:'',
   goal:'练用 이、삼、사、오 和 천 원 报两千到五千韩元，认出常见整千价签。其余汉字词数词有站内速查，不是本课必答。',
   coreSteps:[
    {word:'사천 원',title:'不是几杯，而是几韩元',body:'上一课用 한、두 数杯。这次看到末尾的 원（韩元），就知道在报价格。报价格要用另一套，叫汉字词数词：이（2）、삼（3）、사（4）、오（5）。上面的按钮播放“四千韩元”，下一步再把四个价格并排听。不要按中文发音猜。',gloss:'四千韩元'},
    {word:'삼천 원',title:'听懂常见咖啡馆整千标价',body:'천 是千，把数字放在 천 前面连写，再空一格写货币单位 원。比如 삼 和 천 连成 삼천，再写 원，就是 3,000 韩元。换成 사 或 오，就得到 4,000 或 5,000 韩元。만 是万，这一课只先认它。',gloss:'三千韩元',contrastPairs:[['이천 원','2,000 韩元'],['삼천 원','3,000 韩元'],['사천 원','4,000 韩元'],['오천 원','5,000 韩元']]}
   ],
   layers:{
    deepDive:[{title:'汉字词 1–10 速查表（先眼熟，1 级全展开）',body:'일(1), 이(2), 삼(3), 사(4), 오(5), 육(6), 칠(7), 팔(8), 구(9), 십(10)；백(百), 천(千), 만(万)。这里只查得到，不要求一次全会。本课必练的是带 천 원 的几种整千价。'}],
    traps:[{id:'s38-sys',title:'整千金额别套用“几杯”的数法',body:'4,000 韩元是「사천 원」，不能说成「네천 원」。',counterExample:'두천 원（错）→ 이천 원（对）'}],
    reference:[{kind:'faq',title:'1,000 韩元怎么说？',body:'柜台日常报 1,000，可以直接说 천 원，不必先说一个 일。写成数字价签时也常见 1,000원。'}],
    jaNote:'汉字词数词读音与日语音读「いち・に・さん・し…」同源。'
   },
   vocabNew:[
    {word:'천 원',meaning:'一千韩元',role:'productive'},
    {word:'삼천 원',meaning:'三千韩元',role:'productive'},
    {word:'사천 원',meaning:'四千韩元',role:'productive'},
    {word:'오천 원',meaning:'五千韩元',role:'productive'},
    {word:'만 원',meaning:'一万韩元',role:'receptive'}
   ],
   exercises:[
    {id:'s38-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'사천 원',meaning:'四千韩元',audioSource:'tts',prompt:'听一条刚练过的整千报价，再选对应价签。用示范音回想熟词，不是陌生报价测试。',options:[{label:'3,000 韩元',why:'3,000 是 삼천 원。'},{label:'4,000 韩元',why:'正确！사(四) + 천(千) + 원。'},{label:'5,000 韩元',why:'5,000 是 오천 원。'}],correctIndex:1,trapId:'s38-sys'},
    {id:'s38-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“三千韩元”。',answer:'삼천원',orthography:'삼천 원',audioWord:'삼천 원',hints:['报价格用汉字词数数，别把点三杯时的“三”搬来。','把“三”和“千”连写，表示韩元的单位另写。“三”读完要闭唇，下面收 ㅁ。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s38-sys'},
    {id:'s38-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'看价签「4,000원」，用韩语报出完整价格。',cue:'数字和货币单位一起说。',modelText:'사천 원',meaning:'四千韩元'}
   ]
  },
  {
   code:'S39',unit:9,stage:0,lessonId:'s39-ask-price',edition:1,
   title:'问价钱与核对账单：이거 얼마예요?',word:'이거 얼마예요?',meaning:'这个多少钱？',add:'',
   goal:'会用 이거 얼마예요? 问眼前这件商品的价格；听数字时先分清是件数、杯数还是钱。',
   coreSteps:[
    {word:'이거 얼마예요?',title:'问价怎么说：这个＋多少钱？',body:'先指眼前这件东西，说 이거（这个）。얼마 是“多少”，放在价钱场景就是“多少钱”；最后一格 마 底下没有收音，接上 S23 学过的 예요。两部分中间留空，所以写作 이거 얼마예요?',gloss:'这个多少钱？'},
    {word:'얼마예요?',title:'先听单位：在问几个，还是问钱？',body:'上面的按钮读的是“多少钱？”，没有报价格。要分清数量和钱，先认数字后面的单位：잔 是杯、개 是个、원 是韩元。比如 한 잔 是一杯，삼천 원 是三千韩元。若一次听到两个单位，先对齐各自的数字，再判断哪些是数量、哪些是钱。',gloss:'多少钱？'}
   ],
   layers:{
    deepDive:[{title:'买好几样想问总价怎么说？',body:'已经挑好几样，想问这些加起来的价格，可以说「다 얼마예요?」。这里 다 是“一起算上、全部”；这句先整体认，不要求主动写。'}],
    traps:[{id:'s39-unit',title:'先看量词再选数词，绝不混搭',body:'例如一杯咖啡收 3,000 韩元。“一杯”里的 한 是数东西时用的形式；“3,000 韩元”用汉字词数词。两边即使都在说数字，也要先辨认各自的单位。'}],
    reference:[{kind:'faq',title:'얼마 里的 ㄹ 怎么读？',body:'第一格 얼 底下的 ㄹ 用舌尖接触上牙后方收住。第二格 마 用双唇合拢起音。先把两格念清，再连起来，不添其他元音。'}],
    jaNote:'对应日语「これはいくらですか？」。'
   },
   vocabNew:[{word:'얼마예요?',meaning:'多少钱？',role:'productive'}],
   exercises:[
    {id:'s39-c1',tier:'recall',strand:'language_focused',kind:'choice',prompt:'要表达“买两杯、一共四千韩元”，下面哪一组数词搭配完全正确？',options:[{label:'두 잔 / 사천 원',why:'正确！杯数用固有词 두，钱数用汉字词 사천。'},{label:'이 잔 / 네천 원',why:'数杯不按报价格的读法，报钱也不按量词前的读法。回想 S37 怎样数杯，S38 怎样把数字与“千韩元”接起来。'}],correctIndex:0,trapId:'s39-unit'},
    {id:'s39-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“多少钱”。',answer:'얼마예요',orthography:'얼마예요?',audioWord:'얼마예요?',hints:['单独问价，不加“这个”。先回想表示“多少”的两个字。','第一格收 ㄹ，第二格没有收音。后面紧贴两格礼貌句尾，整句是在提问。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ'},
    {id:'s39-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'面包旁边没有价签。指着面包，礼貌地问“这个多少钱？”',cue:'示范保留了“这个”。听听句尾的语调。',modelText:'이거 얼마예요?',meaning:'这个多少钱？'}
   ]
  },
  {
   code:'S40',unit:9,stage:0,lessonId:'s40-counter-fluency',edition:1,isFluencyOnly:true,
   title:'用熟句点单和问价',word:'커피 두 잔 주세요.',meaning:'请给我两杯咖啡。',add:'',
   goal:'听两条熟句，分别判断每句在说什么。再按场景练自己点单、问价、道谢。',
   coreSteps:[
    {word:'커피 두 잔 주세요.',title:'先报饮品和杯数，再问价',body:'对着柜台说「커피 두 잔 주세요.」。如果没看到价格，再问「얼마예요?」。假如店员报价 사천 원，就和“4,000 韩元”对上。接下来分别听两条练过的话，每条听完再答；不另播新报价。',gloss:'请给我两杯咖啡。'}
   ],
   layers:{
    deepDive:[{title:'数量和价钱同时出现，怎么对？',body:'先把数量和钱分两栏想：左边记“几杯”，右边记“几韩元”。不确定时先听两者的单位，再去找各自的数字；听到 두 不代表钱数也要用同一个数字说法。'}],
    traps:[{id:'s40-mix',title:'在这几笔小额订单里，先分清钱和件数',body:'本组用固有词数少量的杯数、件数，用汉字词报金额。以后还会遇到更大的数量和别的量词，别把这一组的搭配套到所有场合。听漏数字可以重播；单位能说明在数什么，不能告诉你有几个。'}],
    reference:[{kind:'faq',title:'零散金额和电话号码在哪学？',body:'第 1 级单元 1.7：第 148 课练电话号码，第 149 课练 4,500 韩元这类价格。电话号码逐位读，价格按数值读。'}],
    jaNote:'同理，先抓量词再反应数字。'
   },
   vocabNew:[],
   exercises:[
    {id:'s40-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'커피 두 잔 주세요.',meaning:'请给我两杯咖啡。',audioSource:'tts',prompt:'听一个练过的点单句，选出饮品和数量。',options:[{label:'一杯咖啡',why:'一杯是 한 잔。'},{label:'两杯咖啡',why:'这句先报咖啡，再报两杯，最后是请求。'},{label:'两杯红茶',why:'红茶是 홍차。'}],correctIndex:1},
    {id:'s40-fl2',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'이거 얼마예요?',meaning:'这个多少钱？',audioSource:'tts',prompt:'先听一条练过的话，再选它的意思。可以重播，不计速度。',options:[{label:'这是什么',why:'如果是在问名称，表示“什么”的词会是 뭐。'},{label:'这个多少钱',why:'这里用的是 얼마，在问价钱。'},{label:'在哪里',why:'哪里是 어디。'}],correctIndex:1},
    {id:'s40-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'向店员点两杯咖啡，问多少钱，最后道谢。',cue:'先试说完三句，再听示范核对第一句。示范只读点单句；问价忘了回看 S39 第 2 步，道谢忘了回看 S12 第 1 步。这里自己核对，不给口语打分。',modelText:'커피 두 잔 주세요.',meaning:'请给我两杯咖啡。'}
   ]
  },

  // =========================================================================
  // UNIT S11 (S41 - S44) — Time, Opening Hours & Daily Routine
  // =========================================================================
  {
   code:'S41',unit:10,stage:0,lessonId:'s41-clock-time',edition:1,
   title:'几点几分？钟点混搭初体验',word:'두 시 삼십 분',meaning:'两点三十分',add:'',
   goal:'用日常十二小时说法报整点和半点：几点、几分各有自己的数法；반（半）可以替代三十分。',
   coreSteps:[
    {word:'두 시',title:'几点（시）用固有词：한 시 / 두 시',body:'先认整句 몇 시예요?（几点了？）。시 是钟点单位。跟数杯数一样，在这个单位前，“一”和“两”用短形 한、두，中间空一格。한 시 是一点，두 시 是两点。',gloss:'两点'},
    {word:'두 시 삼십 분',title:'几分（분）用汉字词：삼십 분 / 반',body:'先报几点，再接几分。삼십 是三十（삼 三、십 十），同 분（分）空开写；两点三十分写作 두 시 삼십 분。也可把“三十分”换成表示一半的 반，得到 두 시 반。반 不需要再接 분。',gloss:'两点三十分',contrastPairs:[['한 시','一点'],['두 시','两点'],['두 시 반','两点半'],['두 시 삼십 분','两点三十分']]}
   ],
   layers:{
    deepDive:[{title:'为什么几点和几分要混搭两套数字？',body:'这几课先练日常报时，不先背 24 小时读法。看到数字的钟面，先确认几点，再看分钟：分钟是 00 可以只说几点，30 可以直接说半。第 152 课再练其他钟点。'}],
    traps:[{id:'s41-time',title:'日常说“两点”不能套用报价格的二',body:'这句日常报时用 두 시 表示两点；三十分另用 삼십 분。“二”的汉字词 이 在报价格时学过，不能直接填在这个例子的 시 前面。',counterExample:'이 시 삼십 분（错）→ 두 시 삼십 분（对）'}],
    reference:[{kind:'nikl',title:'正字法第 43 条',body:'本站先练分写：두 시、삼십 분。钟点是次序，按第 43 条，두시 삼십분 也允许；用数字时也可以写 2시 30분。但 S37 的 한 잔 是普通数量，用韩文字仍应分开。'}],
    jaNote:'对照日语「二時三十分」时，留意这句韩语里“两点”用 두 시，分钟再换另一套数法。'
   },
   vocabNew:[
    {word:'한 시',meaning:'一点',role:'productive'},
    {word:'두 시',meaning:'两点',role:'productive'},
    {word:'반',meaning:'半（半点）',role:'productive'},
    {word:'몇 시예요?',meaning:'几点了？',role:'receptive'}
   ],
   exercises:[
    {id:'s41-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'두 시 삼십 분',meaning:'两点三十分',audioSource:'tts',prompt:'先听报时音频，选出对应的钟面时间。',options:[{label:'1:00',why:'1 点是 한 시。'},{label:'2:00',why:'2 点整是 두 시。'},{label:'2:30',why:'正确！두 시 삼십 분 = 2 点 30 分。'}],correctIndex:2,trapId:'s41-time'},
    {id:'s41-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'独立拼出“两点半”。',answer:'두시반',orthography:'두 시 반',audioWord:'두 시 반',hints:['先想“两点”，再补“半”。这里不用把“半”换算成分钟。','“两”在钟点前要缩短，和数两杯时一样。表示几点的单位和“半”各自单写。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s41-time'},
    // Stage 1 shows this exact sequence in two contexts, so recall rather than transfer.
    {id:'s41-t1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'再报一个钟点：只写“一点半”，不用把半改成三十分。',answer:'한시반',orthography:'한 시 반',allowHintBeforeFirst:false,hints:['先写“几点”，再加表示“半”的词；不用另写分钟。','小时用固有数词。把“一”换成放在“点”前的短形式，数词、钟点单位和“半”之间各空一格。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s41-time'},
    {id:'s41-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'钟面显示 2:30。用“几点几分”的完整说法报时。',cue:'也可以说“两点半”。这次听示范核对“三十分”的说法。',modelText:'두 시 삼십 분',meaning:'两点三十分'}
   ]
  },
  {
   code:'S42',unit:10,stage:0,lessonId:'s42-days-open-hours',edition:1,
   title:'今天、明天与看懂营业时间牌',word:'오늘',meaning:'今天',add:'',
   goal:'掌握高频时间词「오늘 / 내일 / 오전 / 오후」，并能看懂店铺「부터 ~ 까지」营业时间牌。',
   coreSteps:[
    {word:'오늘',title:'今天与明天：오늘 / 내일',body:'先选哪天：오늘 是今天，내일 是明天。再选一天里的时段：在营业时间牌上，오전 表示中午之前（AM）；오후 从中午开始（PM），也可以是晚上。比如标着 오후 时，2 点是下午两点，8 点是晚上八点。最后加 S41 的钟点。比如 내일 오후 두 시，从左到右就是“明天＋下午＋两点”。',gloss:'今天'},
    {word:'오후 두 시',title:'看懂营业牌：부터（从）~ 까지（到）',body:'先读写成数字的牌子「오전 9시 ~ 오후 8시」：上午九点开始，晚上八点结束。波浪线两侧是开始和结束。同一块牌也可以写成「오전 9시부터 오후 8시까지」。부터（从）紧贴开始的 9시，까지（到）紧贴结束的 8시；两个时间段之间留一格。这里看懂牌子即可，不必念出九和八的韩语。',gloss:'下午两点',contrastPairs:[['오늘','今天'],['내일','明天'],['오전','中午之前（AM）'],['오후','中午以后，也可到晚上（PM）']]}
   ],
   layers:{
    deepDive:[{title:'为什么今天不要求背完周一到周日？',body:'先学这四个时间词，够看懂本课的牌子和明天几点。星期与日期留到第 153 课；如果真实牌子另写了只在哪些天营业，还要确认日期。'}],
    traps:[{id:'s42-day',title:'今天、明天先直接说，不加钟点标记',body:'本课只是读日期和时段，不必加小词。下一课说“在两点”时，标记会贴到具体的钟点上；今天、明天照原样说，不把钟点标记紧跟在它们后面。'}],
    reference:[{kind:'faq',title:'오전 和 오후 怎么记？',body:'前后两个词的开头都是 오。전 是“前”，오전 是中午之前；후 是“后”，오후 是中午以后。营业牌上的 오후 包括晚上，先看这个时段词，再看牌上的具体钟点。'}],
    jaNote:'「오전 / 오후」与日语「午前 / 午後」同源同义。'
   },
   vocabNew:[
    {word:'오늘',meaning:'今天',role:'productive'},
    {word:'내일',meaning:'明天',role:'productive'},
    {word:'오전',meaning:'上午',role:'productive'},
    {word:'오후',meaning:'中午以后，报钟点时也包括晚上',role:'productive'}
   ],
   exercises:[
    {id:'s42-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'내일',meaning:'明天',audioSource:'tts',prompt:'先听时间词，选出对应意思。',options:[{label:'今天',why:'今天是 오늘。'},{label:'明天',why:'正确！내일 是明天。'},{label:'上午',why:'上午是 오전。'}],correctIndex:1},
    {id:'s42-c1',tier:'recall',strand:'language_focused',kind:'choice',prompt:'一家咖啡店写着每日营业「오전 10시 ~ 오후 6시」，期间没有另外安排休息或停业。明天下午两点去，在营业时间内吗？',options:[{label:'开门，正在营业时间内',why:'正确！上午 10 点到下午 6 点之间包含下午 2 点。'},{label:'关门了，已经超过时间',why:'오후 6시 是下午 6 点，下午 2 点还在牌子标的时间段里。'}],correctIndex:0},
    {id:'s42-r1',tier:'recall',strand:'language_focused',kind:'spell',spellingCue:'meaning',prompt:'独立拼出“今天”。',answer:'오늘',hints:['两格。开头是“上午”和“下午”共有的第一格。','第二格上面的开头是舌尖鼻音，中间元音只有一横，底下和“水”的收音一样。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ'}
   ]
  },
  {
   code:'S43',unit:10,stage:0,lessonId:'s43-daily-routine',edition:1,
   title:'说出我的一天：去咖啡店与约时间',word:'카페에 가요.',meaning:'去咖啡店。',add:'',
   goal:'用移动动词「가요（去）/ 와요（来）」与地点/时间标记「에」，说出日程安排并听懂朋友约见消息。',
   coreSteps:[
    {word:'카페에 가요.',title:'去哪儿：地点 + 에 + 가요',body:'先想动作方向：가요 是“去”，와요 是“来”。카페 是咖啡店。要说去那里，先写地点，再把 에 紧贴在地点后，空一格才写 가요。这是“到哪里去”的标记。',gloss:'去咖啡店。'},
    {word:'내일 오후 두 시에 만나요.',title:'听懂约见：时间点 + 에 + 만나요',body:'把上一课的“明天下午两点”拿来用。要约在这个时刻，把 에 贴到钟点单位 시 后。再空一格接 만나요：这个词表示“见面”，在这句里是约对方到时见。整句是「내일 오후 두 시에 만나요.」。',gloss:'明天下午两点见。'}
   ],
   layers:{
    deepDive:[{title:'为什么 에 既能贴地点又能贴时间？',body:'先找动作，再读 에 前面的词。是“去”而且前面是地点，就在地图上找目的地；前面是具体钟点，就在时钟上找动作发生的时刻。这不是 에 的全部用法。'}],
    traps:[{id:'s43-e',title:'에 必须紧贴在名词后面，不空格',body:'写作「카페에 가요.」，不要写成「카페 에 가요.」。表示明天几点时，把 에 贴在具体钟点，不贴在 내일 后。',counterExample:'내일에 두 시에（错）→ 내일 두 시에（对）'}],
    reference:[{kind:'faq',title:'在哪里见面用 에 还是 에서？',body:'这两个场景的区别是“往哪里去”和“在哪儿做”。说去咖啡店用 카페에 가요.；说在咖啡店见面可用 카페에서 만나요.。后一句现在只作对照，第 1 级单元 1.5 再练。'}],
    jaNote:'地点/时间点助词「에」对应日语「に」（カフェに行きます / 二時に会います）。'
   },
   vocabNew:[
    {word:'카페',meaning:'咖啡店',role:'productive'},
    {word:'가요',meaning:'去（礼貌）',role:'productive'},
    {word:'와요',meaning:'来（礼貌）',role:'productive'},
    {word:'만나요',meaning:'见面（礼貌）',role:'receptive'}
   ],
   exercises:[
    {id:'s43-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'내일 오후 두 시에 만나요.',meaning:'明天下午两点见。',audioSource:'tts',prompt:'把这段合成音当成朋友的约见消息，再选出听到的时间。',options:[{label:'今天上午两点见',why:'音频说的是 내일（明天）和 오후（下午）。'},{label:'明天下午两点见',why:'时间词依次是明天、下午、两点；最后是在约见面。'},{label:'明天下午两点半见',why:'音频里没有 반 或 삼십 분。'}],correctIndex:1},
    {id:'s43-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'听音独立拼出“去咖啡店”。',answer:'카페에가요',orthography:'카페에 가요.',audioWord:'카페에 가요.',hints:['先写要去的地方，再写“去”。想想哪个小词标出目的地。','地名末格是 페。标目的地的 에 紧跟在后面，不要因为两个元音相同就省掉一格。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ',trapId:'s43-e'},
    {id:'s43-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'你在跟同学约时间。用韩语说“明天下午两点见”。',cue:'先说哪天，再说上午或下午以及具体钟点，贴上时间标记；最后说见面。',modelText:'내일 오후 두 시에 만나요.',meaning:'明天下午两点见。'}
   ]
  },
  {
   code:'S44',unit:10,stage:0,lessonId:'s44-routine-fluency',edition:1,isFluencyOnly:true,
   title:'两条熟句听辨与日程报时',word:'오늘 오후 한 시',meaning:'今天下午一点',add:'',
   goal:'听两条已练过的短音，分别选出听到的意思。最后按日程卡报时。这是熟句练习，不算第一次听懂陌生人。',
   coreSteps:[
    {word:'오늘 오후 한 시',title:'先把时间按三部分听',body:'先把上面的时间示范拆成哪天、时段和钟点。练习的第一条与第二条各自播放；听完再选实际听到的意思，不用凭上一条猜下一条。两条都是以前练过的合成音。',gloss:'今天下午一点'}
   ],
   layers:{
    deepDive:[{title:'抓语音细节的小窍门',body:'先抓最前面是 오늘（今天）还是 내일（明天），再抓 오전/오후，最后抓钟点 한 시 / 두 시。'}],
    traps:[{id:'s44-time',title:'听清 오전（上午）与 오후（中午起，也包括晚上）',body:'前格都是 오，重点盯住第二格 전（前）还是 후（后）！'}],
    reference:[{kind:'faq',title:'快完成阶段 0 啦！最后单元 S12 学什么？',body:'最后四课先练键盘输入，再分别检查这阶段已学的阅读、听辨、写法和口语自查；自查不等于真人口试。'}],
    jaNote:'这几个示例都用“哪天＋上午/下午＋钟点”；和日语或中文对照时，仍按听见的具体时间判断。'
   },
   vocabNew:[],
   exercises:[
    {id:'s44-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'오늘 오후 한 시',meaning:'今天下午一点',audioSource:'tts',prompt:'第一条：听完熟悉的时间短语，再选准确时间。',options:[{label:'今天下午一点',why:'正确！오늘 오후 한 시。'},{label:'明天下午一点',why:'明天是 내일。'},{label:'今天上午一点',why:'上午是 오전。'}],correctIndex:0,trapId:'s44-time'},
    {id:'s44-fl2',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'카페에 가요.',meaning:'去咖啡店。',audioSource:'tts',prompt:'第二条：听完再选这段话的意思。',options:[{label:'去咖啡店',why:'听到的是去咖啡店，不是已经在柜台点单。'},{label:'点两杯咖啡',why:'这条说的是去哪里；点单才会加上请求 주세요。'},{label:'自我介绍',why:'这条只说去哪里，没有报名字或身份。'}],correctIndex:0},
    {id:'s44-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'看日程卡「今天 13:00」，用“今天下午……”报出时间。',cue:'13:00 是下午一点。只报哪天、上午或下午、几点，不另外补地点。',modelText:'오늘 오후 한 시',meaning:'今天下午一点'}
   ]
  },

  // =========================================================================
  // UNIT S12 (S45 - S48) — 2-벌식 IME Bridge & Stage 0 Capstone
  // =========================================================================
  {
   code:'S45',unit:11,stage:0,lessonId:'s45-ime-layout',edition:1,
   title:'上手韩语双式键盘：从孩子到椅子',word:'커피',meaning:'咖啡',add:'',
   goal:'打开韩语键盘，跟打五个熟词。没有韩语输入法也能用页面上的字母键练拼法。',
   coreSteps:[
    {word:'아이',title:'把键盘切到韩文，试打“孩子”',body:'先在系统里选韩语双式（두벌식）键盘。下面的 D、K 等是电脑上的键位，不是读音，也不是要打英文大写；没写 Shift（上档键）就单按。先按 D 出现 ㅇ，再按 K 成 아；接着按 D、L 成 아이。两格不空。手机上点对应韩文字母，没装输入法可以用本页的字母键。',gloss:'孩子 · 两格连打'},
    {word:'커피',title:'别急着改中途出现的字',body:'按 Z、J，屏幕显示 커。接着按 V，可能暂时变成 컾：输入法先把 ㅍ 放在底下。再按 L，ㅍ 和 ㅣ 合成新格 피，才得到 커피。下划线常表示还在组合。确认整词后再点检查。',gloss:'咖啡 · 看最后的结果'},
    {word:'토끼',title:'紧音按住 Shift，合成元音连按两键',body:'兔子的第二格：按住 Shift 敲 R 一次得到 ㄲ，松开 Shift，再按 L 补 ㅣ。另外，Shift 加 Q、W、E、T 分别出 ㅃ、ㅉ、ㄸ、ㅆ；Shift 加 O、P 分别出 ㅒ、ㅖ。写 ㅘ 不用 Shift，先按 H（ㅗ）再按 K（ㅏ）。',gloss:'兔子 · 第二格是紧音'}
   ],
   layers:{
    deepDive:[
     {title:'怎样对照实体键盘找字母？',body:'从左往右看三行。上排：Q ㅂ、W ㅈ、E ㄷ、R ㄱ、T ㅅ、Y ㅛ、U ㅕ、I ㅑ、O ㅐ、P ㅔ。中排：A ㅁ、S ㄴ、D ㅇ、F ㄹ、G ㅎ、H ㅗ、J ㅓ、K ㅏ、L ㅣ。下排：Z ㅋ、X ㅌ、C ㅊ、V ㅍ、B ㅠ、N ㅜ、M ㅡ。'},
     {title:'屏幕上的字母键为什么少一些？',body:'这排键只用来练本题的拼法，不是电脑键盘的布局。系统键盘要连按 ㅗ、ㅐ 得到 ㅙ；页面的字母键直接点一次 ㅙ。先认字形，再练实打。'}
    ],
    traps:[{id:'s45-shift',title:'紧音不是同一个键敲两次',body:'要写 ㄲ，电脑上按住 Shift，轻敲 R 一次，然后松开 Shift。若用本页的字母键，直接选 ㄲ。',counterExample:'只按 R 打出的是 ㄱ，不是兔子 토끼 第二格开头的 ㄲ。'}],
    reference:[
     {kind:'faq',title:'按 D 只出现英文 d，怎么办？',body:'先点输入框，再看系统键盘是否选了韩语、是否还在英文模式。若状态显示 A，切到 가 再试。手机键盘若只显示数字样式的几大格，改选韩语全键盘；找不到同一布局，先点“用屏幕键盘”。'},
     {kind:'faq',title:'写错了，按一下退格会删几个字母？',body:'组合中的字可能只退一个部件，已确认的字可能整格消失。按一次就看一次屏幕，从保留下来的部分接着打。不要靠连按退格猜位置。'},
     {kind:'topik',title:'为什么还要用系统键盘练？',body:'点本站给的候选键，能检查会不会拼；面对没有候选键的机考输入框，还得自己找到字母、分词并改错。先求打对，再计时间。'}
    ],
    jaNote:'如果惯用日语罗马字输入，别把这里的 D、K 当成读音。它们对应字母的键位，不用再从候选汉字里选词。'
   },
   vocabNew:[],
   exercises:[
    {id:'s45-c1',tier:'recall',strand:'language_focused',kind:'choice',prompt:'想在电脑韩语双式键盘上打出 왕（王）里的 ㅘ，应该怎样按？',options:[
     {label:'依次按 ㅗ 和 ㅏ',why:'对。ㅘ 先写下方的 ㅗ，再写右侧的 ㅏ。电脑上依次按 H、K，页面字母键则直接点 ㅘ。'},
     {label:'依次按 ㅏ 和 ㅗ',why:'你按看图时先看右边的顺序打了。先找下方的横，再找右侧的竖，按这个顺序重试。回看 S45 第 3 步。'},
     {label:'按住 Shift 再按 ㅗ',why:'你把打紧音的办法用在了合成元音上。松开 Shift，找出构成目标元音的两个键，依次按。回看 S45 第 3 步。'}
    ],correctIndex:0,trapId:'s45-shift'},
    {id:'s45-child',tier:'guided',strand:'language_focused',kind:'spell',prompt:'跟打“孩子”：D、K 是 ㅇ、ㅏ，接着 D、L 是 ㅇ、ㅣ。写完两格，不加空格或标点。',answer:'아이',modelWord:'아이',checkSpacing:true,checkPunctuation:true,padLetters:'ㅇㄴㅁㄹㅏㅓㅗㅣ'},
    {id:'s45-coffee',tier:'guided',strand:'language_focused',kind:'spell',prompt:'跟打“咖啡”：Z、J 是 ㅋ、ㅓ，接着 V、L 是 ㅍ、ㅣ。等最后一键按完再核对。',answer:'커피',modelWord:'커피',checkSpacing:true,checkPunctuation:true,padLetters:'ㄱㅋㅂㅍㅏㅓㅜㅣ'},
    {id:'s45-rabbit',tier:'guided',strand:'language_focused',kind:'spell',prompt:'跟打“兔子”：X、H 是 ㅌ、ㅗ。按住 Shift 敲 R 打出 ㄲ，松开后按 L 补上 ㅣ。',answer:'토끼',modelWord:'토끼',checkSpacing:true,checkPunctuation:true,padLetters:'ㄷㅌㄱㄲㅗㅜㅡㅣ'},
    {id:'s45-g1',tier:'guided',strand:'language_focused',kind:'spell',prompt:'跟打“小猪”：E、H、O 是 ㄷ、ㅗ、ㅐ，后两个合成 ㅙ。接着按 W、L 打出 ㅈ、ㅣ。',answer:'돼지',modelWord:'돼지',checkSpacing:true,checkPunctuation:true,padLetters:'ㄷㅌㅈㅊㅙㅚㅞㅣ'},
    {id:'s45-chair',tier:'guided',strand:'language_focused',kind:'spell',prompt:'跟打“椅子”：D、M、L 是 ㅇ、ㅡ、ㅣ，后两个合成 ㅢ。再按 W、K 打出 ㅈ、ㅏ。',answer:'의자',modelWord:'의자',checkSpacing:true,checkPunctuation:true,padLetters:'ㅇㅁㅈㅊㅢㅣㅏㅓ'},
    {id:'s45-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'放下键盘，试着说出“椅子”。',cue:'先自己说，再听示范。看看第一格有没有从横着的元音滑向竖着的元音。',modelText:'의자',meaning:'椅子'}
   ]
  },
  {
   code:'S46',unit:11,stage:0,lessonId:'s46-ime-coda-space',edition:1,
   title:'让收音留在原位，写对词间空格',word:'문이',meaning:'门（作主语）',add:'',
   goal:'先打“名词＋助词”，再练几个短句。系统输入法没有把词界排好，得自己写空格和句号；按本站提示练习不等于机考成绩。',
   coreSteps:[
    {word:'문이',title:'听起来是两拍，写时先认出“门”',body:'按 A、N、S，得到 문（门）。这时直接按 L，原来的 ㄴ 会跑到下一格，变成 무니。要把主语助词 이 贴在“门”后，先按 D 写出占位的 ㅇ，再按 L 补 ㅣ。连读时听到 [무니]，但写出来仍要看得见完整的 문。',gloss:'门作主语 · 两格之间不空'},
    {word:'커피 두 잔 주세요.',title:'哪些地方按一次空格？',body:'写 저는 민수예요.（我是民洙，민수 是人名），는 紧贴 저，姓名前空一格，礼貌句尾紧贴姓名。再看点单：饮品、数量、量词、请求各写一组。按 S37 的示范把“咖啡、两、杯、请给我”顺着写，组间空一格。这里是用韩文字写“两杯”，不是价签上的数字写法。半角句号是英文的点「.」，不是中文的「。」；它紧贴最后一格。',gloss:'请给我两杯咖啡。'},
    {word:'물 주세요.',title:'同样是有收音，为什么助词会换？',body:'要说谁大，用 S28 学过的主语标记；要说看什么、要什么，就标出对象。名词末格有收音，主语贴 이，宾语贴 을；无收音则主语贴 가、宾语贴 를。点单时常省去宾语标记，听起来简短自然。若题目要求保留，就把标记贴在饮品后再空一格写请求。',gloss:'请给我水。这里省了宾语标记。'}
   ],
   layers:{
    deepDive:[
     {title:'轮到自己打，先看字底还是先想意思？',body:'先想意思。S28 第 1 步说树大，树是主语；第 3 步说看树，树是动作指向的对象，叫宾语。再看树这个词 나무，末格底下空着，所以说树大用 나무가，说看树用 나무를。先遮住标记，自己选一次，再换一个末格有收音的词试试。'},
     {title:'为什么有时连续打两个圆圈？',body:'面包 빵 最底下是收音 ㅇ。它不移到下一格；后面的助词若以元音开头，还需要自己的占位 ㅇ。电脑上两次都按 D，但第一个收尾，第二个起格。记得 S30 的连读：别的收音常能接到元音开头的助词上去读，打字仍保留原字形。'},
     {title:'不会打某一格，怎样自己查？',body:'空格前后分开看。先找开头和元音，再看底下有没有收音。回到上一课的“怎样对照实体键盘找字母？”即可查到各键；这课里的 ㅃ 是 Shift 加 Q，ㅘ 需依次按 H、K。'}
    ],
    traps:[{id:'s46-steal',title:'打成了读音，怎样改回来？',body:'若刚打成 무니，退格一次后先看屏幕。若剩 문，就按 D、L 补 ㅇ、ㅣ。若只剩 무，还在组合时才能补 ㄴ；拿不准，或者补完出现单独的 ㄴ，就删掉刚才打错的部分，从 A、N、S、D、L 重新打。不同设备退格时保留的部分可能不同。',counterExample:'문 이 把助词隔开了；문이 才是名词连着助词。'}],
    reference:[
     {kind:'faq',title:'为什么中文里不空，韩文却要空？',body:'先圈出名词，把给它标角色的小词也圈在里面。再找到表示动作、性质或请求的那一组。两组之间按一次空格，不要给每个音节都加空格。'},
     {kind:'nikl',title:'这些写法依据什么规则？',body:'《韩文正字法》第 2 条规定词间分写，第 41 条规定助词紧贴前词，第 43 条规定单位名词原则上分写。门接主语助词的读法见《标准发音法》第 13 条。'},
     {kind:'topik',title:'打完一句，怎样快速检查？',body:'先核对谁和什么动作，再看每个助词左边有无多余空格，最后检查句末。本站按题目指定的格式练习，不用输入法练习分数推算考试等级。'}
    ],
    jaNote:'日语也会在名词后加助词，但通常不空开下一个词。韩语里助词仍贴着前面的名词，下一个独立的词另起一组。'
   },
   vocabNew:[],
   exercises:[
    {id:'s46-c1',tier:'recall',strand:'language_focused',kind:'choice',prompt:'“衣服”写作 옷。要把它和主语标记 이 打成 옷이，打完 옷 后怎样接？',options:[
     {label:'接着按 ㅇ、ㅣ，防止 ㅅ 抢跑成下一格的开头',why:'对。第二格要有自己的起音位置，先用 ㅇ 占住它，ㅅ 就能留在第一格底下。'},
     {label:'接着只按 ㅣ，让 ㅅ 顺着连读接到下一格',why:'你照着连读的声音打，结果成了 오시。看看第一格的 ㅅ 是不是跑到第二格了，再给第二格补上占位圆圈。回看 S46 第 1 步。'},
     {label:'先空一格固定住衣服的写法，再按 ㅇ、ㅣ',why:'这样虽然保住了收音，却把助词隔开了。把名词和助词看成一组，只在下一组开始前按空格。回看 S46 第 2 步。'}
    ],correctIndex:0,trapId:'s46-steal'},
    {id:'s46-r1',tier:'recall',strand:'language_focused',kind:'spell',prompt:'打出“门”作主语的两格。保留助词，不写句号。',answer:'문이',checkSpacing:true,checkPunctuation:true,hints:['先把名词打完整。','让第二格有自己的开头，别把前一格的收音挪过去。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡ',trapId:'s46-steal'},
    {id:'s46-t1',tier:'transfer',strand:'language_focused',kind:'spell',prompt:'换成“米饭”作主语，保留助词。只打这两格，不写句号。',answer:'밥이',checkSpacing:true,checkPunctuation:true,allowHintBeforeFirst:false,padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅏㅓㅣㅗㅜㅡ',trapId:'s46-steal'},
    {id:'s46-r2',tier:'recall',strand:'language_focused',kind:'spell',prompt:'面包装不进袋子。用 S28 学过的礼貌说法写“面包很大”。保留主语标记，句末用半角句号。',answer:'빵이커요',orthography:'빵이 커요.',checkSpacing:true,checkPunctuation:true,hints:['先打“面包”，检查最后一个收音。','说的是它有多大，用主语标记，再空一格写“大”。'],padLetters:'ㅇㄴㅁㄱㅂㅋㅃㅏㅓㅣㅗㅜㅛ',trapId:'s46-steal'},
    {id:'s46-r3',tier:'recall',strand:'language_focused',kind:'spell',prompt:'朋友问你在看什么。用 S28 学过的礼貌说法写“看面包”。只写对象、宾语标记和动作，句末用半角句号。',answer:'빵을봐요',orthography:'빵을 봐요.',checkSpacing:true,checkPunctuation:true,hints:['这次面包是你看的对象，不是发出动作的人。','看名词末格有没有收音，再选相应的宾语标记。'],padLetters:'ㅇㄴㅁㄱㅂㄹㅃㅏㅓㅗㅡㅛㅘㅝ',trapId:'s46-steal'},
    {id:'s46-t2',tier:'transfer',strand:'meaning_output',kind:'spell',prompt:'在餐厅，礼貌地请店员给你水。这次明确写出宾语标记。只用“水＋标记”和 S33 的请求说法，句末用半角句号。',answer:'물을주세요',orthography:'물을 주세요.',checkSpacing:true,checkPunctuation:true,allowHintBeforeFirst:false,changeType:'condition',padLetters:'ㅇㄴㅁㄱㅂㄹㅈㅅㅏㅓㅜㅡㅛㅔ',trapId:'s46-steal'}
   ]
  },
  {
   code:'S47',unit:11,stage:0,lessonId:'s47-integrated-scenes',edition:1,
   title:'约新同学喝咖啡',word:'안녕하세요.',meaning:'你好。',add:'',
   goal:'看营业时间选见面时段，向新同学介绍自己，听清店员报价，再开口点两杯咖啡。',
   coreSteps:[
    {word:'안녕하세요.',title:'先看时间，再见面打招呼',body:'日程卡：今天下午一点，在咖啡店见。店门写每日营业 오전 10시 ~ 오후 6시，中间不休息。按这张牌，下午一点是 13:00，在 10:00 和 18:00 之间，可以约见。新同学说 안녕하세요.（你好。）저는 미나예요.（我是美娜。）만나서 반갑습니다.（很高兴认识你。）回礼时，换成你自己的名字。',gloss:'你好。'},
    {word:'커피 두 잔 주세요.',title:'指着菜单问价，再点两杯',body:'店员还没看见你，先说 여기요!（这边，麻烦您！）指着菜单上的一款咖啡问 이거 얼마예요?（这个多少钱？）这张菜单的标价按杯，店员先报的是一杯价格。要两杯，先说饮品 커피，再说数量 두 잔，最后加上请求 주세요。拿到两杯的账单时，还要认清它写的是单价还是合计。接过咖啡说 감사합니다.（谢谢。）',gloss:'请给我两杯咖啡。'}
   ],
   layers:{
    deepDive:[{title:'换个时间，还来得及吗？',body:'仍用这张日程卡和店门牌：上午十点到下午六点营业，中间不休息。先自己判断改到上午九点还是下午三点。核对：九点在开门前，下午三点是 15:00，落在营业时段内。若把上午和下午弄反，回看 S42 第 1 步。'},{title:'店员只报了一个价，怎么核对两杯的钱？',body:'先看价签写的是一杯还是两杯。假设一杯 삼천 원（三千韩元），两杯相同的咖啡就是 3,000 加 3,000。若店员说的是两杯合计，就不能再加一次。这里练的是看懂标价，不考虑折扣。'}],
    traps:[{id:'s47-turn',title:'听到疑问词，先看对方指着什么',body:'指着菜单问 이거 뭐예요?（这是什么？），想知道的是东西的名称。뭐 本身是“什么”，不是“姓名”。同样指着菜单，换成 이거 얼마예요? 才是问价。若问 몇 시예요?，要回答的是几点。'}],
    reference:[{kind:'faq',title:'回话时为什么不能原样复述？',body:'저는 是“我”。谁开口，谁就是这里的“我”。跟读时可以重复美娜的话，真正介绍自己时要换名字，再看名字末尾有没有收音。回看 S23 第 1、2 步。'}],
    jaNote:'日语用「いくらですか」问价，用「何ですか」问是什么。韩语也要先选对疑问词，再接礼貌句尾。'
   },
   vocabNew:[],
   exercises:[
    {id:'s47-l1',tier:'recall',strand:'meaning_input',kind:'listen_pick_meaning',audioGate:true,audioText:'사천 원',meaning:'四千韩元',audioSource:'tts',prompt:'换一家店，问一杯咖啡多少钱。听熟悉的合成报价，选出单价。',options:[
     {label:'3,000 韩元',why:'你沿用了三千的读法 삼천。重听开头，三的 삼 闭唇收尾，四的 사 没有收音。回看 S38 第 2 步。'},
     {label:'4,000 韩元',why:'对。先听到 사（四），再听到 천（千）和 원（韩元），这是单价。'},
     {label:'5,000 韩元',why:'五千的开头应是 오，这次却能听见 ㅅ 起音。把 사 和 오 分开听，再听整笔金额。回看 S38 第 2 步。'}
    ],correctIndex:1},
    {id:'s47-c1',tier:'recall',strand:'language_focused',kind:'choice',prompt:'你扮演王敏。美娜介绍完自己，轮到你了。哪句话既回了礼，又报出了你自己的姓名？',options:[
     {label:'안녕하세요. 저는 왕민이에요. 만나서 반갑습니다.',why:'对。王敏写作 왕민，민 底下有 ㄴ，所以接 이에요。回看 S23 第 2 步。'},
     {label:'안녕하세요. 저는 미나예요. 만나서 반갑습니다.',why:'你把美娜的自我介绍原样重复了。先找 저는 后面是谁的名字，再把说话人换成自己。回看 S23 第 1 步。'},
     {label:'안녕하세요. 저는 학생이에요. 만나서 반갑습니다.',why:'학생 说的是学生身份，没说你叫什么。先找句中相当于“我是……”的位置，再看那里写的是姓名还是身份。回看 S23 第 3 步。'}
    ],correctIndex:0,trapId:'s47-turn'},
    {id:'s47-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'店员已走到桌边。请他给你两杯咖啡，只说点单这一句。',cue:'先自己说，再听示范。少了杯数回看 S37 第 2 步，少了礼貌请求回看 S33 第 1 步。',modelText:'커피 두 잔 주세요.',meaning:'请给我两杯咖啡。'}
   ]
  },
  {
   code:'S48',unit:11,stage:0,lessonId:'s48-stage0-capstone',edition:1,isCapstone:true,
   title:'入门自查：听、读、写、说',word:'감사합니다.',meaning:'谢谢。',add:'',
   goal:'分开试四件事：听约见、核对订单、写熟词、开口道谢。哪一步不熟就单独回练。',
   coreSteps:[
    {word:'감사합니다.',title:'熟悉的词，换个场景试试看',body:'新同学帮你找到了教室，你可以说 감사합니다.（谢谢。）先听以前练过的约见句，再看菜单算两杯的价钱，接着写熟词，最后自己说一句。写的时候先试着不点提示。听不到音频可以跳过，去螺旋目录找「待补听辨」。这里按四项分别自查；熟句和示范不等于陌生材料的独立听说。',gloss:'谢谢。'}
   ],
   layers:{
    deepDive:[{title:'怎么知道是哪一步卡住了？',body:'听不清约见，先在 S42 分清哪天、上午还是下午，再去 S41 听整点和半点。账单对不上，先在 S37 数杯，再在 S38 读价钱。能读不能打字，回 S45 对键位、S46 查空格。先不看提示做一遍，再只补自己卡住的那一步；熟题做对也不当成第一次听陌生材料。'}],
    traps:[{id:'s48-next',title:'听出来了，为什么还会写错？',body:'读音会受旁边的字影响。先把熟词拆回原来的两部分，看清第一格底下写什么，再把两格连起来读。方括号里只提示声音，输入时既不打方括号，也不要照抄括号里的字。回看 S31 第 2 步。'}],
    reference:[{kind:'faq',title:'什么时候再试一次，才是在复习？',body:'下次有空，先不要翻答案，换个时间或饮品说一句，再回 S43 或 S40 对照。系统安排的复习以页面日期为准；跟读和独立说是两件事，这次听的是合成音，不当作听懂陌生人。'},{kind:'topik',title:'下一课为什么从第 117 课开始？',body:'这是进阶课程的起始编号，不用另找 S49。先在 S28 第 2、3 步分清谁在看、看什么，再去第 117 课把两者放进同一句话里。'}],
    jaNote:'韩语的助词和日语一样能标出名词的角色。复习 S28 时可把主语标记和「が」、宾语标记和「を」对照，再关掉提示试一次。'
   },
   vocabNew:[],
   exercises:[
    {id:'s48-fl1',tier:'recall',strand:'fluency',kind:'listen_pick_meaning',audioGate:true,audioText:'내일 오후 두 시에 만나요.',meaning:'明天下午两点见。',audioSource:'tts',prompt:'听辨练习：重听学过的约见句。同学约你什么时候见面？先听，再选日程。',options:[
     {label:'今天下午两点见',why:'你听对了钟点，但把明天当成今天。先重听最开头，分辨 내일（明天）和 오늘（今天）。回看 S42 第 1 步。'},
     {label:'明天下午两点见',why:'对。내일 是明天，오후 是下午，두 시 是两点。에 贴着时间，만나요 表示见面。'},
     {label:'明天下午两点半见',why:'日期和下午都对，但你多听了半小时。重听 두 시 后面有没有表示半的 반 或三十分的 삼십 분。回看 S41 第 2 步。'}
    ],correctIndex:1},
    {id:'s48-c1',tier:'recall',strand:'language_focused',kind:'choice',prompt:'读菜单：菜单上写着「아이스 커피 2,000원」，这是每杯的价格。你要点两杯冰咖啡。哪一组的点单句和总价都对？',options:[
     {label:'아이스 커피 두 잔 주세요. / 이천 원',why:'두 잔 的确是两杯，但 이천 원 是一杯的价钱。把两杯各自的价格相加，再核对金额。回看 S38 第 2 步。'},
     {label:'아이스 커피 두 잔 주세요. / 사천 원',why:'두 잔 是两杯，总价是 2,000 + 2,000 = 4,000 韩元。报金额用汉字词数词：사 是四，천 是千，合起来就是 사천 원。'},
     {label:'아이스 커피 한 잔 주세요. / 사천 원',why:'钱数算对了，点单却少了一杯。한 잔 是一杯，数两杯时 둘 在 잔 前要变成 두。回看 S37 第 2 步。'}
    ],correctIndex:1},
    {id:'s48-r1',allowHintBeforeFirst:false,checkSpacing:true,checkPunctuation:true,tier:'recall',strand:'language_focused',kind:'spell',prompt:'写熟词：不看范例，用韩文写出“汤汁”。只写两格，中间不空，不加标点。',answer:'국물',hints:['想想这个词里，前一格指“汤”，后一格指“水”。','后一格开头的 ㅁ 会让前一格的收音读成鼻音。写的时候用“汤”原来的收音。回看 S31 第 2 步。'],padLetters:'ㅇㄴㅁㄱㅂㄷㄹㅈㅅㅊㅎㅋㅍㅌㄲㄸㅃㅆㅉㅏㅓㅣㅗㅜㅡㅠㅛㅔㅖㅘㅝㅑㅕㅐㅟㅞㅚㅒㅙㅢ'},
    {id:'s48-sp1',tier:'guided',strand:'meaning_output',kind:'speak_selfcheck',prompt:'开口自查：同学帮你指了路。只说一句礼貌的“谢谢”。',cue:'先不看字，自己说。听示范时留意闭唇的地方；不确定时回看 S31 第 3 步。',modelText:'감사합니다.',meaning:'谢谢。'}
   ]
  }
 ]

 if(root.HangulSpiralPilot){
  const mergedUnits=[...root.HangulSpiralPilot.SPIRAL_UNITS,...EXT_UNITS]
  const mergedLessons=[...root.HangulSpiralPilot.SPIRAL_LESSONS,...EXT_LESSONS]
  root.HangulSpiralPilot=Object.freeze({...root.HangulSpiralPilot,SPIRAL_UNITS:mergedUnits,SPIRAL_LESSONS:mergedLessons})
 }
 if(typeof module!=='undefined'&&module.exports)module.exports={EXT_UNITS,EXT_LESSONS}
})(typeof globalThis!=='undefined'?globalThis:this);
