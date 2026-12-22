/*---
description: jillclimb object_builtin::embedding::conversions_3
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let object = {};
Object.defineProperty(object, Symbol.toStringTag, {
  get() {
    return this === object ? "Test" : "Wrong";
  },
});
checkEval(object.toLocaleString() === "[object Test]", "true");


;__ce.end(undefined);
