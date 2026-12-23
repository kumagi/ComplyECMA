#!/usr/bin/env bash
# install_engine.sh — build or download one engine on this machine, below $JSE,
# in exactly the version that engines.yaml records (x86-64 Linux).
#   install_engine.sh <engine-id> [--force]
# Also: jre (for nashorn, rhino), go, zig, bazel (for jillclimb), python2 (for spidermonkey).
set -uo pipefail

HERE="$(cd "$(dirname "$0")" && pwd)"
export JSE="${JSE:-$HOME/develop/jsengines}"
JOBS="${JOBS:-$(nproc)}"
LOG_DIR="$JSE/work/install-logs"
mkdir -p "$LOG_DIR"
# $JSE/bin holds compat shims (e.g. python -> python3) for old build systems.
export PATH="$JSE/bin:$PATH"

say() { printf '\033[1;34m[install %s]\033[0m %s\n' "$ENGINE" "$*"; }
die() { printf '\033[1;31m[install %s] ERROR:\033[0m %s\n' "$ENGINE" "$*" >&2; exit 1; }
need() { command -v "$1" >/dev/null 2>&1 || die "missing tool: $1"; }

fetch() { # fetch <url> <dest-file> [sha256]
  say "fetch $1"
  mkdir -p "$(dirname "$2")"
  curl -fL --retry 3 -sS -o "$2" "$1" || die "download failed: $1"
  [ -z "${3:-}" ] || echo "$3  $2" | sha256sum -c --quiet - || die "checksum mismatch: $1"
}

field() { python3 "$HERE/engine_info.py" "$ENGINE" "$1" | sed "s/^$1=//"; }

checkout() { # checkout <dir below $JSE>: the recorded commit of this engine
  local d="$JSE/$1" src rev; src="$(field source)"; rev="$(field commit)"
  need git
  [ -n "$rev" ] || die "no commit in engines.yaml"
  [ -d "$d/.git" ] || git init -q "$d"
  [ "$(git -C "$d" rev-parse -q --verify HEAD)" = "$rev" ] && return
  say "$src @ $rev"
  git -C "$d" fetch -q --depth 1 "$src" "$rev" && git -C "$d" checkout -q FETCH_HEAD || die "cannot check out $rev"
}

toolchain() { [ -x "$JSE/$2" ] || bash "$HERE/install_engine.sh" "$1" || die "$1 not installed"; }

case "${1:-}" in ""|--help|-h) sed -n '2,5p' "$0"; exit 0;; esac
ENGINE="$1"; FORCE="${2:-}"
cd "$JSE"
VER="$(field version 2>/dev/null | cut -d" " -f1)"

have() { [ -n "$FORCE" ] && return 1; eval "$2"; }

case "$ENGINE" in

node)
  if have x "[ -x $JSE/node/bin/node ]"; then say "already installed"; exit 0; fi
  need curl; need tar
  say "node $VER"
  fetch "https://nodejs.org/dist/v$VER/node-v$VER-linux-x64.tar.xz" "$JSE/work/node.tar.xz" \
    382e7f8a496c242fcfa2063d23d7904cb5b0629a6cb059e26548f047511e41ae
  mkdir -p "$JSE/node"
  tar -xJf "$JSE/work/node.tar.xz" -C "$JSE/node" --strip-components=1
  "$JSE/node/bin/node" --version
  ;;

bun)
  if have x "[ -x $JSE/bun/bun ]"; then say "already installed"; exit 0; fi
  need curl; need unzip
  fetch "https://github.com/oven-sh/bun/releases/download/bun-v$VER/bun-linux-x64.zip" "$JSE/work/bun.zip" \
    a88270d43012c3dd0bf41f1977af753851c383b179c889ae1dba822c43533b8e
  mkdir -p "$JSE/bun"
  unzip -oq "$JSE/work/bun.zip" -d "$JSE/work/bun-x"
  mv "$JSE/work/bun-x/bun-linux-x64/bun" "$JSE/bun/bun"
  chmod +x "$JSE/bun/bun"
  "$JSE/bun/bun" --version
  ;;

