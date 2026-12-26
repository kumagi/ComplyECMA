/*---
description: jint ArrayIteratorReceiverTests::ASymbolLengthIsATypeErrorFromNext
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var iterator = Array.prototype.values.call({ length: Symbol('nope') });
var name = null;
try { iterator.next(); } catch (e) { name = e.name; }
checkEval(name, "TypeError");

;__ce.end(undefined);
