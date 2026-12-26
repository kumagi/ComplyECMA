/*---
description: jint ReflectSetTargetCheckTests::AnObjectTargetStillConvertsTheKeyOnceAndSetsIt
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
var key = { toString() { log.push("ToPropertyKey"); return "x"; } };
var o = {};
var r = Reflect.set(o, key, 5);
checkEval(r + " " + o.x + " " + log.join(", "), "true 5 ToPropertyKey");

;__ce.end(undefined);