quickjs)
  if have x "[ -x $JSE/quickjs/build/qjs ]"; then say "already installed"; exit 0; fi
  need git; need cmake; need make; need cc
  checkout quickjs
  cmake -S "$JSE/quickjs" -B "$JSE/quickjs/build" -DCMAKE_BUILD_TYPE=Release \
    >"$LOG_DIR/quickjs-cmake.log" 2>&1 || { tail -30 "$LOG_DIR/quickjs-cmake.log"; die cmake; }
  cmake --build "$JSE/quickjs/build" -j "$JOBS" >>"$LOG_DIR/quickjs-build.log" 2>&1 \
    || { tail -30 "$LOG_DIR/quickjs-build.log"; die build; }
  "$JSE/quickjs/build/qjs" -h 2>&1 | head -3 || true
  ;;

duktape)
  if have x "[ -x $JSE/duktape/duk ]"; then say "already installed"; exit 0; fi
  need git; need make; need cc
  checkout duktape
  # src-tools/duktool.js is built via npm; node lives in $JSE/node.
  # tools/*.py are invoked directly by the Makefile and lack +x in the tarball;
  # their shebang is `#!/usr/bin/env python`, which many systems lack.
  find "$JSE/duktape" -name '*.py' -exec chmod +x {} +
  mkdir -p "$JSE/bin"
  ln -sf "$(command -v python3)" "$JSE/bin/python"
  PATH="$JSE/bin:$JSE/node/bin:$PATH" make -C "$JSE/duktape" PYTHON=python3 -j "$JOBS" >>"$LOG_DIR/duktape.log" 2>&1 \
    || { tail -20 "$LOG_DIR/duktape.log"; die build; }
  [ -x "$JSE/duktape/duk" ] || find "$JSE/duktape" -maxdepth 2 -name 'duk' -type f
  ;;

mujs)
  if have x "[ -x $JSE/mujs/build/release/mujs ]"; then say "already installed"; exit 0; fi
  need git; need make; need cc
  # GitHub repo migrated to Codeberg (README-only stub upstream).
  checkout mujs
  # `make` alone builds build/debug; `release` target produces build/release/mujs.
  make -C "$JSE/mujs" release -j "$JOBS" >>"$LOG_DIR/mujs.log" 2>&1 || { tail -20 "$LOG_DIR/mujs.log"; die build; }
  "$JSE/mujs/build/release/mujs" -v 2>&1 | head -2 || true
  ;;

mjs)
  # Binary lands in build/mjs (see engines.yaml).
  if have x "[ -x $JSE/mjs/build/mjs ]"; then say "already installed"; exit 0; fi
  need git; need make; need cc
  checkout mjs
  # Their common.mk leaks -jN into clang args; build serially.
  make -C "$JSE/mjs" >>"$LOG_DIR/mjs.log" 2>&1 || { tail -20 "$LOG_DIR/mjs.log"; die build; }
  "$JSE/mjs/build/mjs" -h 2>&1 | head -2 || true
  ;;

v7)
  if have x "[ -x $JSE/v7/v7 ]"; then say "already installed"; exit 0; fi
  need git; need make; need cc
  checkout v7
  # `all` also builds examples/tests which fail to link; only the `v7` target is needed.
  # v7.c's amalgamation lacks mg_str helpers -> compile our shim alongside.
  cp "$HERE/../tools/v7-mg-shim.c" "$JSE/v7/v7_mg_shim.c"
  sed -i 's|$(CC) v7.c -o \$@|$(CC) v7.c v7_mg_shim.c -o $@|' "$JSE/v7/Makefile"
  # v7_main unconditionally prints the completion value to stdout, which
  # test262-harness counts as unexpected output -> disable the echo.
  sed -i 's#if (!(show_ast || dump_bcode)) {#if (0 \&\& !(show_ast || dump_bcode)) {#' "$JSE/v7/v7.c"
  make -C "$JSE/v7" v7 >>"$LOG_DIR/v7.log" 2>&1 || { tail -20 "$LOG_DIR/v7.log"; die build; }
  "$JSE/v7/v7" -e 'print(1+1)' 2>&1 | head -2 || true
  ;;

