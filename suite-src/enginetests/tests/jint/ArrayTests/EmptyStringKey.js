/*---
description: jint ArrayTests::EmptyStringKey
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var x=[];x[""]=8;checkEval(x[""], "8");

;__ce.end(undefined);
