# 初见韩语 · Hangul Step

给中文读者，从零开始学韩语。中文讲原理，每课都能展开或收起日语对照，提示迁移和误区。

[进入教材](https://aceykn.github.io/hangul-step/) · [课程规格与长期路线](SPEC.md)

当前为试读版，有 27 课。从 아이 的两个音节开始，学会问「뭐예요?」、用简短的礼貌句回答，再从图卡过渡到逛商场时问位置、认物品和纠正猜测。每课两道判断、一道自主拼写和三道分期复习，共 162 道常规任务；另有 54 道复习纠错用的陌生拼写题。普通错题可单独重练。间隔以本地日历日计算；错后先纠正，再用未见过的变式重新验证，同一题重做不当作独立证据。后续计划延伸到日常交际、TOPIK I 和 TOPIK II 6 级。当前内容仅覆盖起步部分。

## 使用和开发

直接打开 index.html 即可学习。进度保存在本浏览器。朗读依赖设备韩语语音，网站不会给口语自动评分。

源文件在 src 下。course.js 存放讲解和练习，guide.js 保管复习指引与变式，engine.js 负责字母、进度及复习，app.js 处理页面交互。修改后使用 Node.js 20 或以上运行下列命令，无需安装依赖。

```sh
node build.mjs
node tests/check.mjs
python3 -m http.server 8000
```

在浏览器打开 http://localhost:8000/ 。发布时一并提交生成的 index.html，GitHub Pages 使用 main 分支根目录。不要手改生成文件。

自动检查覆盖全部现代韩文预组音节的拆拼往返、各课字母前置、题目与选项结构、逐课推进、错题及复习时间。发音、例句自然度与读者体验仍需人工复核。欢迎在 Issues 里注明具体课号、遇到的困难和设备。

## 第 15 课的核对范围

- [韩国基础词典：예](https://krdict.korean.go.kr/jpn/dicSearch/SearchView?ParaWordNo=73966&nation=jpn&nationCode=7&viewTypes=on) 是单独回应的用法；[国立国语院对 이에요 和 예요 的说明](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=332922)解释了无收音名词后的缩写，不把完整形式一概判错。
- 词义与单词读音：[마음](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=20911)、[우엉](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=69506)、[몸](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=74138)。句子由教材编写，方括号是按[标准发音法第 13 项及解说](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)推导的读音提示，另见[收音 ㅇ 不移到下一音节](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=328836&searchCondition=&searchKeyword=)。不是词典整句录音或对设备合成音的认证。
- 练习分别检查用法判断、对读音规则的文字判断与拼写。只教新词 몸，不在示范或选项中先给出整句。未测真实听辨和口语；系统目前记录逐课完成、错题与复习，不单独记分“首次无提示迁移”。

## 第 16–20 课与复习数据来源

- [标准发音法第 5、13 条](https://korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)：复合元音与连读。词例 [왕](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=66307)、[아니요](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=17189)，并核对国语院的 [아니에요](https://m.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=330130) 与 [뭐예요](https://www.korean.go.kr/front/mcfaq/mcfaqView.do?mcfaq_seq=6414&mn_id=) 说明。
- 日历和拼写测试可以独立核验，但不等于已完成新手走读、真人音频或外部考试验收。27 课之后的内容仍按规格建设。

## 第 21–23 课图卡

- 第 21 课先用旧词复盘前 20 课，再区分叫声和动物名。第 22、23 课只学新字母作开头时的拼法，不提前开放新收音。图卡和练习为本课自制，单格练习音不要求记词义。
- [标准发音法第 2、5 条](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)与[国立国语院的发音部位说明](https://kli.korean.go.kr/term/trgtWord/indexTrgtWord.do?trgtWordNo=2215915)用于核对元音、辅音分类与舌唇动作。口型文字和设备朗读只供练习。
- 《韩国语基础词典》词义：[야옹](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=14289)、[양](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=14318)、[고기](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=31685)、[고양이](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=18779)、[바나나](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=31451)。篮子的用法可对照 [장바구니 释义里的 바구니](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=73700)，只参考语境，不套用复合词的读音。

## 第 24–27 课：从平面图走到柜台

- 新字母依次为 ㅕ、ㄷ、ㅈ、ㅅ。三个新辅音只教开头，不提前作为收音。物品前的口语指示词和后面的话分写，答案展示规范空格和标点，键盘只检查字母。最后的对话按名词的写法拼，不能把读音提示当作答案。
- 用法：[여기](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=17863)、[이거](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=71128)、[어디](https://krdict.korean.go.kr/m/eng/searchResultView?ParaWordNo=60319&currentPage=1&exaType=&font_size=12&mainSearchWord=%EC%96%B4%EB%94%94&nation=eng&nationCode=6&proverbType=&searchType=W&sort=W&viewType=A&wordMatchFlag=N)、[国立国语院对问地点的说明](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=&pageIndex=1&qna_seq=327300&searchCondition=&searchKeyword=)和[问句拼写说明](https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=216&pageIndex=1&qna_seq=326555)。另参照词典例句中的 [이거 뭐예요?](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=84661) 和 [구두 搭配](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=17192)。
- 物品与读音：[모자](https://krdict.korean.go.kr/jpn/dicSearch/SearchView?ParaWordNo=69297&nation=jpn)、[바지](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=66249)、[우산](https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo=71103)。按[标准发音法第 13 条](https://www.korean.go.kr/kornorms/m/m_regltn.do?regltn_code=0002)给出 ㄴ 后接 이 的连读提示。词典的长音符号只用于说明，不进入朗读文本或拼写答案。[Woo 与 Wiltshire 的实证研究](https://pubmed.ncbi.nlm.nih.gov/43071350/)比较了不同年龄和地区说话人的元音长短，不能据此判定某一个人的发音。设备合成音不作听辨或口语合格证据。