jerryscript)
  if have x "[ -x $JSE/jerryscript/build/bin/jerry ]"; then say "already installed"; exit 0; fi
  need git; need python3; need cmake
  checkout jerryscript
  # The options are the project's own for test262 (tools/run-tests.py); the default
  # heap is 512 KB, for microcontrollers.
  # GCC15 promotes -Wunterminated-string-initialation to error on this old codebase.
  python3 "$JSE/jerryscript/tools/build.py" --clean --builddir="$JSE/jerryscript/build" \
    --lto=off --function-to-string=on --line-info=on --error-messages=on --mem-heap=20480 \
    --compile-flag=-Wno-error=unterminated-string-initialization \
    >>"$LOG_DIR/jerryscript.log" 2>&1 || { tail -30 "$LOG_DIR/jerryscript.log"; die build; }
  "$JSE/jerryscript/build/bin/jerry" -h 2>&1 | head -3 || true
  ;;

goja)
  # No upstream CLI exists; build our minimal runner tools/goja-run.
  if have x "[ -x $JSE/goja/bin/goja ]"; then say "already installed"; exit 0; fi
  toolchain go go/bin/go
  mkdir -p "$JSE/goja/bin" "$JSE/goja/run"
  cp "$HERE/../tools/goja-run/"* "$JSE/goja/run/"
  (cd "$JSE/goja/run" && export PATH="$JSE/go/bin:$PATH" GOTOOLCHAIN=local \
    && go get "github.com/dop251/goja@$(field commit)" && go mod tidy && go build -o "$JSE/goja/bin/goja" .) \
    >>"$LOG_DIR/goja.log" 2>&1 || { tail -20 "$LOG_DIR/goja.log"; die "go build"; }
  echo 'print(1+1)' > "$JSE/work/goja-smoke.js"
  "$JSE/goja/bin/goja" "$JSE/work/goja-smoke.js"
  ;;

ekuma)
  # Requires Go >= 1.27 (go.mod).
  toolchain go go/bin/go
  [ ! -d ekuma/.git ] || git -C ekuma checkout -q -- internal/jstest/testdata/test262-failures.txt   # emptied below
  checkout ekuma
  # Raw results: empty the curated expected-failure list so every failure is reported.
  : > "$JSE/ekuma/internal/jstest/testdata/test262-failures.txt"
  say "ekuma ready (runner invoked via go test, see measure_ekuma.sh)"
  ;;

hermes)
  if have x "[ -x $JSE/hermes/build/bin/hermes ]"; then say "already installed"; exit 0; fi
  need git; need cmake; need make; need ninja || true; need python3
  checkout hermes
  cmake -S "$JSE/hermes" -B "$JSE/hermes/build" -DCMAKE_BUILD_TYPE=Release \
    >"$LOG_DIR/hermes-cmake.log" 2>&1 || { tail -30 "$LOG_DIR/hermes-cmake.log"; die cmake; }
  # The `hermes` CLI target provides the test262-capable runner eshost expects.
  cmake --build "$JSE/hermes/build" --target hermes -j "$JOBS" \
    >>"$LOG_DIR/hermes-build.log" 2>&1 || cmake --build "$JSE/hermes/build" -j "$JOBS" \
    >>"$LOG_DIR/hermes-build.log" 2>&1 || { tail -30 "$LOG_DIR/hermes-build.log"; die build; }
  find "$JSE/hermes/build" -name hermes -type f -executable | head -5
  ;;

boa)
  if have x "[ -x $JSE/boa/target/release/boa ]"; then say "already installed"; exit 0; fi
  need git; need cargo
  checkout boa
  cargo build --release --manifest-path "$JSE/boa/Cargo.toml" -p boa_cli \
    >>"$LOG_DIR/boa.log" 2>&1 || cargo build --release --manifest-path "$JSE/boa/Cargo.toml" \
    >>"$LOG_DIR/boa.log" 2>&1 || { tail -30 "$LOG_DIR/boa.log"; die build; }
  ls "$JSE/boa/target/release/" | grep -i boa | head -5
  ;;

