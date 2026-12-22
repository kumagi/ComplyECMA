/*---
description: jillclimb view_reflect::ordinary_fallback_2
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Uint8Array(1), n = 0;
var k = {
  toString: function() {
    throw 33;
  },
};
try {
  Reflect.has(a, k);
} catch (e) {
  n = e;
}
checkEval(n === 33, "true");


;__ce.end(undefined);
