/*---
description: jint ArrayTests::ArrayIsSubclassable
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C extends Array {}
;
var c = new C();
;
checkEval(c.map(Boolean) instanceof C, "true");

;__ce.end(undefined);
