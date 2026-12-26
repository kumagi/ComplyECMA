/*---
description: jint ErrorMessageSlotTests::OwnPropertyNamesKeepMessageFirstThenAddedKeys
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var e = new Error('m'); e.foo = 1; e.bar = 2; checkEval(Object.getOwnPropertyNames(e).join(','), "message,foo,bar");

;__ce.end(undefined);
