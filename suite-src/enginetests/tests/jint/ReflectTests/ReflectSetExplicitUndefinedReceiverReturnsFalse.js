/*---
description: jint ReflectTests::ReflectSetExplicitUndefinedReceiverReturnsFalse
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Reflect.set({}, 'p', 1)
;
checkEval(Reflect.set({}, 'p', 1, undefined), "false");

;__ce.end(undefined);
