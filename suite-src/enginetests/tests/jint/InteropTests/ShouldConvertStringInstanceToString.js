/*---
description: jint InteropTests::ShouldConvertStringInstanceToString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(new String('foo'), "foo");

;__ce.end(undefined);
