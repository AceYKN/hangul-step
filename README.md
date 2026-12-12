# 初见韩语 · Hangul Step

给中文读者，从零开始学韩语。中文讲原理，每课都能展开或收起日语对照，提示迁移和误区。

[进入教材](https://aceykn.github.io/hangul-step/) · [课程规格与长期路线](SPEC.md)

当前为试读版，有 20 课，从 아이 的两个音节到能够问「뭐예요?」、用简短的礼貌句回答。每课两道判断、一道自主拼写和三道分期复习，共 120 道常规任务；另有 40 道复习纠错用的陌生拼写题。普通错题可单独重练。间隔以本地日历日计算；错后先纠正，再用未见过的变式重新验证，同一题重做不当作独立证据。后续计划延伸到日常交际、TOPIK I 和 TOPIK II 6 级。当前内容仅覆盖起步部分。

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
- 日历和拼写测试可以独立核验，但不等于已完成新手走读、真人音频或外部考试验收。20 课之后的内容仍按规格建设。