kiesel)
  if have x "[ -x $JSE/kiesel/zig-out/bin/kiesel ]"; then say "already installed"; exit 0; fi
  need git; need curl
  toolchain zig zig/zig
  # Repo moved from github.com/linusg/kiesel to codeberg.org/kiesel-js/kiesel.
  # main branch targets Zig 0.17 (matches the zig we install).
  checkout kiesel
  "$JSE/zig/zig" build --prefix "$JSE/kiesel/zig-out" --search-prefix "$JSE/kiesel" \
    --build-file "$JSE/kiesel/build.zig" >>"$LOG_DIR/kiesel.log" 2>&1 \
    || (cd "$JSE/kiesel" && "$JSE/zig/zig" build >>"$LOG_DIR/kiesel.log" 2>&1) \
    || { tail -30 "$LOG_DIR/kiesel.log"; die build; }
  find "$JSE/kiesel" -name 'kiesel' -type f -executable | head -3
  ;;

spidermonkey)
  if have x '[ -x $JSE/spidermonkey/bin/js ]'; then say "already installed"; exit 0; fi
  need curl; need tar; need bzip2; need make; need perl
  # archive.mozilla.org layout: releases/<ver>/mozjs-<ver>.tar.bz2
  toolchain python2 bin/python2
  BASE="https://archive.mozilla.org/pub/spidermonkey/releases"
  MOZJS="mozjs-$VER.tar.bz2"
  say "mozjs $VER"
  SRCDIR="$JSE/spidermonkey/mozjs-$VER"
  if [ ! -f "$SRCDIR/js/src/configure" ]; then
    fetch "$BASE/$VER/$MOZJS" "$JSE/work/$MOZJS"
    mkdir -p "$JSE/spidermonkey" && tar -xjf "$JSE/work/$MOZJS" -C "$JSE/spidermonkey"
  else
    say "source tree already extracted, skipping fetch"
  fi
  # mozjs-45 configure has a GNU-sed-incompatible class `[:space:]` (single
  # brackets) in the ICU version probe; GNU sed errors out and configure dies.
  # Rewrite it to the intended POSIX class `[[:space:]]` (idempotent).
  python3 - "$SRCDIR/js/src/configure" <<'PYEOF'
import sys
p = sys.argv[1]
s = open(p).read()
old = "s/^[:space:]*#[[:space:]]*define"
new = "s/^[[:space:]]*#[[:space:]]*define"
if old in s:
    open(p, "w").write(s.replace(old, new, 1))
    print("patched configure ICU version sed")
PYEOF
  # mozjs-45 requires Python 2.7 (not 3) for its mozbuild scripts; a py2.7
  # built into $JSE/python2 provides $JSE/bin/python2.
  mkdir -p "$SRCDIR/js/src/obj"
  cd "$SRCDIR/js/src/obj"
  # --disable-jemalloc: bundled jemalloc needs sys/sysctl.h, removed from
  # modern glibc. System malloc is fine for a test shell.
  PYTHON="$JSE/bin/python2" \
  CFLAGS="-std=gnu89" CXXFLAGS="-std=gnu++98" \
    ../configure --disable-jemalloc >>"$LOG_DIR/mozjs.log" 2>&1 \
    && make -j "$JOBS" >>"$LOG_DIR/mozjs.log" 2>&1 \
    || { tail -30 "$LOG_DIR/mozjs.log"; die build; }
  find "$SRCDIR" -name js -type f -path '*shell*' | head -3
  # Canonical binary location for run_engine.sh / engines.yaml.
  JSBIN=$(find "$SRCDIR" -name js -type f -path '*obj*shell*' | head -1)
  [ -n "$JSBIN" ] && { mkdir -p "$JSE/spidermonkey/bin"; cp "$JSBIN" "$JSE/spidermonkey/bin/js"; }
  ;;

