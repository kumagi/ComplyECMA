/*---
description: jint RegExpTests::ToStringWithNonRegExpInstanceAndMissingProperties
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/./['toString'].call({}), "/undefined/undefined");

;__ce.end(undefined);
