已核对课本单词表（[85.jpg]、[86.jpg]，Unit 1 共 23 词、Unit 2 共 24 词，合计 47 词）与[单词拆法.json]、[index.html]（`PV_PY`/`EN1N` 及点词表 `GLOSS`、`LOOK.G`）、第一单元 [做PartB讲稿.py]、第二单元 [做PartA讲稿.py] 和 [做PartB讲稿.py]。

总体结论：**两单元 47 个词的美式拼读音标本身没有标错音的**（与课本英式音标的差异均属标准美式词典 OALD / Cambridge / Merriam-Webster 的英美差异）；**真正的音标问题出在 [index.html] 的点词词典（英美混用、漏 `(r)`、缺词条）以及全套拆法未标重音**。

### 一、有差异的词逐词对照表

| 单词 | 课本音标 | 我们的音标 | 差在哪 | 只是英式和美式的差别，还是真的标错 |
|---|---|---|---|---|
| where | /weə(r)/ | 拆法与拼读 `/wer/`；`index.html` 点词 `/weə/` | 拼读 `/er/` 对比课本 `/eə(r)/`；点词表比课本少 `(r)` | 拼读 `/wer/` 只是英美差别（OALD/Cambridge 美式 `/wer/`）；**真问题**：`index.html` 点词 `GLOSS`/`LOOK.G` 漏了 `(r)`，且同页点词用英式、拼读用美式 |
| from | /frɒm/ | 拆法与拼读 `/frʌm/`；`index.html` 点词 `/frɒm/` | 拼读 `/ʌ/` 对比课本 `/ɒ/`；点词表仍标英式 `/frɒm/` | 拼读 `/frʌm/` 只是英美差别（OALD/Cambridge/Longman 美式强读第一项均为 `/frʌm/`）；**真问题**：`index.html` 同页点词 `/frɒm/` 与拼读 `/frʌm/` 英美混用 |
| teacher | /ˈtiːtʃə(r)/ | 拆法与拼读 `/tiːtʃər/`；`index.html` `GLOSS#1` `/ˈtiːtʃə/`（`GLOSS#2`/`LOOK.G` 缺） | 拼读卷舌 `/ər/`（漏重音）；`GLOSS#1` 少 `(r)`，`LOOK.G`/`GLOSS#2` 缺词条 | 拼读 `/ˈtiːtʃər/` 只是英美差别；**真问题**：`index.html` `GLOSS#1` 漏 `(r)` 且同页英美混用，主点词表 `LOOK.G` 和 `GLOSS#2` 漏录该词音标 |
| student | /ˈstjuːdnt/ | 拆法与拼读 `/stuːdənt/`；`index.html` `GLOSS#1` `/ˈstjuːdnt/`（`GLOSS#2`/`LOOK.G` 仅复数） | 拼读省 `/j/`、多 `/ə/`（漏重音）；`GLOSS#1` 为英式，`LOOK.G`/`GLOSS#2` 缺单数 | 拼读 `/ˈstuːdənt/` 只是英美差别（美式 `/t/` 后省 `/j/`，Cambridge/Longman/MW 美式均标 `/ˈstuːdənt/`）；**真问题**：同页英美混用，且 `LOOK.G`/`GLOSS#2` 漏录单数 `student` 音标 |
| today | /təˈdeɪ/ | 拆法与拼读 `/tədeɪ/`；`index.html` `GLOSS#1` `/təˈdeɪ/`（`GLOSS#2`/`LOOK.G` 缺） | 音素与课本一致（拆法漏重音）；`LOOK.G`/`GLOSS#2` 缺词条 | 音标未标错；**真问题**：`index.html` 主点词表 `LOOK.G` 和 `GLOSS#2` 漏录该词音标 |
| Canada | /ˈkænədə/ | 拆法与拼读 `/kænədə/`；`index.html` `GLOSS#1` `/ˈkænədə/`（`GLOSS#2`/`LOOK.G` 缺） | 音素与课本一致（拆法漏重音）；`LOOK.G`/`GLOSS#2` 缺词条 | 音标未标错；**真问题**：`index.html` 主点词表 `LOOK.G` 和 `GLOSS#2` 漏录该词音标 |
| after | /ˈɑːftə(r)/ | `/æftər/` | `/æ/` vs `/ɑː/`，词尾 `/ər/` vs `/ə(r)/`（拆法漏重音） | 只是英美差别（OALD/Cambridge 美式 `/ˈæftər/`） |
| neighbour | /ˈneɪbə(r)/ | 拆法 `/neɪbər/`；录音清单 `/ˈneɪbər/` | 词尾 `/ər/` vs `/ə(r)/`（拆法漏重音） | 只是英美差别（OALD/Cambridge 美式 `/ˈneɪbər/`） |
| girl | /ɡɜːl/ | `/gɜːrl/`（内部暗 L `/ɫ/`，显示为 `/l/`） | 卷舌 `/ɜːr/` vs 非卷舌 `/ɜː/` | 只是英美差别（OALD 美式 `/ɡɜːrl/`） |
| Mr | /ˈmɪstə(r)/ | 分块 `/mɪs/ /tər/`；板书及录音清单 `/ˈmɪstər/` | 词尾 `/ər/` vs `/ə(r)/` | 只是英美差别（OALD 美式 `/ˈmɪstər/`） |
| classmate | /ˈklɑːsmeɪt/ | `/klæsmeɪt/` | `/æ/` vs `/ɑː/`（拆法漏重音） | 只是英美差别（OALD/Cambridge 美式 `/ˈklæsmeɪt/`） |
| very | /ˈveri/ | 拆法 `/veri/`（漏重音）；录音清单 `/ˈvɛri/` | 拆法音素与课本一致；录音清单元音用窄式 `/ɛ/` 而非 `/e/` | 不是标错（OALD/Cambridge 美式 `/ˈveri/`，窄式 IPA `/ˈvɛri/`，同指一个音；仅同文件宽窄符号写法不统一） |
| long | /lɒŋ/ | `/lɔːŋ/` | `/ɔː/` vs `/ɒ/` | 只是英美差别（OALD/MW 美式 `/lɔːŋ/`） |
| body | /ˈbɒdi/ | 拆法 `/bɑːdi/`；录音清单 `/ˈbɑːdi/` | `/ɑː/` vs `/ɒ/`（拆法漏重音） | 只是英美差别（OALD/Cambridge/MW 美式 `/ˈbɑːdi/`） |
| short | /ʃɔːt/ | `/ʃɔːrt/` | 卷舌 `/ɔːr/` vs 非卷舌 `/ɔː/` | 只是英美差别（OALD/Cambridge 美式 `/ʃɔːrt/`） |
| slow | /sləʊ/ | `/sloʊ/` | `/oʊ/` vs `/əʊ/` | 只是英美差别（OALD/Cambridge 美式 `/sloʊ/`） |
| her | /hɜː(r)/ | `/hɜːr/` | 卷舌 `/ɜːr/` vs `/ɜː(r)/` | 只是英美差别（OALD 美式 `/hɜːr/`） |
| picture | /ˈpɪktʃə(r)/ | `/pɪktʃər/` | 词尾 `/ər/` vs `/ə(r)/`（拆法漏重音） | 只是英美差别（OALD 美式 `/ˈpɪktʃər/`） |
| card | /kɑːd/ | `/kɑːrd/` | 卷舌 `/ɑːr/` vs 非卷舌 `/ɑː/` | 只是英美差别（OALD/Cambridge 美式 `/kɑːrd/`） |
| dance | /dɑːns/ | `/dæns/` | `/æ/` vs `/ɑː/` | 只是英美差别（OALD/Cambridge 美式 `/dæns/`） |
| so | /səʊ/ | `/soʊ/` | `/oʊ/` vs `/əʊ/` | 只是英美差别（OALD/Cambridge 美式 `/soʊ/`） |
| song | /sɒŋ/ | `/sɔːŋ/` | `/ɔː/` vs `/ɒ/` | 只是英美差别（OALD/MW 美式 `/sɔːŋ/`） |
| or | /ɔː(r)/ | `/ɔːr/` | 卷舌 `/ɔːr/` vs `/ɔː(r)/` | 只是英美差别（OALD/Cambridge 美式 `/ɔːr/`） |

