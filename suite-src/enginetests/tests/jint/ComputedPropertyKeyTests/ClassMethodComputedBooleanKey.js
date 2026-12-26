/*---
description: jint ComputedPropertyKeyTests::ClassMethodComputedBooleanKey
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

class C { [true]() { return 8; } }
checkEval(JSON.stringify(Object.getOwnPropertyNames(C.prototype)) + '|' + new C()[true]() + '|' + C.prototype[true].name, "[\"constructor\",\"true\"]|8|true");

;__ce.end(undefined);
