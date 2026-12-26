#!/usr/bin/env bash
# in.sh <command> ...: run it inside the container for EchoJS and Wine, started if need be. $JSE is the
# same path in there, for example:  in.sh bash $JSE/tools/complyecma/scripts/measure.sh $JSE/results/x wine:scripts
export JSE="${JSE:-$HOME/develop/jsengines}"; P="$(command -v podman || command -v docker)"
"$P" container inspect zoobox >/dev/null 2>&1 || "$P" run -d --name zoobox -v "$JSE:$JSE" zoo-box >/dev/null
"$P" start zoobox >/dev/null
exec "$P" exec -e HOME="$HOME" -e JSE="$JSE" -e WINEPREFIX=/root/.wine -e WINEDEBUG=-all -w "$JSE" zoobox "$@"