nashorn)
  toolchain jre jre/bin/java; export PATH="$JSE/jre/bin:$PATH"
  mkdir -p "$JSE/nashorn"
  VER_FILE="$JSE/nashorn/VERSION"
  if [ ! -f "$JSE/nashorn/nashorn-core.jar" ]; then
    say "nashorn-core $VER"
    fetch "https://repo1.maven.org/maven2/org/openjdk/nashorn/nashorn-core/$VER/nashorn-core-$VER.jar" \
      "$JSE/nashorn/nashorn-core.jar"
    echo "$VER" > "$VER_FILE"
  fi
  # nashorn-core needs its pom (for asm dep versions) + org.ow2.asm jars.
  if [ -n "$VER" ] && [ ! -f "$JSE/nashorn/nashorn-core.pom" ]; then
    fetch "https://repo1.maven.org/maven2/org/openjdk/nashorn/nashorn-core/$VER/nashorn-core-$VER.pom" \
      "$JSE/nashorn/nashorn-core.pom"
  fi
  ASMVER=$(python3 - "$JSE/nashorn/nashorn-core.pom" <<'PY' 2>/dev/null || true
import sys, re
try:
    s = open(sys.argv[1]).read()
except OSError:
    sys.exit(0)
m = re.search(r'<artifactId>asm</artifactId>\s*<version>([^<]+)', s)
print(m.group(1) if m else '')
PY
)
  if [ -n "$ASMVER" ]; then
    for a in asm asm-commons asm-tree asm-util; do
      f="$JSE/nashorn/$a-$ASMVER.jar"
      [ -f "$f" ] || fetch "https://repo1.maven.org/maven2/org/ow2/asm/$a/$ASMVER/$a-$ASMVER.jar" "$f"
    done
  fi
  cp "$HERE/../wrappers/nashorn-jjs.sh" "$JSE/nashorn/jjs"; chmod +x "$JSE/nashorn/jjs"
  echo 'print("nashorn " + (1 + 1))' > "$JSE/work/nashorn-smoke.js"
  java -XX:ArchiveClassesAtExit="$JSE/nashorn/app.jsa" -XX:+UseSerialGC \
    -cp "$(printf '%s:' "$JSE/nashorn/nashorn-core.jar" "$JSE"/nashorn/asm*.jar | sed 's/:$//')" \
    org.openjdk.nashorn.tools.Shell "$JSE/work/nashorn-smoke.js" >/dev/null 2>&1
  "$JSE/nashorn/jjs" "$JSE/work/nashorn-smoke.js" || die "smoke test"
  ;;

rhino)
  toolchain jre jre/bin/java; export PATH="$JSE/jre/bin:$PATH"
  mkdir -p "$JSE/rhino"
  # 1.7.15.1 is the newest jar that still bundles the shell (tools.shell.Main).
  if [ ! -f "$JSE/rhino/rhino.jar" ]; then
    say "rhino $VER"
    fetch "https://repo1.maven.org/maven2/org/mozilla/rhino/$VER/rhino-$VER.jar" \
      "$JSE/rhino/rhino.jar"
  fi
  cp "$HERE/../wrappers/rhino-run.sh" "$JSE/rhino/run.sh"; chmod +x "$JSE/rhino/run.sh"
  echo 'print("rhino " + (1 + 1))' > "$JSE/work/rhino-smoke.js"
  java -XX:ArchiveClassesAtExit="$JSE/rhino/app.jsa" -XX:+UseSerialGC -cp "$JSE/rhino/rhino.jar" \
    org.mozilla.javascript.tools.shell.Main "$JSE/work/rhino-smoke.js" >/dev/null 2>&1
  "$JSE/rhino/run.sh" "$JSE/work/rhino-smoke.js" || die "smoke test"
  ;;

