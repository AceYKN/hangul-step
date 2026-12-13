# 韩语发音录音

录制者：[HappyMidnight](https://commons.wikimedia.org/wiki/User:HappyMidnight)。下表逐条链接到 Wikimedia Commons 原文件页；原录音和本目录的单声道 MP3 均采用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)。录音只用于跟读。每段的文本就是表内的完整拼写，不替换相似音，不拼接成句，不推断录音者的方言或身份。

| 文本与原件 | 站内文件 | 原始 OGG 的 SHA-256 |
| --- | --- | --- |
| [아](https://commons.wikimedia.org/wiki/File:Ko-아.ogg) | [a.mp3](a.mp3) | `19f2feafb42293b5443cc5c2f4101708319b06150a91414e85f81d1a7bde9f18` |
| [이](https://commons.wikimedia.org/wiki/File:Ko-이.ogg) | [i.mp3](i.mp3) | `6db9ecbd0ed5e168f881e3013f2b1137cbd562d410868d40ce1eaa37a01c4cbf` |
| [아이](https://commons.wikimedia.org/wiki/File:Ko-아이.ogg) | [ai.mp3](ai.mp3) | `b33290fb48e07f5ee5aeca9200fb23399671e010eb07a5c2a6d14c831e935e12` |
| [나](https://commons.wikimedia.org/wiki/File:Ko-나.ogg) | [na.mp3](na.mp3) | `40343eac80716e2ce9d6b3619a311a85665c672f071ec3520ae161b9e1a01262` |
| [너](https://commons.wikimedia.org/wiki/File:Ko-너.ogg) | [neo.mp3](neo.mp3) | `799098a275db2de4f2da9d7de3c51b0e078023d57967782b97f7fbe11193b4cc` |
| [물](https://commons.wikimedia.org/wiki/File:Ko-물.ogg) | [mul.mp3](mul.mp3) | `433c84d3d6024bb0ada105610f33ba52d2937d1d6d3fca4c3bb3958b416fd49d` |
| [입](https://commons.wikimedia.org/wiki/File:Ko-입.ogg) | [ip.mp3](ip.mp3) | `7f74e81ea2d51a75f7040c6c6297f2a374b1f1dd94e02e04b1845d9bc7ceb665` |
| [시](https://commons.wikimedia.org/wiki/File:Ko-시.ogg) | [si.mp3](si.mp3) | `0221cd13aedbc674bd0335033fe463417db74d6bc20539058e02918ca2f3d02c` |

## 复核步骤

从上表原文件页下载 OGG，例如将 아이 保存为 ai.ogg，核对 SHA-256。在临时目录中转码，避免覆盖原文件。

```sh
ffmpeg -i ai.ogg -ac 1 -ar 44100 -b:a 96k -map_metadata -1 ai.mp3
```

本批八个文件已从原件复转并逐字节比对一致。不同编码器版本的文件头及输出可能不同。常速为原速，慢速请求浏览器保持音高、以 0.8 倍速播放同一文件，不是另一份慢读。录音无法加载时先提示，再尝试设备韩语语音；未收录的词句直接请求合成（常速 1，慢速 0.78）。无韩语语音时只提示练习口型，不计听说成绩。

## 浏览器检查

为开发环境另行安装 Playwright 和 Chromium 后，在仓库根目录运行 `node build.mjs`、`node tests/check.mjs` 和 `node tests/audio.mjs`。浏览器检查在本机临时启动静态服务，使用项目子路径，结束即关闭。可用 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` 指定已有的 Chromium。

- Chromium 解码八段本地 MP3、检查非静音采样，实点首课 아이 的常速、慢速，确认播放到结尾及切换步骤时停止。检查 320、390、1280 像素宽度的播放器、出处链接。
- 用受控的语音列表验证韩语声音选择、延迟载入、无韩语声音、音频缺失时改用合成和超时提示。这部分不是真机语音试听。
- 自动检查不判断发音自然度、音调、语义或学习效果。仍需母语者听审、中文初学者试读及真机验证，不能作为听力测试或口语评定。
