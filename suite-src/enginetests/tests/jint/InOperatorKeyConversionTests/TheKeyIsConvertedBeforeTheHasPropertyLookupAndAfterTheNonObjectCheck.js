/*---
description: jint InOperatorKeyConversionTests::TheKeyIsConvertedBeforeTheHasPropertyLookupAndAfterTheNonObjectCheck
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0;
var key = { toString() { n++; return "foo"; } };
var name;
try { key in 1; } catch (e) { name = e.name; }
checkEval(name + " " + n, "TypeError 0");

;__ce.end(undefined);
