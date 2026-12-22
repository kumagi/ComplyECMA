/*---
description: jillclimb view_reflect::nested_descriptors
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int8Array(1), n = 240;
var d = {
  get value() {
    if (n) {
      n--;
      Reflect.defineProperty(a, 0, d);
    }
    return 17;
  },
};
checkEval(Object.defineProperty(a, 0, d) === a && n === 0 && a[0] === 17, "true");


;__ce.end(undefined);
