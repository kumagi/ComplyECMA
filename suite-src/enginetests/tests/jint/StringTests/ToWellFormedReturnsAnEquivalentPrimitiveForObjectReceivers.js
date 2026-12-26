/*---
description: jint StringTests::ToWellFormedReturnsAnEquivalentPrimitiveForObjectReceivers
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof new String('abc').toWellFormed()
;
checkEval(new String('abc').toWellFormed(), "abc");
checkEval(new String('a\uD800b').toWellFormed(), "a�b");
var s = 'abcde'.repeat(1000); checkEval(s.toWellFormed() === s, "true");

;__ce.end(undefined);