nova)
  if have x "[ -x $JSE/nova/target/release/nova_cli ]"; then say "already installed"; exit 0; fi
  need git; need cargo
  checkout nova
  cargo build --release --manifest-path "$JSE/nova/Cargo.toml" \
    >>"$LOG_DIR/nova.log" 2>&1 || { tail -30 "$LOG_DIR/nova.log"; die build; }
  ls "$JSE/nova/target/release/" | grep -v '\.' | head -10
  ;;

lumen)
  # The standalone engine shell, not lumen-cli (the Node-style runtime).
  if have x "[ -x $JSE/lumen/target/release/lumen ] && grep -q 'complyecma: script loader' $JSE/lumen/crates/lumen/src/bin/lumen.rs"; then say "already installed"; exit 0; fi
  need git; need cargo
  [ ! -d lumen/.git ] || git -C lumen checkout -q -- crates/lumen/src/bin/lumen.rs   # patched below
  checkout lumen
  # The shell installs a module loader only for --module, so dynamic import()
  # from a script throws "no module loader configured". Wire scripts the way
  # Lumen's own test262-runner does (loader + import base = the script path).
  python3 - "$JSE/lumen/crates/lumen/src/bin/lumen.rs" <<'PY'
import sys
p = sys.argv[1]; s = open(p).read()
if "complyecma: script loader" not in s:
    a = "            engine.eval(&src, false)\n"
    b = ("            // complyecma: script loader\n"
         "            engine.set_module_loader(load_module);\n"
         "            engine.set_import_base(&normalize_path(Path::new(path)).to_string_lossy());\n" + a)
    c = "fn load_module(spec: &str, referrer: &str) -> Option<(String, String)> {\n"
    d = c + "    let referrer = referrer.strip_prefix(\"file://\").unwrap_or(referrer);\n"
    assert s.count(a) == 1 and s.count(c) == 1
    open(p, "w").write(s.replace(a, b).replace(c, d))
PY
  cargo build --release -p lumen --bin lumen --manifest-path "$JSE/lumen/Cargo.toml" \
    >>"$LOG_DIR/lumen.log" 2>&1 || { tail -30 "$LOG_DIR/lumen.log"; die build; }
  "$JSE/lumen/target/release/lumen" --version
  ;;

quickjsoxide)
  # test262-host adds the project's own $262 to its qjs. rust-toolchain.toml names the compiler.
  if have x "[ -x $JSE/quickjs-oxide/target/release/qjs ]"; then say "already installed"; exit 0; fi
  need git; need cargo
  checkout quickjs-oxide
  (cd "$JSE/quickjs-oxide" && cargo build --locked --release -p quickjs-oxide-cli --bin qjs --features test262-host -j "$JOBS") \
    >>"$LOG_DIR/quickjs-oxide.log" 2>&1 || { tail -30 "$LOG_DIR/quickjs-oxide.log"; die build; }
  "$JSE/quickjs-oxide/target/release/qjs" --version
  ;;

jillclimb)
  # Its shell has no clock, modules or $262, so tools/jillclimb-run is built next to the
  # project's conformance embedder and runs one file with that embedder's host services.
  if have x "[ -x $JSE/jillclimb/bin-out/jillclimb-run ]"; then say "already installed"; exit 0; fi
  need git; need python3
  toolchain bazel bazel/bazel
  checkout jillclimb
  python3 "$HERE/../tools/jillclimb-run/patch.py" "$JSE/jillclimb" || die patch
  (cd "$JSE/jillclimb" && BZ=("$JSE/bazel/bazel" --output_user_root="$JSE/work/bazel-root") \
    && "${BZ[@]}" build -c opt --jobs="$JOBS" --color=no --curses=no //tests/conformance/embedder:complyecma_run \
    && mkdir -p bin-out && cp -fL bazel-bin/tests/conformance/embedder/complyecma_run bin-out/jillclimb-run \
    && chmod 755 bin-out/jillclimb-run && "${BZ[@]}" shutdown) \
    >>"$LOG_DIR/jillclimb.log" 2>&1 || { tail -30 "$LOG_DIR/jillclimb.log"; die build; }
  echo 'print("jillclimb " + (1 + 1))' > "$JSE/work/jillclimb-smoke.js"
  "$JSE/jillclimb/bin-out/jillclimb-run" "$JSE/work/jillclimb-smoke.js"
  ;;

