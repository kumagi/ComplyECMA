# env.sh — where things run. Sourced by the scripts that you start by hand.
#
# Out of the box everything runs on this machine, below $JSE. To measure on other
# machines over ssh, copy hosts.example.sh to hosts.local.sh (ignored by git).
# On those, the workspace is always ~/develop/jsengines.
SCRIPTS="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
export JSE="${JSE:-$HOME/develop/jsengines}"
BUILD_HOST=localhost              # builds engines, runs Ekuma
RUN_HOST=localhost                # run_engine.sh measures here
SUITE_HOST=localhost              # builds the test suites
MEASURE_HOSTS=localhost           # collect.sh and install_agents.sh visit them all
DEPLOY_TARGET=                    # rsync destination of the finished site
[ ! -f "$SCRIPTS/hosts.local.sh" ] || . "$SCRIPTS/hosts.local.sh"

# on_host <host> <command line>: run it there, stdin passed on
on_host() {
  if [ "$1" = localhost ]; then (cd "$HOME" && exec bash -c "$2"); else ssh "$1" "$2"; fi
}
# at_host <host> <path below $JSE>: the same place as an rsync argument
at_host() {
  if [ "$1" = localhost ]; then echo "$JSE/$2"; else echo "$1:develop/jsengines/$2"; fi
}
