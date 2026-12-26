/*---
description: jint ArrayUnshiftNoArgumentsTests::NoArgumentsStillCoercesAndWritesBackLength
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = { length: "2.7", 0: 1, 1: 2 };
var r = Array.prototype.unshift.call(o);
checkEval(r + " " + o.length + " " + o[0] + o[1], "2 2 12");

;__ce.end(undefined);
