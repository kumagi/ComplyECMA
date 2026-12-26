/*---
description: jint ThrownValueMessageSideEffectTests::AMessageGetterOnASubclassPrototypeDoesNotRunWhileAThrowUnwinds
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var reads = 0;
class Computed extends Error { get message() { reads++; return 'computed'; } }
function f() { throw new Computed(); }
try { f(); } catch (e) {}
;
checkEval(reads, "0");

;__ce.end(undefined);
