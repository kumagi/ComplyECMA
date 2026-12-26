/*---
description: jint ArrayUnshiftNoArgumentsTests::NoArgumentsOnAFrozenArrayStillWritesLengthBack
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = Object.freeze([1, 2]);
var name;
try { a.unshift(); name = "ok"; } catch (e) { name = e.name; }
checkEval(name, "TypeError");

;__ce.end(undefined);
