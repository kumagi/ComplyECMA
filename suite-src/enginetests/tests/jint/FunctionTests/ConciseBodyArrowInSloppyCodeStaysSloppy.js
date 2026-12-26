/*---
description: jint FunctionTests::ConciseBodyArrowInSloppyCodeStaysSloppy
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = Object.freeze({ x: 0 });
var f = () => o.x = 1;
f();
checkEval(o.x, "0");

;__ce.end(undefined);
