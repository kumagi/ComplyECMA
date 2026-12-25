#!/bin/sh
# app.jsa is a class-data archive: it only shortens JVM start-up.
DIR="$(cd "$(dirname "$0")" && pwd)"
exec java -XX:SharedArchiveFile="$DIR/app.jsa" -Xlog:disable -Xlog:all=off -XX:+UseSerialGC $CE_JVM -cp "$DIR/rhino.jar:$DIR/rhino-tools.jar" org.mozilla.javascript.tools.shell.Main "$@"
