# 初见韩语 · Hangul Step

给中文读者，从零开始学韩语。中文讲原理，每课都能展开或收起日语对照，提示迁移和误区。

[进入教材](https://aceykn.github.io/hangul-step/) · [课程规格与长期路线](SPEC.md) · [入门试教稿](spec/foundation-plan.md) · [备课手册](spec/ai-authoring-guide.md) · [复习设计](spec/retrieval.md)

本发布包的进阶试读编至第 206 课，阶段 1 第 117–206 课共 90 课。第 201–202 课带着你练听读题型，第 203 课用 15 道听力、20 道阅读原创题做诊断，可自选是否计时，不换算 TOPIK 成绩。第 204–205 课分别练短文改稿和生活口语自查；录音仅在你主动允许时使用麦克风，不上传。

第 201 课课后和第 203 课听力交卷后各有两段约 28–32 秒的独立补练。先完整听，再看选项，作答后才显示台词和错因。四段均为预制合成音，不计入原有 25 道短听力题或第 203 课的 15 听／20 读诊断，不改成绩或进度，也不算真人听力验收。

第 206 课可分开做阅读和站内写作试练；尚无经授权并听审的陌生真人音频，正式盲听标为「未测」。不合并分数、不发证，也不会据此开放第 207 课或阶段 2。点[进阶课程目录](https://aceykn.github.io/hangul-step/#curriculum)查看线上可读的课。

原编号第 1–116 课仍可从旧进度接续。从 아이 的两个音节开始，学会问「뭐예요?」、用简短的礼貌句回答，再从图卡过渡到逛商场时问位置、认物品和纠正猜测，学会在饮品柜台点单，和同伴买野餐用的水果和点心，再读图画书、给主角的物品写名牌，走进兔子开的食品店，帮它把写乱的标签放回原位。先借汤和米饭练收音，再用时间卡、字母名和衣架上的牌子分清收尾的动作与写法。梳子、欠款和光线三个词单独念起来竟然一样。再到屋后，看看菜地的牌子怎么写成了米饭。然后给猕猴桃开头的字母写张名牌，站到小猪的位置指一指哪边是前方。地上画了一个圈，小猪转过身后还在圈外吗？接着查一查，梳子的标签为何念对了却写错了。给红茶开头的字母也写张名片。试着描述面包和树的大小，给三个本来同音的词加主语标记，听听它们还一样吗？顺着窗前的视线分清谁看谁，试着把角色对调。再到山坡上找钥匙，听听“看菜地”“菜地很大”“菜地下方”里同一个词怎样变了读音。进入单元 24，比较字母名和普通名词，拆解词干、词尾，辨别 ㅎ 收音的四条路。单元 25 从商店价签上的一个字读到“在鸡的前面”，学会处理 11 组双收音。单元 26 从念菜名、看申报单和辨认汉字词学紧音化，再用行程便笺区分词尾与名词。单元 27 跟着报站找路，练习分清鼻音和边音，按意思找回原字。单元 28 从花瓣读到星期名，再辨间音、助词和日常口语中的元音。单元 29 在留言和日历里补空格，拆开汉字词和礼貌说法，再把听见的音还原成文字。单元 30 串起起音、元音、音变与短句听写，另附不计分的遮字自练。单元 31 在双式键盘上从敲一个字到输入短句，最后分别检查读音、听辨、听写与打字。每课两道判断、一道自主拼写和三道分期复习，共 696 道常规任务；另有 232 道复习纠错用的陌生拼写题。普通错题可单独重练。间隔以本地日历日计算；错后先纠正，再用未见过的变式重新验证，同一题重做不当作独立证据。后续计划延伸到日常交际、TOPIK I 和 TOPIK II 6 级。这 116 课覆盖起步部分，后接上面的阶段 1。

## 第一单元

四课分别学会读写“孩子、黄瓜、我、树”。讲解里可以点两个音来回听。最后一题听词拼写，先选开头，再选元音，拼好的字会直接显示在格子里。点格子下面的小字母就能单独改这一笔。学过的课可以从讲解页直接进入拼写练习。

## 听读小馆

[听读小馆](https://aceykn.github.io/hangul-step/library/)有 5 组熟词、1 个第一单元试听练习、10 篇韩语故事选段和 3 张首尔场馆告示。30 段真人朗读配有原图、中文讲解和可选提示。材料会在对应课程中自动出现，熟词在回顾时听，故事和告示在学完本课后练。可以跳过，不影响下一课。第 4 课会遇到[在故事里听出 나](https://aceykn.github.io/hangul-step/library/#listen-na)。[选材、录音授权和验证方法](library/README.md)

## 使用和开发

第 1–102 课的拼写键盘只查韩文字母。第 103 课核对字母和空格，第 104 课加入标点和日期；第 105–110 课专注字母还原，第 111–116 课核对空格和标点。分写题的键盘可单独测试（`node tests/spacing.mjs`），用 ␣ 显示一次空格，按题目要求另查标点或日期；测试用例不计入课程数量。

从[在线课表](https://aceykn.github.io/hangul-step/)开始学习。第 1–76 课和第 77–116 课分两卷，按需打开。进度保存在本浏览器。课程使用[授权录音和预制合成音](audio/credits.html)，直接播放站内 MP3。网站不会给口语自动评分。

源文件在 src 下。course.js 存放讲解和练习，guide.js 保管复习指引与变式，engine.js 负责字母、进度及复习，app.js 处理页面交互。修改后使用 Node.js 20 或以上运行下列命令，无需安装依赖。

```sh
node build.mjs
node tests/guide.mjs
node tests/review.mjs
node tests/progress.mjs
node tests/check.mjs
node tests/stage-validate.mjs
python3 -m http.server 8000 --bind 127.0.0.1
```

在浏览器打开 <http://127.0.0.1:8000/>。Windows 最后一条命令也可用 `py -3 -m http.server 8000 --bind 127.0.0.1`。不再支持双击 index.html 载入课文。旧进度保存在原来的浏览器和网址下；若以前用 localhost，请继续用 <http://localhost:8000/>。GitHub Pages 使用 main 分支根目录。发布时先按[课程包发布流程](docs/curriculum-asset-rollout.md)预部署并核对版本化课程包，再切换配置与生成的 `index.html`；保留旧入口使用的冻结目录和分卷。不要手改生成文件。见[分卷、进度与测试](docs/stage-loading.md)。

自动检查覆盖全部现代韩文预组音节的拆拼往返、各课字母前置、题目与选项结构、逐课推进、错题及复习时间。发音、例句自然度与读者体验仍需人工复核。欢迎在 Issues 里注明具体课号、遇到的困难和设备。

## 把进度带到另一台设备

1. 打开[进度与备份](https://aceykn.github.io/hangul-step/#backup)。在「入门主线」下载当前课程进度。进阶课程、历史学习记录分开备份；需要哪一区就保存哪一区。如有分卷，请保存同一套的全部文件。
2. 在新设备打开同一入口，在对应分区选择文件，分卷一次选齐。先看完成课数、练习记录和备份时间。进阶课须能与已发布目录核对；不能核对时不会替换。
3. 点「取消」不改原记录。确认后用文件中的记录替换所选分区，不合并。下次保存学习进度前可先预览再撤销。备份不含答题原文、写作草稿或录音，换设备后这些内容不会转移。
4. 旧课的书面轨迹不会自动换算成阅读、听力或口语通过。清理网站数据前先确认自己已保存文件。若出现其他标签页已更新或存储空间不足的提示，不要清除本站数据。

[存储、分卷与撤销合同](docs/progress-v2.md)。配好[浏览器测试环境](audio/README.md)后运行 `node tests/progress-browser.mjs` 与 `node tests/backup-browser.mjs`。

## 第一次用韩语键盘

学完第 36 课，打开「拼读台 → 试试系统韩语输入法 · 跟打熟词」。先在系统里选韩语双式键盘。看着 **배**，按英文键位 Q、O（都不按 Shift），打出一个格子再点检查。若出现英文，先切到韩文输入模式；若只出现散开的字母，等输入法把字拼好。第 49、52、83 课后依次加入双音节、单收音和双收音的跟打。没有安装韩语输入法，也能改用屏幕键盘。

跟打不计分。两种键盘分开保留本次输入；换词、换题、刷新时清空。回车不交卷；如果点检查时还在组成最后一格，确认后要再点一次。程序不保存或上传草稿。第 112–116 课拼写题默认打开系统输入框，也可切换到屏幕键盘，检查完成的文字，不把它当成真实键速或键盘型号证明。

`src/ime.js` 负责确认与切换。`node tests/ime.mjs` 检查整格和组合事件；按[浏览器环境说明](audio/README.md)配置后，另跑 `node tests/ime-browser.mjs` 测试跟打和一次性课堂测试题。浏览器用 Chromium 模拟组字，不能代替真机试打。

## 先跟打，再做新题

第 112–115 课，在讲解下方点「跟打」。跟着箭头敲键，普通的大写字母表示键的位置；只有写明 Shift 才要换挡。第一组练梨和饮料；第二组练紧音和复合元音；第三组看格底怎样留住；第四组把童话里的陈述改成问句。点回原课，再用新组合检验自己。

写完第 115 课，在完成页或「复习」打开「四句计时练习」。目标是六分钟内写完四句，超时也能留下来改。这次有没有一次写对、用的是哪种键盘，分句列出。写完第 116 课，再打开「四项自查」。每一项可以单独做，错了点对应的课号回去补。声音来自站内音频，播不出来就先跳过；跳过不是答错，也不算通过。想逐个查键位，再选最下面的加练。自查结果只留在当前页面，刷新就清空，不改复习日期。

开发检查：`node tests/stage-zero.mjs` 核对键位、讲解和新题；`node tests/stage-zero-browser.mjs` 在安装好 Playwright 与 Chromium 的环境里走完整个入口。模拟输入和播放事件不能替代真机或真人验收。

## 遮住韩文，听熟词

学完第 45 课后，点「复习 → 熟词听辨」。先点播放，听完再选中文意思。三种速度合计最多听三遍。没听清可以直接看讲解，对照自己选的词和刚才的词，再回原课找发音动作。第 89 和 96 课后各多一组。音频无法播放时，仍可做文字复习。

这是已学词的合成音练习，不计分，也不占常规题和独立变式名额。没有使用跟读录音，不是第 108 课要求的真人新材料听测。`src/blind.js` 处理遮字和播放；`node tests/check.mjs` 包含无浏览器测试。按[录音检查](audio/README.md)配置 Playwright 后，另跑 `node tests/blind-browser.mjs` 检查页面、读屏可访问树、倍速、播放中断和进度；语音回调为模拟，不代替耳听。

## 怎样自查

在每课最后一步点「合上讲解，试着说一说」。先用自己的话回答，再点「核对想法」，对照自己漏掉了哪个条件。关闭日语也能用。第 77 课起这一栏还有词卡和发音示范。展开讲解不计分，也不代替独立作答。

## 第 15 课的核对范围

- [韩国基础词典：예](https://krdict.korean.go.kr/jpn/dicSearch/SearchView?ParaWordNo=73966&nation=jpn&nationCode=7&viewTypes=on) 是单独回应的用法；[国立国语院对 이에요 和 예요 的说明](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=332922)解释了无收音名词后的缩写，不把完整形式一概判错。
- 词义与单词读音：[마음](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=20911)、[우엉](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=69506)、[몸](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=74138)。句子由教材编写，方括号是按[标准发音法第 13 项及解说](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)推导的读音提示，另见[收音 ㅇ 不移到下一音节](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=328836&searchCondition=&searchKeyword=)。不是词典整句录音或对预制合成音的认证。
- 练习分别检查用法判断、对读音规则的文字判断与拼写。只教新词 몸，不在示范或选项中先给出整句。未测真实听辨和口语；系统目前记录逐课完成、错题与复习，不单独记分“首次无提示迁移”。

## 第 16–20 课与复习数据来源

- [标准发音法第 5、13 条](https://korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)：复合元音与连读。词例 [왕](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=66307)、[아니요](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=17189)，并核对国语院的 [아니에요](https://m.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=330130) 与 [뭐예요](https://www.korean.go.kr/front/mcfaq/mcfaqView.do?mcfaq_seq=6414&mn_id=) 说明。
- 日历和拼写测试可以独立核验，但不等于已完成新手走读、真人音频或外部考试验收。116 课之后的内容仍按规格建设。

## 第 21–23 课图卡

- 第 21 课先用旧词复盘前 20 课，再区分叫声和动物名。第 22、23 课只学新字母作开头时的拼法，不提前开放新收音。图卡和练习为本课自制，单格练习音不要求记词义。
- [标准发音法第 2、5 条](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)与[国立国语院的发音部位说明](https://kli.korean.go.kr/term/trgtWord/indexTrgtWord.do?trgtWordNo=2215915)用于核对元音、辅音分类与舌唇动作。口型文字和示范音频只供练习。
- 《韩国语基础词典》词义：[야옹](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=14289)、[양](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=14318)、[고기](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=31685)、[고양이](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=18779)、[바나나](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=31451)。篮子的用法可对照 [장바구니 释义里的 바구니](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=73700)，只参考语境，不套用复合词的读音。

## 第 24–27 课：从平面图走到柜台

- 新字母依次为 ㅕ、ㄷ、ㅈ、ㅅ。三个新辅音只教开头，不提前作为收音。物品前的口语指示词和后面的话分写，答案展示规范空格和标点，键盘只检查字母。最后的对话按名词的写法拼，不能把读音提示当作答案。
- 用法：[여기](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=17863)、[이거](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=71128)、[어디](https://krdict.korean.go.kr/m/eng/searchResultView?ParaWordNo=60319&currentPage=1&exaType=&font_size=12&mainSearchWord=%EC%96%B4%EB%94%94&nation=eng&nationCode=6&proverbType=&searchType=W&sort=W&viewType=A&wordMatchFlag=N)、[国立国语院对问地点的说明](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=327300&searchCondition=&searchKeyword=)和[问句拼写说明](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=326555)。另参照词典例句中的 [이거 뭐예요?](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=84661) 和 [구두 搭配](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=17192)。
- 物品与读音：[모자](https://krdict.korean.go.kr/jpn/dicSearch/SearchView?ParaWordNo=69297&nation=jpn)、[바지](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=66249)、[우산](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=71103)。按[标准发音法第 13 条](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)给出 ㄴ 后接 이 的连读提示。词典的长音符号只用于说明，不进入朗读文本或拼写答案。[Woo 与 Wiltshire 的实证研究](https://pubmed.ncbi.nlm.nih.gov/43071350/)比较了不同年龄和地区说话人的元音长短，不能据此判定某一个人的发音。预制合成音不作听辨或口语合格证据。

## 第 28–31 课：饮品柜台

- 从 [차（茶）](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=61117) 的开头 ㅊ 体会[送气](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=27331)。在 [보리차（大麦茶）](https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=58398) 的中间练舌尖轻碰，下一课才在 [물（水）](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=17596) 里把 ㄹ 当收音。两种动作参照[国立国语院的说明](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=90&pageIndex=1&qna_seq=328357)，与 이 的衔接按[标准发音法第 13 条](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)推导。拼读台在学完第 29、30 课后依次开放 ㄹ 的开头、收音位置。
- 第 31 课从[给的动作](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=82136)与[请求的用法](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=86558)拆解 주세요。先限定在柜台要东西，不把它当通用的“请”，不要求学生自行推导其他动词变化。口语中简短的物品请求也可见于上面 물 词条的例句。
- 拿一只空杯，指定杯里是某种饮品，再选另一种想点的。两个人分别当顾客和店员，也可一人换角色演练。先问名称，店员按杯中实际内容答，顾客再点自己要的。练习中的示范和作答更换了饮品组合；按题意核对字母，展示标准分词及标点，不把拼写成绩当成已听懂或发音合格。图卡自制，未导入词典音频。

## 第 32–35 课：读菜单，认对餐点

- [코코아（可可饮品，第 2 义）](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=81213)、[커피（咖啡饮品，第 2 义）](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=27372)、[토스트（烤面包片）](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=80740)各带出一个送气的开头。红茶 홍차 的使用场景可参看《韩国语基础词典》[冰茶释义](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=23120)和[茶室词条例句](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=24342)。
- 把第 28 课的 ㅊ 和这次的 ㅋ、ㅍ、ㅌ 放在一起，比一比[四个送气音](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=27331)发音时舌头和嘴唇的动作。另用红茶的第一格练 [ㅎ 的喉部起音](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=330066)。至此练过 14 个基本辅音作开头，收音仍限 ㄴ、ㅁ、ㅇ、ㄹ；其余开头和收音、音变并未全部教完。四张图卡自制。示范音频只供参考，不能据此判断真人听辨或口语水平。
- 换一份订单试试：两人各选一样，先后把自己的请求说完。再互换角色，一人指着已经做好的饮料，故意猜错名称，另一人更正。检查第二个人是否先回应了猜测，再报出真正的饮品名，而不是请店员再做一杯。拼写题只核对字母，空格和标点看反馈中的完整写法。

## 第 36–39 课：野餐前读标签

- 用[梨 배](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=31454)比较 ㅐ 和 ㅔ 的短横，再读[猕猴桃 키위](https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=81824)、[威化饼 웨이퍼](https://www.korean.go.kr/nkview/nklife/1998_2/1998_0206.pdf#page=9)和[韩国甜瓜 참외](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=24873)。威化饼用通用名称，包装上也可能印着品牌名。
- [《标准发音法》第 4 条及解说](https://korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002)区分 ㅐ、ㅔ，也说明现实中常听不出差别。[国立国语院答疑](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=261&pageIndex=1&qna_seq=329158&searchCondition=&searchKeyword=)说明 ㅟ、ㅚ 都可以平稳地读，也可以在一拍中滑动。甜瓜词条列出 [차뫼]、[차뭬] 两种读音。方括号里的字只标读音，标签都写 참외。
- 拿两张纸，一张画梨，一张画甜瓜，在背面各写一个韩文标签。打乱顺序，一人看着图猜，另一人确认或纠正，再翻过来检查。读到甜瓜时，先指出哪一格写了方框，再试着连起来读，想想在哪一拍听到双唇打开的声音。四张图卡均为自制。屏幕拼写只核对字母；预制合成音不替代真人听辨和口语评估。

## 第 40–43 课：读图画书，给物品写名牌

- 看两张书签，找出[이야기](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=60321)和[얘기](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=74194)里的“故事”，再认[돼지（猪）](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=62269)和[의자（椅子）](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=71121)。词典的长音记号只标读音。对照[从舌前滑出的 ㅒ 和圆唇起步的 ㅙ](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&qna_seq=320580)，辨认字形，不靠合成音判断两个元音是否读得一样。
- 把“小猪的椅子”写在纸上。用手遮住物品名，只留下主人和[表示所属的助词](https://krdict.korean.go.kr/jpn/dicSearch/SearchView?ParaWordNo=86290)。助词 의 可以读 [의] 或 [에]，椅子开头的 의 仍读 [의]。对照[《标准发音法》第 5 条](https://korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)和[国立国语院答疑](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&qna_seq=314648)，另用 희 观察有发音的辅音作开头时，ㅢ 读成 [ㅣ]。暂不考其他词中非首音节的 의。
- 换个主人，再换一件东西。照[《韩文正字法》第 41 条](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0001)检查助词是否紧跟主人。第 43 课有专门的分写判断题，屏幕拼字仍只核对字母。四张插图自制。
- 学到第 43 课时，21 个元音字母都出现过，另有 14 个基本辅音作开头、4 种收音。还要学紧音、其他收音、更多音变和交际任务。这里只验证了文字任务和页面交互，不代表真人听辨、口语或考试能力已达标。

## 第 44–47 课：兔子的食品店

- 看柜台后面的[兔子 토끼](https://krdict.korean.go.kr/eng/dicMarinerSearch/search?mainSearchWord=%ED%86%A0%EB%81%BC&nation=eng)，指着[草莓 딸기](https://krdict.korean.go.kr/eng/dicMarinerSearch/search?mainSearchWord=%EB%94%B8%EA%B8%B0&nation=eng)点单，再分清两袋东西：[面包 빵](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=23402)和大米 쌀。大米的用法参考《韩国语基础词典》[米缸词条的用例](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=66101)。四张插图自制。
- 先固定元音，换开头：기、키、끼 用舌头后部，다、타、따 用舌尖，바、파、빠 用双唇。最后比较 사 和 싸。参看国立国语院对[松音和紧音](https://korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=317681)和[为什么 ㅅ、ㅆ 没有对应送气音](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=335426&searchCondition=&searchKeyword=)的说明。练习音只练动作，不要求背词义。
- 画两个纸袋，背面分别写面包和大米的标签。一人指袋子猜，另一人翻面核对、纠正，再交换角色。回答时两种商品都接 이에요，为什么只有说到大米时，第二拍才会听到舌尖的轻碰？试着用第 30 课的“水”解释。连读提示据[《标准发音法》第 13 条](https://korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)推导，拼写要保留标签上的收音。
- 到第 47 课，已引入 21 个元音字母，19 个辅音中有 18 个用过作开头，另有 ㄴ、ㅁ、ㅇ、ㄹ 四种收音。仍需学习 ㅉ、其余收音和音变。点键和预制合成音不能验证真人听辨、口语或 TOPIK 能力。

## 第 48–50 课：帮店主分标签

- 先把“裤子”末格和“茶”放在一起。第 26 课有松音开头 ㅈ，第 28 课有送气的 ㅊ。把右边都换成 ㅣ，再加紧音开头 ㅉ，就能只比较开头，不同时更换元音。三个开头都先挡再擦，和大米开头的 ㅆ 不同。参看国立国语院的[辅音分类说明](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=320021)和[松音、送气音、紧音的举例](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=313500)。
- 用[韩式炖菜 찌개](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=26901)、[奶酪 치즈](https://krdict.korean.go.kr/eng/dicMarinerSearch/search?mainSearchWord=%EC%B9%98%EC%A6%88&nation=eng)和[橡皮擦 지우개](https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=71488)做三张标签。炖菜的末格按[国立国语院的正字答疑](https://www.korean.go.kr/front/mcfaq/mcfaqView.do?mcfaq_seq=8215&mn_id=21&pageIndex=1)写 개。能看出短横在哪里，比强求从合成音中区分 ㅐ 和 ㅔ 更有用。插图均为自制。
- 遮住三张纸上的第一格，打乱后试着补写。哪一张还剩两格？哪一张只剩一格，元音写在下方？翻到背面，把每个词的名称和起音动作讲给同伴听，再按不同条件重新排一次。第 50 课的独立变式会换条件和顺序，原来的排列不能直接照搬。
- 到第 50 课，课内用过全部 19 个开头和 21 个元音字母。收音只练过 ㄴ、ㅁ、ㅇ、ㄹ，其他收音及相关音变还要逐步学习。认识字母、用屏幕键盘拼出词，不代表已通过真人听辨、口语或 TOPIK 考核。

## 第 51–53 课：饭桌上的收音

- 先练同一个位置的两种收尾。**舌头后部**：给 구 添上鼻音，读练习音 궁，再把底下换成 ㄱ，读出[汤 국](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=36778)。**双唇**：从 바 到练习音 밤，最后把 ㅁ 换成 ㅂ，读出[米饭 밥](https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=62683&nation=eng&nationCode=6)。练习音只借拼法和动作，不要求记其他词义。
- 换到[米糕 떡](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=20199)，先盖住上半格。它的收音和哪一张牌相同？再按题目要求只换一处。每课的第一次拼写和纠错后的第一道新题都要自己拼一格没示范过的练习音，不靠认出图片过关。
- 新学的 ㄱ、ㅂ 收音只练单独读到停顿，不接句尾或请求。发音参看[国立国语院《标准发音法》第 8 条](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)与[韩语收尾动作研究，第 65 页](https://linguistics.northwestern.edu/documents/dissertations/2016-04-28_Kyounghee_Lee_PhD_Dissertation_Revised_2.pdf#page=65)。七类收音指读音，不是七种写法。到第 53 课练过六类，先不接后面的音。
- 点喇叭播放示范音频；未做真人录音听辨、口语或考试验收。三张图卡为自制。

## 第 54–56 课：同一个收尾，底下写什么？

- [곧](https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=26802&nation=eng) 只取时间义“不久”。固定 고，把练习音 곤、골 和这个词分开念。三个收音都用舌尖，但要分别看鼻音、舌侧的气流和挡住就停的动作。参看[国语院对舌尖收尾的说明](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=90&pageIndex=1&qna_seq=329190)。
- [디귿](https://krdict.korean.go.kr/eng/dicSearch/wordLinkViewPopup?ParaWordNo=69076&nation=eng&nationCode=6) 是字母名。先看第一个 ㄷ 和最后一个 ㄷ 的位置，再把第二格的上半部保留，比较七种收尾。字母名在元音开头的助词前有[第 16 条规定的特殊读法](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=321718&searchCondition=&searchKeyword=)，这里单独念完就停，不接助词。
- [衣服 옷](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=30159) 单独念作 [옫]。只引入这一种新的收音写法 ㅅ。请把底下的字母指给同伴看，再分别用手势示意：哪一个是雨伞一词中让气擦过的开头，哪一个是这次要停住的收音？换元音后，再试着按原标签的写法拼一个练习音。参看[国语院对第 8、9 条的说明及举例](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=318280)。
- 到第 56 课为止学过七类词末收音、八种对应写法。拼读台按学完的课逐一开放，另有一个“无”键。其他写法和后接条件分开教。三张词卡自制；键盘检查文字，不用预制合成音替代真人听辨、口语或 TOPIK 评估。

## 第 57–59 课：三张卡，同一个读音

- [梳子 빗](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=15746)、[欠款 빚](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=15818)、[光线 빛](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=62079) 单独念都是 [빋]。如果借钱买了一把梳子，阳光又恰好照到账本上，指的是哪一样？把卡分开，指明场景里的对象再落笔。单凭这个读音不能判断是哪一个字。
- 第 57 课沿用收音 ㅅ，第 58、59 课分别新增 ㅈ、ㅊ，停顿前仍按 [ㄷ] 收住。到此七类词末收音有十种已教写法。拼字台逐课开放，参考[国立国语院对第 9 条的说明](https://m.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=318280)。
- 三张图片为自制。题目按场景和拼写判分，不设孤词同音听猜。合成语音不计作真人听辨评估。后续相邻音节的规则与先修见 [SPEC](spec/legacy-index.md)。

## 第 60 课：为什么把菜地写成了米饭？

- 先把两张卡的收音遮住。两张上面都是练习音 바。翻开后，米饭 밥 最后闭唇，旱田 밭 最后靠舌尖挡住。再换光线卡：它的收尾动作与旱田相同，元音却不同。请把每张卡单独念完，停一下再读下一张。
- 对照[国立国语院列举的词典读音](https://www.korean.go.kr/nkview/nklife/1998_1/8-8.html)和[《标准发音法》第 9 条](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)，旱田一词单独念作 [받]。这里的方括号不代表另一种拼写。学完本课，拼读台开放收音 ㅌ。共练过七类收尾、十一种写法；后面紧接其他音节的情况另学。

## 第 61–62 课：同一个字母，换个位置还送气吗？

- 第 61 课给 ㅋ 写名牌。拼 키읔 时，第一下和最后一下按同一个键。第一处送气去接 ㅣ，末尾却像汤里的 ㄱ 一样用舌头后部收住。字母名单独念作 [키윽]。[字母名后接元音助词的特殊读法](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&qna_seq=329438)留到后续单独练。
- 第 62 课站到小猪的位置，给它[面朝的方向 앞（第 1 义）](https://krdict.korean.go.kr/eng/dicSearch/SearchView?ParaWordNo=88648)配上卡片。单独念作 [압]。比较咖啡的第二格和方向卡，一次双唇放开送气，一次合上就停。最后和米饭、菜地分别比较开头、元音、收音。
- 两个读音参考[国立国语院《标准发音法》第 9 条的例子](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=318280)。完成第 61、62 课后，拼读台依次开放收音 ㅋ、ㅍ。七种收尾动作已有十三种写法。方括号只供对照，拼写时仍要写原词。预制音频不是听力测验。

## 第 63–64 课：双写的字母放到底下

- 第 63 课看小猪站在蓝圈的哪一边。表示[外面 밖（第 1 义）](https://krdict.korean.go.kr/m/eng/searchResult?mainSearchWord=%EB%B0%96&nation=eng&nationCode=6)要先找界线，和看朝向的 앞 区分。밖 单独念作 [박]。下方两个拐角在屏幕键盘上只点一次 ㄲ，和汤一样只用舌头后部挡住一次。
- 第 64 课把梳子 빗 底下的 ㅅ 换成 ㅆ，得到练习格 빘。这是演示用的拼法，不是“梳子”的另一种写法，也不当作新词。分开念，两格都读作 [빋]。练习时看清任务要写标签还是要改字母，不能根据孤立的声音判定写法。
- 收音对照按[国立国语院对 ㅆ 的说明及《标准发音法》第 9 条](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=261&pageIndex=1&qna_seq=311797)推导，只练单独停顿，不引入词干和词尾。完成两课后拼读台依次开放收音 ㄲ、ㅆ，共七种收尾、十五种写法。示范音频只供尝试，未对真人听说能力做评估。

## 第 65 课：红茶开头的字母叫什么？

- 在 홍차 第一格上方找到 ㅎ。问这个字母的名字，写 **히읗**，单独念完读作 **[히읃]**。第一下和最后一下都点戴帽子的圆圈，第二格最上方才用普通圆圈。写法和读音对照参见[国立国语院关于字母名的答复](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=310897)及[多个字母名的对照](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=335242)。
- [国立国语院关于适用范围的说明](https://korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=327827)提醒我们不能直接向其他环境类推。这里只学这个名字单独念完时怎样收住。拼读台仍只开放 15 个收音键，另有“无”，不开放 ㅎ 作任意一格的收音。拼写题按名片上的写法判定，不给真人发音打分。


## 第 66–69 课：给名词贴同一张标签，念起来还一样吗？

- 先在“是面包”和“面包很大”之间选对说法，找出谁大，再把桌上的东西换成树、猫。看完整的普通名词的末格，在有收音时贴 [이](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=86289)，无收音时贴 [가](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=66341)。[主格助词](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=75845)只学标明主语这一用法；[크다](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=66586) 只教表达尺寸的礼貌形式 커요，不要求从原形推导。屏幕键盘仍只核对字母，不把空格、标点或听说算进结果。
- 第 68 课从 [ㅅ 遇 ㅣ 的舌位](https://www.korean.go.kr/nkview/nklife/1993_1/3_1.html)开始，先单独练，再接到衣服、梳子上。第 69 课比较 [第 13 条规定的连读](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)：빗이 [비시]、빚이 [비지]、빛이 [비치]。括号只提示读音，朗读按钮使用正字。三种写法都不能靠孤立的 [빋] 定下来。
- 第 1、9、13、15、17、66–69 课共 13 张步骤图：用分层图看收音的位置，用标线对齐句子成分，用箭头对照拼写和读音。图随步骤显示，也在对应的“重看讲解”中原位出现；不改变旧课题号和进度。

## 第 70–72 课：从“谁在看”到“谁看谁”

- 先保留第 66–67 课的主语，换掉动作这一端。把 [보다](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=61190) 限定在用眼睛看东西的情境，先能拆拼和使用礼貌说法 봐요，不从这一个例子推导所有动词。新词[蝴蝶](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=38882)先在课内示范。
- 先说终点，后说动作，再把起点补回去。用手指从做动作的角色划到被看的东西。先教无收音对象加 를，再对照[有收音对象加 을](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=86355)，只练已示范的鼻音衔接；对调小猪和羊，不能只调换名词。
- 新增 5 张步骤图，全站合计 18 张。验收先检查主语与宾语对调后能否选对标记，另检查把读音 [무늘] 照抄成拼写时能否定位错误。真人视听和母语者审校不在自动测试结论内。

## 第 73–76 课：同一块菜地，三个读法

- 从“看菜地”到“菜地很大”，对比两个紧贴名词的助词。[国语院释例](https://www.korean.go.kr/front/mcfaq/mcfaqView.do?mcfaq_seq=5748&mn_id=261&pageIndex=1)分别给出 밭을 [바틀]、밭이 [바치]。先复习舌尖送气和舌面先挡再擦，再对比 [第 13、17 条](https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002)。本组不引入其他带收音的名词接法或词尾变形。
- 在树下找钥匙，先说方位名词 아래，再把整个位置作为看的对象。换到山坡上，分清菜地和菜地下方。按[第 15 条及国语院答疑](https://korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=98&pageIndex=1&qna_seq=325209)对照真正停顿与连着念时的 밭 아래 [바다래]。示范按钮朗读正字，预制合成音不作为检验音变的标准。
- 新增 9 张步骤图和 4 张图卡。用选择题单独检查分写，屏幕键盘仍只检查字母。测试覆盖错抄音注、还原名词、选错宾语标记、旧进度和错题修复。未完成人工发音验收、母语审校与新手走读。

## 第 77–82 课：同一处收音，先看后面接什么

- 第 77 课把七个字母名分组，给它们换主语、宾语和位置标记。第 78 课用花、草坪和外衣比较四种衔接。厨房第一格请自己拼出：上方 ㅂ、下方 ㅜ，接 엌；两个容许读法里的中拍也逐笔拆开。这样既可核对读音，也不会把早前的单格拼写任务变成抄写。
- 第 79 课用“看、大、放”练习查词。第 80–82 课把同一个词干接上不同词尾，比较送气、脱落、紧音与鼻音。最后一课完成后，在拼读台选 ㄴ + ㅗ、ㅈ + ㅗ、ㄴ + ㅓ 或 ㄷ + ㅏ，才会出现 ㅎ 收音键。播放的是本单元已学的完整形式，不是孤立词干。
- 新单元每课讲解末尾都有自查问题。先试答，再展开看解释和词卡；关闭日语也能用。新课不计听说认证，预制音频不能代替母语录音。母语者录音、自然度和中文零基础试读均尚待[复核](docs/review-queue.md)。

## 第 83–88 课：一个格底，两个不同的辅音

- 先比较价签上的 값 和 主语开头 값이。遮住助词再揭开，听第一拍的嘴唇何时闭上、第二拍的紧擦音从哪里来。试着写回原词，不抄方括号里的声音。
- 完成第 83 课后，打开拼读台，点 ㄱ、ㅏ、ㅄ，听整张价签。第 85、86、87 课后依次增加三组入口。“拼双收音”会列出已解锁的组合；选不同的开头或元音，只有本书教过的词例才提供双收音键。例如选 ㅇ、ㅣ、ㄺ，会读完整的 읽다，不把词干当成孤立音节。
- 第 88 课把 27 种格底写法摆进一张图。尝试解释 닭、닭이、닭 앞에 中哪些音留在第一拍、哪些音在后面才听到。用纸笔核对词间空格，屏幕拼写只检查字母。
- 本单元可试读，授权录音、母语审校和零基础读者盲测[仍待完成](docs/review-queue.md)。合成语音不是发音验收。

## 第 89–92 课：招牌怎么写，开口怎么念

- 在菜单上找汤饭、在鞋店问鞋，再看“申报”的同形字。先认出词的各部分，听到紧音时才知道该不该双写。汉字词卡给出词源，不凭中文读音猜韩语。
- 最后一课把行程便笺、主动承诺和“越……越……”放在一起，练习有无收音、已有 ㄹ 和真正停顿时的不同处理。键盘核对字母，分写需自行对照；预制音频仅作示范。[第 23–27 条、分写依据和待复核项](docs/review-queue.md)。

## 第 93–97 课：从汤碗到路牌，听到的音该写在哪一格？

- 舌后、舌尖和嘴唇分别挡住气，换成鼻腔出气会怎样？用汤饭和汤汁对比，先找是哪一格变了，再到报站声、历史馆和产量表里找回原字。
- 两步箭头图区分推导和最终读法；新罗与产量的对比说明，为何不能靠数格子决定读音。键盘核对正字所需的字母，不判定听辨和口头动作。[条文、分写依据与待复核项](docs/review-queue.md)。

## 第 98–102 课：花瓣落下时，哪一笔留在纸上？

- 从一朵花开始。跟着图先指右边，看看是用花作主语，还是在说一片花瓣。再把同一套动作拿去听报站：两处边音是怎么接上的？选择“减少动态效果”后，图里的先后顺序仍保留。
- 拆开树枝、鼻梁和苏子叶三个词，比较原来就有的收音、只在读音里多出来的鼻音和需要写在格底的间音。给盒里的球计数时，再检查“数字”“个数”“次数”三个标签里，哪些要多写一笔。
- 给诊室家具挂牌，在一条标题里分清四个 의 的身份。最后到水箱、狗窝和零食架前，试着不凭音色猜字，而从场景选出正确的元音。
- 五课共 55 个教学步骤、5 张图卡和 19 幅逐步图解。预制音频不保证复现每种自然口音。方括号只标读法，时长记号不用输入；屏幕键盘核对字母，写完请在纸上另查空格和标点。

## 第 103–107 课：从便条上的空白到一整个词

- 先把三张挤成一行的便条重新分组。对着标尺，找到名词后面的小标签，在它右边留空。第 103 课键盘只查字母和空格。第 104 课写姓名桌牌、呼唤同事的留言，记得用半角标点；日期标签用阿拉伯数字，数字和它的单位可合可分，月份与几号分开写。
- 看“女、历、劳、来”在不同位置的样子，问自己：该改的是开头的字母，还是只改念法？再把“看”和“来”拆成词干和词尾，查验两张纸条合上的位置。
- 到最后一课，把图表的读音遮住，先自己推一遍。再盖上原字，按意思和读法把词写回来。第 105–107 课的拼字题仍按字母核对，完整书写请对照答后反馈复查空格和标点。
- 本单元 61 步、25 张图表。词典时长与读法提示不输入，也不当作语音脚本。看读音还原字形是书写练习，不是盲听测评；母语审校、单元真人音频和零基础走读仍待完成。

### 单元 30：从听到的声音写回文字

写完第 108、109、110、111 课后，「复习」分别出现四个遮字入口。准备一张纸。起音和元音先听、写、选中文意思，再核对；音变先读场景再还原字；短句既要辨意，也要把字写全。各组完整播放后才出现作答或揭示操作。合成语音可能念不准语调，不算听测；播放失败可直接返回，不扣分也不记完成。

- 词首声学不是拼写规则。参考 [Kang 2014 首尔音变研究](https://www.sciencedirect.com/science/article/pii/S0095447014000357)、[不同位置与元音的起音对比](https://doi.org/10.1017/S002510032510087X)、[Yun 与 Lee 的问句语调研究](https://linguistics.stonybrook.edu/jiwonyun/publication/2022_Yun_Lee_KL.pdf)。对比现代发音线索，不把音高或时长当成放之四海皆准的分界。
- 词义核对举例：[旗](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=32481)、[一餐](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=38436)、[面具](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=81493)、[圆形](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=26713)。[标准发音法](https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002)第 9、12–14、17、18、23 条分别对应停顿收尾、弱化与连读、腭化、鼻音化和紧音化。
- `node tests/ear.mjs` 核验词组与题面，已加入总检查。装好 Playwright 后运行 `node tests/ear-browser.mjs` 检查四种练习、进度隔离、读屏泄题与失败分支。模拟播放事件不是人耳校听。
