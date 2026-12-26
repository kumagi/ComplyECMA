/*---
description: jint InOperatorKeyConversionTests::APrimitiveKeyStillFindsItsPropertyInEveryReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [10, , 30];
var ta = new Uint8Array(2);
checkEval([0 in a, 1 in a, 2 in a, "2" in a, "length" in a, 1.5 in a, -0 in a,
 1 in ta, 2 in ta, "1" in ta, "-0" in ta, "foo" in {foo: 1}, "foo" in {}].join(" "), "true false true true true false true true false true false true false");

;__ce.end(undefined);
