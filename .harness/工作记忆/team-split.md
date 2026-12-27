---
name: team-split
description: 三下预习四个助手的分工和怎么直接调用（2026-12-25 kevin 定）
metadata:
  type: feedback
---
Claude 做物理、英语并审数学、语文；Codex 做数学、语文；Gemini 配音，也做播放检查；Antigravity 只当试用员交问题清单，不做视频。四科各先做一课样课，kevin 看完才定接下来的任务。
**Why:** kevin 觉得 Antigravity、Gemini 做的视频不行；嫌来回转发麻烦，明说“你直接调用他们”。
**How to apply:**
- Codex：`/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex exec -s workspace-write --skip-git-repo-check --no-subagents -C <他自己的文件夹> "…"`，后台跑，可用 `exec resume <session id>` 让它接着改。录音能逐句听辨。
- Antigravity：`agy --sandbox -p "…"`，没有浏览器，但读源码挑错很准（物理第 3 课挑出 15 处，多数是真的），做完预览就让它查一遍。
- Gemini：没有命令行，用后台控制操作 Gemini 应用；回车只换行，要点“提交”按钮。清单写成 txt 给路径。
- 说明文件在 `施工方案/样课_Codex/`、`施工方案/样课_配音/`。物理第 3 课见 [[physics-l3-kit]]。

2026-12-26 kevin 定：语文、数学有问题，由 Codex 改，我校核，不要自己代改，“不然以后他不知道”。他的新要求要先写进 `技能包/sanxia-lesson-maker.md`（Codex 看不到我的记忆），再派单；先交讲稿，校核过了再录音、做页面。
同日再定：谁做的视频谁负责修改（数学、语文 Codex；英语、物理我）。
我忙不过来时，可以让 Antigravity 帮忙校核（只列问题，不改文件），最后仍由我把关。

2026-12-26 kevin 定：播放检查和小测检查交给 Antigravity 和 Gemini，不排 Codex，我也不自己从头播放、反复截图。
**Why:** 这类检查费我的用量。
**How to apply:** 做完预览就把检查单发给他们两个（只列问题、不改文件），我只核实他们列出的问题。

2026-12-26 补：kevin 要求分工不重叠、讲解清楚、图文并茂。我写讲稿和画面并定稿；Antigravity 录音前查讲稿和小测；Gemini 配音、听录音、看截图（打不开网页）；从头播放用 `施工方案/检查工具/` 的后台小程序，不占我的用量。Codex 没额度时，他让我接手改语文、数学。

kevin 2026-12-26 再次要求：Claude 省着用量，基础工作尽量给 Antigravity 和 Gemini。Antigravity：查讲稿和小测、写录音清单、看放片记录、整理检查结果；Gemini：配音、听录音、看截图。Claude 只写讲稿、定画面、改页面、核实要紧的问题，不自己反复看截图。

2026-12-26 kevin 又说：Codex 流量也不多，校核分给 Antigravity（讲稿、顺序）和 Gemini（听录音、看截图），Codex 只改语文和数学。给 Codex 的任务书里不要让它做大量自查。

2026-12-26 kevin 定：以后配图由 Gemini 画（之前只配音）。见 [[follow-textbook]]。
