/*---
description: jint ArrayTests::FilterSubclassUsesSpecies
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class A extends Array {}
var a = A.from([1, 2, 3, 4]);
var filtered = a.filter(x => x % 2 === 0);
checkEval(filtered instanceof A && filtered.length === 2 && filtered[0] === 2 && filtered[1] === 4, "true");

;__ce.end(undefined);
