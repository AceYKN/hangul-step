# 初见韩语 · Hangul Step

给中文读者，从零开始学韩语。中文讲原理，每课都能展开或收起日语对照，提示迁移和误区。

[进入教材](https://aceykn.github.io/hangul-step/) · [课程规格与长期路线](SPEC.md)

当前为试读版，有 14 课，从 아이 的两个音节到 문이에요 的写法和连读。每课两道判断、一道自主拼写、三道分期复习。错题可单独重练。后续计划延伸到日常交际、TOPIK I 和 TOPIK II 6 级。当前内容仅覆盖起步部分。

## 使用和开发

直接打开 index.html 即可学习。进度保存在本浏览器。朗读依赖设备韩语语音，网站不会给口语自动评分。

源文件在 src 下。course.js 存放讲解和练习，engine.js 负责字母、进度及复习，app.js 处理页面交互。修改后使用 Node.js 20 或以上运行下列命令，无需安装依赖。

```sh
node build.mjs
node tests/check.mjs
python3 -m http.server 8000
```

在浏览器打开 http://localhost:8000/ 。发布时一并提交生成的 index.html，GitHub Pages 使用 main 分支根目录。不要手改生成文件。

自动检查覆盖全部现代韩文预组音节的拆拼往返、各课字母前置、题目与选项结构、逐课推进、错题及复习时间。发音、例句自然度与读者体验仍需人工复核。欢迎在 Issues 里注明具体课号、遇到的困难和设备。
