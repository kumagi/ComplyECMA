#!/bin/sh
# app.jsa is a class-data archive: it only shortens JVM start-up.
DIR="$(cd "$(dirname "$0")" && pwd)"
CP="$DIR/nashorn-core.jar"
for j in "$DIR"/asm*.jar; do CP="$CP:$j"; done
exec java -XX:SharedArchiveFile="$DIR/app.jsa" -Xlog:disable -Xlog:all=off -XX:+UseSerialGC $CE_JVM -cp "$CP" org.openjdk.nashorn.tools.Shell "$@"
