/*---
description: jint ArrayTests::FilterCallbackMutatingSource
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, 2, 3];
JSON.stringify(a.filter(function(x) { a.push(x * 10); return true; }));
;
var b = [1, 2, 3, 4, 5];
checkEval(JSON.stringify(b.filter(function(x) { b.length = 2; return true; })), "[1,2]");

;__ce.end(undefined);
