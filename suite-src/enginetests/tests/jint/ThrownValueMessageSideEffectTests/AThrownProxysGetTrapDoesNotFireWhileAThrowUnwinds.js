/*---
description: jint ThrownValueMessageSideEffectTests::AThrownProxysGetTrapDoesNotFireWhileAThrowUnwinds
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var n = 0;
var thrown = new Proxy({}, { get() { n++; } });
function f() { throw thrown; }
var caught;
try { f(); } catch (e) { caught = e; }
;
checkEval(n, "0");
checkEval(caught === thrown, "true");

;__ce.end(undefined);
