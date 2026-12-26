/*---
description: jint ErrorMessageSlotTests::RedefiningMessageDeoptsToDefinedDescriptor
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var e = new Error('orig'); Object.defineProperty(e, 'message', { value: 'redef', enumerable: true });
;
checkEval(e.message, "redef");
var d = Object.getOwnPropertyDescriptor(e, 'message'); checkEval(d.enumerable && d.writable && d.configurable, "true");
checkEval(Object.keys(e).join(','), "message");

;__ce.end(undefined);