beastjs)
  if have x "[ -x $JSE/beastjs/beastjs ]"; then say "already installed"; exit 0; fi
  need curl; need tar
  mkdir -p "$JSE/beastjs"
  say "beastjs $VER"
  fetch "https://github.com/liustack/beastjs/releases/download/v$VER/beastjs-linux-amd64.tar.gz" \
    "$JSE/work/beastjs.tar.gz"
  tar -xzf "$JSE/work/beastjs.tar.gz" -C "$JSE/beastjs" --strip-components=1
  chmod +x "$JSE/beastjs/beastjs"
  "$JSE/beastjs/beastjs" --version
  ;;

quickjsorig)
  if have x "[ -x $JSE/quickjs-orig/qjs ]"; then say "already installed"; exit 0; fi
  need curl; need tar; need make; need cc
  VER="quickjs-$VER"
  say "$VER"
  fetch "https://bellard.org/quickjs/$VER.tar.xz" "$JSE/work/$VER.tar.xz" \
    b376e839b322978313d929fd20663b11ba58b75df5a46c126dd19ea2fa70ad2a
  mkdir -p "$JSE/quickjs-orig"
  tar -xJf "$JSE/work/$VER.tar.xz" -C "$JSE/quickjs-orig" --strip-components=1
  make -C "$JSE/quickjs-orig" qjs -j "$JOBS" >>"$LOG_DIR/quickjsorig.log" 2>&1 \
    || { tail -20 "$LOG_DIR/quickjsorig.log"; die build; }
  find "$JSE/quickjs-orig" -name qjs -type f | head -3
  ;;

llrt)
  if have x "[ -x $JSE/llrt/llrt ]"; then say "already installed"; exit 0; fi
  need curl; need unzip
  mkdir -p "$JSE/llrt"
  say "llrt $VER"
  fetch "https://github.com/awslabs/llrt/releases/download/v$VER/llrt-linux-x64.zip" \
    "$JSE/work/llrt.zip" 4883f29b82dc26ec109ebf77f75edea8464c36970a5fd6fba67a3dae8c8c7cdd
  unzip -oq "$JSE/work/llrt.zip" -d "$JSE/work/llrt-x"
  cp "$(find "$JSE/work/llrt-x" -name llrt -type f | head -1)" "$JSE/llrt/llrt"
  chmod +x "$JSE/llrt/llrt"
  "$JSE/llrt/llrt" --version 2>&1 | head -2 || true
  ;;

goquickjs)
  # go-quickjs/go-quickjs, the pure-Go engine (not one of the cgo bindings of that name).
  # Runs through tools/goquickjs-run, built inside its tree for the internal packages.
  if have x "[ -x $JSE/go-quickjs/bin/goquickjs-run ]"; then say "already installed"; exit 0; fi
  need git
  toolchain go go/bin/go
  checkout go-quickjs
  mkdir -p "$JSE/go-quickjs/bin" "$JSE/go-quickjs/cmd/goquickjs-run"
  cp "$HERE/../tools/goquickjs-run/"*.go "$JSE/go-quickjs/cmd/goquickjs-run/"
  # The arm64 one is for an ARM measurement host.
  (cd "$JSE/go-quickjs" && export CGO_ENABLED=0 GOTOOLCHAIN=local \
    && "$JSE/go/bin/go" build -o bin/goquickjs-run ./cmd/goquickjs-run \
    && GOARCH=arm64 "$JSE/go/bin/go" build -o bin/goquickjs-run-arm64 ./cmd/goquickjs-run) \
    >>"$LOG_DIR/goquickjs.log" 2>&1 || { tail -30 "$LOG_DIR/goquickjs.log"; die build; }
  git -C "$JSE/go-quickjs" log -1 --format='%h %cs'
  ;;

