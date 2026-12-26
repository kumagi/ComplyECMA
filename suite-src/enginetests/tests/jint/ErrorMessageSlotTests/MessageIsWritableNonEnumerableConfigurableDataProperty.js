/*---
description: jint ErrorMessageSlotTests::MessageIsWritableNonEnumerableConfigurableDataProperty
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Error('hello').message
;
var d = Object.getOwnPropertyDescriptor(new Error('hello'), 'message');
;
checkEval(d.value, "hello");
checkEval(d.writable, "true");
checkEval(d.enumerable, "false");
checkEval(d.configurable, "true");

;__ce.end(undefined);
