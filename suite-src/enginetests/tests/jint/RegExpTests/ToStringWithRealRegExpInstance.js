/*---
description: jint RegExpTests::ToStringWithRealRegExpInstance
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/./['toString'].call(/test/g), "/test/g");

;__ce.end(undefined);
