/*---
description: jint ComputedPropertyKeyTests::ClassMethodComputedRegExpKey
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

class C { [/re/]() { return 7; } }
checkEval(JSON.stringify(Object.getOwnPropertyNames(C.prototype)) + '|' + new C()[/re/]() + '|' + C.prototype[/re/].name, "[\"constructor\",\"/re/\"]|7|/re/");

;__ce.end(undefined);
