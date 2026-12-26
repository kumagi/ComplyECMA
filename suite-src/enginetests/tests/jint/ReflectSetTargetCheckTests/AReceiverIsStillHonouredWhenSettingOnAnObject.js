/*---
description: jint ReflectSetTargetCheckTests::AReceiverIsStillHonouredWhenSettingOnAnObject
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var target = { set x(v) { this.seen = v; } };
var receiver = {};
Reflect.set(target, "x", 3, receiver);
checkEval(receiver.seen + " " + ("seen" in target), "3 false");

;__ce.end(undefined);
