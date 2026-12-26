/*---
description: jint ArrayFromConstructorTests::ArrayFromConstructsAClassAndABoundConstructor
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class C {}
var out = Array.from.call(C, [1]);
JSON.stringify([out instanceof C, out.length, out[0]]);
;
function D() {}
var Bound = D.bind(null);
var out = Array.from.call(Bound, [1]);
checkEval(JSON.stringify([out instanceof D, out.length, out[0]]), "[true,1,1]");

;__ce.end(undefined);