### 二、专项核查结果

1. **拆分时字母和音对错了的**：无。（47 词单音拆分与分块的字母—音素对应均正确；`classmate` 用 `a_e /eɪ/`、`face` 用 `a /eɪ/ + ce /s/`、`English` 用 `n /ŋ/ + g /g/`、`Mr` 不拆单音只按 `mis | ter` 提示读完整，均无对错音。）
2. **中文意思和课本不一样的**：
   - **about**（[index.html]）：课本只写`大约；左右`（没有“关于”）；我们单词卡片、测验和点词 `GLOSS`/`LOOK.G` 只写`关于`，`w()` 和 `NW` 写`关于；大约`（少了“左右”，且把课本未列的“关于”放第一）。
   - **her**（第二单元 [做PartB讲稿.py]）：课本写`她；她的`；讲稿只讲了宾格`她`，漏了常用义项`她的`。
   - **short**（第二单元 [做PartA讲稿.py]）：课本写`短的；个子矮的`；讲稿只讲了`短的`，漏了`个子矮的`。
3. **重音漏标的**：
   - 两单元课本标有重音的多音节词和缩写共 **17 个**；全套单音拆分与分块中除 `Mr` 在板书提示写了 `/ˈmɪstər/` 外，其余 **16 个词在拆法/板书均未标重音符号**：
     - 第一单元 Part A（[单词拆法.json]、[index.html] `PV_PY`/`EN1N`）：`about`、**`today`**、`teacher`、`student`、`UK`、`China`、`Canada`、`USA`（其中 `about`、`today` 重音在第二音节，`UK`、`USA` 有次重音 `ˌ` 和主重音 `ˈ`，最易漏读；注：`index.html` 点词 `GLOSS#1` 里这 8 词都标了重音，`LOOK.G`/`GLOSS#2` 标了 `about`、`UK`、`China`、`USA` 但缺其余 4 词）。
     - 第一单元 Part B（[做PartB讲稿.py]）：`after`、`neighbour`、`woman`、`classmate`、`English`、`very`（其中 `neighbour`、`very` 仅在录音清单标了重音；`Mr` 在板书提示有标，分块未标）。
     - 第二单元 Part A（[做PartA讲稿.py]）：`body`（仅录音清单标了重音）。
     - 第二单元 Part B（[做PartB讲稿.py]）：`picture`。

### 三、音素与课本一样的词（24 个）

about、UK、China、USA、who、boy、man、woman、he、English、she、has、leg、right、fat、thin、love、tail、gift、sing、face、all、talk、much

查完
[结束 0]

[exited with code 0]
