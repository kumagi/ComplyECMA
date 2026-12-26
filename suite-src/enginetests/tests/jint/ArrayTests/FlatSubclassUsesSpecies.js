/*---
description: jint ArrayTests::FlatSubclassUsesSpecies
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class A extends Array {}
var a = A.from([[1], [2]]);
var flattened = a.flat();
checkEval(flattened instanceof A && flattened.length === 2, "true");

;__ce.end(undefined);
