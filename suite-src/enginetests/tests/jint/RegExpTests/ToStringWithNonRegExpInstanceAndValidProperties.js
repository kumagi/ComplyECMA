/*---
description: jint RegExpTests::ToStringWithNonRegExpInstanceAndValidProperties
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/./['toString'].call({ source: 'a', flags: 'b' }), "/a/b");

;__ce.end(undefined);
