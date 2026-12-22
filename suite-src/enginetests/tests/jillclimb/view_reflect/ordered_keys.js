/*---
description: jillclimb view_reflect::ordered_keys
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int8Array(12), s = Symbol("x");
a[s] = 0;
a["01"] = 3;
Object.defineProperty(a, "hidden", {
  get: function() {
    throw 5;
  },
});
a[-1] = 9;
var k = Reflect.ownKeys(a);
checkEval(k.length === 15 && k[0] === "0" && k[11] === "11" && k[12] === "01"
  && k[13] === "hidden" && k[14] === s, "true");


;__ce.end(undefined);
