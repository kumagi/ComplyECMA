/*---
description: jint ComputedPropertyKeyTests::ComputedKeyConversionIsObservableAndCanThrow
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

RegExp.prototype.toString = function () { throw 42; };
var thrown;
try { ({ [/regex/]: 0 }); } catch (e) { thrown = e; }
checkEval(thrown, "42");

;__ce.end(undefined);
