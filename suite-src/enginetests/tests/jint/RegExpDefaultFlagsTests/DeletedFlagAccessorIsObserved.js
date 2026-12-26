/*---
description: jint RegExpDefaultFlagsTests::DeletedFlagAccessorIsObserved
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
delete RegExp.prototype.global;
checkEval('aaa'.replace(/a/g, 'b'), "baa");

;__ce.end(undefined);
