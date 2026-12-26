/*---
description: jint ArrayTests::FilterRespectsOwnConstructorProperty
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, 2, 3, 4];
var captured = null;
a.constructor = function(len) { captured = len; return new Array(len); };
a.constructor[Symbol.species] = a.constructor;
var filtered = a.filter(x => x > 2);
checkEval(captured === 0 && filtered.length === 2 && filtered[0] === 3 && filtered[1] === 4, "true");

;__ce.end(undefined);
