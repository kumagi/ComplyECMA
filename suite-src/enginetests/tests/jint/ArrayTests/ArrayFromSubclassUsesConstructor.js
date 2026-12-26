/*---
description: jint ArrayTests::ArrayFromSubclassUsesConstructor
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class A extends Array {}
var a = A.from(new Set([1, 2]));
checkEval(a instanceof A && a.length === 2 && a[0] === 1 && a[1] === 2, "true");

;__ce.end(undefined);
