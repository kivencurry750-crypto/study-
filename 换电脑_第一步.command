#!/bin/bash
# 在新电脑上取回项目后，先双击（或 bash 运行）一次。做三件事：
# 1 制作脚本里写的是原来电脑的文件夹位置，改成这台电脑的位置（上传时会自动换回去，不会来回改）
# 2 启用上传前检查  3 把工作记忆放进这台电脑的 Claude
set -e
cd "$(dirname "$0")"; HERE="$(pwd -P)"; OLD="/Users/yulan/协作/三下预习"
git config core.quotepath false; git config core.precomposeunicode true
[ -d .harness/hooks ] && chmod +x .harness/hooks/* .harness/交接检查.sh && git config core.hooksPath .harness/hooks
if [ "$HERE" != "$OLD" ]; then
  git config filter.weizhi.clean  "LC_ALL=C sed 's#$HERE#$OLD#g'"
  git config filter.weizhi.smudge "LC_ALL=C sed 's#$OLD#$HERE#g'"
  # 换位置前先确认没有还没交的改动，免得盖掉
  if [ -n "$(git status --porcelain --untracked-files=no | head -1)" ]; then echo "有还没提交的改动，先提交再运行一次。"; exit 1; fi
  git ls-files -z -- '*.py' '*.sh' '*.txt' | while IFS= read -r -d '' f; do
    if LC_ALL=C grep -q "$OLD" "$f"; then x=$(mktemp); LC_ALL=C sed "s#$OLD#$HERE#g" "$f" > "$x"; cat "$x" > "$f"; rm "$x"; fi
  done
  git add -u; echo "位置已改成：$HERE"
fi
M="$HOME/.claude/projects/$(python3 -c 'import re,sys;print(re.sub(r"[^A-Za-z0-9]","-",sys.argv[1]))' "$HERE")/memory"
if [ -e "$M/MEMORY.md" ]; then echo "这台电脑已有工作记忆，没有覆盖。"; else mkdir -p "$M"; cp .harness/工作记忆/*.md "$M/"; echo "工作记忆已放好。"; fi
[ -d "/Applications/Google Chrome.app" ] || echo "还缺 Google Chrome：检查工具要用它。"
python3 -c 'pass' 2>/dev/null || echo "还缺 python3。"
echo "好了。双击 打开预习课.command 就能看课件；要继续开发，让 Claude 打开这个文件夹，说“继续”。"
