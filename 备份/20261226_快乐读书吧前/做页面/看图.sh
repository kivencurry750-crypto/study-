cd "$(dirname "$0")"
export TMPDIR="$PWD"
for runtime in "$HOME"/.cache/codex-runtimes/*/dependencies/node; do
  NODE_PATH="$runtime/node_modules" "$runtime/bin/node" 关键帧.cjs "$@"
  exit $?
done
