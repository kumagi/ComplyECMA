#!/usr/bin/env bash
# install_agents.sh — push agents/ into the vendored eshost on one or more
# measurement hosts. Safe to re-run; do not run while a sweep is going.
# Usage: install_agents.sh [host ...]      (default: $MEASURE_HOSTS)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/env.sh"
[ $# -gt 0 ] || set -- $MEASURE_HOSTS
for host in "$@"; do
  on_host "$host" 'mkdir -p "${JSE:-$HOME/develop/jsengines}/tools/agents-src"'
  rsync -a --delete "$HERE/../agents/" "$(at_host "$host" tools/agents-src/)"
  on_host "$host" "bash -s" <<'REMOTE'
set -euo pipefail
JSE="${JSE:-$HOME/develop/jsengines}"; SRC="$JSE/tools/agents-src"
E="$JSE/tools/test262-harness/node_modules/eshost/lib"
# Everything in lib/agents/ becomes a host type, so shared code stays in lib/.
for f in "$SRC"/*; do
  case "$(basename "$f")" in
    cli-agent.js|shells.js|vm-agent.js|runtime-lib.js|host-vm.cjs|host-eval.cjs|dependencies.js|write-sources.js) cp "$f" "$E/" ;;
    *) cp "$f" "$E/agents/" ;;
  esac
done
# cli-agent.js judges success by exit status, which eshost drops.
python3 - "$E/ConsoleAgent.js" <<'PY'
import sys
p = sys.argv[1]
s = open(p).read()
old = "this[CHILD_PROCESS].on('close', (code, signal) => {"
new = old + "\n        this.lastExit = { code, signal }; // ComplyECMA patch"
if "ComplyECMA patch\n" in s and "this.lastExit" in s:
    pass
elif old in s:
    open(p, "w").write(s.replace(old, new, 1))
else:
    raise SystemExit("ConsoleAgent close-handler patch point not found")

# Fixtures are looked up by their path from the test (see dependencies.js), and
# are gone before the next test may write one of the same name.
s = open(p).read()
for old, new in (
    ("rawSource.get(path.basename(file))", "rawSource.get(file)"),
    ("    sources.forEach(({0: file}) => fs.unlink(file, () => { /* ignore */ }));",
     "    await Promise.all(sources.map(({0: file}) => fs.promises.unlink(file).catch(() => {})));")):
    if old in s:
        s = s.replace(old, new, 1)
    elif new not in s:
        raise SystemExit("ConsoleAgent patch point not found: " + old)
open(p, "w").write(s)
PY
echo "$(hostname): agents installed"
REMOTE
done