graaljs)
  # The native standalone of the Community edition (UPL); no JVM needed.
  if have x "[ -x $JSE/graaljs/bin/js ]"; then say "already installed"; exit 0; fi
  need curl; need tar; need sha256sum
  case "$(uname -m)" in aarch64) A=aarch64 ;; *) A=amd64 ;; esac
  F="graaljs-community-$VER-linux-$A.tar.gz"
  U="https://github.com/oracle/graaljs/releases/download/graal-$VER/$F"
  fetch "$U" "$JSE/work/$F"; fetch "$U.sha256" "$JSE/work/$F.sha256"
  echo "$(cat "$JSE/work/$F.sha256")  $JSE/work/$F" | sha256sum -c - || die checksum
  rm -rf "${JSE:?}/graaljs"; mkdir -p "$JSE/graaljs"
  tar -xzf "$JSE/work/$F" -C "$JSE/graaljs" --strip-components=1
  "$JSE/graaljs/bin/js" --version
  ;;

jre)
  need curl; need tar; mkdir -p "$JSE/jre"
  fetch "https://api.adoptium.net/v3/binary/version/jdk-21.0.13.1%2B2/linux/x64/jre/hotspot/normal/eclipse" "$JSE/work/jre.tar.gz"
  tar -xzf "$JSE/work/jre.tar.gz" -C "$JSE/jre" --strip-components=1
  "$JSE/jre/bin/java" -version
  ;;

go)
  need curl; need tar; mkdir -p "$JSE/go"
  fetch "https://go.dev/dl/go1.27.5.linux-amd64.tar.gz" "$JSE/work/go.tgz" \
    174b28eaedab04ef98bf14ee72d24122d14f66fcde618c76028b61d9f88fff91
  tar -xzf "$JSE/work/go.tgz" -C "$JSE/go" --strip-components=1
  "$JSE/go/bin/go" version
  ;;

zig)
  need curl; need tar; mkdir -p "$JSE/zig"
  fetch "https://ziglang.org/download/0.17.1/zig-x86_64-linux-0.17.1.tar.xz" "$JSE/work/zig.tar.xz" \
    3581863e3cbcfd0fce0efc682ce7e9e93da96668a977791d356a26d2a7e9b17a
  tar -xJf "$JSE/work/zig.tar.xz" -C "$JSE/zig" --strip-components=1
  "$JSE/zig/zig" version
  ;;

bazel)
  # The version jillclimb pins (.bazelversion), with the checksum of its mise.lock.
  need curl; mkdir -p "$JSE/bazel"
  fetch "https://github.com/bazelbuild/bazel/releases/download/9.3.3/bazel-9.3.3-linux-x86_64" "$JSE/bazel/bazel" \
    24f30faa845410547a4fdeaa8d083e2eb9e95438b996ca76a0102ff8ef171334
  chmod +x "$JSE/bazel/bazel"
  "$JSE/bazel/bazel" --version
  ;;

python2)
  # mozjs-45's build scripts predate Python 3.
  need curl; need tar; need make; need cc
  fetch "https://www.python.org/ftp/python/2.7.18/Python-2.7.18.tgz" "$JSE/work/Python-2.7.18.tgz" \
    da3080e3b488f648a3d7a4560ddee895284c3380b11d6de75edb986526b9a814
  tar -xzf "$JSE/work/Python-2.7.18.tgz" -C "$JSE/work"
  (cd "$JSE/work/Python-2.7.18" && ./configure --prefix="$JSE/python2" CFLAGS="-O2 -std=gnu89" && make -j "$JOBS" && make install) \
    >>"$LOG_DIR/python2.log" 2>&1 || { tail -20 "$LOG_DIR/python2.log"; die build; }
  mkdir -p "$JSE/bin"; ln -sf "$JSE/python2/bin/python2.7" "$JSE/bin/python2"
  "$JSE/bin/python2" --version
  ;;

*)
  die "unknown engine: $ENGINE (see engines.yaml)"
  ;;
esac

say "done: $ENGINE"
