/*---
description: jillclimb view_reflect::distinct_receiver_5
info: source=jillclimb license=Apache-2.0 rev=0ebfe1c
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = new Int8Array(0), n = 0;
var value = {
  valueOf: function() {
    n++;
    return 3;
  },
};
checkEval(Reflect.set(a, 0, value) && Reflect.set(a, 0, value, a)
  && Reflect.set(a, 0, value, undefined) && n === 2, "true");


;__ce.end(undefined);
