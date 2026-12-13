# 听读小馆

[打开书架](https://aceykn.github.io/hangul-step/library/) · [第一单元试听](https://aceykn.github.io/hangul-step/library/#listen-na)

## 怎么选材料

- 第 1、3 课先听单个音或熟词。第 4 课之后，把《나는 책 읽기를 좋아해요!》的两句打乱，只辨认哪句以 나 开头。无需翻译，也不用打字。
- 第 19 课起，可以从《你在做什么？》里找一个动作。接下来听数量、人物、前后句的变化，再试有多个人物或动作的短故事。每篇只问一件事。选段可能跳页，保留每页的完整朗读。
- 第 31 课起，拿场馆告示练习查找价格、时间或最后入场时刻。遇到生词可以只读与问题有关的一行。
- 课号按试读版 116 课估计，依据是完成这道题所需的线索。故事中有超出课内范围的词和句型。每篇提供可选词卡、提示、逐段原文和中文讲解。推荐顺序还要通过初学者试用验证。
- 书架按课程页传来的已学课数推荐材料，允许自由选读。只在本地 `hangul-step.library.seen.1` 记录做过的练习。看讲解不会留下练过标记。结果不进入课程复习、听力评估或 TOPIK 等级估计。

## 原书、录音与插图

[Storybooks Korea](https://global-asp.github.io/storybooks-korea/) 的韩译本源自 [African Storybook](https://africanstorybook.org/)。以下选段均由 Scarlet Kim 朗读，录制于 UBC Studios，Craig Carpenter 负责混音与后期。[发布方的录音许可说明](https://github.com/global-asp/gsn-audio#license)规定各篇音频沿用原书许可。除 0296 采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 外，其余选段采用 [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。每篇页面均提供作者、画家、译者、朗读者、原文和许可链接。

| 原作 | 作者 | 插图 | 韩译 |
| --- | --- | --- | --- |
| [0001 A very tall man](https://global-asp.github.io/storybooks-korea/stories/ko/0001/) | Cornelius Gulere | Catherine Groenewald | Michelle Kim |
| [0008 What are you doing?](https://global-asp.github.io/storybooks-korea/stories/ko/0008/) | Nina Orange | Wiehan de Jager | Jong Yong Park |
| [0087 I like to read!](https://global-asp.github.io/storybooks-korea/stories/ko/0087/) | Letta Machoga | Wiehan de Jager | Michelle Kim |
| [0095 Zama is great!](https://global-asp.github.io/storybooks-korea/stories/ko/0095/) | Michael Oguttu | Vusi Malindi | Michelle Kim |
| [0156 The hungry crocodile](https://global-asp.github.io/storybooks-korea/stories/ko/0156/) | Christian G. | Wiehan de Jager | Michelle Kim |
| [0210 Tingi and the Cows](https://global-asp.github.io/storybooks-korea/stories/ko/0210/) | Ingrid Schechter | Ingrid Schechter | Michelle Kim |
| [0296 Tom the banana seller](https://global-asp.github.io/storybooks-korea/stories/ko/0296/) | Humphreys Odunga | Zablon Alex Nguku | Jong Yong Park |
| [0302 Fire](https://global-asp.github.io/storybooks-korea/stories/ko/0302/) | Deborah Namugosa, Beatrice Nabune, Alison Tukei, Rose Sabano | Rob Owen | Michelle Kim |
| [0327 Counting animals](https://global-asp.github.io/storybooks-korea/stories/ko/0327/) | Zanele Buthelezi, Thembani Dladla, Clare Verbeek | Rob Owen | Scarlet Kim (김새봄) |
| [0342 Punishment](https://global-asp.github.io/storybooks-korea/stories/ko/0342/) | Adelheid Marie Bwire | Melany Pietersen | Jong Yong Park |

[韩语录音包](https://github.com/global-asp/gsn-audio/releases/download/1.0/ko-audio-gsn.zip)的 SHA-256 为 `fd438af06ed51af213cc2ed473d71b9fdd0a353a2260dd0e07a2ac5bf6a49ec1`。例如 `0087-02` 对应 `ko/0087/mp3/02.mp3`。原图来自 [GSN Image Bank](https://github.com/global-asp/gsn-imagebank)。[素材记录](sources.tsv)列出每页插图地址、原音频哈希、处理前后响度、成品采样峰值和秒数。

本站选用原插图，调整部分韩文分写，另写中文题目、释义和提示。音频修整首尾，转成 24 kHz 单声道 MP3，按约 −19 LUFS 匹配课内音量。5 组熟词使用[原课程已有的 HappyMidnight 录音](../audio/credits.html)，单独遵循 CC BY-SA 4.0。

## 告示来源

按以下公开资料摘录事实并重排。练习内容保留当期信息，出行前请查最新公告。

- [首尔广场滑冰场 2025–26 雪季](https://www.seoul.go.kr/story/skate/html/2025/sub_seoulsquare.html)
- [首尔图书馆普通资料室开放时间，第 4 页](https://culture.seoul.go.kr/culture/cmmn/file/fileDown.do?atchFileId=ffdd136f8309408f8eab5f5d95982d8c&bbsId=B0000009&fileSn=1#page=4)
- [韩国国立中央博物馆入场时间](https://vcm.museum.go.kr/MUSEUM/contents/M0101000000.do?menuId=tour-guidance)

## 验证

在仓库根目录运行 `node tests/library.mjs`。安装 Playwright 和 Chromium 后运行 `node tests/library-browser.mjs`，检查小屏布局、推荐、作答、重播、加载失败、图片与音频解码以及课程存档。设置 `HANGUL_URL` 可改测线上站点，网址须以斜杠结尾。
