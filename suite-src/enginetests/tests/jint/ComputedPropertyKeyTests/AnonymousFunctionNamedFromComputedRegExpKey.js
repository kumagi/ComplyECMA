/*---
description: jint ComputedPropertyKeyTests::AnonymousFunctionNamedFromComputedRegExpKey
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
({ [/a/]: function () {} })[/a/].name
;
checkEval(({ [/a/]() {} })[/a/].name, "/a/");

;__ce.end(undefined);
