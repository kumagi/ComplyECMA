#!/usr/bin/env bash
# install_zoo.sh — build engines by the recipes of ivankra/javascript-zoo, at the commits
# engines.yaml records, and put them into $JSE/zoo/<id>/ (x86-64 Linux; needs podman or docker).
#   install_zoo.sh <engine-id> ...
#
# tools/zoo/ holds what we changed in those recipes: newer commits that no longer built,
# shells that could not tell us enough (print, modules, exit status), $262.
# Every build comes with the libraries it was linked against, so it runs alike on hosts
# with another glibc. EchoJS and Wine need more than that: they run in the container
# "zoobox" (tools/zoo/box/), and only there; start measure.sh inside it with tools/zoo/box/in.sh.
set -uo pipefail
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export JSE="${JSE:-$HOME/develop/jsengines}"
ZOO=https://github.com/ivankra/javascript-zoo; ZOO_REV=a17d4e0
W="$JSE/work/zoo"; P="$(command -v podman || command -v docker)" || { echo "needs podman or docker" >&2; exit 1; }
mkdir -p "$W/log" "$JSE/zoo"
[ -d "$W/jz/.git" ] || git clone -q "$ZOO" "$W/jz" || exit 1
git -C "$W/jz" checkout -q "$ZOO_REV" || exit 1
for d in "$HERE"/../tools/zoo/*/; do n=$(basename "$d"); [ "$n" = box ] || cp "$d"* "$W/jz/engines/$n/"; done
cp "$HERE/../tools/zoo/jsz-clang.Dockerfile" "$W/jz/build/"

field() { python3 "$HERE/engine_info.py" "$1" "$2" | sed "s/^$2=//"; }

build() { # build <id>: leaves jz/dist/amd64/<target>
  local i="$1" t="$1"
  case "$i" in escargot|chakracore) t="${i}_full" ;; esac   # with Intl and the test262 switches
  (cd "$W/jz" && TEST262=n DOCKER="$P" REV="$(field "$i" commit)" nice -n 10 make -C "engines/$i" "$t") > "$W/log/$i.log" 2>&1 ||
    { echo "$i: build failed, see $W/log/$i.log" >&2; return 1; }
  bundle "$i" "$t"
}

bundle() { # bundle <id> <target>: the program, its libraries, a start script
  local i="$1" t="$2" o="$JSE/zoo/$1" s="$W/jz/dist/amd64/$2"
  rm -rf "$o"; mkdir -p "$o"
  cp "$s.LICENSE" "$o/LICENSE" 2>/dev/null; cp "$s.json" "$o/build.json" 2>/dev/null
  if file -bL "$s" | grep -q "^ELF.*dynamically"; then
    cp -L "$s" "$o/bin"; mkdir "$o/lib"
    "$P" run --rm --entrypoint /bin/sh "jsz-$t:amd64" -c "L=\$(ldd /dist/$t | grep -oE '/[^ ]+' | sort -u); [ -e /lib64/ld-linux-x86-64.so.2 ] && L=\"\$L /lib64/ld-linux-x86-64.so.2\"
      for l in \$L; do cp \$(readlink -f \$l) /tmp/\$(basename \$l); done; cd /tmp; tar c \$(for l in \$L; do basename \$l; done | sort -u)" | tar x -C "$o/lib" || return 1
    printf '#!/bin/sh\nd=$(dirname "$(readlink -f "$0")")\nexec "$d/lib/ld-linux-x86-64.so.2" --library-path "$d/lib" "$d/bin" "$@"\n' > "$o/run"
  else
    cp -rL "$s" "$o/$t"
    for x in "$s-dist" "$s.jar" "$s.wasm"; do [ ! -e "$x" ] || cp -rL "$x" "$o/"; done
    printf '#!/bin/sh\nexec "$(dirname "$(readlink -f "$0")")/%s" "$@"\n' "$t" > "$o/run"
  fi
  local z='z=$(dirname "$(dirname "$(readlink -f "$0")")")'
  case "$i" in
    jint|hako|niljs|yantra) # $JSE/zoo/dotnet: the runtime out of the image they are built in
      [ -d "$JSE/zoo/dotnet" ] || "$P" run --rm --entrypoint /bin/sh "jsz-$t:amd64" -c 'cd "$(dirname "$(readlink -f "$(command -v dotnet)")")" && tar c --exclude=sdk --exclude=packs .' | { mkdir -p "$JSE/zoo/dotnet"; tar x -C "$JSE/zoo/dotnet"; }
      sed -i "2i $z; export DOTNET_ROOT=\$z/dotnet PATH=\$z/dotnet:\$PATH" "$o/run" ;;
    lebjs) # needs Java 25: $JSE/zoo/jre25
      [ -d "$JSE/zoo/jre25" ] || { mkdir -p "$JSE/zoo/jre25"; curl -fsSL "https://api.adoptium.net/v3/binary/latest/25/ga/linux/x64/jre/hotspot/normal/eclipse" | tar xz --strip-components=1 -C "$JSE/zoo/jre25"; }
      printf '#!/bin/sh\n%s\nexec "$z/jre25/bin/java" -XX:+UseSerialGC -XX:TieredStopAtLevel=1 -Xmx1g -jar "$z/lebjs/lebjs.jar" "$@"\n' "$z" > "$o/run" ;;
    porffor) # -O0: what its own test262 runner falls back to; -O3 takes seconds for every test
      sed -i 's|porffor" "\$@"|porffor" -O0 --no-flto "$@"|' "$o/run" ;;
    starlingmonkey) # compiled for this very CPU: copy the result only to hosts with the same
      (cd "$o/starlingmonkey-dist" && ./wasmtime compile starling.wasm -o starling.cwasm)
      cat > "$o/run" <<'S'
#!/bin/sh
d=$(dirname "$(readlink -f "$0")")/starlingmonkey-dist m=--legacy-script
[ "$1" = --module ] && { m=; shift; }
exec "$d/wasmtime" run --allow-precompiled -S http --dir / "$d/starling.cwasm" $m "$(realpath "$1")"
S
      ;;
  esac
  chmod -R u+w "$o"; chmod +x "$o/run"
  echo "$i: $(du -sh "$o" | cut -f1) in $o"
}

rc=0
for i in "$@"; do
  case "$i" in
    echojs) "$P" build -q -t zoo-box "$HERE/../tools/zoo/box" && mkdir -p "$JSE/zoo/echojs" &&
      cp "$HERE/../tools/zoo/box/echojs-run" "$JSE/zoo/echojs/run" || rc=1 ;;
    *) build "$i" || rc=1 ;;
  esac
done
exit $rc
