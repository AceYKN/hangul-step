// On-Demand Phonology & Orthography Reference Clinics (R01-R18, 6 Topics)
// Strictly aligned 1-to-1 with spec/00-phonology-orthography.md Part 2.
// Never acts as an entry gate; accessible on demand at #clinics / #clinic/:idx
// and triggered contextually from Stage 0-4 drawers when learners hit real words.
;(function(root){
 const REF_GROUPS=[
  {id:'g-a',code:'专题 A',title:'隔音、腭化边界与字母名连读',range:[0,3]},
  {id:'g-b',code:'专题 B',title:'通用 ㅎ 收音的四条路',range:[3,5]},
  {id:'g-c',code:'专题 C',title:'11 个复合双收音全解与硬例外',range:[5,9]},
  {id:'g-d',code:'专题 D',title:'紧音化、鼻音化与流音化全系',range:[9,12]},
  {id:'g-e',code:'专题 E',title:'ㄴ 添音、间音 ㅅ 与口语元音',range:[12,15]},
  {id:'g-f',code:'专题 F',title:'正字分写、头音法则与输入强化',range:[15,18]}
 ]

 const REF_CLINICS=[
  {
   code:'R01',group:0,stage:0,isClinic:true,lessonId:'ref-p01-jeoleum',edition:1,
   title:'隔音（절음）：遇实义元音词先变代表音再连读',word:'밭 아래',meaning:'菜地下面',
   ruleRef:'标准发音法第 15 条',triggerHook:'1 级方位词（137）& 맛있다（118）',
   summary:'后面是无实义助词（밭을）→ 原收音直接连读 [바틀]；后面是有实义的独立词（밭 아래 / 겉옷）→ 先把收音折成 7 个代表音再连读（[바다래] / [거돋]）！',
   examples:[
    {word:'밭 아래',pron:'[바다래]',note:'아래（下面）有实义：ㅌ 先变 대표음 ㄷ，再连读成 다'},
    {word:'겉옷',pron:'[거돋]',note:'옷（衣服）有实义：ㅌ→ㄷ 再连读'},
    {word:'맛있다',pron:'[마딛따 / 마싣따]',note:'规范主音 [마딛따]，同时正式容许高频读法 [마싣따]'}
   ],
   trap:'不要把「밭을[바틀]」（助词）和「밭 아래[바다래]」（实义词）混成一种连读！',
   check:{prompt:'「밭 아래」（菜地下面）按标准发音法第 15 条应读作哪一个？',options:[{label:'[바다래]',why:'正确！아래 有实义，ㅌ 先变代表音 ㄷ 再连读。'},{label:'[바타래]',why:'只有接无实义助词/词尾时才原样送气连读。'}],correctIndex:0}
  },
  {
   code:'R02',group:0,stage:0,isClinic:true,lessonId:'ref-p02-palatal-bounds',edition:1,
   title:'腭化扩展与不腭化反例（구개음화）',word:'같이',meaning:'一起',
   ruleRef:'标准发音法第 17 条',triggerHook:'1 级 같이（154）& 3 级被动 닫히다（320）',
   summary:'词末 ㄷ / ㅌ / ㄾ 遇形式语素 이 / 히 时腭化为 [지 / 치]（같이[가치]、굳이[구지]、닫히다[다치다]）；但在同一个词根内部（잔디 草坪）绝不腭化！',
   examples:[
    {word:'같이',pron:'[가치]',note:'ㅌ + 副词后缀 이 → [치]'},
    {word:'닫히다',pron:'[다치다]',note:'ㄷ + 被动后缀 히 → 先送气再腭化 [치]'},
    {word:'잔디',pron:'[잔디]',note:'反例：同一语素内部绝不腭化！'}
   ],
   trap:'看到 ㄷ+이 就乱变 [지] 是过度泛化；必须是跨语素边界（词干 + 助词/后缀）才触发！',
   check:{prompt:'下面哪个词因为属于同一语素内部，绝对不能发生腭化？',options:[{label:'잔디（草坪）',why:'正确！잔디 是单一词根，保持读 [잔디]。'},{label:'같이（一起）',why:'같이 跨后缀边界，必须腭化读 [가치]。'}],correctIndex:0}
  },
  {
   code:'R03',group:0,stage:0,isClinic:true,lessonId:'ref-p03-letter-names',edition:1,
   title:'韩文字母全名与接助词特殊连读',word:'디귿이',meaning:'字母 ㄷ（主语）',
   ruleRef:'标准发音法第 16 条',triggerHook:'纯按需查阅专题（不阻挡日常交际）',
   summary:'韩文字母名（디귿/키읔/히읗 等）接元音助词时，唯独字母名走特殊连读：디귿이[디그시]、키읔이[키으기]、히읗이[히으시]。严禁把这条特例类推到普通名词！',
   examples:[
    {word:'디귿이',pron:'[디그시]',note:'字母名特例：ㄷ 收音按 ㅅ 连读成 [시]'},
    {word:'키읔이',pron:'[키으기]',note:'字母名特例：ㅋ 按 ㄱ 连读'},
    {word:'히읗이',pron:'[히으시]',note:'字母名特例：ㅎ 按 ㅅ 连读'}
   ],
   trap:'这是全韩语仅限于“字母名称”的封闭规则，普通名词（如 밭이 / 부엌이）完全不套用此条！',
   check:{prompt:'「디귿이」（字母 ㄷ 作主语）的标准读音是？',options:[{label:'[디그시]',why:'正确！第 16 条明文规定字母名 디귿 接 이 读 [디그시]。'},{label:'[디그지]',why:'字母名不走普通腭化，必须按第 16 条读 [디그시]。'}],correctIndex:0}
  },
  {
   code:'R04',group:1,stage:0,isClinic:true,lessonId:'ref-p04-h-aspiration',edition:1,
   title:'ㅎ 收音送气化与反向送气（거센소리되기）',word:'놓고',meaning:'放下然后',
   ruleRef:'标准发音法第 12 条第 1 项',triggerHook:'1 级词典形 좋다（118）',
   summary:'ㅎ 收音遇到后面的 ㄱ / ㄷ / ㅈ，两者合体变成送气音 [ㅋ / ㅌ / ㅊ]（놓고[노코]、좋다[조타]）；反过来 ㄱ/ㄷ/ㅂ/ㅈ 收音遇到 ㅎ 也同样合体送气（축하[추카]）！',
   examples:[
    {word:'놓고',pron:'[노코]',note:'ㅎ + ㄱ → [ㅋ]'},
    {word:'좋다',pron:'[조타]',note:'ㅎ + ㄷ → [ㅌ]'},
    {word:'놓다',pron:'[노타]',note:'ㅎ + ㄷ → [ㅌ]'}
   ],
   trap:'发音合体成 ㅋ/ㅌ/ㅊ，但拼写永远保留原词干里的 ㅎ（绝不写成 조타）！',
   check:{prompt:'「놓고」（放下然后……）按 ㅎ 送气化规则读作？',options:[{label:'[노코]',why:'正确！ㅎ + ㄱ 合并送气为 [ㅋ]。'},{label:'[녹꼬]',why:'ㅎ 遇 ㄱ 不是紧音化，而是合并送气！'}],correctIndex:0}
  },
  {
   code:'R05',group:1,stage:0,isClinic:true,lessonId:'ref-p05-h-elision-sn',edition:1,
   title:'ㅎ 遇元音脱落与遇 ㅅ / ㄴ 音变',word:'좋아요',meaning:'好、喜欢',
   ruleRef:'标准发音法第 12 条第 2–4 项',triggerHook:'1 级 좋아요（122）& 2 级 ㅎ 不规则（210）',
   summary:'ㅎ 收音其余三条路：① 遇元音开头词尾直接脱落（좋아요[조아요]、넣어요[너어요]）；② 遇 ㅅ 变紧音 [ㅆ]（닿소[다쏘]）；③ 遇 ㄴ 鼻音化读 [ㄴ]（놓는[논는]）！',
   examples:[
    {word:'좋아요',pron:'[조아요]',note:'ㅎ 遇元音 아 直接脱落不发声'},
    {word:'놓는',pron:'[논는]',note:'ㅎ 遇鼻音 ㄴ 同化为 [ㄴ]'},
    {word:'닿소',pron:'[다쏘]',note:'ㅎ 遇 ㅅ 变紧音 [ㅆ]'}
   ],
   trap:'虽然 좋아요 听起来完全没有 ㅎ，拼写时词干 좋 的 ㅎ 绝不能省掉！',
   check:{prompt:'「좋아요」的 ㅎ 遇到元音 아 会怎么变化？',options:[{label:'直接脱落读 [조아요]，但写法保留 ㅎ',why:'正确！第 12 条第 4 项规定 ㅎ 遇元音词尾脱落。'},{label:'变成送气读 [조하요]',why:'ㅎ 在词干收音位置遇元音词尾是脱落，不是连读成 ㅎ。'}],correctIndex:0}
  },
  {
   code:'R06',group:2,stage:0,isClinic:true,lessonId:'ref-p06-double-left-link',edition:1,
   title:'常用念左双收音与连读 ㅅ→ㅆ（ㄳ / ㄵ / ㅄ）',word:'없어요',meaning:'没有',
   ruleRef:'标准发音法第 10、14 条',triggerHook:'1 级 있다/없다（120）& 앉아요（122）',
   summary:'词末或辅音前 ㄳ/ㄵ/ㅄ 只念左边（값[갑]、없다[업따]、앉다[안따]）；遇元音助词/词尾时左留右移，若右边是 ㅅ 则必须读紧音 [ㅆ]：값이[갑씨]、없어요[업써요]！',
   examples:[
    {word:'값',pron:'[갑]',note:'词末只念左 ㅂ'},
    {word:'값이',pron:'[갑씨]',note:'左 ㅂ 留下，右 ㅅ 移过去变紧音 [ㅆ]'},
    {word:'없어요',pron:'[업써요]',note:'最高频日常词！左 ㅂ 留，右 ㅅ 变 [써]'}
   ],
   trap:'注意写「없어요」不写「업써요」，且 앉아요 读 [안자요]（右 ㅈ 不变紧）！',
   check:{prompt:'「값이」（价钱作主语）接元音助词 이 时怎么读？',options:[{label:'[갑씨]',why:'正确！双收音右边的 ㅅ 移位连读必变紧音 [ㅆ]。'},{label:'[가비]',why:'双收音遇元音不是只留左边，右边的 ㅅ 必须移到下一格！'}],correctIndex:0}
  },
  {
   code:'R07',group:2,stage:0,isClinic:true,lessonId:'ref-p07-double-lb-exceptions',edition:1,
   title:'ㄼ / ㄽ / ㄾ 及两大硬例外（밟다 / 넓둥글다）',word:'넓다',meaning:'宽广',
   ruleRef:'标准发音法第 10 条及但书',triggerHook:'1 级固有词 여덟（148）& 3 级 밟히다（320）',
   summary:'ㄼ/ㄽ/ㄾ 原则全念左边 ㄹ（여덟[여덜]、넓다[널따]、짧다[짤따]）；唯独两大硬例外念右边 ㅂ：① 动词 밟- 遇辅音永远读 [밥]（밟다[밥따]）；② 넓죽하다 / 넓둥글다 / 넓적하다 三个形容词读 [넙]！',
   examples:[
    {word:'넓다',pron:'[널따]',note:'常规念左 ㄹ'},
    {word:'여덟',pron:'[여덜]',note:'固有词“八”念左 ㄹ'},
    {word:'밟다',pron:'[밥따]',note:'核心例外：踩（밟-）遇辅音一律念右 ㅂ'}
   ],
   trap:'千万别把 [밥따] 的例外套回 넓다（宽是 [널따]），也别在元音前 밟아요 丢掉 ㄹ（仍读 [발바요]）！',
   check:{prompt:'下面哪个 ㄼ 词干遇辅音时属于例外，必须念右边的 ㅂ？',options:[{label:'밟다（踩 → [밥따]）',why:'正确！밟- 遇辅音一律读 [밥]。'},{label:'넓다（宽 → [널따]）',why:'넓다 走常规念左 ㄹ，读 [널따]。'}],correctIndex:0}
  },
  {
   code:'R08',group:2,stage:0,isClinic:true,lessonId:'ref-p08-double-right-lg',edition:1,
   title:'念右双收音（ㄺ / ㄻ / ㄿ）与谓词 ㄺ+ㄱ 例外',word:'닭',meaning:'鸡',
   ruleRef:'标准发音法第 11 条及但书',triggerHook:'1 级 읽다（118, 123）& -고（170）',
   summary:'全韩语只有 3 个双收音默认念右边：ㄺ→ㄱ（닭[닥]、읽다[익따]）、ㄻ→ㅁ（삶[삼]）、ㄿ→ㅂ（읊다[읍따]）。关键例外：谓词词干 ㄺ 紧跟 ㄱ 开头词尾时改念左 ㄹ（읽고[일꼬]、맑고[말꼬]），但名词仍念右 ㄱ（닭고기[닥꼬기]）！',
   examples:[
    {word:'닭',pron:'[닥]',note:'默认念右 ㄱ'},
    {word:'읽고',pron:'[일꼬]',note:'谓词 ㄺ + ㄱ 词尾 → 改念左 ㄹ 并紧音化'},
    {word:'닭고기',pron:'[닥꼬기]',note:'名词复合词不适用谓词例外，仍念右 [닥]！'}
   ],
   trap:'记住“动词/形容词 ㄺ+ㄱ 才念 [ㄹ꼬]，名词 닭고기 仍念 [닥꼬기]”！',
   check:{prompt:'动词「읽고」（读完然后……）的标准读音是？',options:[{label:'[일꼬]',why:'正确！谓词词干 ㄺ 遇 ㄱ 开头词尾改念左 ㄹ。'},{label:'[익꼬]',why:'名词 닭고기 才念 [닥꼬기]，谓词 읽고 走第 11 条但书读 [일꼬]。'}],correctIndex:0}
  },
  {
   code:'R09',group:2,stage:0,isClinic:true,lessonId:'ref-p09-double-nh-lh',edition:1,
   title:'含 ㅎ 双收音（ㄶ / ㅀ）与 27 种收音总览',word:'많다',meaning:'多',
   ruleRef:'标准发音法第 10、12、15 条',triggerHook:'1 级 많아요（122）& -지 않다（142）',
   summary:'ㄶ / ㅀ 结合了“念左”与“ㅎ 四路”：① 遇 ㄱ/ㄷ/ㅈ 送气（많다[만타]、싫다[실타]）；② 遇元音 ㅎ 脱落、左边连读（많아요[마나요]、싫어요[시러요]）；③ ㅀ 遇 ㄴ 流音化（싫네[실레]）！',
   examples:[
    {word:'많다',pron:'[만타]',note:'左 ㄴ 留 + ㅎ 遇 ㄷ 送气成 [타]'},
    {word:'많아요',pron:'[마나요]',note:'ㅎ 遇元音脱落，左 ㄴ 顺势连读'},
    {word:'닭 앞에',pron:'[다가페]',note:'双收音遇实义词 앞 先念右 ㄱ 再连读'}
   ],
   trap:'写「많아요」「않아요」时，虽然听感像 [마나요/아나요]，词干里的 ㅎ 绝不可漏！',
   check:{prompt:'「많아요」（很多）的自然标准读音是？',options:[{label:'[마나요]',why:'正确！ㅎ 遇元音脱落，左边的 ㄴ 连读成 나。'},{label:'[만하요]',why:'双收音里的 ㅎ 遇元音词尾同样脱落，不发 [하]。'}],correctIndex:0}
  },
  {
   code:'R10',group:3,stage:0,isClinic:true,lessonId:'ref-p10-tensify-all5',edition:1,
   title:'紧音化五大条件与必记反例（된소리되기）',word:'갈 곳',meaning:'要去的地方',
   ruleRef:'标准发音法第 23–27 条',triggerHook:'1 级 -(으)ㄹ 거예요（165）、2 级 -(으)ㄹ 수（224）、3 级被动（320）',
   summary:'五大条件：① 塞音+松音（국밥[국빱]）；② 谓词词干 ㄴ/ㅁ+词尾（신고[신꼬] 穿鞋 vs 名词 신고[신고] 申报！被动 안기다 不紧！）；③ 汉字词 ㄹ+ㄷ/ㅅ/ㅈ（결심[결씸] vs 결과[결과] 不紧！）；④ 冠形 -(으)ㄹ+松音（갈 곳[갈꼳]、할 수[할쑤]）；⑤ -(으)ㄹ 语尾（-(으)ㄹ게요[을께요]、-(으)ㄹ수록[을쑤록]）！',
   examples:[
    {word:'신다',pron:'[신따]',note:'条件②：谓词词干 ㄴ + 词尾 ㄷ 紧音化'},
    {word:'결심',pron:'[결씸]',note:'条件③：汉字词 ㄹ 后接 ㄷ/ㅅ/ㅈ 紧音化'},
    {word:'갈 곳',pron:'[갈꼳]',note:'条件④：将来冠形词形 -(으)ㄹ 后松音紧音化'}
   ],
   trap:'名词+助词、被动后缀 -기-（안기다）、汉字词 ㄹ+ㄱ/ㅂ（결과/발표）都不触发紧音化！',
   check:{prompt:'汉字词「결심」（决心）和「결과」（结果）为什么只有前者紧音化？',options:[{label:'汉字词 ㄹ 后只让 ㄷ / ㅅ / ㅈ 紧音化，不包含 ㄱ',why:'正确！第 26 条仅限 ㄹ 后的 ㄷ, ㅅ, ㅈ。'},{label:'因为 결과 没有收音',why:'결 同样是 ㄹ 收音，差别在于后面是 ㅅ 还是 ㄱ。'}],correctIndex:0}
  },
  {
   code:'R11',group:3,stage:0,isClinic:true,lessonId:'ref-p11-nasal-double',edition:1,
   title:'鼻音化全解与双重鼻音化（독립 / 종로）',word:'독립',meaning:'独立',
   ruleRef:'标准发音法第 18–19 条',triggerHook:'1 级交通站名（191）& 3 级汉字词（361）',
   summary:'① 塞音遇 ㄴ/ㅁ 鼻音化（국물[궁물]）；② ㅁ/ㅇ 后面的 ㄹ 变鼻音 [ㄴ]（종로[종노]、정류장[정뉴장]）；③ ㄱ/ㅂ 撞上 ㄹ 时发生「双重鼻音化」——先 ㄹ→ㄴ，再前格鼻音化（독립[동닙]、협력[혐녁]）！',
   examples:[
    {word:'종로',pron:'[종노]',note:'ㅇ + ㄹ → ㅇ + ㄴ'},
    {word:'독립',pron:'[동닙]',note:'ㄱ + ㄹ → 双重鼻音化 [ㅇ + ㄴ]'},
    {word:'국물',pron:'[궁물]',note:'ㄱ + ㅁ → ㅇ + ㅁ'}
   ],
   trap:'双重鼻音化是一气呵成的推导结果 [동닙]，不要分成两步慢慢读！',
   check:{prompt:'首尔地名「종로」（钟路）按鼻音化第 19 条应读作？',options:[{label:'[종노]',why:'正确！ㅇ 后的 ㄹ 鼻音化为 [ㄴ]。'},{label:'[종로]',why:'ㅁ/ㅇ 后面紧跟 ㄹ 时，ㄹ 必须变为鼻音 [ㄴ]。'}],correctIndex:0}
  },
  {
   code:'R12',group:3,stage:0,isClinic:true,lessonId:'ref-p12-liquid-exceptions',edition:1,
   title:'流音化（유음화）与 2+1 汉字词不流音化例外',word:'신라',meaning:'新罗',
   ruleRef:'标准发音法第 20 条及但书',triggerHook:'2 级 연락（246）& 3–4 级新闻汉字词（361, 450）',
   summary:'ㄴ 与 ㄹ 相邻（无论前后）通常同化为双 ㄹ（신라[실라]、연락[열락]、설날[설랄]）。但 2+1 结构的汉字派生词（2 字词 + 1 字词素）反过来读鼻音 [ㄴ]：생산량[생산냥]、입원료[이붠뇨]、의견란[의견난]！',
   examples:[
    {word:'신라',pron:'[실라]',note:'常规流音化：ㄴ + ㄹ → [ㄹ + ㄹ]'},
    {word:'생산량',pron:'[생산냥]',note:'2+1 例外：생산（生产）+ 량（量）→ [ㄴ + ㄴ]'}
   ],
   trap:'看到 ㄴ+ㄹ 别一刀切全读双 ㄹ，遇到「生产量/住院费/意见栏」这类 2+1 汉字词要念 [ㄴㄴ]！',
   check:{prompt:'「생산량」（生产量，생산 + 량）属于 2+1 汉字词例外，应读作？',options:[{label:'[생산냥]',why:'正确！第 20 条但书规定此类 2+1 汉字词将 ㄹ 读为 [ㄴ]。'},{label:'[생살량]',why:'신라/연락 走常规流音化，생산량 是典型的鼻音化例外。'}],correctIndex:0}
  },
  {
   code:'R13',group:4,stage:0,isClinic:true,lessonId:'ref-p13-n-insertion',edition:1,
   title:'ㄴ 添音（ㄴ 첨가）与不添音反例',word:'꽃잎',meaning:'花瓣',
   ruleRef:'标准发音法第 29 条',triggerHook:'1 级数字 십육（146）& 日期 금요일（151）',
   summary:'复合词/派生词中，前字有收音且后字以 이/야/여/요/유 开头时，中间常自动添入一个 [ㄴ]（再联动鼻音/流音化）：꽃잎[꼰닙]、한여름[한녀름]、서울역[서울력]、십육[심뉵]！但单纯连读词如 금요일[그묘일] 不添音。',
   examples:[
    {word:'꽃잎',pron:'[꼰닙]',note:'꽃 + 잎 → 添 ㄴ 再鼻音化 [꼰닙]'},
    {word:'서울역',pron:'[서울력]',note:'서울 + 역 → 添 ㄴ 再流音化 [서울력]'}
   ],
   trap:'数字 16（십육[심뉵]）和 26（이십육[이심뉵]）是听力高频暗礁，提前记牢就不慌！',
   check:{prompt:'「꽃잎」（花瓣，꽃 + 잎）触发 ㄴ 添音与鼻音化后读作？',options:[{label:'[꼰닙]',why:'正确！先添 ㄴ 得 [꼳닙]，再鼻音化为 [꼰닙]。'},{label:'[꼬칩]',why:'잎 是实义词，绝不走普通助词腭化！'}],correctIndex:0}
  },
  {
   code:'R14',group:4,stage:0,isClinic:true,lessonId:'ref-p14-saisiot',edition:1,
   title:'间音 ㅅ（사이시옷）与唯一 6 个汉字词书写特例',word:'나뭇가지',meaning:'树枝',
   ruleRef:'发音法第 30 条 / 正字法第 30 条',triggerHook:'3 级正字法攻坚（358–360）',
   summary:'含固有词的复合名词若发生紧音/鼻音/添音且前字无收音，常在接缝补写间音 ㅅ（나뭇가지[나무까지/나묻까지]）。纯汉字复合词原则绝不写 ㅅ，全韩语只有 6 个特例：곳간, 셋방, 숫자, 찻간, 툇간, 횟수！',
   examples:[
    {word:'나뭇가지',pron:'[나무까지 / 나묻까지]',note:'나무 + 가지 接缝加间音 ㅅ'},
    {word:'숫자',pron:'[수짜 / 숟짜]',note:'6 个汉字词特例之一（对比 개수/초점 无 ㅅ！）'}
   ],
   trap:'「개수（个数）」「초점（焦点）」和表示“代价”的纯汉字词，都不在 6 个特例里。即使听到紧音，也不能添 ㅅ。',
   check:{prompt:'下面哪个纯汉字词允许且必须写间音 ㅅ？',options:[{label:'숫자（数字）',why:'正确！숫자 是唯一 6 个汉字词特例之一。'},{label:'개수（个数，不应写 갯수）',why:'개수 不在 6 特例之列，规范写作 개수。'}],correctIndex:0}
  },
  {
   code:'R15',group:4,stage:0,isClinic:true,lessonId:'ref-p15-ui-and-spoken-v',edition:1,
   title:'ㅢ 四种读法全览与现代口语元音倾向',word:'의사',meaning:'医生',
   ruleRef:'标准发音法第 4–5 条',triggerHook:'1 级词典查证 & 3–4 级口语听解（370, 427）',
   summary:'ㅢ 四位置规则：① 词首 ㅇ+ㅢ 必读 [의]（의사）；② 辅音后必读 [이]（희망[히망]）；③ 非词首 ㅇ+ㅢ 读 [의] 亦容许 [이]（주의）；④ 所属助词 의 读 [의] 亦容许 [에]（우리의）。另须了解现代口语 ㅐ/ㅔ 合流与 ㅗ→ㅜ 轻度抬高倾向。',
   examples:[
    {word:'의사',pron:'[의사]',note:'词首 ㅇ+ㅢ 必须读 [의]'},
    {word:'게',pron:'[게]',note:'口语中 게（螃蟹）与 개（狗）几乎同音，靠语境区分'}
   ],
   trap:'口语里「그리고」常听起来像 [그리구]，但书面写作必须严守规范正字「그리고」！',
   check:{prompt:'「희망」（希望）里的 ㅢ 接在辅音 ㅎ 后面，标准读音是？',options:[{label:'[히망]',why:'正确！辅音后面的 ㅢ 一律读作 [이]。'},{label:'[희망]（双元音）',why:'只有词首零声母 ㅇ+ㅢ 才必须读 [의]。'}],correctIndex:0}
  },
  {
   code:'R16',group:5,stage:0,isClinic:true,lessonId:'ref-p16-spacing-punct',edition:1,
   title:'人名、称呼、标点与数字单位分写进阶',word:'김민수 씨',meaning:'金敏洙先生/女士',
   ruleRef:'韩文正字法第 41–43, 48–49 条',triggerHook:'1 级称呼（121）& 量词（149）',
   summary:'① 姓与名连写，称呼语「씨 / 선생님」前必空格（김민수 씨）；② 助词紧贴前词，依存名词（수 / 것 / 때 等）前必空格；③ 阿拉伯数字与年月日单位（2026년 2월 5일）原则空格、亦容许紧贴。',
   examples:[
    {word:'김민수 씨',pron:'[김민수 씨]',note:'姓名连写，씨 前必须空一格'},
    {word:'띄어쓰기',pron:'[띠어쓰기 / 띠여쓰기]',note:'意为“分写/空格”'}
   ],
   trap:'最常见失分点：把「김민수 씨」连写成「김민수씨」，或把「할 수 있다」连写成「할수있다」！',
   check:{prompt:'下面哪一种姓名加称呼的空格写法完全符合韩文正字法？',options:[{label:'김민수 씨',why:'正确！姓和名连写，称呼 씨 前空一格。'},{label:'김 민수씨',why:'姓和名通常连写，而称呼 씨 前必须空格。'}],correctIndex:0}
  },
  {
   code:'R17',group:5,stage:0,isClinic:true,lessonId:'ref-p17-initial-law-contract',edition:1,
   title:'头音法则（두음법칙）与元音缩约底层',word:'여자',meaning:'女子',
   ruleRef:'韩文正字法第 10–12, 34–36 条',triggerHook:'1 级 해요체 缩约（122–125）& 3 级汉字词（361）',
   summary:'① 韩国汉字词词首不放 ㄴ+이系 或 ㄹ：词首 녀→여（여자 vs 남녀）、력→역（역사 vs 이력서）、로→노（노동 vs 근로）、래→내（내일 vs 미래），外来语（라디오）不受限；② 元音遇 -아/어 缩约：보+아→봐、오+아→와、주+어→줘、크+어→커！',
   examples:[
    {word:'여자',pron:'[여자]',note:'同汉字“女”：词首 여（여자），词中 녀（남녀）'},
    {word:'봐요',pron:'[봐요]',note:'보 + 아요 → 缩约成 봐요'}
   ],
   trap:'记住「남녀（男女）」和「여자（女子）」里的 녀/여 是同一个汉字“女”，背汉字词速度立刻翻倍！',
   check:{prompt:'同一个汉字“来（來）”，在“明天”里放词首写作「내일」，在“未来”里放第二格应写作？',options:[{label:'미래',why:'正确！非词首恢复原本的 ㄹ 音，写作 미래。'},{label:'미내',why:'头音法则只作用于词首，词中恢复 ㄹ。'}],correctIndex:0}
  },
  {
   code:'R18',group:5,stage:0,isClinic:true,lessonId:'ref-p18-ime-advanced-blind',edition:1,
   title:'双收音键盘输入、退格与听辨练习准备',word:'값이',meaning:'价钱（输入强化）',
   ruleRef:'综合实操专题',triggerHook:'1–2 级听力与打字强化选练',
   summary:'用系统韩语双式打格底的复合双收音（如 값），先按左边的辅音键，再按右边的。接元音开头的助词 이（값이）时，先给助词按占位圆圈 ㅇ，再按元音。本站屏幕字母键直接点合好的双收音：例如 값 的格底点一次 ㅄ。这里是示范；盲听要到听辨练习中先听、不看字。',
   examples:[
    {word:'값이',pron:'[갑씨]',note:'键序：ㄱ ㅏ ㅂ ㅅ ㅇ ㅣ（补 ㅇ 防 ㅅ 抢跑！）'},
    {word:'불',pron:'[불]',note:'三组起音强化入口：불 / 풀 / 뿔 最小对立盲听'}
   ],
   trap:'系统输入法还在拼字时，退格可能先撤掉右边一个部件；确认后，可能删掉一整格。先按一次看剩什么，再补一键或重打一格。旧课“跟打”的屏幕键盘撤的是最后一次点键；双收音若只点了一次，退格也会整对撤掉。',
   check:{prompt:'在 2-벌식 键盘上打出「없어요」（没有），敲完 ㅇ ㅓ ㅂ ㅅ 之后下一步必须按哪个键？',options:[{label:'按占位圆圈 ㅇ，再按 ㅓ',why:'正确！补敲 ㅇ 才能让 ㅂㅅ 稳稳留在第一格格底。'},{label:'直接按 ㅓ',why:'直接按 ㅓ 会把 ㅅ 抢跑到下一格变成错字「업서요」！'}],correctIndex:0}
  }
 ]

 const api=Object.freeze({REF_GROUPS,REF_CLINICS})
 if(typeof module!=='undefined'&&module.exports)module.exports=api
 root.HangulRefClinics=api
})(typeof globalThis!=='undefined'?globalThis:this);
