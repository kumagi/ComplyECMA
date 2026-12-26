/*---
description: jint ErrorMessageSlotTests::FrozenErrorHasNonWritableNonConfigurableMessage
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var e = Object.freeze(new Error('frozen'));
;
checkEval(e.message, "frozen");
checkEval(Object.isFrozen(e), "true");
var d = Object.getOwnPropertyDescriptor(e, 'message'); checkEval(!d.writable && !d.configurable, "true");
e.message = 'nope'; checkEval(e.message, "frozen");

;__ce.end(undefined);
