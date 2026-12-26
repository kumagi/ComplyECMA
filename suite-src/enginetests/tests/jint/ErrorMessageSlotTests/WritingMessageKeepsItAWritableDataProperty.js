/*---
description: jint ErrorMessageSlotTests::WritingMessageKeepsItAWritableDataProperty
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var e = new Error('a'); e.message = 'b'; e.message
;
var d = Object.getOwnPropertyDescriptor(e, 'message');
;
checkEval(d.writable && !d.enumerable && d.configurable, "true");

;__ce.end(undefined);
