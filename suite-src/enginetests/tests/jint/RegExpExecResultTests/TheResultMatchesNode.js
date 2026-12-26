/*---
description: jint RegExpExecResultTests::TheResultMatchesNode
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var r = /(a)/; r.exec('xa'); checkEval(r.lastIndex, "0");

;__ce.end(undefined);
