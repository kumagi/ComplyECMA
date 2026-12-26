/*---
description: jint ArrayTests::ArrayConstructorFromHoles
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = Array(...[,,]);
;
checkEval("0" in a, "true");
checkEval("1" in a, "true");
checkEval('' + a[0] + a[1], "undefinedundefined");

;__ce.end(undefined);
