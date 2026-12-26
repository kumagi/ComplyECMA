/*---
description: jint ComputedPropertyKeyTests::RegExpLiteralComputedKeyHonoursOverriddenToString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

RegExp.prototype.toString = function () { return 'overridden'; };
checkEval(JSON.stringify(Object.keys({ [/a/]: 0 })), "[\"overridden\"]");

;__ce.end(undefined);
