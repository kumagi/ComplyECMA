/*---
description: jint ThrownValueMessageSideEffectTests::AThrowingMessageGetterDoesNotReplaceTheThrownValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var error = new Error('original');
Object.defineProperty(error, 'message', { get() { throw new RangeError('from getter'); } });
function f() { throw error; }
var caught;
try { f(); } catch (e) { caught = e; }
;
checkEval(caught === error, "true");

;__ce.end(undefined);
