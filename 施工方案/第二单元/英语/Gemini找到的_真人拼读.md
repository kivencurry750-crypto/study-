# 找到的真人拼读录音（只查不下载）

按推荐顺序排，最多 3 个。未直接打开确认的项目均标“没核实”。

> 说明：完全满足“免费＋可下载＋真人英式老师＋一个音一个极短文件＋含 `th/igh/ort/ong`＋明确允许自由复用”的资源在网上很少，以下 3 个是实际打开核对过页面的候选。

## 1. Jolly Songs（Jolly Learning 官方免费下载）
- **网址**：https://jollylearning.com/en-us/our-programmes/jolly-phonics/jolly-songs
- **是谁做的**：英国自然拼读出版机构 Jolly Learning Ltd。
- **授权**：页面原文写明：“The songs are provided for personal and educational use only and remain protected by copyright. Please do not copy, redistribute, upload, adapt or use the songs within your own content, videos, apps or other materials without permission from Jolly Learning.” —— **可以免费下载自己在家用/教学用**，但不能上传、改编或放进自己的网页和视频。
- **有哪些音**：Jolly Phonics 的 **42 个主要自然拼读音**（但这里是儿童唱的儿歌，不是“一个音一个极短纯音”的剪辑；包里是否含单独纯短音：**没核实**）。
- **文件格式和大小**：ZIP 压缩包，**175 MB**（包内具体音频格式未下载，**没核实**）。
- **口音**：**英式**（页面同时提供 BE 英式版和 AE 美式版）。

## 2. Orenda-Project/phonics-studio（开源拼读工作台）
- **网址**：https://github.com/Orenda-Project/phonics-studio
- **是谁做的**：Orenda Project 团队（Taleemabad）；里面的真人老师录音由 Taleemabad 工作人员经许可录制。
- **授权**：代码是 MIT；音频授权 README 原文写：“Audio: depends on the model or source, see AUDIO-LICENSES.md and NOTICE.md. Some synthetic clips (F5-TTS, Fish S2-Pro) are non-commercial only.”（`AUDIO-LICENSES.md` 因网页限制未打开，真人录音能否单独再分发：**没核实**）。
- **有哪些音**：整个工作台有 46 个音；其中 **真人老师（Human teacher）只有 23 个音**（短元音、大部分辅音和爆破音），**不含**长元音、r 音和组合音（如 `th`、`igh`、`ong`、`ort`）。
- **文件格式和大小**：说明里写是 `public/rc/` 下的 `.mp3` 单音剪辑（总大小和单个文件大小：**没核实**）。
- **口音**：真人老师录音的具体口音：**没核实**（仓库内另附 ElevenLabs 英式女声 Alice 等合成音对比）。

## 3. xiaozhah/phoneme_audio（英式音标单音练习页）
- **网址**：https://github.com/xiaozhah/phoneme_audio
- **是谁做的**：个人开发者 `xiaozhah`。
- **授权**：README 原文写明：“The audio files are sourced from the Oxford Dictionary.” 仓库里没看到开源或允许再分发的音频授权说明——**能不能下载打包自己用：没核实**（版权归牛津词典，不建议放进自制课程或对外分发）。
- **有哪些音**：按国际音标分为辅音、元音、双元音，每个音配两个文件：`audio/<symbol>_isolation.mp3`（单音）和 `audio/<symbol>_words.mp3`（例词）。具体音素总数：**没核实**。
- **口音**：**英式（British English / RP）**。
- **文件格式和大小**：**MP3**；具体总大小：**没核实**。

## 小建议
- 如果只是**在家给孩子听着练**，优先选第 1 个（Jolly Songs 英式版官方免费包，授权明确允许家庭教育使用）。
- 如果想要**“一个音一个极短纯音”且含 `th / igh / ong / ort`、`t` 不带“呃”**：这三个免费来源都没法同时满足全部要求。最省心稳妥的做法还是找一位英音老师按清单录这几十个单音，或搭配 Oxford Owl 的公开演示视频（https://home.oxfordowl.co.uk/phonics-videos/ ）给孩子直接看口型跟着读。
